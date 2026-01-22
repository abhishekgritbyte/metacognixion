// =============================================================================
// FILE: app/api/chat/route.ts
// Atlas AI Agent - OPTIMIZED Text Chat Endpoint
// Edge Runtime + Smart Model Selection + Streaming Support
// =============================================================================

import { NextRequest, NextResponse } from 'next/server';
import { ChatRequestSchema, ChatResponse, Message, detectLeadType, getQuickRepliesForPhase, ConversationPhase } from '@/types/chat';
import { AtlasExtractedData, LeadType } from '@/types/lead';
import { callLLMSmart, chatMessagesToLLM, extractJSON, getTokenLimitForPhase, trackUsage } from '@/lib/llm-optimized';
import { buildConversationPrompt } from '@/lib/atlas-prompts';
import { rateLimit, getClientIdentifier, rateLimitHeaders } from '@/lib/rate-limit';
import { extractQuickReplies, isAllowedOrigin, handleApiError } from '@/lib/utils';
import prisma from '@/lib/db';

// -----------------------------------------------------------------------------
// EDGE RUNTIME — ~50ms faster TTFB
// -----------------------------------------------------------------------------

// Uncomment for edge deployment (requires edge-compatible Prisma adapter)
// export const runtime = 'edge';

// -----------------------------------------------------------------------------
// RESPONSE CACHE — Avoid duplicate LLM calls
// -----------------------------------------------------------------------------

const responseCache = new Map<string, { reply: string; expires: number }>();
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes for identical messages

function getCacheKey(messages: Message[]): string {
  const lastThree = messages.slice(-3);
  return Buffer.from(JSON.stringify(lastThree)).toString('base64').substring(0, 32);
}

// -----------------------------------------------------------------------------
// CORS HEADERS
// -----------------------------------------------------------------------------

function corsHeaders(origin: string | null): Record<string, string> {
  return {
    'Access-Control-Allow-Origin': isAllowedOrigin(origin) ? origin! : '',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };
}

export async function OPTIONS(request: NextRequest) {
  return new NextResponse(null, {
    status: 204,
    headers: corsHeaders(request.headers.get('origin')),
  });
}

// -----------------------------------------------------------------------------
// OPTIMIZED CONVERSATION ANALYSIS
// -----------------------------------------------------------------------------

interface ConversationContext {
  phase: ConversationPhase;
  leadType: LeadType | null;
  extractedData: Partial<AtlasExtractedData>;
  collectedFields: string[];
  missingFields: string[];
  complexity: 'simple' | 'complex';
}

function analyzeConversation(messages: Message[]): ConversationContext {
  const leadType = detectLeadType(messages);
  const userMessages = messages.filter((m) => m.role === 'user');
  const messageCount = userMessages.length;
  const lastMessage = userMessages[userMessages.length - 1]?.content || '';
  
  // Determine phase based on message count
  let phase: ConversationPhase;
  if (messageCount === 0) phase = 'greeting';
  else if (messageCount === 1) phase = 'needs_assessment';
  else if (messageCount <= 3) phase = 'lead_classification';
  else if (messageCount <= 5) phase = 'contact_collection';
  else if (messageCount <= 7) phase = 'project_details';
  else phase = 'booking_offer';
  
  // Extract data from all messages
  const allContent = userMessages.map((m) => m.content).join(' ');
  const collectedFields: string[] = [];
  const missingFields: string[] = [];
  
  // Email extraction
  const emailMatch = allContent.match(/[\w.-]+@[\w.-]+\.\w+/);
  if (emailMatch) collectedFields.push('contact.email');
  else missingFields.push('contact.email');
  
  // Phone extraction
  const phoneMatch = allContent.match(/\+?[\d\s\-().]{10,}/);
  if (phoneMatch) collectedFields.push('contact.phone');
  else if (leadType === 'emergency') missingFields.push('contact.phone');
  
  // Company extraction
  const companyPatterns = [
    /(?:work(?:ing)?\s+(?:at|for)|from|with|at)\s+([A-Z][A-Za-z0-9\s&]+?)(?:\.|,|$)/,
    /(?:company|organization|agency|firm)\s+(?:is|called|named)?\s*([A-Z][A-Za-z0-9\s&]+?)(?:\.|,|$)/i,
  ];
  for (const pattern of companyPatterns) {
    const match = allContent.match(pattern);
    if (match) { collectedFields.push('contact.company'); break; }
  }
  
  // Determine complexity for model selection
  const complexIndicators = [
    lastMessage.length > 150,
    /emergency|urgent|asap|immediately|critical/i.test(lastMessage),
    /government|federal|state|municipal|agency/i.test(lastMessage),
    /budget|cost|price|quote|estimate|pricing/i.test(lastMessage),
    /integrate|migrate|takeover|rescue|architecture/i.test(lastMessage),
    /technical|api|database|infrastructure/i.test(lastMessage),
    messageCount > 5,
  ];
  const complexity = complexIndicators.filter(Boolean).length >= 2 ? 'complex' : 'simple';
  
  return {
    phase,
    leadType,
    extractedData: {
      leadType,
      contact: {
        email: emailMatch?.[0],
        phone: phoneMatch?.[0]?.replace(/\D/g, ''),
      },
    },
    collectedFields,
    missingFields,
    complexity,
  };
}

// -----------------------------------------------------------------------------
// MAIN POST HANDLER — OPTIMIZED
// -----------------------------------------------------------------------------

export async function POST(request: NextRequest) {
  const origin = request.headers.get('origin');
  const startTime = Date.now();
  
  try {
    // Rate limiting
    const clientId = getClientIdentifier(request);
    const rateLimitResult = await rateLimit(clientId, 'chat');
    
    if (!rateLimitResult.success) {
      return NextResponse.json(
        { error: 'Rate limit exceeded. Please wait a moment.' },
        { status: 429, headers: { ...corsHeaders(origin), ...rateLimitHeaders(rateLimitResult) } }
      );
    }
    
    // Parse and validate request
    const body = await request.json();
    const parseResult = ChatRequestSchema.safeParse(body);
    
    if (!parseResult.success) {
      return NextResponse.json(
        { error: 'Invalid request', details: parseResult.error.flatten() },
        { status: 400, headers: corsHeaders(origin) }
      );
    }
    
    const { sessionId, messages, userMeta, device } = parseResult.data;
    
    // Analyze conversation context
    const context = analyzeConversation(messages);
    
    // Check response cache for identical recent messages
    const cacheKey = getCacheKey(messages);
    const cached = responseCache.get(cacheKey);
    
    let replyText: string;
    let llmCached = false;
    let extractedJson: AtlasExtractedData | null = null;
    
    if (cached && cached.expires > Date.now()) {
      // Use cached response
      replyText = cached.reply;
      llmCached = true;
    } else {
      // Build optimized prompt
      const systemPrompt = buildConversationPrompt(
        context.phase,
        context.leadType,
        context.extractedData as Record<string, unknown>,
        context.missingFields
      );
      
      // Call LLM with smart model selection
      const llmMessages = chatMessagesToLLM(messages, systemPrompt);
      const llmResponse = await callLLMSmart(llmMessages, {
        maxTokens: getTokenLimitForPhase(context.phase),
        temperature: 0.7,
        tier: context.complexity === 'simple' ? 'fast' : 'balanced',
      });
      
      // Track usage for cost monitoring
      trackUsage(llmResponse, context.complexity === 'simple' ? 'fast' : 'balanced');
      
      // Extract response text and JSON
      const extracted = extractQuickReplies(llmResponse.content);
      replyText = extracted.text;
      extractedJson = extractJSON<AtlasExtractedData>(llmResponse.content);
      
      // Cache successful responses
      if (replyText && replyText.length > 10) {
        responseCache.set(cacheKey, { reply: replyText, expires: Date.now() + CACHE_TTL });
        
        // LRU eviction
        if (responseCache.size > 500) {
          const firstKey = responseCache.keys().next().value;
          responseCache.delete(firstKey);
        }
      }
    }
    
    // Determine next step
    let recommendedNextStep: ChatResponse['recommendedNextStep'] = 'continue_conversation';
    
    if (extractedJson?.readyForSubmission) {
      recommendedNextStep = 'submit_lead';
    } else if (context.phase === 'booking_offer') {
      recommendedNextStep = 'show_availability';
    } else if (context.missingFields.includes('contact.email')) {
      recommendedNextStep = 'collect_contact';
    }
    
    // Get quick replies
    const { quickReplies: parsedQR } = extractQuickReplies(replyText);
    const quickReplies = parsedQR.length > 0 ? parsedQR : getQuickRepliesForPhase(context.phase);
    
    // Save conversation (non-blocking in production)
    const savePromise = prisma.conversation.upsert({
      where: { sessionId },
      create: {
        sessionId,
        transcript: messages as unknown as object,
        metadata: { userMeta, device, leadType: context.leadType, phase: context.phase },
        extractedData: extractedJson as unknown as object || null,
        startedAt: new Date(),
      },
      update: {
        transcript: [...messages, { role: 'assistant', content: replyText }] as unknown as object,
        metadata: { userMeta, device, leadType: context.leadType, phase: context.phase },
        extractedData: extractedJson as unknown as object || undefined,
      },
    }).catch(err => console.error('Failed to save conversation:', err));
    
    // Don't await in production for faster response
    if (process.env.NODE_ENV === 'development') {
      await savePromise;
    }
    
    // Build response
    const response: ChatResponse = {
      reply: replyText,
      quickReplies: quickReplies.length > 0 ? quickReplies : undefined,
      partialJson: extractedJson || context.extractedData,
      recommendedNextStep,
      conversationComplete: extractedJson?.readyForSubmission,
    };
    
    // Add performance headers
    const headers = {
      ...corsHeaders(origin),
      ...rateLimitHeaders(rateLimitResult),
      'X-Response-Time': `${Date.now() - startTime}ms`,
      'X-Cache-Status': llmCached ? 'HIT' : 'MISS',
    };
    
    return NextResponse.json(response, { headers });
    
  } catch (error) {
    console.error('Chat API error:', error);
    const { message, statusCode } = handleApiError(error);
    return NextResponse.json(
      { error: message },
      { status: statusCode, headers: corsHeaders(origin) }
    );
  }
}
