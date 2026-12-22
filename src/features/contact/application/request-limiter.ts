interface RequestLimiterOptions {
  limit: number
  windowMs: number
}

/**
 * Counts requests per key in a sliding window, in memory.
 * Each server instance has its own count.
 */
export function createRequestLimiter({
  limit,
  windowMs,
}: RequestLimiterOptions) {
  const requestTimes = new Map<string, number[]>()

  function removeExpired(now: number) {
    for (const [key, times] of requestTimes) {
      const recentTimes = times.filter((time) => now - time < windowMs)

      if (recentTimes.length > 0) requestTimes.set(key, recentTimes)
      else requestTimes.delete(key)
    }
  }

  return function isAllowed(key: string, now = Date.now()) {
    removeExpired(now)

    const times = requestTimes.get(key) ?? []
    if (times.length >= limit) return false

    requestTimes.set(key, [...times, now])
    return true
  }
}
