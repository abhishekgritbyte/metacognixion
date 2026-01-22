// =============================================================================
// FILE: app/api/chat/route.ts
// Atlas AI Agent - Text Chat Endpoint
// =============================================================================

import { NextRequest, NextResponse } from 'next/server';
import { ChatRequestSchema, ChatResponse, Message, detectLeadType, getQuickRepliesForPhase, ConversationPhase } from '@/types/chat';
import { AtlasExtractedData, LeadType } from '@/types/lead';
import { callLLM, chatMessagesToLLM, extractJSON } from '@/lib/llm';
import { buildConversationPrompt } from '@/lib/atlas-prompts';
import { rateLimit, getClientIdentifier, rateLimitHeaders } from '@/lib/rate-limit';
import { extractQuickReplies, isAllowedOrigin, handleApiError } from '@/lib/utils';
import prisma from '@/lib/db';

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

// -----------------------------------------------------------------------------
// OPTIONS HANDLER (CORS Preflight)
// -----------------------------------------------------------------------------

export async function OPTIONS(request: NextRequest) {
  const origin = request.headers.get('origin');
  return new NextResponse(null, {
    status: 204,
    headers: corsHeaders(origin),
  });
}

// -----------------------------------------------------------------------------
// CONVERSATION STATE MANAGEMENT
// -----------------------------------------------------------------------------

interface ConversationContext {
  phase: ConversationPhase;
  leadType: LeadType | null;
  extractedData: Partial<AtlasExtractedData>;
  collectedFields: string[];
  missingFields: string[];
}

function analyzeConversation(messages: Message[]): ConversationContext {
  const leadType = detectLeadType(messages);
  const userMessages = messages.filter((m) => m.role === 'user');
  const messageCount = userMessages.length;
  
  let phase: ConversationPhase = 'greeting';
  const collectedFields: string[] = [];
  const missingFields: string[] = [];
  
  if (messageCount === 0) {
    phase = 'greeting';
  } else if (messageCount === 1) {
    phase = 'needs_assessment';
  } else if (messageCount <= 3) {
    phase = 'lead_classification';
  } else if (messageCount <= 5) {
    phase = 'contact_collection';
  } else if (messageCount <= 7) {
    phase = 'project_details';
  } else {
    phase = 'booking_offer';
  }
  
  const allContent = userMessages.map((m) => m.content).join(' ');
  
  const emailMatch = allContent.match(/[\w.-]+@[\w.-]+\.\w+/);
  if (emailMatch) {
    collectedFields.push('contact.email');
  } else {
    missingFields.push('contact.email');
  }
  
  const phoneMatch = allContent.match(/\+?[\d\s\-().]{10,}/);
  if (phoneMatch) {
    collectedFields.push('contact.phone');
  } else if (leadType === 'emergency') {
    missingFields.push('contact.phone');
  }
  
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
  };
}

// -----------------------------------------------------------------------------
// MAIN POST HANDLER
// -----------------------------------------------------------------------------

export async function POST(request: NextRequest) {
  const origin = request.headers.get('origin');
  
  try {
    const clientId = getClientIdentifier(request);
    const rateLimitResult = await rateLimit(clientId, 'chat');
    
    if (!rateLimitResult.success) {
      return NextResponse.json(
        { error: 'Rate limit exceeded. Please wait a moment.' },
        { status: 429, headers: { ...corsHeaders(origin), ...rateLimitHeaders(rateLimitResult) } }
      );
    }
    
    const body = await request.json();
    const parseResult = ChatRequestSchema.safeParse(body);
    
    if (!parseResult.success) {
      return NextResponse.json(
        { error: 'Invalid request', details: parseResult.error.flatten() },
        { status: 400, headers: corsHeaders(origin) }
      );
    }
    
    const { sessionId, messages, userMeta, device } = parseResult.data;
    const context = analyzeConversation(messages);
    
    const systemPrompt = buildConversationPrompt(
      context.phase,
      context.leadType,
      context.extractedData as Record<string, unknown>,
      context.missingFields
    );
    
    const llmMessages = chatMessagesToLLM(messages, systemPrompt);
    const llmResponse = await callLLM(llmMessages, { temperature: 0.7, maxTokens: 1024 });
    
    const { text: replyText, quickReplies: parsedQR } = extractQuickReplies(llmResponse.content);
    const extractedJson = extractJSON<AtlasExtractedData>(llmResponse.content);
    
    let recommendedNextStep: ChatResponse['recommendedNextStep'] = 'continue_conversation';
    
    if (extractedJson?.readyForSubmission) {
      recommendedNextStep = 'submit_lead';
    } else if (context.phase === 'booking_offer') {
      recommendedNextStep = 'show_availability';
    } else if (context.missingFields.includes('contact.email')) {
      recommendedNextStep = 'collect_contact';
    }
    
    const quickReplies = parsedQR.length > 0 ? parsedQR : getQuickRepliesForPhase(context.phase);
    
    await prisma.conversation.upsert({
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
    });
    
    const response: ChatResponse = {
      reply: replyText,
      quickReplies: quickReplies.length > 0 ? quickReplies : undefined,
      partialJson: extractedJson || context.extractedData,
      recommendedNextStep,
      conversationComplete: extractedJson?.readyForSubmission,
    };
    
    return NextResponse.json(response, {
      headers: { ...corsHeaders(origin), ...rateLimitHeaders(rateLimitResult) },
    });
    
  } catch (error) {
    console.error('Chat API error:', error);
    const { message, statusCode } = handleApiError(error);
    return NextResponse.json({ error: message }, { status: statusCode, headers: corsHeaders(origin) });
  }
}
