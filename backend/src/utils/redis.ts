import Redis from 'ioredis';

const url = process.env.REDIS_URL || 'redis://localhost:6379';
export const redis = new Redis(url, {
  maxRetriesPerRequest: null,
  enableReadyCheck: true
});

redis.on('error', (err) => {
  console.error('Redis connection error:', err?.message || err);
});

redis.on('connect', () => {
  console.log('Redis connected:', url);
});

redis.on('reconnecting', () => {
  console.log('Redis reconnecting:', url);
});

export async function getCache(key: string): Promise<string | null> {
  try {
    return await redis.get(key);
  } catch {
    return null;
  }
}

export async function setCache(key: string, value: string, ttlSeconds: number): Promise<void> {
  try {
    await redis.set(key, value, 'EX', ttlSeconds);
  } catch {
    // ignore cache failures, fallback to direct fetch
  }
}
