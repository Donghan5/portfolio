import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';
import type { VercelRequest } from '@vercel/node';

const minuteMs = 60_000;
const dayMs = 24 * 60 * minuteMs;
const minuteLimit = 8;
const dayLimit = 60;

type CheckLimit = (ip: string) => Promise<boolean>;

export function getClientIp(headers: VercelRequest['headers']): string {
  const forwarded = headers['x-forwarded-for'];
  const real = headers['x-real-ip'];
  return (Array.isArray(forwarded) ? forwarded[0] : forwarded)?.split(',')[0].trim()
    || (Array.isArray(real) ? real[0] : real)?.trim()
    || 'unknown';
}

export function createMemoryRateLimit() {
  const requests = new Map<string, number[]>();
  let nextCleanup = 0;

  return (ip: string): boolean => {
    const now = Date.now();
    if (now >= nextCleanup) {
      for (const [key, times] of requests) {
        if (times[times.length - 1] <= now - dayMs) requests.delete(key);
      }
      nextCleanup = now + minuteMs;
    }

    const times = (requests.get(ip) ?? []).filter((time) => time > now - dayMs);
    if (times.length >= dayLimit || times.filter((time) => time > now - minuteMs).length >= minuteLimit) {
      return false;
    }

    requests.set(ip, [...times, now]);
    return true;
  };
}

function createRateLimit(): CheckLimit {
  const { UPSTASH_REDIS_REST_URL: url, UPSTASH_REDIS_REST_TOKEN: token } = process.env;
  if (!url || !token) {
    const check = createMemoryRateLimit();
    console.warn('Upstash credentials are missing. Chat rate limits are local to this instance.');
    return async (ip) => check(ip);
  }

  const redis = new Redis({ url, token, signal: () => AbortSignal.timeout(3000), retry: false });
  const minute = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(minuteLimit, '1 m'),
    prefix: 'portfolio:chat:minute',
    timeout: 0,
  });
  const day = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(dayLimit, '1 d'),
    prefix: 'portfolio:chat:day',
    timeout: 0,
  });

  return async (ip) => (await minute.limit(ip)).success && (await day.limit(ip)).success;
}

let checkLimit: CheckLimit | undefined;

export async function allowChatRequest(ip: string): Promise<boolean> {
  checkLimit ??= createRateLimit();
  return checkLimit(ip);
}
