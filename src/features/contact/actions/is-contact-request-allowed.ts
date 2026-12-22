import 'server-only'

import { headers } from 'next/headers'

import { createRequestLimiter } from '../application/request-limiter'

const isAllowed = createRequestLimiter({ limit: 3, windowMs: 10 * 60 * 1000 })

export async function isContactRequestAllowed() {
  // Vercel sets this header itself, so a visitor cannot choose its value.
  const visitorAddress = (await headers()).get('x-real-ip') ?? 'unknown'

  return isAllowed(visitorAddress)
}
