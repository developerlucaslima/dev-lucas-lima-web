import assert from 'node:assert/strict'
import test from 'node:test'

import { sendContactMessage } from '../src/features/contact/application/send-contact-message.ts'
import {
  contactMessageSchema,
  isContactValidationCode,
} from '../src/features/contact/contracts/contact-message.schema.ts'

const message = {
  name: 'Ada',
  email: 'ada@example.com',
  message: 'A message with more than twenty characters.',
}

test('sends the contact email with the visitor as reply-to', async () => {
  const sent = []
  await sendContactMessage(message, {
    send: async (email) => {
      sent.push(email)
    },
  })

  assert.equal(sent.length, 1)
  assert.equal(sent[0].replyTo, 'ada@example.com')
})

test('server validation reports codes that the UI can translate', () => {
  const invalid = [
    { ...message, name: 'A' },
    { ...message, name: 'A'.repeat(101) },
    { ...message, name: 'Ada\nBcc: x' },
    { ...message, email: 'ada' },
    { ...message, message: 'short' },
    { ...message, message: 'a'.repeat(5001) },
  ]
  const codes = invalid.map(
    (input) => contactMessageSchema.safeParse(input).error.issues[0].message,
  )

  assert.deepEqual(codes, [
    'nameMin',
    'nameMax',
    'nameControlCharacters',
    'emailInvalid',
    'messageMin',
    'messageMax',
  ])
  assert.ok(codes.every(isContactValidationCode))
})
