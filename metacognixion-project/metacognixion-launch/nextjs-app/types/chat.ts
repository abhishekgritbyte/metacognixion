// =============================================================================
// FILE: types/chat.ts
// Chat Types and Schemas for Atlas AI Agent
// =============================================================================

import { z } from 'zod';
import { AtlasExtractedDataSchema, LeadTypeEnum, MeetingTypeEnum } from './lead';

// -----------------------------------------------------------------------------
// MESSAGE TYPES
// -----------------------------------------------------------------------------

export const MessageRoleEnum = z.enum(['user', 'assistant', 'system']);
export type MessageRole = z.infer<typeof MessageRoleEnum>;

export const MessageSchema = z.object({
  role: MessageRoleEnum,
  content: z.string(),
  timestamp: z.string().datetime().optional(),
});
export type Message = z.infer<typeof MessageSchema>;

// -----------------------------------------------------------------------------
// CHAT REQUEST SCHEMA
// -----------------------------------------------------------------------------

export const ChatRequestSchema = z.object({
  sessionId: z.string().min(1, 'Session ID required'),
  messages: z.array(MessageSchema).min(1, 'At least one message required'),
  userMeta: z.object({
    page: z.string().optional(),
    utm: z.object({
      source: z.string().optional(),
      medium: z.string().optional(),
      campaign: z.string().optional(),
    }).optional(),
    ref: z.string().optional(),
  }).optional(),
  device: z.object({
    type: z.enum(['desktop', 'tablet', 'mobile']).optional(),
    browser: z.string().optional(),
    os: z.string().optional(),
  }).optional(),
});
export type ChatRequest = z.infer<typeof ChatRequestSchema>;

// -----------------------------------------------------------------------------
// QUICK REPLY TYPES
// -----------------------------------------------------------------------------

export const QuickReplySchema = z.object({
  id: z.string(),
  label: z.string(),
  value: z.string(),
  icon: z.string().optional(),
});
export type QuickReply = z.infer<typeof QuickReplySchema>;

// -----------------------------------------------------------------------------
// CHAT RESPONSE SCHEMA
// -----------------------------------------------------------------------------

export const NextStepEnum = z.enum([
  'continue_conversation',
  'collect_contact',
  'show_services',
  'show_availability',
  'book_meeting',
  'submit_lead',
  'transfer_human',
  'end_conversation',
]);
export type NextStep = z.infer<typeof NextStepEnum>;

export const ChatResponseSchema = z.object({
  reply: z.string(),
  quickReplies: z.array(QuickReplySchema).optional(),
  partialJson: AtlasExtractedDataSchema.partial().optional(),
  recommendedNextStep: NextStepEnum,
  
  // Optional data for next steps
  availableSlots: z.array(z.object({
    start: z.string().datetime(),
    end: z.string().datetime(),
    meetingType: MeetingTypeEnum,
  })).optional(),
  
  // Flags
  requiresHumanReview: z.boolean().optional(),
  conversationComplete: z.boolean().optional(),
});
export type ChatResponse = z.infer<typeof ChatResponseSchema>;

// -----------------------------------------------------------------------------
// CONVERSATION STATE
// -----------------------------------------------------------------------------

export interface ConversationState {
  sessionId: string;
  messages: Message[];
  extractedData: Partial<z.infer<typeof AtlasExtractedDataSchema>>;
  currentPhase: ConversationPhase;
  leadType: z.infer<typeof LeadTypeEnum> | null;
  collectedFields: string[];
  missingRequiredFields: string[];
  turnCount: number;
  startedAt: Date;
}

export type ConversationPhase =
  | 'greeting'
  | 'needs_assessment'
  | 'lead_classification'
  | 'contact_collection'
  | 'project_details'
  | 'booking_offer'
  | 'booking_confirmation'
  | 'submission'
  | 'completed';

// -----------------------------------------------------------------------------
// ATLAS ROUTING LOGIC
// -----------------------------------------------------------------------------

export const REQUIRED_FIELDS_BY_LEAD_TYPE: Record<string, string[]> = {
  emergency: [
    'contact.email',
    'contact.phone', // Required for emergency
    'project.summary',
    'project.services',
  ],
  government: [
    'contact.name',
    'contact.email',
    'contact.company',
    'contact.role',
    'project.summary',
    'project.services',
    'project.industry',
  ],
  standard: [
    'contact.email',
    'project.summary',
    'project.services',
    'project.timeline',
  ],
};

export const EMERGENCY_INDICATORS = [
  'urgent',
  'emergency',
  'asap',
  'immediately',
  'crisis',
  'down',
  'broken',
  'failed',
  'deadline',
  'tomorrow',
  'today',
  'critical',
  'production down',
  'outage',
];

export const GOVERNMENT_INDICATORS = [
  'government',
  'federal',
  'state',
  'county',
  'city',
  'municipal',
  'agency',
  'department',
  'rfp',
  'rfq',
  'procurement',
  'public sector',
  'contracting',
  'compliance',
  'clearance',
];

// -----------------------------------------------------------------------------
// HELPER FUNCTIONS
// -----------------------------------------------------------------------------

export function detectLeadType(messages: Message[]): z.infer<typeof LeadTypeEnum> {
  const allContent = messages
    .filter((m) => m.role === 'user')
    .map((m) => m.content.toLowerCase())
    .join(' ');
  
  // Check for emergency indicators first (highest priority)
  const hasEmergency = EMERGENCY_INDICATORS.some((indicator) =>
    allContent.includes(indicator)
  );
  if (hasEmergency) {
    return 'emergency';
  }
  
  // Check for government indicators
  const hasGovernment = GOVERNMENT_INDICATORS.some((indicator) =>
    allContent.includes(indicator)
  );
  if (hasGovernment) {
    return 'government';
  }
  
  return 'standard';
}

export function getQuickRepliesForPhase(phase: ConversationPhase): QuickReply[] {
  const quickRepliesMap: Record<ConversationPhase, QuickReply[]> = {
    greeting: [
      { id: 'emergency', label: '🚨 Emergency Takeover', value: 'I have an urgent project emergency' },
      { id: 'new_project', label: '🚀 New Project', value: 'I want to discuss a new project' },
      { id: 'government', label: '🏛️ Government/Public', value: 'I represent a government agency' },
    ],
    needs_assessment: [
      { id: 'ai', label: '🤖 AI Development', value: 'AI and machine learning solutions' },
      { id: 'blockchain', label: '⛓️ Blockchain', value: 'Blockchain and Web3 development' },
      { id: 'xr', label: '🎮 XR/Simulation', value: 'Extended reality and simulation' },
      { id: 'saas', label: '☁️ SaaS Platform', value: 'Custom SaaS development' },
    ],
    lead_classification: [],
    contact_collection: [],
    project_details: [
      { id: 'timeline_72h', label: '⚡ 72 Hours', value: 'Within 72 hours' },
      { id: 'timeline_7d', label: '📅 1 Week', value: 'Within a week' },
      { id: 'timeline_14d', label: '📆 2 Weeks', value: 'Within 2 weeks' },
      { id: 'timeline_30d', label: '🗓️ 1 Month', value: 'Within a month' },
    ],
    booking_offer: [
      { id: 'book_yes', label: '✅ Yes, book a call', value: 'Yes, I want to schedule a call' },
      { id: 'book_later', label: '⏰ Maybe later', value: 'Not right now, just submit my info' },
    ],
    booking_confirmation: [],
    submission: [],
    completed: [
      { id: 'more_questions', label: '❓ More questions', value: 'I have more questions' },
      { id: 'done', label: '✅ All set', value: 'All done, thank you!' },
    ],
  };
  
  return quickRepliesMap[phase] || [];
}
