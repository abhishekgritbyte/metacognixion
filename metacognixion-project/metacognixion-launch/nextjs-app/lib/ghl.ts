// =============================================================================
// FILE: lib/ghl.ts
// GoHighLevel CRM Integration
// =============================================================================

import { LeadSubmission, getGHLTags, LeadType } from '@/types/lead';

// -----------------------------------------------------------------------------
// TYPES
// -----------------------------------------------------------------------------

interface GHLContact {
  id: string;
  email?: string;
  phone?: string;
  firstName?: string;
  lastName?: string;
  name?: string;
  companyName?: string;
  tags?: string[];
  customFields?: Record<string, string>;
}

interface GHLOpportunity {
  id: string;
  name: string;
  pipelineId: string;
  pipelineStageId: string;
  status: string;
  contactId: string;
  monetaryValue?: number;
}

interface GHLApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

// -----------------------------------------------------------------------------
// API CLIENT
// -----------------------------------------------------------------------------

const GHL_API_BASE = 'https://services.leadconnectorhq.com';

async function ghlRequest<T>(
  endpoint: string,
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' = 'GET',
  body?: object
): Promise<GHLApiResponse<T>> {
  const apiKey = process.env.GHL_API_KEY;
  const locationId = process.env.GHL_LOCATION_ID;
  
  if (!apiKey || !locationId) {
    console.error('GHL credentials not configured');
    return { success: false, error: 'GHL not configured' };
  }
  
  try {
    const response = await fetch(`${GHL_API_BASE}${endpoint}`, {
      method,
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'Version': '2021-07-28',
      },
      body: body ? JSON.stringify(body) : undefined,
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error(`GHL API error: ${response.status} - ${errorText}`);
      return { success: false, error: `API error: ${response.status}` };
    }
    
    const data = await response.json();
    return { success: true, data };
  } catch (error) {
    console.error('GHL API request failed:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Request failed' 
    };
  }
}

// -----------------------------------------------------------------------------
// CONTACT OPERATIONS
// -----------------------------------------------------------------------------

export async function findContact(
  email?: string,
  phone?: string
): Promise<GHLContact | null> {
  const locationId = process.env.GHL_LOCATION_ID;
  
  if (email) {
    const result = await ghlRequest<{ contacts: GHLContact[] }>(
      `/contacts/?locationId=${locationId}&email=${encodeURIComponent(email)}`
    );
    if (result.success && result.data?.contacts?.length) {
      return result.data.contacts[0];
    }
  }
  
  if (phone) {
    const result = await ghlRequest<{ contacts: GHLContact[] }>(
      `/contacts/?locationId=${locationId}&phone=${encodeURIComponent(phone)}`
    );
    if (result.success && result.data?.contacts?.length) {
      return result.data.contacts[0];
    }
  }
  
  return null;
}

export async function createContact(lead: LeadSubmission): Promise<GHLContact | null> {
  const locationId = process.env.GHL_LOCATION_ID;
  const tags = getGHLTags(lead);
  
  const contactData = {
    locationId,
    email: lead.email,
    phone: lead.phone,
    firstName: lead.firstName,
    lastName: lead.lastName,
    name: lead.firstName && lead.lastName 
      ? `${lead.firstName} ${lead.lastName}` 
      : lead.firstName || lead.lastName || undefined,
    companyName: lead.company,
    tags,
    source: 'MetaCognixion Website',
    customFields: [
      { key: 'job_title', value: lead.jobTitle || '' },
      { key: 'industry', value: lead.industry || '' },
      { key: 'timeline', value: lead.timeline || '' },
      { key: 'services_interested', value: lead.serviceInterest?.join(', ') || '' },
      { key: 'lead_type', value: lead.leadType },
      { key: 'utm_source', value: lead.utmSource || '' },
      { key: 'utm_medium', value: lead.utmMedium || '' },
      { key: 'utm_campaign', value: lead.utmCampaign || '' },
    ].filter(f => f.value),
  };
  
  const result = await ghlRequest<{ contact: GHLContact }>(
    '/contacts/',
    'POST',
    contactData
  );
  
  if (result.success && result.data?.contact) {
    return result.data.contact;
  }
  
  return null;
}

/**
 * Update an existing contact
 */
export async function updateContact(
  contactId: string,
  updates: Partial<{
    email: string;
    phone: string;
    firstName: string;
    lastName: string;
    companyName: string;
    tags: string[];
  }>
): Promise<boolean> {
  const result = await ghlRequest<{ contact: GHLContact }>(
    `/contacts/${contactId}`,
    'PUT',
    updates
  );
  
  return result.success;
}

/**
 * Add tags to a contact
 */
export async function addContactTags(
  contactId: string,
  tags: string[]
): Promise<boolean> {
  const result = await ghlRequest(
    `/contacts/${contactId}/tags`,
    'POST',
    { tags }
  );
  
  return result.success;
}

/**
 * Upsert contact - create if not exists, update if exists
 */
export async function upsertContact(
  lead: LeadSubmission
): Promise<{ contact: GHLContact | null; isNew: boolean }> {
  // Try to find existing contact
  const existing = await findContact(lead.email, lead.phone);
  
  if (existing) {
    // Update with new tags
    const tags = getGHLTags(lead);
    await addContactTags(existing.id, tags);
    return { contact: existing, isNew: false };
  }
  
  // Create new contact
  const newContact = await createContact(lead);
  return { contact: newContact, isNew: true };
}

// -----------------------------------------------------------------------------
// OPPORTUNITY OPERATIONS
// -----------------------------------------------------------------------------

/**
 * Get pipeline stage ID by lead type
 */
function getStageId(leadType: LeadType): string {
  const stageMap: Record<LeadType, string> = {
    emergency: process.env.GHL_STAGE_EMERGENCY || '',
    government: process.env.GHL_STAGE_GOV_BRIEFING || '',
    standard: process.env.GHL_STAGE_DISCOVERY || '',
  };
  return stageMap[leadType];
}

/**
 * Create an opportunity in the pipeline
 */
export async function createOpportunity(
  contactId: string,
  lead: LeadSubmission,
  additionalData?: {
    meetingScheduled?: string;
    transcriptLink?: string;
  }
): Promise<GHLOpportunity | null> {
  const pipelineId = process.env.GHL_PIPELINE_ID;
  const stageId = getStageId(lead.leadType);
  
  if (!pipelineId || !stageId) {
    console.error('GHL pipeline not configured');
    return null;
  }
  
  // Build opportunity name
  const companyName = lead.company || 'Unknown Company';
  const serviceLabel = lead.serviceInterest?.[0]?.replace(/_/g, ' ') || 'General';
  const opportunityName = `${companyName} - ${serviceLabel}`;
  
  // Calculate monetary value estimate
  let monetaryValue = 0;
  if (lead.budgetMin && lead.budgetMax) {
    monetaryValue = Math.round((lead.budgetMin + lead.budgetMax) / 2);
  } else if (lead.budgetMin) {
    monetaryValue = lead.budgetMin;
  } else if (lead.budgetMax) {
    monetaryValue = lead.budgetMax;
  }
  
  const opportunityData = {
    pipelineId,
    pipelineStageId: stageId,
    name: opportunityName,
    status: 'open',
    contactId,
    monetaryValue,
    source: 'MetaCognixion Website - Atlas',
  };
  
  const result = await ghlRequest<{ opportunity: GHLOpportunity }>(
    '/opportunities/',
    'POST',
    opportunityData
  );
  
  if (result.success && result.data?.opportunity) {
    // Add internal note with details
    await addOpportunityNote(
      result.data.opportunity.id,
      lead,
      additionalData
    );
    
    return result.data.opportunity;
  }
  
  return null;
}

/**
 * Add a note to an opportunity
 */
async function addOpportunityNote(
  opportunityId: string,
  lead: LeadSubmission,
  additionalData?: {
    meetingScheduled?: string;
    transcriptLink?: string;
  }
): Promise<boolean> {
  const noteContent = buildOpportunityNote(lead, additionalData);
  
  const result = await ghlRequest(
    `/opportunities/${opportunityId}/notes`,
    'POST',
    { body: noteContent }
  );
  
  return result.success;
}

/**
 * Build formatted note content
 */
function buildOpportunityNote(
  lead: LeadSubmission,
  additionalData?: {
    meetingScheduled?: string;
    transcriptLink?: string;
  }
): string {
  const lines: string[] = [
    '═══════════════════════════════════════',
    '  ATLAS AI INTAKE SUMMARY',
    '═══════════════════════════════════════',
    '',
    `📋 LEAD TYPE: ${lead.leadType.toUpperCase()}`,
    `📅 TIMELINE: ${lead.timeline || 'Not specified'}`,
    '',
    '─── PROJECT SUMMARY ───',
    lead.projectSummary || 'No summary provided',
    '',
    '─── SERVICES OF INTEREST ───',
    (lead.serviceInterest || []).map(s => `• ${s.replace(/_/g, ' ')}`).join('\n'),
    '',
  ];
  
  if (lead.budgetMin || lead.budgetMax) {
    lines.push('─── BUDGET RANGE ───');
    if (lead.budgetMin && lead.budgetMax) {
      lines.push(`$${lead.budgetMin.toLocaleString()} - $${lead.budgetMax.toLocaleString()}`);
    } else if (lead.budgetMin) {
      lines.push(`Min: $${lead.budgetMin.toLocaleString()}`);
    } else if (lead.budgetMax) {
      lines.push(`Max: $${lead.budgetMax.toLocaleString()}`);
    }
    lines.push('');
  }
  
  if (additionalData?.meetingScheduled) {
    lines.push('─── MEETING SCHEDULED ───');
    lines.push(additionalData.meetingScheduled);
    lines.push('');
  }
  
  if (additionalData?.transcriptLink) {
    lines.push('─── CONVERSATION TRANSCRIPT ───');
    lines.push(additionalData.transcriptLink);
    lines.push('');
  }
  
  lines.push('─── SOURCE ───');
  lines.push(`Source: ${lead.utmSource || 'Direct'}`);
  lines.push(`Medium: ${lead.utmMedium || 'N/A'}`);
  lines.push(`Campaign: ${lead.utmCampaign || 'N/A'}`);
  lines.push(`Landing Page: ${lead.landingPage || 'N/A'}`);
  lines.push('');
  lines.push('═══════════════════════════════════════');
  lines.push('  Generated by MetaCognixion Atlas');
  lines.push('═══════════════════════════════════════');
  
  return lines.join('\n');
}

// -----------------------------------------------------------------------------
// WORKFLOW TRIGGERS
// -----------------------------------------------------------------------------

/**
 * Trigger a GHL workflow by ID
 */
export async function triggerWorkflow(
  contactId: string,
  workflowId: string
): Promise<boolean> {
  const result = await ghlRequest(
    `/contacts/${contactId}/workflow/${workflowId}`,
    'POST'
  );
  
  return result.success;
}

// -----------------------------------------------------------------------------
// FULL LEAD PROCESSING
// -----------------------------------------------------------------------------

export interface GHLProcessResult {
  success: boolean;
  contactId?: string;
  opportunityId?: string;
  isNewContact?: boolean;
  error?: string;
}

/**
 * Full lead processing - upsert contact, create opportunity, add notes
 */
export async function processLeadToGHL(
  lead: LeadSubmission,
  additionalData?: {
    meetingScheduled?: string;
    transcriptLink?: string;
  }
): Promise<GHLProcessResult> {
  try {
    // 1. Upsert contact
    const { contact, isNew } = await upsertContact(lead);
    
    if (!contact) {
      return { success: false, error: 'Failed to create/find contact' };
    }
    
    // 2. Create opportunity
    const opportunity = await createOpportunity(
      contact.id,
      lead,
      additionalData
    );
    
    if (!opportunity) {
      return {
        success: true,
        contactId: contact.id,
        isNewContact: isNew,
        error: 'Contact created but opportunity creation failed',
      };
    }
    
    return {
      success: true,
      contactId: contact.id,
      opportunityId: opportunity.id,
      isNewContact: isNew,
    };
  } catch (error) {
    console.error('GHL processing failed:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Processing failed',
    };
  }
}
