// In-memory token bucket rate limiter for public order creation and demo endpoints
interface RateLimitRecord {
  tokens: number;
  lastRefill: number;
}

const rateLimitMap = new Map<string, RateLimitRecord>();

export function checkRateLimit(
  identifier: string,
  capacity: number = 5,
  refillRatePerSec: number = 0.5
): { allowed: boolean; remaining: number } {
  const now = Date.now();
  const record = rateLimitMap.get(identifier) || {
    tokens: capacity,
    lastRefill: now,
  };

  const elapsedSeconds = (now - record.lastRefill) / 1000;
  record.tokens = Math.min(capacity, record.tokens + elapsedSeconds * refillRatePerSec);
  record.lastRefill = now;

  if (record.tokens >= 1) {
    record.tokens -= 1;
    rateLimitMap.set(identifier, record);
    return { allowed: true, remaining: Math.floor(record.tokens) };
  } else {
    rateLimitMap.set(identifier, record);
    return { allowed: false, remaining: 0 };
  }
}
