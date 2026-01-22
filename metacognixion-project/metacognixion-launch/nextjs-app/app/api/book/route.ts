// =============================================================================
// FILE: app/api/book/route.ts
// Google Calendar Event Creation - Book Meeting
// =============================================================================

import { NextRequest, NextResponse } from 'next/server';
import { BookingRequestSchema, BookingResponse } from '@/types/booking';
import { createCalendarEvent } from '@/lib/gcal';
import { rateLimit, getClientIdentifier, rateLimitHeaders } from '@/lib/rate-limit';
import { isAllowedOrigin, handleApiError, formatDateForDisplay } from '@/lib/utils';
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
  
  try {
    const clientId = getClientIdentifier(request);
    const rateLimitResult = await rateLimit(clientId, 'booking');
    
    if (!rateLimitResult.success) {
      return NextResponse.json(
        { error: 'Rate limit exceeded. Please try again in a moment.' },
        { status: 429, headers: { ...corsHeaders(origin), ...rateLimitHeaders(rateLimitResult) } }
      );
    }
    
    const body = await request.json();
    const parseResult = BookingRequestSchema.safeParse(body);
    
    if (!parseResult.success) {
      return NextResponse.json(
        { error: 'Invalid booking request', details: parseResult.error.flatten() },
        { status: 400, headers: corsHeaders(origin) }
      );
    }
    
    const bookingRequest = parseResult.data;
    
    // Create the calendar event
    const result = await createCalendarEvent(bookingRequest);
    
    if (!result.success) {
      return NextResponse.json(
        { error: result.error || 'Failed to create calendar event' },
        { status: 500, headers: corsHeaders(origin) }
      );
    }
    
    // Store booking in database
    await prisma.booking.create({
      data: {
        calendarEventId: result.eventId!,
        calendarId: bookingRequest.meetingType,
        meetLink: result.meetLink,
        meetingType: bookingRequest.meetingType,
        title: `MetaCognixion - ${bookingRequest.meetingType.replace(/_/g, ' ')}`,
        description: bookingRequest.metadata?.projectSummary,
        startTime: new Date(bookingRequest.slotStart),
        endTime: new Date(bookingRequest.slotEnd),
        timezone: bookingRequest.timezone,
        attendeeEmail: bookingRequest.attendee.email,
        attendeeName: bookingRequest.attendee.name,
        status: 'confirmed',
      },
    });
    
    // Log the event
    await prisma.eventLog.create({
      data: {
        eventType: 'booking_created',
        payload: {
          eventId: result.eventId,
          meetingType: bookingRequest.meetingType,
          attendeeEmail: bookingRequest.attendee.email,
          startTime: bookingRequest.slotStart,
        },
        sessionId: bookingRequest.metadata?.sessionId,
        leadId: bookingRequest.metadata?.leadId,
      },
    });
    
    const response: BookingResponse = {
      success: true,
      eventId: result.eventId,
      meetLink: result.meetLink,
      startTime: result.startTime,
      endTime: result.endTime,
      calendarLink: result.calendarLink,
    };
    
    return NextResponse.json(response, {
      headers: { ...corsHeaders(origin), ...rateLimitHeaders(rateLimitResult) },
    });
  } catch (error) {
    console.error('Booking API error:', error);
    const { message, statusCode } = handleApiError(error);
    return NextResponse.json({ error: message }, { status: statusCode, headers: corsHeaders(origin) });
  }
}
