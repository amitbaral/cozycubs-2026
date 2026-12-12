const hits = new Map();

function isRateLimitedInMemory(key, limit, windowMs) {
  const now = Date.now();
  const recent = (hits.get(key) || []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > limit;
}

/**
 * Fixed-window limiter. Serverless instances don't share memory, so when an Upstash Redis REST store is
 * configured (UPSTASH_REDIS_REST_URL/TOKEN, or the KV_REST_API_* names Vercel injects) the count lives there.
 * Without one, or if the store is unreachable, it falls back to a best-effort per-instance count.
 */
export async function isRateLimited(key, limit = 5, windowMs = 10 * 60 * 1000) {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;

  if (url && token) {
    try {
      const redisKey = `ratelimit:${key}`;
      const res = await fetch(`${url.replace(/\/$/, '')}/pipeline`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify([['INCR', redisKey], ['PEXPIRE', redisKey, windowMs, 'NX']]),
        cache: 'no-store',
        signal: AbortSignal.timeout(2000)
      });
      const [count] = await res.json();
      if (res.ok && typeof count?.result === 'number') return count.result > limit;
      console.error('Rate limit store returned an unexpected response; using in-memory fallback', res.status);
    } catch (err) {
      console.error('Rate limit store unavailable; using in-memory fallback:', err.message);
    }
  }
  return isRateLimitedInMemory(key, limit, windowMs);
}
