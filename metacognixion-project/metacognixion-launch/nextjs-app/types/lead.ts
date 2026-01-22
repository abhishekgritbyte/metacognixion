// =============================================================================
// FILE: types/lead.ts
// Lead Types and Zod Validation Schemas
// =============================================================================

import { z } from 'zod';

// -----------------------------------------------------------------------------
// ENUMS
// -----------------------------------------------------------------------------

export const LeadTypeEnum = z.enum(['emergency', 'government', 'standard']);
export type LeadType = z.infer<typeof LeadTypeEnum>;

export const ServiceTypeEnum = z.enum([
  'ai_development',
  'blockchain',
  'xr_simulation',
  'lms_xr',
  'saas_platform',
  'takeover',
  'custom_software',
]);
export type ServiceType = z.infer<typeof ServiceTypeEnum>;

export const IndustryEnum = z.enum([
  'government',
  'education',
  'enterprise',
  'retail',
  'healthcare',
  'finance',
  'other',
]);
export type Industry = z.infer<typeof IndustryEnum>;

export const TimelineEnum = z.enum([
  'immediate',  // 72 hours
  'urgent',     // 7 days
  'standard',   // 14 days
  'flexible',   // 30 days
  'planning',   // 60+ days
]);
export type Timeline = z.infer<typeof TimelineEnum>;

export const MeetingTypeEnum = z.enum([
  'emergency_takeover',
  'gov_briefing',
  'discovery',
]);
export type MeetingType = z.infer<typeof MeetingTypeEnum>;

// -----------------------------------------------------------------------------
// LEAD SUBMISSION SCHEMA
// -----------------------------------------------------------------------------

export const LeadSubmissionSchema = z.object({
  // Session tracking
  sessionId: z.string().min(1, 'Session ID required'),
  
  // Lead classification
  leadType: LeadTypeEnum,
  
  // Contact information (at least email or phone required)
  firstName: z.string().min(1).max(100).optional(),
  lastName: z.string().min(1).max(100).optional(),
  email: z.string().email('Invalid email format').optional(),
  phone: z.string().regex(/^\+?[1-9]\d{1,14}$/, 'Invalid phone format').optional(),
  company: z.string().max(200).optional(),
  jobTitle: z.string().max(100).optional(),
  
  // Project details
  industry: IndustryEnum.optional(),
  serviceInterest: z.array(ServiceTypeEnum).min(1, 'Select at least one service'),
  timeline: TimelineEnum,
  budgetMin: z.number().int().min(0).optional(),
  budgetMax: z.number().int().min(0).optional(),
  projectSummary: z.string().max(5000).optional(),
  techStack: z.array(z.string()).optional(),
  identifiedRisks: z.array(z.string()).optional(),
  
  // Booking (optional)
  booking: z.object({
    meetingType: MeetingTypeEnum,
    slotStart: z.string().datetime(),
    slotEnd: z.string().datetime(),
  }).optional(),
  
  // UTM & tracking
  utmSource: z.string().max(100).optional(),
  utmMedium: z.string().max(100).optional(),
  utmCampaign: z.string().max(100).optional(),
  referrer: z.string().url().optional().or(z.literal('')),
  landingPage: z.string().max(500).optional(),
  
  // Consent
  consentMarketing: z.boolean().default(false),
  consentDataUse: z.boolean().refine((val) => val === true, {
    message: 'Data use consent is required',
  }),
  
}).refine((data) => data.email || data.phone, {
  message: 'Either email or phone is required',
  path: ['email'],
});

export type LeadSubmission = z.infer<typeof LeadSubmissionSchema>;

// -----------------------------------------------------------------------------
// LEAD RESPONSE SCHEMA
// -----------------------------------------------------------------------------

export const LeadResponseSchema = z.object({
  success: z.boolean(),
  leadId: z.string().optional(),
  booking: z.object({
    eventId: z.string(),
    meetLink: z.string().url().optional(),
    startTime: z.string().datetime(),
    endTime: z.string().datetime(),
  }).optional(),
  nextSteps: z.array(z.string()),
  error: z.string().optional(),
});

export type LeadResponse = z.infer<typeof LeadResponseSchema>;

// -----------------------------------------------------------------------------
// ATLAS EXTRACTED DATA SCHEMA
// -----------------------------------------------------------------------------

export const AtlasExtractedDataSchema = z.object({
  leadType: LeadTypeEnum,
  confidence: z.number().min(0).max(1),
  
  contact: z.object({
    name: z.string().optional(),
    email: z.string().email().optional(),
    phone: z.string().optional(),
    company: z.string().optional(),
    role: z.string().optional(),
  }),
  
  project: z.object({
    summary: z.string(),
    services: z.array(ServiceTypeEnum),
    industry: IndustryEnum.optional(),
    timeline: TimelineEnum,
    budgetRange: z.object({
      min: z.number().optional(),
      max: z.number().optional(),
      currency: z.string().default('USD'),
    }).optional(),
    techStack: z.array(z.string()).optional(),
    risks: z.array(z.string()).optional(),
  }),
  
  routing: z.object({
    priority: z.number().int().min(1).max(10),
    recommendedMeetingType: MeetingTypeEnum,
    urgencyIndicators: z.array(z.string()),
    qualificationScore: z.number().min(0).max(100),
  }),
  
  readyForSubmission: z.boolean(),
  missingFields: z.array(z.string()),
});

export type AtlasExtractedData = z.infer<typeof AtlasExtractedDataSchema>;

// -----------------------------------------------------------------------------
// GHL TAG MAPPING
// -----------------------------------------------------------------------------

export const GHL_TAGS = {
  leadType: {
    emergency: 'lead_type:emergency',
    government: 'lead_type:government',
    standard: 'lead_type:standard',
  },
  service: {
    ai_development: 'service:ai',
    blockchain: 'service:blockchain',
    xr_simulation: 'service:xr',
    lms_xr: 'service:lms',
    saas_platform: 'service:saas',
    takeover: 'service:takeover',
    custom_software: 'service:software',
  },
  timeline: {
    immediate: 'timeline:72h',
    urgent: 'timeline:7d',
    standard: 'timeline:14d',
    flexible: 'timeline:30d',
    planning: 'timeline:60d+',
  },
  source: 'source:webflow',
} as const;

// -----------------------------------------------------------------------------
// HELPER FUNCTIONS
// -----------------------------------------------------------------------------

export function getGHLTags(lead: LeadSubmission): string[] {
  const tags: string[] = [GHL_TAGS.source];
  
  // Lead type tag
  tags.push(GHL_TAGS.leadType[lead.leadType]);
  
  // Service tags
  lead.serviceInterest.forEach((service) => {
    if (GHL_TAGS.service[service]) {
      tags.push(GHL_TAGS.service[service]);
    }
  });
  
  // Timeline tag
  if (lead.timeline && GHL_TAGS.timeline[lead.timeline]) {
    tags.push(GHL_TAGS.timeline[lead.timeline]);
  }
  
  return tags;
}

export function getGHLStage(leadType: LeadType): string {
  const stageMap: Record<LeadType, string> = {
    emergency: process.env.GHL_STAGE_EMERGENCY || 'Emergency Intake',
    government: process.env.GHL_STAGE_GOV_BRIEFING || 'Gov Briefing Scheduled',
    standard: process.env.GHL_STAGE_DISCOVERY || 'Discovery Scheduled',
  };
  return stageMap[leadType];
}

export function calculatePriority(lead: Partial<LeadSubmission>): number {
  let priority = 5; // Default medium priority
  
  // Emergency = highest priority
  if (lead.leadType === 'emergency') {
    priority = 1;
  }
  // Government = high priority
  else if (lead.leadType === 'government') {
    priority = 2;
  }
  // Urgent timeline
  else if (lead.timeline === 'immediate' || lead.timeline === 'urgent') {
    priority = 3;
  }
  
  // Adjust for budget (higher budget = higher priority)
  if (lead.budgetMin && lead.budgetMin >= 100000) {
    priority = Math.max(1, priority - 1);
  }
  
  return priority;
}
