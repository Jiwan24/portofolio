export const RATE_LIMIT = {
  windowMs: 10 * 60 * 1000,
  maxRequests: 5,
} as const;

interface Bucket {
  count: number;
  resetAt: number;
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

// In-memory limiter for the MVP. On Vercel this is per warm serverless
// instance, so it slows bursts rather than enforcing a global quota.
// shortcut: replace with a shared store (e.g. Upstash Redis) if abuse spans instances.
const MAX_BUCKETS = 5000;

type RateLimitGlobal = typeof globalThis & {
  __contactRateLimitStore?: Map<string, Bucket>;
};

function getStore(): Map<string, Bucket> {
  const globalStore = globalThis as RateLimitGlobal;
  if (!globalStore.__contactRateLimitStore) {
    globalStore.__contactRateLimitStore = new Map<string, Bucket>();
  }
  return globalStore.__contactRateLimitStore;
}

function pruneStore(store: Map<string, Bucket>, now: number) {
  for (const [key, bucket] of store) {
    if (bucket.resetAt <= now) store.delete(key);
  }

  while (store.size >= MAX_BUCKETS) {
    const oldestKey = store.keys().next().value;
    if (oldestKey === undefined) break;
    store.delete(oldestKey);
  }
}

export function checkRateLimit(
  key: string,
  now = Date.now(),
): RateLimitResult {
  const store = getStore();
  const existing = store.get(key);

  if (!existing || existing.resetAt <= now) {
    if (store.size >= MAX_BUCKETS) pruneStore(store, now);
    store.set(key, { count: 1, resetAt: now + RATE_LIMIT.windowMs });
    return {
      allowed: true,
      remaining: RATE_LIMIT.maxRequests - 1,
      retryAfterSeconds: 0,
    };
  }

  if (existing.count >= RATE_LIMIT.maxRequests) {
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.max(
        1,
        Math.ceil((existing.resetAt - now) / 1000),
      ),
    };
  }

  existing.count += 1;
  return {
    allowed: true,
    remaining: RATE_LIMIT.maxRequests - existing.count,
    retryAfterSeconds: 0,
  };
}

export function resetRateLimit(key?: string) {
  const store = getStore();
  if (key === undefined) store.clear();
  else store.delete(key);
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}
