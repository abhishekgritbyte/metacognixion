// =============================================================================
// FILE: app/api/availability/route.ts
// Google Calendar FreeBusy - Get Available Slots
// =============================================================================

import { NextRequest, NextResponse } from 'next/server';
import { AvailabilityRequestSchema, AvailabilityResponse, MeetingType } from '@/types/booking';
import { getAvailability, formatSlotsForDisplay } from '@/lib/gcal';
import { rateLimit, getClientIdentifier, rateLimitHeaders } from '@/lib/rate-limit';
import { isAllowedOrigin, handleApiError } from '@/lib/utils';

function corsHeaders(origin: string | null): Record<string, string> {
  return {
    'Access-Control-Allow-Origin': isAllowedOrigin(origin) ? origin! : '',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };
}

export async function OPTIONS(request: NextRequest) {
  return new NextResponse(null, { status: 204, headers: corsHeaders(request.headers.get('origin')) });
}

export async function GET(request: NextRequest) {
  const origin = request.headers.get('origin');
  
  try {
    const clientId = getClientIdentifier(request);
    const rateLimitResult = await rateLimit(clientId, 'booking');
    
    if (!rateLimitResult.success) {
      return NextResponse.json({ error: 'Rate limit exceeded' }, { status: 429, headers: { ...corsHeaders(origin), ...rateLimitHeaders(rateLimitResult) } });
    }
    
    const { searchParams } = new URL(request.url);
    const meetingType = searchParams.get('meetingType') as MeetingType || 'discovery';
    const timezone = searchParams.get('timezone') || 'America/New_York';
    const slotsNeeded = parseInt(searchParams.get('slots') || '6');
    
    const slots = await getAvailability({ meetingType, timezone, slotsNeeded });
    
    const response: AvailabilityResponse = {
      meetingType,
      timezone,
      slots,
      nextAvailableDate: slots.length > 0 ? slots[0].start : undefined,
    };
    
    return NextResponse.json(response, { headers: { ...corsHeaders(origin), ...rateLimitHeaders(rateLimitResult) } });
  } catch (error) {
    console.error('Availability API error:', error);
    const { message, statusCode } = handleApiError(error);
    return NextResponse.json({ error: message }, { status: statusCode, headers: corsHeaders(origin) });
  }
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get('origin');
  
  try {
    const body = await request.json();
    const parseResult = AvailabilityRequestSchema.safeParse(body);
    
    if (!parseResult.success) {
      return NextResponse.json({ error: 'Invalid request', details: parseResult.error.flatten() }, { status: 400, headers: corsHeaders(origin) });
    }
    
    const slots = await getAvailability({
      meetingType: parseResult.data.meetingType,
      startDate: parseResult.data.startDate ? new Date(parseResult.data.startDate) : undefined,
      timezone: parseResult.data.timezone,
      slotsNeeded: parseResult.data.slotsNeeded,
    });
    
    const formattedSlots = formatSlotsForDisplay(slots, parseResult.data.timezone);
    
    return NextResponse.json({
      meetingType: parseResult.data.meetingType,
      timezone: parseResult.data.timezone || 'America/New_York',
      slots,
      formattedSlots,
      nextAvailableDate: slots.length > 0 ? slots[0].start : undefined,
    }, { headers: corsHeaders(origin) });
  } catch (error) {
    console.error('Availability API error:', error);
    const { message, statusCode } = handleApiError(error);
    return NextResponse.json({ error: message }, { status: statusCode, headers: corsHeaders(origin) });
  }
}
