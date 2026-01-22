// =============================================================================
// FILE: app/api/voice/ssml/route.ts
// SSML Formatter for Voice Responses
// =============================================================================

import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { isAllowedOrigin, handleApiError } from '@/lib/utils';

const SSMLRequestSchema = z.object({
  text: z.string().min(1).max(5000),
  provider: z.enum(['twilio', 'vapi', 'elevenlabs', 'google', 'amazon']).optional(),
  voice: z.object({
    name: z.string().optional(),
    language: z.string().optional(),
    gender: z.enum(['male', 'female', 'neutral']).optional(),
  }).optional(),
  options: z.object({
    rate: z.enum(['x-slow', 'slow', 'medium', 'fast', 'x-fast']).optional(),
    pitch: z.enum(['x-low', 'low', 'medium', 'high', 'x-high']).optional(),
    volume: z.enum(['silent', 'x-soft', 'soft', 'medium', 'loud', 'x-loud']).optional(),
    emphasis: z.boolean().optional(),
    breakTime: z.string().optional(), // e.g., "500ms", "1s"
  }).optional(),
});

interface SSMLResponse {
  ssml: string;
  plainText: string;
  provider: string;
  estimatedDuration: number; // seconds
}

function escapeXml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function estimateDuration(text: string, rate: string = 'medium'): number {
  const wordsPerMinute: Record<string, number> = {
    'x-slow': 80,
    'slow': 100,
    'medium': 130,
    'fast': 160,
    'x-fast': 200,
  };
  const wordCount = text.split(/\s+/).length;
  return Math.ceil((wordCount / wordsPerMinute[rate]) * 60);
}

function generateSSML(
  text: string,
  provider: string,
  voice?: { name?: string; language?: string; gender?: string },
  options?: { rate?: string; pitch?: string; volume?: string; emphasis?: boolean; breakTime?: string }
): string {
  const escapedText = escapeXml(text);
  const rate = options?.rate || 'medium';
  const pitch = options?.pitch || 'medium';
  const volume = options?.volume || 'medium';
  
  // Base SSML structure (W3C standard)
  let ssml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  ssml += `<speak version="1.1" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="${voice?.language || 'en-US'}">\n`;
  
  // Add voice tag if specified
  if (voice?.name) {
    ssml += `  <voice name="${voice.name}">\n`;
  }
  
  // Add prosody
  ssml += `    <prosody rate="${rate}" pitch="${pitch}" volume="${volume}">\n`;
  
  // Process text with breaks
  let processedText = escapedText;
  
  // Add pauses after sentences
  processedText = processedText.replace(/\. /g, '. <break time="300ms"/> ');
  processedText = processedText.replace(/\? /g, '? <break time="400ms"/> ');
  processedText = processedText.replace(/! /g, '! <break time="300ms"/> ');
  
  // Add emphasis on key phrases (MetaCognixion branding)
  if (options?.emphasis !== false) {
    processedText = processedText.replace(
      /MetaCognixion/gi,
      '<emphasis level="moderate">MetaCognixion</emphasis>'
    );
    processedText = processedText.replace(
      /Development On The Go/gi,
      '<emphasis level="moderate">Development On The Go</emphasis>'
    );
  }
  
  // Add custom break at start if specified
  if (options?.breakTime) {
    ssml += `      <break time="${options.breakTime}"/>\n`;
  }
  
  ssml += `      ${processedText}\n`;
  ssml += `    </prosody>\n`;
  
  if (voice?.name) {
    ssml += `  </voice>\n`;
  }
  
  ssml += `</speak>`;
  
  // Provider-specific adjustments
  if (provider === 'twilio') {
    // Twilio uses slightly different SSML
    ssml = ssml.replace('version="1.1"', 'version="1.0"');
  } else if (provider === 'amazon') {
    // Amazon Polly specific tags
    ssml = ssml.replace(
      '<speak version="1.1"',
      '<speak'
    );
  }
  
  return ssml;
}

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
    const parseResult = SSMLRequestSchema.safeParse(body);
    
    if (!parseResult.success) {
      return NextResponse.json(
        { error: 'Invalid request', details: parseResult.error.flatten() },
        { status: 400, headers: corsHeaders(origin) }
      );
    }
    
    const { text, provider = 'elevenlabs', voice, options } = parseResult.data;
    
    const ssml = generateSSML(text, provider, voice, options);
    const estimatedDuration = estimateDuration(text, options?.rate);
    
    const response: SSMLResponse = {
      ssml,
      plainText: text,
      provider,
      estimatedDuration,
    };
    
    return NextResponse.json(response, { headers: corsHeaders(origin) });
  } catch (error) {
    console.error('SSML generation error:', error);
    const { message, statusCode } = handleApiError(error);
    return NextResponse.json({ error: message }, { status: statusCode, headers: corsHeaders(origin) });
  }
}
