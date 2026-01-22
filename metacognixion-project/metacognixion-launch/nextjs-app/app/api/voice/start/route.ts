// =============================================================================
// FILE: app/api/voice/start/route.ts
// Voice Session Initialization (Provider-Agnostic Stubs)
// =============================================================================

import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { nanoid } from 'nanoid';
import { isAllowedOrigin, handleApiError } from '@/lib/utils';

const VoiceStartRequestSchema = z.object({
  sessionId: z.string().optional(),
  leadType: z.enum(['emergency', 'government', 'standard']).optional(),
  provider: z.enum(['twilio', 'vapi', 'elevenlabs']).optional(),
  metadata: z.object({ page: z.string().optional(), utmSource: z.string().optional() }).optional(),
});

interface VoiceSession {
  sessionId: string;
  voiceSessionId: string;
  provider: string;
  status: 'initialized' | 'connected' | 'ended';
  createdAt: string;
  config: { voiceId: string; language: string; speakingRate: number };
  scripts: { greeting: string; fallback: string; transferPrompt: string };
  webhooks?: { onStart?: string; onEnd?: string; onTranscript?: string };
}

const VOICE_SCRIPTS = {
  emergency: {
    greeting: `This is Atlas from MetaCognixion's emergency response team. I understand you have an urgent situation. Let me get you connected with our Development On The Go team right away. Can you briefly describe the emergency?`,
    fallback: `I apologize, I didn't catch that. Could you please repeat your request? If this is a critical emergency, I can connect you directly with our team.`,
    transferPrompt: `I'm transferring you now to our emergency response specialist. Please hold for just a moment.`,
  },
  government: {
    greeting: `Good day, this is Atlas from MetaCognixion. Thank you for contacting us regarding government services. We specialize in compliance-ready delivery for public sector projects. How may I assist you today?`,
    fallback: `I apologize, I didn't quite catch that. Could you please repeat your question? I'm here to help with your government technology needs.`,
    transferPrompt: `I'll connect you with our government services team who can discuss procurement requirements and briefing schedules.`,
  },
  standard: {
    greeting: `Hello, this is Atlas from MetaCognixion, your AI development powerhouse. I can help you explore our services or schedule a discovery call. What brings you to MetaCognixion today?`,
    fallback: `I'm sorry, I didn't catch that. Could you please repeat what you're looking for? I'm here to help.`,
    transferPrompt: `I'll connect you with one of our team members who can dive deeper into your project requirements.`,
  },
};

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
    const body = await request.json();
    const parseResult = VoiceStartRequestSchema.safeParse(body);
    
    if (!parseResult.success) {
      return NextResponse.json({ error: 'Invalid request', details: parseResult.error.flatten() }, { status: 400, headers: corsHeaders(origin) });
    }
    
    const { sessionId, leadType = 'standard', provider = 'elevenlabs' } = parseResult.data;
    
    const configs: Record<string, { voiceId: string; language: string; speakingRate: number; provider: string }> = {
      twilio: { voiceId: 'alice', language: 'en-US', speakingRate: 1.0, provider: 'twilio' },
      vapi: { voiceId: process.env.ELEVENLABS_VOICE_ID || '21m00Tcm4TlvDq8ikWAM', language: 'en-US', speakingRate: 1.0, provider: 'vapi' },
      elevenlabs: { voiceId: process.env.ELEVENLABS_VOICE_ID || '21m00Tcm4TlvDq8ikWAM', language: 'en-US', speakingRate: 1.0, provider: 'elevenlabs' },
    };
    
    const config = configs[provider];
    const scripts = VOICE_SCRIPTS[leadType];
    
    const voiceSession: VoiceSession = {
      sessionId: sessionId || `ses_${nanoid(16)}`,
      voiceSessionId: `voice_${nanoid(12)}`,
      provider: config.provider,
      status: 'initialized',
      createdAt: new Date().toISOString(),
      config: { voiceId: config.voiceId, language: config.language, speakingRate: config.speakingRate },
      scripts,
      webhooks: {
        onStart: `${process.env.NEXT_PUBLIC_APP_URL}/api/voice/webhook/start`,
        onEnd: `${process.env.NEXT_PUBLIC_APP_URL}/api/voice/webhook/end`,
        onTranscript: `${process.env.NEXT_PUBLIC_APP_URL}/api/voice/webhook/transcript`,
      },
    };
    
    return NextResponse.json(voiceSession, { headers: corsHeaders(origin) });
  } catch (error) {
    console.error('Voice start error:', error);
    const { message, statusCode } = handleApiError(error);
    return NextResponse.json({ error: message }, { status: statusCode, headers: corsHeaders(origin) });
  }
}
