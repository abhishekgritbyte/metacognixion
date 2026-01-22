// =============================================================================
// FILE: tests/schemas.test.ts
// Zod Schema Validation Tests
// =============================================================================

import { describe, it, expect } from 'vitest';
import { LeadSubmissionSchema } from '../types/lead';
import { ChatRequestSchema } from '../types/chat';
import { BookingRequestSchema, AvailabilityRequestSchema } from '../types/booking';

describe('LeadSubmissionSchema', () => {
  const validLead = {
    sessionId: 'ses_abc123',
    leadType: 'standard',
    email: 'test@example.com',
    serviceInterest: ['ai_development'],
    timeline: 'standard',
    consentDataUse: true,
  };

  describe('Valid Submissions', () => {
    it('should accept valid lead with email', () => {
      const result = LeadSubmissionSchema.safeParse(validLead);
      expect(result.success).toBe(true);
    });

    it('should accept valid lead with phone instead of email', () => {
      const lead = { ...validLead, email: undefined, phone: '+15551234567' };
      const result = LeadSubmissionSchema.safeParse(lead);
      expect(result.success).toBe(true);
    });

    it('should accept valid lead with both email and phone', () => {
      const lead = { ...validLead, phone: '+15551234567' };
      const result = LeadSubmissionSchema.safeParse(lead);
      expect(result.success).toBe(true);
    });

    it('should accept emergency lead type', () => {
      const lead = { ...validLead, leadType: 'emergency' };
      const result = LeadSubmissionSchema.safeParse(lead);
      expect(result.success).toBe(true);
    });

    it('should accept government lead type', () => {
      const lead = { ...validLead, leadType: 'government' };
      const result = LeadSubmissionSchema.safeParse(lead);
      expect(result.success).toBe(true);
    });

    it('should accept all service types', () => {
      const services = [
        'ai_development', 'blockchain', 'xr_simulation', 
        'lms_xr', 'saas_platform', 'takeover', 'custom_software'
      ];
      const lead = { ...validLead, serviceInterest: services };
      const result = LeadSubmissionSchema.safeParse(lead);
      expect(result.success).toBe(true);
    });

    it('should accept booking information', () => {
      const lead = {
        ...validLead,
        booking: {
          meetingType: 'discovery',
          slotStart: '2024-12-20T14:00:00Z',
          slotEnd: '2024-12-20T14:30:00Z',
        },
      };
      const result = LeadSubmissionSchema.safeParse(lead);
      expect(result.success).toBe(true);
    });
  });

  describe('Invalid Submissions', () => {
    it('should reject missing sessionId', () => {
      const { sessionId, ...lead } = validLead;
      const result = LeadSubmissionSchema.safeParse(lead);
      expect(result.success).toBe(false);
    });

    it('should reject missing email AND phone', () => {
      const { email, ...lead } = validLead;
      const result = LeadSubmissionSchema.safeParse(lead);
      expect(result.success).toBe(false);
    });

    it('should reject invalid email format', () => {
      const lead = { ...validLead, email: 'not-an-email' };
      const result = LeadSubmissionSchema.safeParse(lead);
      expect(result.success).toBe(false);
    });

    it('should reject empty serviceInterest', () => {
      const lead = { ...validLead, serviceInterest: [] };
      const result = LeadSubmissionSchema.safeParse(lead);
      expect(result.success).toBe(false);
    });

    it('should reject invalid lead type', () => {
      const lead = { ...validLead, leadType: 'invalid' };
      const result = LeadSubmissionSchema.safeParse(lead);
      expect(result.success).toBe(false);
    });

    it('should reject missing consentDataUse', () => {
      const lead = { ...validLead, consentDataUse: false };
      const result = LeadSubmissionSchema.safeParse(lead);
      expect(result.success).toBe(false);
    });
  });
});

describe('ChatRequestSchema', () => {
  const validRequest = {
    sessionId: 'ses_abc123',
    messages: [
      { role: 'user', content: 'Hello' }
    ],
  };

  describe('Valid Requests', () => {
    it('should accept valid chat request', () => {
      const result = ChatRequestSchema.safeParse(validRequest);
      expect(result.success).toBe(true);
    });

    it('should accept request with userMeta', () => {
      const request = {
        ...validRequest,
        userMeta: {
          page: '/services',
          utm: { source: 'google', medium: 'cpc' },
        },
      };
      const result = ChatRequestSchema.safeParse(request);
      expect(result.success).toBe(true);
    });

    it('should accept request with device info', () => {
      const request = {
        ...validRequest,
        device: { type: 'mobile', browser: 'Chrome' },
      };
      const result = ChatRequestSchema.safeParse(request);
      expect(result.success).toBe(true);
    });

    it('should accept multiple messages', () => {
      const request = {
        ...validRequest,
        messages: [
          { role: 'user', content: 'Hello' },
          { role: 'assistant', content: 'Hi!' },
          { role: 'user', content: 'Help me' },
        ],
      };
      const result = ChatRequestSchema.safeParse(request);
      expect(result.success).toBe(true);
    });
  });

  describe('Invalid Requests', () => {
    it('should reject missing sessionId', () => {
      const { sessionId, ...request } = validRequest;
      const result = ChatRequestSchema.safeParse(request);
      expect(result.success).toBe(false);
    });

    it('should reject empty messages array', () => {
      const request = { ...validRequest, messages: [] };
      const result = ChatRequestSchema.safeParse(request);
      expect(result.success).toBe(false);
    });

    it('should reject invalid message role', () => {
      const request = {
        ...validRequest,
        messages: [{ role: 'invalid', content: 'Hello' }],
      };
      const result = ChatRequestSchema.safeParse(request);
      expect(result.success).toBe(false);
    });
  });
});

describe('BookingRequestSchema', () => {
  const validBooking = {
    meetingType: 'discovery',
    slotStart: '2024-12-20T14:00:00Z',
    slotEnd: '2024-12-20T14:30:00Z',
    attendee: {
      email: 'test@example.com',
      name: 'John Smith',
    },
  };

  describe('Valid Requests', () => {
    it('should accept valid booking request', () => {
      const result = BookingRequestSchema.safeParse(validBooking);
      expect(result.success).toBe(true);
    });

    it('should accept all meeting types', () => {
      const types = ['emergency_takeover', 'gov_briefing', 'discovery'];
      types.forEach(type => {
        const booking = { ...validBooking, meetingType: type };
        const result = BookingRequestSchema.safeParse(booking);
        expect(result.success).toBe(true);
      });
    });

    it('should accept booking with metadata', () => {
      const booking = {
        ...validBooking,
        metadata: {
          leadId: 'lead_123',
          projectSummary: 'AI project',
        },
      };
      const result = BookingRequestSchema.safeParse(booking);
      expect(result.success).toBe(true);
    });
  });

  describe('Invalid Requests', () => {
    it('should reject invalid meeting type', () => {
      const booking = { ...validBooking, meetingType: 'invalid' };
      const result = BookingRequestSchema.safeParse(booking);
      expect(result.success).toBe(false);
    });

    it('should reject missing attendee email', () => {
      const booking = { ...validBooking, attendee: { name: 'John' } };
      const result = BookingRequestSchema.safeParse(booking);
      expect(result.success).toBe(false);
    });

    it('should reject invalid datetime format', () => {
      const booking = { ...validBooking, slotStart: 'not-a-date' };
      const result = BookingRequestSchema.safeParse(booking);
      expect(result.success).toBe(false);
    });
  });
});

describe('AvailabilityRequestSchema', () => {
  describe('Valid Requests', () => {
    it('should accept minimal request', () => {
      const request = { meetingType: 'discovery' };
      const result = AvailabilityRequestSchema.safeParse(request);
      expect(result.success).toBe(true);
    });

    it('should accept full request', () => {
      const request = {
        meetingType: 'gov_briefing',
        startDate: '2024-12-20T00:00:00Z',
        endDate: '2024-12-27T00:00:00Z',
        timezone: 'America/New_York',
        slotsNeeded: 6,
      };
      const result = AvailabilityRequestSchema.safeParse(request);
      expect(result.success).toBe(true);
    });
  });

  describe('Invalid Requests', () => {
    it('should reject invalid meeting type', () => {
      const request = { meetingType: 'invalid' };
      const result = AvailabilityRequestSchema.safeParse(request);
      expect(result.success).toBe(false);
    });

    it('should reject slotsNeeded > 10', () => {
      const request = { meetingType: 'discovery', slotsNeeded: 20 };
      const result = AvailabilityRequestSchema.safeParse(request);
      expect(result.success).toBe(false);
    });

    it('should reject slotsNeeded < 1', () => {
      const request = { meetingType: 'discovery', slotsNeeded: 0 };
      const result = AvailabilityRequestSchema.safeParse(request);
      expect(result.success).toBe(false);
    });
  });
});
