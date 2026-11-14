// Rate Limiting Utility (Supports Upstash Redis and graceful in-memory token bucket fallback)

interface RateLimitRecord {
  count: number;
  resetAt: number;
}

const memoryRateLimits = new Map<string, RateLimitRecord>();

/**
 * Checks and increments rate limit counter.
 * @param key unique identifier (e.g. `paste-create:127.0.0.1` or `unlock:slug:ip`)
 * @param limit maximum allowed actions
 * @param windowSec time window in seconds
 */
export async function checkRateLimit(
  key: string,
  limit: number,
  windowSec: number
): Promise<{ success: boolean; remaining: number; resetInSec: number }> {
  // If Upstash Redis credentials exist, we can use HTTP REST
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (redisUrl && redisToken) {
    try {
      // In production, pipeline INCR and EXPIRE via Upstash REST API
      const resp = await fetch(`${redisUrl}/pipeline`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${redisToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify([
          ["INCR", key],
          ["EXPIRE", key, windowSec],
        ]),
      });
      const data = await resp.json();
      const current = data[0]?.result || 1;
      return {
        success: current <= limit,
        remaining: Math.max(0, limit - current),
        resetInSec: windowSec,
      };
    } catch {
      // Fallback to local memory limiter on error
    }
  }

  // In-Memory Rate Limiting Fallback
  const now = Date.now();
  const record = memoryRateLimits.get(key);

  if (!record || now > record.resetAt) {
    memoryRateLimits.set(key, { count: 1, resetAt: now + windowSec * 1000 });
    return { success: true, remaining: limit - 1, resetInSec: windowSec };
  }

  if (record.count >= limit) {
    const resetInSec = Math.ceil((record.resetAt - now) / 1000);
    return { success: false, remaining: 0, resetInSec };
  }

  record.count += 1;
  const resetInSec = Math.ceil((record.resetAt - now) / 1000);
  return { success: true, remaining: limit - record.count, resetInSec };
}

