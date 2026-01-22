// =============================================================================
// FILE: app/api/lead/submit/route.ts
// Lead Submission Endpoint - Full Processing Pipeline
// =============================================================================

import { NextRequest, NextResponse } from 'next/server';
import { LeadSubmissionSchema, LeadResponse, calculatePriority, getGHLTags } from '@/types/lead';
import { createCalendarEvent } from '@/lib/gcal';
import { processLeadToGHL } from '@/lib/ghl';
import { rateLimit, getClientIdentifier, rateLimitHeaders } from '@/lib/rate-limit';
import { isAllowedOrigin, handleApiError, formatDateForDisplay, normalizePhone } from '@/lib/utils';
import prisma from '@/lib/db';

function corsHeaders(origin: string | null): Record<string, string> {
  return {
    'Access-Control-Allow-Origin': isAllowedOrigin(origin) ? origin! : '',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };
}

export async function OPTIONS(request: NextRequest) {
  return new NextResponse(null, { status: 204, headers: corsHeaders(request.headers.get('origin')) });
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get('origin');
  const clientIp = getClientIdentifier(request);
  
  try {
    // Rate limiting
    const rateLimitResult = await rateLimit(clientIp, 'lead');
    
    if (!rateLimitResult.success) {
      return NextResponse.json(
        { error: 'Too many submissions. Please wait a moment before trying again.' },
        { status: 429, headers: { ...corsHeaders(origin), ...rateLimitHeaders(rateLimitResult) } }
      );
    }
    
    // Parse and validate
    const body = await request.json();
    const parseResult = LeadSubmissionSchema.safeParse(body);
    
    if (!parseResult.success) {
      return NextResponse.json(
        { error: 'Invalid submission', details: parseResult.error.flatten() },
        { status: 400, headers: corsHeaders(origin) }
      );
    }
    
    const submission = parseResult.data;
    const priority = calculatePriority(submission);
    
    // Normalize phone if provided
    if (submission.phone) {
      submission.phone = normalizePhone(submission.phone);
    }
    
    // 1. Create lead in database
    const lead = await prisma.lead.create({
      data: {
        leadType: submission.leadType,
        status: 'new',
        priority,
        firstName: submission.firstName,
        lastName: submission.lastName,
        email: submission.email,
        phone: submission.phone,
        company: submission.company,
        jobTitle: submission.jobTitle,
        industry: submission.industry,
        serviceInterest: submission.serviceInterest,
        timeline: submission.timeline,
        budgetMin: submission.budgetMin,
        budgetMax: submission.budgetMax,
        projectSummary: submission.projectSummary,
        techStack: submission.techStack || [],
        identifiedRisks: submission.identifiedRisks || [],
        source: 'webflow',
        utmSource: submission.utmSource,
        utmMedium: submission.utmMedium,
        utmCampaign: submission.utmCampaign,
        referrer: submission.referrer,
        landingPage: submission.landingPage,
        consentMarketing: submission.consentMarketing,
        consentDataUse: submission.consentDataUse,
        ipAddress: clientIp,
        userAgent: request.headers.get('user-agent') || undefined,
      },
    });
    
    // 2. Link conversation if exists
    await prisma.conversation.updateMany({
      where: { sessionId: submission.sessionId },
      data: { leadId: lead.id, convertedToLead: true, isComplete: true, endedAt: new Date() },
    });
    
    // 3. Process to GoHighLevel
    let ghlResult;
    try {
      ghlResult = await processLeadToGHL(submission, {
        transcriptLink: `${process.env.NEXT_PUBLIC_APP_URL}/admin/conversations/${submission.sessionId}`,
      });
      
      if (ghlResult.success) {
        await prisma.lead.update({
          where: { id: lead.id },
          data: {
            ghlContactId: ghlResult.contactId,
            ghlOpportunityId: ghlResult.opportunityId,
          },
        });
        
        await prisma.eventLog.create({
          data: {
            eventType: ghlResult.isNewContact ? 'ghl_contact_created' : 'ghl_opportunity_created',
            payload: { contactId: ghlResult.contactId, opportunityId: ghlResult.opportunityId },
            leadId: lead.id,
            sessionId: submission.sessionId,
          },
        });
      }
    } catch (ghlError) {
      console.error('GHL processing error (non-fatal):', ghlError);
      await prisma.eventLog.create({
        data: {
          eventType: 'error',
          error: ghlError instanceof Error ? ghlError.message : 'GHL processing failed',
          leadId: lead.id,
          sessionId: submission.sessionId,
        },
      });
    }
    
    // 4. Book calendar event if slot selected
    let bookingResult;
    if (submission.booking) {
      try {
        const meetingType = submission.booking.meetingType;
        
        bookingResult = await createCalendarEvent({
          meetingType,
          slotStart: submission.booking.slotStart,
          slotEnd: submission.booking.slotEnd,
          attendee: {
            email: submission.email!,
            name: submission.firstName ? `${submission.firstName} ${submission.lastName || ''}`.trim() : undefined,
            phone: submission.phone,
          },
          metadata: {
            leadId: lead.id,
            sessionId: submission.sessionId,
            projectSummary: submission.projectSummary,
            serviceInterest: submission.serviceInterest,
          },
          timezone: 'America/New_York',
        });
        
        if (bookingResult.success) {
          await prisma.lead.update({
            where: { id: lead.id },
            data: {
              calendarEventId: bookingResult.eventId,
              meetingScheduled: new Date(submission.booking.slotStart),
              status: 'meeting_scheduled',
            },
          });
          
          await prisma.eventLog.create({
            data: {
              eventType: 'booking_confirmed',
              payload: {
                eventId: bookingResult.eventId,
                meetLink: bookingResult.meetLink,
                startTime: submission.booking.slotStart,
              },
              leadId: lead.id,
              sessionId: submission.sessionId,
            },
          });
        }
      } catch (bookingError) {
        console.error('Booking error (non-fatal):', bookingError);
        await prisma.eventLog.create({
          data: {
            eventType: 'error',
            error: bookingError instanceof Error ? bookingError.message : 'Booking failed',
            leadId: lead.id,
            sessionId: submission.sessionId,
          },
        });
      }
    }
    
    // 5. Log lead creation
    await prisma.eventLog.create({
      data: {
        eventType: 'lead_created',
        payload: {
          leadType: submission.leadType,
          priority,
          hasBooking: !!bookingResult?.success,
          ghlSynced: !!ghlResult?.success,
        },
        leadId: lead.id,
        sessionId: submission.sessionId,
      },
    });
    
    // 6. Build response
    const nextSteps: string[] = [];
    
    if (bookingResult?.success) {
      const meetingTime = formatDateForDisplay(submission.booking!.slotStart);
      nextSteps.push(`Your ${submission.booking!.meetingType.replace(/_/g, ' ')} is confirmed for ${meetingTime} EST.`);
      nextSteps.push('Check your email for calendar invite and Google Meet link.');
    } else {
      nextSteps.push('Our team will review your submission and reach out within 24 hours.');
    }
    
    if (submission.leadType === 'emergency') {
      nextSteps.push('Given the urgent nature, expect a call within 2 hours during business hours.');
    } else if (submission.leadType === 'government') {
      nextSteps.push('A government services specialist will contact you to discuss procurement requirements.');
    }
    
    const response: LeadResponse = {
      success: true,
      leadId: lead.id,
      booking: bookingResult?.success ? {
        eventId: bookingResult.eventId!,
        meetLink: bookingResult.meetLink,
        startTime: submission.booking!.slotStart,
        endTime: submission.booking!.slotEnd,
      } : undefined,
      nextSteps,
    };
    
    return NextResponse.json(response, {
      headers: { ...corsHeaders(origin), ...rateLimitHeaders(rateLimitResult) },
    });
    
  } catch (error) {
    console.error('Lead submission error:', error);
    const { message, statusCode } = handleApiError(error);
    return NextResponse.json({ success: false, error: message }, { status: statusCode, headers: corsHeaders(origin) });
  }
}
