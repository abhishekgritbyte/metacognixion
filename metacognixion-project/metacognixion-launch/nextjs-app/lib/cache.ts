// =============================================================================
// FILE: lib/cache.ts
// Caching Utilities — In-Memory + Redis Ready
// MetaCognixion Performance Optimization
// =============================================================================

// -----------------------------------------------------------------------------
// TYPES
// -----------------------------------------------------------------------------

interface CacheEntry<T> {
  value: T;
  expires: number;
  hits: number;
  createdAt: number;
}

interface CacheStats {
  size: number;
  hits: number;
  misses: number;
  hitRate: number;
  avgAge: number;
}

interface CacheOptions {
  ttl?: number;          // Time to live in milliseconds
  maxSize?: number;      // Maximum entries
  checkPeriod?: number;  // Cleanup interval
}

// -----------------------------------------------------------------------------
// IN-MEMORY CACHE CLASS
// -----------------------------------------------------------------------------

export class MemoryCache<T = any> {
  private cache = new Map<string, CacheEntry<T>>();
  private stats = { hits: 0, misses: 0 };
  private cleanupInterval: NodeJS.Timeout | null = null;
  
  constructor(private options: CacheOptions = {}) {
    this.options.ttl = options.ttl || 5 * 60 * 1000; // 5 minutes default
    this.options.maxSize = options.maxSize || 1000;
    this.options.checkPeriod = options.checkPeriod || 60 * 1000; // 1 minute
    
    // Start cleanup interval
    if (typeof setInterval !== 'undefined') {
      this.cleanupInterval = setInterval(() => this.cleanup(), this.options.checkPeriod);
    }
  }
  
  get(key: string): T | null {
    const entry = this.cache.get(key);
    
    if (!entry) {
      this.stats.misses++;
      return null;
    }
    
    if (entry.expires < Date.now()) {
      this.cache.delete(key);
      this.stats.misses++;
      return null;
    }
    
    entry.hits++;
    this.stats.hits++;
    return entry.value;
  }
  
  set(key: string, value: T, ttl?: number): void {
    // LRU eviction if at capacity
    if (this.cache.size >= this.options.maxSize!) {
      this.evictOldest();
    }
    
    const expires = Date.now() + (ttl || this.options.ttl!);
    
    this.cache.set(key, {
      value,
      expires,
      hits: 0,
      createdAt: Date.now(),
    });
  }
  
  has(key: string): boolean {
    const entry = this.cache.get(key);
    return !!entry && entry.expires > Date.now();
  }
  
  delete(key: string): boolean {
    return this.cache.delete(key);
  }
  
  clear(): void {
    this.cache.clear();
    this.stats = { hits: 0, misses: 0 };
  }
  
  getStats(): CacheStats {
    const total = this.stats.hits + this.stats.misses;
    const now = Date.now();
    let totalAge = 0;
    
    this.cache.forEach(entry => {
      totalAge += now - entry.createdAt;
    });
    
    return {
      size: this.cache.size,
      hits: this.stats.hits,
      misses: this.stats.misses,
      hitRate: total > 0 ? (this.stats.hits / total) * 100 : 0,
      avgAge: this.cache.size > 0 ? totalAge / this.cache.size : 0,
    };
  }
  
  private evictOldest(): void {
    // Evict least recently used (first inserted)
    const firstKey = this.cache.keys().next().value;
    if (firstKey) {
      this.cache.delete(firstKey);
    }
  }
  
  private cleanup(): void {
    const now = Date.now();
    for (const [key, entry] of this.cache.entries()) {
      if (entry.expires < now) {
        this.cache.delete(key);
      }
    }
  }
  
  destroy(): void {
    if (this.cleanupInterval) {
      clearInterval(this.cleanupInterval);
    }
    this.clear();
  }
}

// -----------------------------------------------------------------------------
// GLOBAL CACHE INSTANCES
// -----------------------------------------------------------------------------

// LLM Response Cache — 30 min TTL
export const llmCache = new MemoryCache<string>({
  ttl: 30 * 60 * 1000,
  maxSize: 500,
});

// Calendar Availability Cache — 5 min TTL
export const availabilityCache = new MemoryCache<any>({
  ttl: 5 * 60 * 1000,
  maxSize: 100,
});

// Dashboard Stats Cache — 1 min TTL
export const dashboardCache = new MemoryCache<any>({
  ttl: 60 * 1000,
  maxSize: 10,
});

// GHL API Response Cache — 10 min TTL
export const ghlCache = new MemoryCache<any>({
  ttl: 10 * 60 * 1000,
  maxSize: 200,
});

// -----------------------------------------------------------------------------
// CACHE KEY GENERATORS
// -----------------------------------------------------------------------------

export function hashKey(data: any): string {
  const str = typeof data === 'string' ? data : JSON.stringify(data);
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash).toString(36);
}

export function buildCacheKey(prefix: string, ...parts: any[]): string {
  const hash = hashKey(parts);
  return `${prefix}:${hash}`;
}

// -----------------------------------------------------------------------------
// CACHE DECORATORS / WRAPPERS
// -----------------------------------------------------------------------------

export function withCache<T>(
  cache: MemoryCache<T>,
  keyFn: (...args: any[]) => string,
  ttl?: number
) {
  return function (fn: (...args: any[]) => Promise<T>) {
    return async function (...args: any[]): Promise<T> {
      const key = keyFn(...args);
      
      // Check cache
      const cached = cache.get(key);
      if (cached !== null) {
        return cached;
      }
      
      // Execute function
      const result = await fn(...args);
      
      // Cache result
      cache.set(key, result, ttl);
      
      return result;
    };
  };
}

// Example usage:
// const getCachedAvailability = withCache(
//   availabilityCache,
//   (calendarId: string, date: string) => `avail:${calendarId}:${date}`
// )(fetchAvailability);

// -----------------------------------------------------------------------------
// REDIS ADAPTER (for production)
// -----------------------------------------------------------------------------

export interface RedisAdapter {
  get(key: string): Promise<string | null>;
  set(key: string, value: string, ttl?: number): Promise<void>;
  del(key: string): Promise<void>;
}

export class UpstashRedisAdapter implements RedisAdapter {
  private url: string;
  private token: string;
  
  constructor() {
    this.url = process.env.UPSTASH_REDIS_REST_URL || '';
    this.token = process.env.UPSTASH_REDIS_REST_TOKEN || '';
  }
  
  private async request(command: string[], ...args: string[]): Promise<any> {
    if (!this.url || !this.token) {
      throw new Error('Upstash Redis not configured');
    }
    
    const response = await fetch(`${this.url}/${[command, ...args].join('/')}`, {
      headers: { Authorization: `Bearer ${this.token}` },
    });
    
    const data = await response.json();
    return data.result;
  }
  
  async get(key: string): Promise<string | null> {
    return this.request(['get'], key);
  }
  
  async set(key: string, value: string, ttl?: number): Promise<void> {
    if (ttl) {
      await this.request(['setex'], key, Math.ceil(ttl / 1000).toString(), value);
    } else {
      await this.request(['set'], key, value);
    }
  }
  
  async del(key: string): Promise<void> {
    await this.request(['del'], key);
  }
}

// -----------------------------------------------------------------------------
// HYBRID CACHE (Memory + Redis)
// -----------------------------------------------------------------------------

export class HybridCache<T = any> {
  private memory: MemoryCache<T>;
  private redis: RedisAdapter | null = null;
  
  constructor(options: CacheOptions & { useRedis?: boolean } = {}) {
    this.memory = new MemoryCache<T>(options);
    
    if (options.useRedis && process.env.UPSTASH_REDIS_REST_URL) {
      this.redis = new UpstashRedisAdapter();
    }
  }
  
  async get(key: string): Promise<T | null> {
    // Try memory first
    const memCached = this.memory.get(key);
    if (memCached !== null) {
      return memCached;
    }
    
    // Try Redis
    if (this.redis) {
      try {
        const redisCached = await this.redis.get(key);
        if (redisCached) {
          const value = JSON.parse(redisCached) as T;
          // Populate memory cache
          this.memory.set(key, value);
          return value;
        }
      } catch (err) {
        console.error('Redis get error:', err);
      }
    }
    
    return null;
  }
  
  async set(key: string, value: T, ttl?: number): Promise<void> {
    // Set in memory
    this.memory.set(key, value, ttl);
    
    // Set in Redis
    if (this.redis) {
      try {
        await this.redis.set(key, JSON.stringify(value), ttl);
      } catch (err) {
        console.error('Redis set error:', err);
      }
    }
  }
  
  getStats(): CacheStats {
    return this.memory.getStats();
  }
}

// -----------------------------------------------------------------------------
// EXPORTS
// -----------------------------------------------------------------------------

export default {
  llmCache,
  availabilityCache,
  dashboardCache,
  ghlCache,
  MemoryCache,
  HybridCache,
  hashKey,
  buildCacheKey,
  withCache,
};
