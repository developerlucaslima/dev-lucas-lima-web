import assert from 'node:assert/strict'
import test from 'node:test'

import { createRequestLimiter } from '../src/features/contact/application/request-limiter.ts'

test('blocks a visitor above the limit and keeps the others free', () => {
  const isAllowed = createRequestLimiter({ limit: 3, windowMs: 1000 })

  assert.deepEqual(
    [0, 10, 20, 30].map((now) => isAllowed('a', now)),
    [true, true, true, false],
  )
  assert.equal(isAllowed('b', 30), true)
})

test('allows again when the oldest request leaves the window', () => {
  const isAllowed = createRequestLimiter({ limit: 2, windowMs: 1000 })
  isAllowed('a', 0)
  isAllowed('a', 500)

  assert.equal(isAllowed('a', 999), false)
  assert.equal(isAllowed('a', 1000), true)
  assert.equal(isAllowed('a', 1100), false)
  assert.equal(isAllowed('a', 1500), true)
})
