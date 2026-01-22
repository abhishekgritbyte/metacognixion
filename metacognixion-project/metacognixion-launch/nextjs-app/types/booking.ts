// =============================================================================
// FILE: types/booking.ts
// Booking Types and Schemas for Calendar Integration
// =============================================================================

import { z } from 'zod';

// -----------------------------------------------------------------------------
// MEETING TYPES CONFIGURATION
// -----------------------------------------------------------------------------

export const MeetingTypeEnum = z.enum([
  'emergency_takeover',
  'gov_briefing',
  'discovery',
]);
export type MeetingType = z.infer<typeof MeetingTypeEnum>;

export interface MeetingTypeConfig {
  id: MeetingType;
  title: string;
  duration: number; // minutes
  minNotice: number; // hours
  calendarEnvKey: string;
  description: string;
  color: string;
}

export const MEETING_TYPES: Record<MeetingType, MeetingTypeConfig> = {
  emergency_takeover: {
    id: 'emergency_takeover',
    title: 'Emergency Project Takeover Assessment',
    duration: 30,
    minNotice: 2, // Can book within 2 hours
    calendarEnvKey: 'GCAL_EMERGENCY_CALENDAR_ID',
    description: 'Rapid assessment call for urgent project recovery. MetaCognixion emergency response team.',
    color: '#ff4444',
  },
  gov_briefing: {
    id: 'gov_briefing',
    title: 'Government Briefing - MetaCognixion',
    duration: 45,
    minNotice: 24, // 24 hours notice
    calendarEnvKey: 'GCAL_GOV_CALENDAR_ID',
    description: 'Government and public sector briefing. Procurement-ready discussion with compliance overview.',
    color: '#4444ff',
  },
  discovery: {
    id: 'discovery',
    title: 'Discovery Call - MetaCognixion',
    duration: 30,
    minNotice: 24, // 24 hours notice
    calendarEnvKey: 'GCAL_DISCOVERY_CALENDAR_ID',
    description: 'Initial discovery call to discuss your project requirements and how MetaCognixion can help.',
    color: '#00ff88',
  },
};

// -----------------------------------------------------------------------------
// AVAILABILITY REQUEST/RESPONSE
// -----------------------------------------------------------------------------

export const AvailabilityRequestSchema = z.object({
  meetingType: MeetingTypeEnum,
  startDate: z.string().datetime().optional(), // Default: now
  endDate: z.string().datetime().optional(), // Default: 14 days from start
  timezone: z.string().default('America/New_York'),
  slotsNeeded: z.number().int().min(1).max(10).default(6),
});
export type AvailabilityRequest = z.infer<typeof AvailabilityRequestSchema>;

export const TimeSlotSchema = z.object({
  start: z.string().datetime(),
  end: z.string().datetime(),
  available: z.boolean(),
});
export type TimeSlot = z.infer<typeof TimeSlotSchema>;

export const AvailabilityResponseSchema = z.object({
  meetingType: MeetingTypeEnum,
  timezone: z.string(),
  slots: z.array(TimeSlotSchema),
  nextAvailableDate: z.string().datetime().optional(),
});
export type AvailabilityResponse = z.infer<typeof AvailabilityResponseSchema>;

// -----------------------------------------------------------------------------
// BOOKING REQUEST/RESPONSE
// -----------------------------------------------------------------------------

export const BookingRequestSchema = z.object({
  meetingType: MeetingTypeEnum,
  slotStart: z.string().datetime(),
  slotEnd: z.string().datetime(),
  attendee: z.object({
    email: z.string().email(),
    name: z.string().optional(),
    phone: z.string().optional(),
  }),
  metadata: z.object({
    leadId: z.string().optional(),
    sessionId: z.string().optional(),
    projectSummary: z.string().optional(),
    serviceInterest: z.array(z.string()).optional(),
    urgency: z.string().optional(),
  }).optional(),
  timezone: z.string().default('America/New_York'),
});
export type BookingRequest = z.infer<typeof BookingRequestSchema>;

export const BookingResponseSchema = z.object({
  success: z.boolean(),
  eventId: z.string().optional(),
  meetLink: z.string().url().optional(),
  startTime: z.string().datetime().optional(),
  endTime: z.string().datetime().optional(),
  calendarLink: z.string().url().optional(),
  error: z.string().optional(),
});
export type BookingResponse = z.infer<typeof BookingResponseSchema>;

// -----------------------------------------------------------------------------
// GOOGLE CALENDAR EVENT
// -----------------------------------------------------------------------------

export interface CalendarEventInput {
  calendarId: string;
  summary: string;
  description: string;
  start: {
    dateTime: string;
    timeZone: string;
  };
  end: {
    dateTime: string;
    timeZone: string;
  };
  attendees: Array<{
    email: string;
    displayName?: string;
    responseStatus?: 'needsAction' | 'accepted' | 'declined' | 'tentative';
  }>;
  conferenceData?: {
    createRequest: {
      requestId: string;
      conferenceSolutionKey: {
        type: 'hangoutsMeet';
      };
    };
  };
  reminders?: {
    useDefault: boolean;
    overrides?: Array<{
      method: 'email' | 'popup';
      minutes: number;
    }>;
  };
  colorId?: string;
}

// -----------------------------------------------------------------------------
// BUSINESS HOURS
// -----------------------------------------------------------------------------

export interface BusinessHours {
  start: number; // Hour in 24h format (e.g., 9)
  end: number; // Hour in 24h format (e.g., 18)
  days: number[]; // Days of week (0 = Sunday, 1 = Monday, etc.)
}

export function getBusinessHours(): BusinessHours {
  try {
    const hours = process.env.BUSINESS_HOURS;
    if (hours) {
      return JSON.parse(hours);
    }
  } catch (e) {
    console.warn('Failed to parse BUSINESS_HOURS, using defaults');
  }
  
  // Default: 9 AM - 6 PM EST, Monday-Friday
  return {
    start: 9,
    end: 18,
    days: [1, 2, 3, 4, 5],
  };
}

export function isEmergency24x7(): boolean {
  return process.env.EMERGENCY_24_7 === 'true';
}

// -----------------------------------------------------------------------------
// HELPER FUNCTIONS
// -----------------------------------------------------------------------------

export function getMeetingTypeConfig(type: MeetingType): MeetingTypeConfig {
  return MEETING_TYPES[type];
}

export function getCalendarId(type: MeetingType): string {
  const config = getMeetingTypeConfig(type);
  const calendarId = process.env[config.calendarEnvKey];
  
  if (!calendarId) {
    throw new Error(`Calendar ID not configured for meeting type: ${type}`);
  }
  
  return calendarId;
}

export function formatMeetingDescription(
  config: MeetingTypeConfig,
  metadata?: {
    projectSummary?: string;
    serviceInterest?: string[];
    sessionId?: string;
    leadId?: string;
  }
): string {
  let description = config.description + '\n\n';
  description += '---\n';
  description += 'MEETING DETAILS\n';
  description += `Type: ${config.title}\n`;
  description += `Duration: ${config.duration} minutes\n`;
  
  if (metadata?.projectSummary) {
    description += `\nPROJECT SUMMARY:\n${metadata.projectSummary}\n`;
  }
  
  if (metadata?.serviceInterest?.length) {
    description += `\nSERVICES OF INTEREST:\n${metadata.serviceInterest.join(', ')}\n`;
  }
  
  description += '\n---\n';
  description += 'MetaCognixion - Global Execution. American Command.\n';
  description += 'Florida HQ | https://metacognixion.com\n';
  
  if (metadata?.leadId) {
    description += `\n[Internal: Lead ID ${metadata.leadId}]`;
  }
  if (metadata?.sessionId) {
    description += `\n[Internal: Session ${metadata.sessionId}]`;
  }
  
  return description;
}
