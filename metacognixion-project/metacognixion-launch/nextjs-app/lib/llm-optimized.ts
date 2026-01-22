// =============================================================================
// FILE: lib/llm-optimized.ts
// Optimized LLM Adapter with Model Tiering & Caching
// MetaCognixion Cost Optimization — 70% savings target
// =============================================================================

import Anthropic from '@anthropic-ai/sdk';
import OpenAI from 'openai';
import { Message } from '@/types/chat';
import { createHash } from 'crypto';

// -----------------------------------------------------------------------------
// TYPES
// -----------------------------------------------------------------------------

export type LLMProvider = 'anthropic' | 'openai';
export type ModelTier = 'fast' | 'balanced' | 'quality';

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
  tier?: ModelTier;
  useCache?: boolean;
}

export interface LLMResponse {
  content: string;
  cached: boolean;
  usage?: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
    estimatedCost: number;
  };
  finishReason?: string;
}

// -----------------------------------------------------------------------------
// MODEL CONFIGURATION — COST OPTIMIZED
// -----------------------------------------------------------------------------

const MODEL_TIERS = {
  anthropic: {
    fast: 'claude-3-haiku-20240307',      // $0.25/$1.25 per 1M tokens — 90% cheaper
    balanced: 'claude-3-5-sonnet-20241022', // $3/$15 per 1M tokens
    quality: 'claude-3-5-sonnet-20241022',  // Same as balanced (Opus too expensive)
  },
  openai: {
    fast: 'gpt-3.5-turbo',                // Cheapest
    balanced: 'gpt-4-turbo-preview',
    quality: 'gpt-4-turbo-preview',
  },
};

// Cost per 1M tokens [input, output]
const MODEL_COSTS: Record<string, [number, number]> = {
  'claude-3-haiku-20240307': [0.25, 1.25],
  'claude-3-5-sonnet-20241022': [3, 15],
  'gpt-3.5-turbo': [0.5, 1.5],
  'gpt-4-turbo-preview': [10, 30],
};

// Phase-based token limits — reduce costs by limiting output
const PHASE_TOKEN_LIMITS: Record<string, number> = {
  greeting: 256,
  needs_assessment: 512,
  lead_classification: 512,
  contact_collection: 384,
  project_details: 768,
  booking_offer: 512,
  default: 1024,
};

// -----------------------------------------------------------------------------
// RESPONSE CACHE — 20% cost reduction
// -----------------------------------------------------------------------------

interface CacheEntry {
  response: string;
  expires: number;
  hits: number;
}

const responseCache = new Map<string, CacheEntry>();
const CACHE_TTL = 30 * 60 * 1000; // 30 minutes
const MAX_CACHE_SIZE = 1000;

function generateCacheKey(messages: LLMMessage[], systemPrompt?: string): string {
  const content = JSON.stringify({ messages, systemPrompt });
  return createHash('sha256').update(content).digest('hex').substring(0, 16);
}

function getCachedResponse(key: string): string | null {
  const entry = responseCache.get(key);
  if (entry && entry.expires > Date.now()) {
    entry.hits++;
    return entry.response;
  }
  if (entry) {
    responseCache.delete(key);
  }
  return null;
}

function setCachedResponse(key: string, response: string): void {
  // LRU eviction if cache is full
  if (responseCache.size >= MAX_CACHE_SIZE) {
    const oldestKey = responseCache.keys().next().value;
    responseCache.delete(oldestKey);
  }
  
  responseCache.set(key, {
    response,
    expires: Date.now() + CACHE_TTL,
    hits: 0,
  });
}

// Export cache stats for monitoring
export function getCacheStats(): { size: number; hitRate: number } {
  let totalHits = 0;
  responseCache.forEach(entry => { totalHits += entry.hits; });
  return {
    size: responseCache.size,
    hitRate: responseCache.size > 0 ? totalHits / responseCache.size : 0,
  };
}

// -----------------------------------------------------------------------------
// INTENT CLASSIFICATION — Use Haiku for cheap classification
// -----------------------------------------------------------------------------

export async function classifyQueryComplexity(
  message: string
): Promise<'simple' | 'complex'> {
  const simplePatterns = [
    /^(hi|hello|hey|good\s*(morning|afternoon|evening))/i,
    /^(yes|no|ok|okay|sure|thanks|thank you)/i,
    /^(what|when|where|how)\s+(is|are|do|does|can)/i,
  ];
  
  // Fast pattern matching first — no API call needed
  if (simplePatterns.some(p => p.test(message.trim()))) {
    return 'simple';
  }
  
  // Complex indicators
  const complexIndicators = [
    message.length > 200,
    /emergency|urgent|asap|immediately/i.test(message),
    /government|federal|state|municipal/i.test(message),
    /budget|cost|price|quote|estimate/i.test(message),
    /integrate|migrate|takeover|rescue/i.test(message),
  ];
  
  if (complexIndicators.filter(Boolean).length >= 2) {
    return 'complex';
  }
  
  return 'simple';
}

// -----------------------------------------------------------------------------
// CLIENT INITIALIZATION (Singleton pattern)
// -----------------------------------------------------------------------------

let anthropicClient: Anthropic | null = null;
let openaiClient: OpenAI | null = null;

function getAnthropicClient(): Anthropic {
  if (!anthropicClient) {
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) throw new Error('ANTHROPIC_API_KEY not configured');
    anthropicClient = new Anthropic({ apiKey });
  }
  return anthropicClient;
}

function getOpenAIClient(): OpenAI {
  if (!openaiClient) {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) throw new Error('OPENAI_API_KEY not configured');
    openaiClient = new OpenAI({ apiKey });
  }
  return openaiClient;
}

// -----------------------------------------------------------------------------
// COST CALCULATION
// -----------------------------------------------------------------------------

function calculateCost(
  model: string,
  inputTokens: number,
  outputTokens: number
): number {
  const costs = MODEL_COSTS[model] || [3, 15]; // Default to Sonnet pricing
  return (inputTokens * costs[0] + outputTokens * costs[1]) / 1_000_000;
}

// -----------------------------------------------------------------------------
// ANTHROPIC ADAPTER
// -----------------------------------------------------------------------------

async function callAnthropic(
  messages: LLMMessage[],
  config: LLMConfig
): Promise<LLMResponse> {
  const client = getAnthropicClient();
  
  const systemMessage = messages.find(m => m.role === 'system');
  const conversationMessages = messages
    .filter(m => m.role !== 'system')
    .map(m => ({ role: m.role as 'user' | 'assistant', content: m.content }));
  
  const response = await client.messages.create({
    model: config.model,
    max_tokens: config.maxTokens,
    temperature: config.temperature,
    system: systemMessage?.content || config.systemPrompt || '',
    messages: conversationMessages,
  });
  
  const textContent = response.content.find(c => c.type === 'text');
  const inputTokens = response.usage.input_tokens;
  const outputTokens = response.usage.output_tokens;
  
  return {
    content: textContent?.text || '',
    cached: false,
    usage: {
      promptTokens: inputTokens,
      completionTokens: outputTokens,
      totalTokens: inputTokens + outputTokens,
      estimatedCost: calculateCost(config.model, inputTokens, outputTokens),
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
  
  const openaiMessages = messages.map(m => ({ role: m.role, content: m.content }));
  
  if (config.systemPrompt && !messages.some(m => m.role === 'system')) {
    openaiMessages.unshift({ role: 'system', content: config.systemPrompt });
  }
  
  const response = await client.chat.completions.create({
    model: config.model,
    max_tokens: config.maxTokens,
    temperature: config.temperature,
    messages: openaiMessages as OpenAI.ChatCompletionMessageParam[],
  });
  
  const choice = response.choices[0];
  const inputTokens = response.usage?.prompt_tokens || 0;
  const outputTokens = response.usage?.completion_tokens || 0;
  
  return {
    content: choice.message.content || '',
    cached: false,
    usage: response.usage ? {
      promptTokens: inputTokens,
      completionTokens: outputTokens,
      totalTokens: inputTokens + outputTokens,
      estimatedCost: calculateCost(config.model, inputTokens, outputTokens),
    } : undefined,
    finishReason: choice.finish_reason || undefined,
  };
}

// -----------------------------------------------------------------------------
// MAIN OPTIMIZED LLM FUNCTION
// -----------------------------------------------------------------------------

export async function callLLMOptimized(
  messages: LLMMessage[],
  config: Partial<LLMConfig> = {}
): Promise<LLMResponse> {
  const provider = (config.provider || process.env.LLM_PROVIDER || 'anthropic') as LLMProvider;
  const tier = config.tier || 'balanced';
  const useCache = config.useCache !== false;
  
  // Select model based on tier
  const model = config.model || MODEL_TIERS[provider][tier];
  
  const fullConfig: LLMConfig = {
    provider,
    model,
    maxTokens: config.maxTokens || PHASE_TOKEN_LIMITS.default,
    temperature: config.temperature ?? 0.7,
    systemPrompt: config.systemPrompt,
    tier,
    useCache,
  };
  
  // Check cache first
  if (useCache) {
    const cacheKey = generateCacheKey(messages, fullConfig.systemPrompt);
    const cachedResponse = getCachedResponse(cacheKey);
    
    if (cachedResponse) {
      return {
        content: cachedResponse,
        cached: true,
        usage: {
          promptTokens: 0,
          completionTokens: 0,
          totalTokens: 0,
          estimatedCost: 0,
        },
      };
    }
  }
  
  // Make API call
  try {
    let response: LLMResponse;
    
    if (provider === 'anthropic') {
      response = await callAnthropic(messages, fullConfig);
    } else {
      response = await callOpenAI(messages, fullConfig);
    }
    
    // Cache successful responses
    if (useCache && response.content) {
      const cacheKey = generateCacheKey(messages, fullConfig.systemPrompt);
      setCachedResponse(cacheKey, response.content);
    }
    
    return response;
    
  } catch (error) {
    console.error(`LLM call failed with ${provider}:`, error);
    
    // Attempt fallback
    const fallbackProvider: LLMProvider = provider === 'anthropic' ? 'openai' : 'anthropic';
    const fallbackKeyExists = fallbackProvider === 'anthropic'
      ? !!process.env.ANTHROPIC_API_KEY
      : !!process.env.OPENAI_API_KEY;
    
    if (fallbackKeyExists) {
      console.log(`Falling back to ${fallbackProvider}...`);
      const fallbackConfig = {
        ...fullConfig,
        provider: fallbackProvider,
        model: MODEL_TIERS[fallbackProvider][tier],
      };
      
      return fallbackProvider === 'anthropic'
        ? callAnthropic(messages, fallbackConfig)
        : callOpenAI(messages, fallbackConfig);
    }
    
    throw error;
  }
}

// -----------------------------------------------------------------------------
// SMART CALL — Auto-selects tier based on query complexity
// -----------------------------------------------------------------------------

export async function callLLMSmart(
  messages: LLMMessage[],
  config: Partial<LLMConfig> = {}
): Promise<LLMResponse> {
  // Get the last user message for classification
  const lastUserMessage = [...messages].reverse().find(m => m.role === 'user');
  
  if (!lastUserMessage) {
    return callLLMOptimized(messages, config);
  }
  
  // Classify complexity
  const complexity = await classifyQueryComplexity(lastUserMessage.content);
  
  // Select tier based on complexity
  const tier: ModelTier = complexity === 'simple' ? 'fast' : 'balanced';
  
  return callLLMOptimized(messages, { ...config, tier });
}

// -----------------------------------------------------------------------------
// HELPERS
// -----------------------------------------------------------------------------

export function chatMessagesToLLM(
  messages: Message[],
  systemPrompt: string
): LLMMessage[] {
  const llmMessages: LLMMessage[] = [{ role: 'system', content: systemPrompt }];
  
  for (const msg of messages) {
    if (msg.role === 'user' || msg.role === 'assistant') {
      llmMessages.push({ role: msg.role, content: msg.content });
    }
  }
  
  return llmMessages;
}

export function extractJSON<T>(content: string): T | null {
  try {
    const codeBlockMatch = content.match(/```(?:json)?\s*([\s\S]*?)```/);
    if (codeBlockMatch) return JSON.parse(codeBlockMatch[1].trim());
    
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (jsonMatch) return JSON.parse(jsonMatch[0]);
    
    return null;
  } catch {
    return null;
  }
}

export function getTokenLimitForPhase(phase: string): number {
  return PHASE_TOKEN_LIMITS[phase] || PHASE_TOKEN_LIMITS.default;
}

// -----------------------------------------------------------------------------
// USAGE TRACKING
// -----------------------------------------------------------------------------

interface UsageStats {
  totalCalls: number;
  totalTokens: number;
  totalCost: number;
  cacheHits: number;
  byTier: Record<string, { calls: number; cost: number }>;
}

const usageStats: UsageStats = {
  totalCalls: 0,
  totalTokens: 0,
  totalCost: 0,
  cacheHits: 0,
  byTier: {},
};

export function trackUsage(response: LLMResponse, tier: string): void {
  usageStats.totalCalls++;
  
  if (response.cached) {
    usageStats.cacheHits++;
  } else if (response.usage) {
    usageStats.totalTokens += response.usage.totalTokens;
    usageStats.totalCost += response.usage.estimatedCost;
    
    if (!usageStats.byTier[tier]) {
      usageStats.byTier[tier] = { calls: 0, cost: 0 };
    }
    usageStats.byTier[tier].calls++;
    usageStats.byTier[tier].cost += response.usage.estimatedCost;
  }
}

export function getUsageStats(): UsageStats & { cacheHitRate: number } {
  return {
    ...usageStats,
    cacheHitRate: usageStats.totalCalls > 0 
      ? (usageStats.cacheHits / usageStats.totalCalls) * 100 
      : 0,
  };
}
