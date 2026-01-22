// =============================================================================
// FILE: lib/gcal.ts
// Google Calendar Service (FreeBusy + Event Creation)
// =============================================================================

import { google, calendar_v3 } from 'googleapis';
import { JWT } from 'google-auth-library';
import { addHours, addDays, startOfDay, setHours, setMinutes, format } from 'date-fns';
import { toZonedTime, fromZonedTime } from 'date-fns-tz';
import {
  MeetingType,
  MEETING_TYPES,
  getCalendarId,
  getMeetingTypeConfig,
  formatMeetingDescription,
  getBusinessHours,
  isEmergency24x7,
  TimeSlot,
  BookingRequest,
  BookingResponse,
  CalendarEventInput,
} from '@/types/booking';
import { nanoid } from 'nanoid';

// -----------------------------------------------------------------------------
// CLIENT INITIALIZATION
// -----------------------------------------------------------------------------

let calendarClient: calendar_v3.Calendar | null = null;

function getServiceAccountCredentials(): object {
  const base64 = process.env.GCAL_SERVICE_ACCOUNT_JSON_BASE64;
  if (!base64) {
    throw new Error('GCAL_SERVICE_ACCOUNT_JSON_BASE64 is not configured');
  }
  
  try {
    const json = Buffer.from(base64, 'base64').toString('utf-8');
    return JSON.parse(json);
  } catch (error) {
    throw new Error('Failed to parse Google service account credentials');
  }
}

function getCalendarClient(): calendar_v3.Calendar {
  if (!calendarClient) {
    const credentials = getServiceAccountCredentials() as {
      client_email: string;
      private_key: string;
    };
    
    const auth = new JWT({
      email: credentials.client_email,
      key: credentials.private_key,
      scopes: [
        'https://www.googleapis.com/auth/calendar',
        'https://www.googleapis.com/auth/calendar.events',
      ],
    });
    
    calendarClient = google.calendar({ version: 'v3', auth });
  }
  
  return calendarClient;
}

// -----------------------------------------------------------------------------
// FREE/BUSY QUERY
// -----------------------------------------------------------------------------

interface FreeBusyOptions {
  calendarId: string;
  startTime: Date;
  endTime: Date;
  timezone: string;
}

async function getFreeBusy(options: FreeBusyOptions): Promise<calendar_v3.Schema$TimePeriod[]> {
  const calendar = getCalendarClient();
  
  const response = await calendar.freebusy.query({
    requestBody: {
      timeMin: options.startTime.toISOString(),
      timeMax: options.endTime.toISOString(),
      timeZone: options.timezone,
      items: [{ id: options.calendarId }],
    },
  });
  
  const busyPeriods = response.data.calendars?.[options.calendarId]?.busy || [];
  return busyPeriods;
}

// -----------------------------------------------------------------------------
// AVAILABILITY SLOTS
// -----------------------------------------------------------------------------

export interface GetAvailabilityOptions {
  meetingType: MeetingType;
  startDate?: Date;
  endDate?: Date;
  timezone?: string;
  slotsNeeded?: number;
}

export async function getAvailability(
  options: GetAvailabilityOptions
): Promise<TimeSlot[]> {
  const {
    meetingType,
    startDate = new Date(),
    timezone = process.env.GCAL_TIMEZONE || 'America/New_York',
    slotsNeeded = 6,
  } = options;
  
  const config = getMeetingTypeConfig(meetingType);
  const calendarId = getCalendarId(meetingType);
  const businessHours = getBusinessHours();
  
  // Calculate search window
  const minNoticeTime = addHours(new Date(), config.minNotice);
  const searchStart = startDate > minNoticeTime ? startDate : minNoticeTime;
  const endDate = options.endDate || addDays(searchStart, 14);
  
  // Get busy periods
  const busyPeriods = await getFreeBusy({
    calendarId,
    startTime: searchStart,
    endTime: endDate,
    timezone,
  });
  
  // Generate potential slots
  const slots: TimeSlot[] = [];
  let currentDate = startOfDay(toZonedTime(searchStart, timezone));
  
  while (slots.length < slotsNeeded && currentDate < endDate) {
    const dayOfWeek = currentDate.getDay();
    
    // Check if it's a business day (or emergency 24/7)
    const isBusinessDay = businessHours.days.includes(dayOfWeek);
    const canBook = isBusinessDay || (meetingType === 'emergency_takeover' && isEmergency24x7());
    
    if (canBook) {
      // Generate slots for this day
      const dayStart = meetingType === 'emergency_takeover' && isEmergency24x7()
        ? setHours(setMinutes(currentDate, 0), 0)
        : setHours(setMinutes(currentDate, 0), businessHours.start);
      
      const dayEnd = meetingType === 'emergency_takeover' && isEmergency24x7()
        ? setHours(setMinutes(currentDate, 0), 24)
        : setHours(setMinutes(currentDate, 0), businessHours.end);
      
      let slotStart = dayStart;
      
      while (slotStart < dayEnd && slots.length < slotsNeeded) {
        const slotEnd = addHours(slotStart, config.duration / 60);
        
        // Convert to UTC for comparison
        const slotStartUTC = fromZonedTime(slotStart, timezone);
        const slotEndUTC = fromZonedTime(slotEnd, timezone);
        
        // Check if slot is after minimum notice
        if (slotStartUTC > minNoticeTime) {
          // Check if slot conflicts with busy periods
          const isAvailable = !busyPeriods.some((busy) => {
            const busyStart = new Date(busy.start!);
            const busyEnd = new Date(busy.end!);
            return slotStartUTC < busyEnd && slotEndUTC > busyStart;
          });
          
          if (isAvailable) {
            slots.push({
              start: slotStartUTC.toISOString(),
              end: slotEndUTC.toISOString(),
              available: true,
            });
          }
        }
        
        // Move to next slot (30-minute increments)
        slotStart = addHours(slotStart, 0.5);
      }
    }
    
    // Move to next day
    currentDate = addDays(currentDate, 1);
  }
  
  return slots;
}

// -----------------------------------------------------------------------------
// CREATE CALENDAR EVENT
// -----------------------------------------------------------------------------

export async function createCalendarEvent(
  request: BookingRequest
): Promise<BookingResponse> {
  try {
    const calendar = getCalendarClient();
    const config = getMeetingTypeConfig(request.meetingType);
    const calendarId = getCalendarId(request.meetingType);
    
    // Build event description
    const description = formatMeetingDescription(config, request.metadata);
    
    // Create event input
    const eventInput: CalendarEventInput = {
      calendarId,
      summary: config.title,
      description,
      start: {
        dateTime: request.slotStart,
        timeZone: request.timezone,
      },
      end: {
        dateTime: request.slotEnd,
        timeZone: request.timezone,
      },
      attendees: [
        {
          email: request.attendee.email,
          displayName: request.attendee.name,
          responseStatus: 'needsAction',
        },
      ],
      conferenceData: {
        createRequest: {
          requestId: nanoid(),
          conferenceSolutionKey: {
            type: 'hangoutsMeet',
          },
        },
      },
      reminders: {
        useDefault: false,
        overrides: [
          { method: 'email', minutes: 60 },
          { method: 'popup', minutes: 15 },
        ],
      },
    };
    
    // Create the event
    const response = await calendar.events.insert({
      calendarId,
      requestBody: {
        summary: eventInput.summary,
        description: eventInput.description,
        start: eventInput.start,
        end: eventInput.end,
        attendees: eventInput.attendees,
        conferenceData: eventInput.conferenceData,
        reminders: eventInput.reminders,
      },
      conferenceDataVersion: 1,
      sendUpdates: 'all',
    });
    
    const event = response.data;
    const meetLink = event.conferenceData?.entryPoints?.find(
      (ep) => ep.entryPointType === 'video'
    )?.uri;
    
    return {
      success: true,
      eventId: event.id!,
      meetLink: meetLink || undefined,
      startTime: request.slotStart,
      endTime: request.slotEnd,
      calendarLink: event.htmlLink || undefined,
    };
  } catch (error) {
    console.error('Failed to create calendar event:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to create calendar event',
    };
  }
}

// -----------------------------------------------------------------------------
// CANCEL CALENDAR EVENT
// -----------------------------------------------------------------------------

export async function cancelCalendarEvent(
  meetingType: MeetingType,
  eventId: string
): Promise<boolean> {
  try {
    const calendar = getCalendarClient();
    const calendarId = getCalendarId(meetingType);
    
    await calendar.events.delete({
      calendarId,
      eventId,
      sendUpdates: 'all',
    });
    
    return true;
  } catch (error) {
    console.error('Failed to cancel calendar event:', error);
    return false;
  }
}

// -----------------------------------------------------------------------------
// FORMAT SLOTS FOR DISPLAY
// -----------------------------------------------------------------------------

export function formatSlotsForDisplay(
  slots: TimeSlot[],
  timezone: string = 'America/New_York'
): string[] {
  return slots.map((slot) => {
    const start = toZonedTime(new Date(slot.start), timezone);
    return format(start, "EEEE, MMMM d 'at' h:mm a");
  });
}
