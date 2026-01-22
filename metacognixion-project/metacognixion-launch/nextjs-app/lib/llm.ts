// =============================================================================
// FILE: lib/llm.ts
// Provider-Agnostic LLM Adapter (Claude/OpenAI)
// =============================================================================

import Anthropic from '@anthropic-ai/sdk';
import OpenAI from 'openai';
import { Message } from '@/types/chat';

// -----------------------------------------------------------------------------
// TYPES
// -----------------------------------------------------------------------------

export type LLMProvider = 'anthropic' | 'openai';

export interface LLMMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export interface LLMConfig {
  provider: LLMProvider;
  model: string;
  maxTokens: number;
  temperature: number;
  systemPrompt?: string;
}

export interface LLMResponse {
  content: string;
  usage?: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
  finishReason?: string;
}

// -----------------------------------------------------------------------------
// DEFAULT CONFIGURATION
// -----------------------------------------------------------------------------

const DEFAULT_CONFIG: LLMConfig = {
  provider: (process.env.LLM_PROVIDER as LLMProvider) || 'anthropic',
  model: process.env.LLM_PROVIDER === 'openai' 
    ? (process.env.OPENAI_MODEL || 'gpt-4-turbo-preview')
    : (process.env.ANTHROPIC_MODEL || 'claude-3-5-sonnet-20241022'),
  maxTokens: 1024,
  temperature: 0.7,
};

// -----------------------------------------------------------------------------
// CLIENT INITIALIZATION
// -----------------------------------------------------------------------------

let anthropicClient: Anthropic | null = null;
let openaiClient: OpenAI | null = null;

function getAnthropicClient(): Anthropic {
  if (!anthropicClient) {
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      throw new Error('ANTHROPIC_API_KEY is not configured');
    }
    anthropicClient = new Anthropic({ apiKey });
  }
  return anthropicClient;
}

function getOpenAIClient(): OpenAI {
  if (!openaiClient) {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      throw new Error('OPENAI_API_KEY is not configured');
    }
    openaiClient = new OpenAI({ apiKey });
  }
  return openaiClient;
}

// -----------------------------------------------------------------------------
// ANTHROPIC ADAPTER
// -----------------------------------------------------------------------------

async function callAnthropic(
  messages: LLMMessage[],
  config: LLMConfig
): Promise<LLMResponse> {
  const client = getAnthropicClient();
  
  // Separate system message from conversation
  const systemMessage = messages.find((m) => m.role === 'system');
  const conversationMessages = messages
    .filter((m) => m.role !== 'system')
    .map((m) => ({
      role: m.role as 'user' | 'assistant',
      content: m.content,
    }));
  
  const response = await client.messages.create({
    model: config.model,
    max_tokens: config.maxTokens,
    temperature: config.temperature,
    system: systemMessage?.content || config.systemPrompt || '',
    messages: conversationMessages,
  });
  
  const textContent = response.content.find((c) => c.type === 'text');
  
  return {
    content: textContent?.text || '',
    usage: {
      promptTokens: response.usage.input_tokens,
      completionTokens: response.usage.output_tokens,
      totalTokens: response.usage.input_tokens + response.usage.output_tokens,
    },
    finishReason: response.stop_reason || undefined,
  };
}

// -----------------------------------------------------------------------------
// OPENAI ADAPTER
// -----------------------------------------------------------------------------

async function callOpenAI(
  messages: LLMMessage[],
  config: LLMConfig
): Promise<LLMResponse> {
  const client = getOpenAIClient();
  
  const openaiMessages = messages.map((m) => ({
    role: m.role,
    content: m.content,
  }));
  
  // Add system prompt if not already present
  if (config.systemPrompt && !messages.some((m) => m.role === 'system')) {
    openaiMessages.unshift({
      role: 'system',
      content: config.systemPrompt,
    });
  }
  
  const response = await client.chat.completions.create({
    model: config.model,
    max_tokens: config.maxTokens,
    temperature: config.temperature,
    messages: openaiMessages as OpenAI.ChatCompletionMessageParam[],
  });
  
  const choice = response.choices[0];
  
  return {
    content: choice.message.content || '',
    usage: response.usage ? {
      promptTokens: response.usage.prompt_tokens,
      completionTokens: response.usage.completion_tokens,
      totalTokens: response.usage.total_tokens,
    } : undefined,
    finishReason: choice.finish_reason || undefined,
  };
}

// -----------------------------------------------------------------------------
// MAIN LLM FUNCTION
// -----------------------------------------------------------------------------

export async function callLLM(
  messages: LLMMessage[],
  config: Partial<LLMConfig> = {}
): Promise<LLMResponse> {
  const fullConfig: LLMConfig = { ...DEFAULT_CONFIG, ...config };
  
  try {
    if (fullConfig.provider === 'anthropic') {
      return await callAnthropic(messages, fullConfig);
    } else if (fullConfig.provider === 'openai') {
      return await callOpenAI(messages, fullConfig);
    } else {
      throw new Error(`Unsupported LLM provider: ${fullConfig.provider}`);
    }
  } catch (error) {
    console.error(`LLM call failed with ${fullConfig.provider}:`, error);
    
    // Attempt fallback to other provider
    const fallbackProvider: LLMProvider = 
      fullConfig.provider === 'anthropic' ? 'openai' : 'anthropic';
    
    // Check if fallback is configured
    const fallbackKeyExists = fallbackProvider === 'anthropic'
      ? !!process.env.ANTHROPIC_API_KEY
      : !!process.env.OPENAI_API_KEY;
    
    if (fallbackKeyExists) {
      console.log(`Attempting fallback to ${fallbackProvider}...`);
      const fallbackConfig: LLMConfig = {
        ...fullConfig,
        provider: fallbackProvider,
        model: fallbackProvider === 'anthropic'
          ? (process.env.ANTHROPIC_MODEL || 'claude-3-5-sonnet-20241022')
          : (process.env.OPENAI_MODEL || 'gpt-4-turbo-preview'),
      };
      
      if (fallbackProvider === 'anthropic') {
        return await callAnthropic(messages, fallbackConfig);
      } else {
        return await callOpenAI(messages, fallbackConfig);
      }
    }
    
    throw error;
  }
}

// -----------------------------------------------------------------------------
// HELPER: Convert Chat Messages to LLM Messages
// -----------------------------------------------------------------------------

export function chatMessagesToLLM(
  messages: Message[],
  systemPrompt: string
): LLMMessage[] {
  const llmMessages: LLMMessage[] = [
    { role: 'system', content: systemPrompt },
  ];
  
  for (const msg of messages) {
    if (msg.role === 'user' || msg.role === 'assistant') {
      llmMessages.push({
        role: msg.role,
        content: msg.content,
      });
    }
  }
  
  return llmMessages;
}

// -----------------------------------------------------------------------------
// HELPER: Extract JSON from LLM Response
// -----------------------------------------------------------------------------

export function extractJSON<T>(content: string): T | null {
  try {
    // Try to find JSON in code blocks first
    const codeBlockMatch = content.match(/```(?:json)?\s*([\s\S]*?)```/);
    if (codeBlockMatch) {
      return JSON.parse(codeBlockMatch[1].trim());
    }
    
    // Try to find raw JSON object
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    
    return null;
  } catch (error) {
    console.error('Failed to extract JSON from LLM response:', error);
    return null;
  }
}
