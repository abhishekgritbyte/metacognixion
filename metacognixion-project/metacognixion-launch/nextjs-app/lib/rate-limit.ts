// =============================================================================
// FILE: lib/rate-limit.ts
// Rate Limiting (In-Memory + Upstash Redis Stub)
// =============================================================================

// -----------------------------------------------------------------------------
// TYPES
// -----------------------------------------------------------------------------

interface RateLimitResult {
  success: boolean;
  remaining: number;
  reset: number; // Unix timestamp
}

interface RateLimitConfig {
  interval: number; // milliseconds
  limit: number;
}

// -----------------------------------------------------------------------------
// IN-MEMORY STORE (Development)
// -----------------------------------------------------------------------------

const inMemoryStore = new Map<string, { count: number; resetAt: number }>();

function cleanupExpired(): void {
  const now = Date.now();
  for (const [key, value] of inMemoryStore.entries()) {
    if (value.resetAt < now) {
      inMemoryStore.delete(key);
    }
  }
}

// Run cleanup every minute
if (typeof setInterval !== 'undefined') {
  setInterval(cleanupExpired, 60000);
}

async function inMemoryRateLimit(
  key: string,
  config: RateLimitConfig
): Promise<RateLimitResult> {
  const now = Date.now();
  const record = inMemoryStore.get(key);
  
  if (!record || record.resetAt < now) {
    // Create new window
    inMemoryStore.set(key, {
      count: 1,
      resetAt: now + config.interval,
    });
    return {
      success: true,
      remaining: config.limit - 1,
      reset: Math.floor((now + config.interval) / 1000),
    };
  }
  
  if (record.count >= config.limit) {
    return {
      success: false,
      remaining: 0,
      reset: Math.floor(record.resetAt / 1000),
    };
  }
  
  record.count++;
  return {
    success: true,
    remaining: config.limit - record.count,
    reset: Math.floor(record.resetAt / 1000),
  };
}

// -----------------------------------------------------------------------------
// UPSTASH REDIS (Production Stub)
// -----------------------------------------------------------------------------

async function upstashRateLimit(
  key: string,
  config: RateLimitConfig
): Promise<RateLimitResult> {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  
  if (!url || !token) {
    console.warn('Upstash Redis not configured, falling back to in-memory');
    return inMemoryRateLimit(key, config);
  }
  
  try {
    // Use Upstash REST API with sliding window
    const windowKey = `ratelimit:${key}`;
    const now = Date.now();
    const windowStart = now - config.interval;
    
    // ZREMRANGEBYSCORE to remove old entries
    await fetch(`${url}/zremrangebyscore/${windowKey}/0/${windowStart}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    
    // ZCARD to get current count
    const countResponse = await fetch(`${url}/zcard/${windowKey}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const countData = await countResponse.json();
    const currentCount = countData.result || 0;
    
    if (currentCount >= config.limit) {
      return {
        success: false,
        remaining: 0,
        reset: Math.floor((now + config.interval) / 1000),
      };
    }
    
    // ZADD to add new request
    await fetch(`${url}/zadd/${windowKey}/${now}/${now}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    
    // EXPIRE to auto-cleanup
    await fetch(`${url}/expire/${windowKey}/${Math.ceil(config.interval / 1000)}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    
    return {
      success: true,
      remaining: config.limit - currentCount - 1,
      reset: Math.floor((now + config.interval) / 1000),
    };
  } catch (error) {
    console.error('Upstash rate limit error:', error);
    // Fallback to in-memory on error
    return inMemoryRateLimit(key, config);
  }
}

// -----------------------------------------------------------------------------
// MAIN RATE LIMIT FUNCTION
// -----------------------------------------------------------------------------

export async function rateLimit(
  identifier: string,
  type: 'chat' | 'booking' | 'lead' = 'chat'
): Promise<RateLimitResult> {
  const provider = process.env.RATE_LIMIT_PROVIDER || 'memory';
  
  // Get limits from environment or use defaults
  const limits: Record<string, number> = {
    chat: parseInt(process.env.RATE_LIMIT_CHAT || '30'),
    booking: parseInt(process.env.RATE_LIMIT_BOOKING || '10'),
    lead: parseInt(process.env.RATE_LIMIT_LEAD || '5'),
  };
  
  const config: RateLimitConfig = {
    interval: 60000, // 1 minute window
    limit: limits[type] || 30,
  };
  
  const key = `${type}:${identifier}`;
  
  if (provider === 'redis') {
    return upstashRateLimit(key, config);
  }
  
  return inMemoryRateLimit(key, config);
}

// -----------------------------------------------------------------------------
// HELPER: Get Client Identifier
// -----------------------------------------------------------------------------

export function getClientIdentifier(request: Request): string {
  // Try to get real IP from various headers
  const forwarded = request.headers.get('x-forwarded-for');
  const realIp = request.headers.get('x-real-ip');
  const cfIp = request.headers.get('cf-connecting-ip');
  
  if (cfIp) return cfIp;
  if (realIp) return realIp;
  if (forwarded) return forwarded.split(',')[0].trim();
  
  // Fallback to a hash of user agent + some randomness
  const ua = request.headers.get('user-agent') || 'unknown';
  return `ua-${hashCode(ua)}`;
}

function hashCode(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash).toString(36);
}

// -----------------------------------------------------------------------------
// MIDDLEWARE HELPER
// -----------------------------------------------------------------------------

export function rateLimitHeaders(result: RateLimitResult): Record<string, string> {
  return {
    'X-RateLimit-Limit': result.remaining.toString(),
    'X-RateLimit-Remaining': result.remaining.toString(),
    'X-RateLimit-Reset': result.reset.toString(),
  };
}
