import type { ContactValidationCode } from './contact-message.schema'

export type ContactMessageField = 'name' | 'email' | 'message'

export type ContactFieldErrors = Partial<
  Record<ContactMessageField, ContactValidationCode>
>

export type ContactMessageResult =
  | { status: 'success' }
  | { status: 'validation_error'; fieldErrors: ContactFieldErrors }
  | { status: 'rate_limited' }
  | { status: 'unavailable' }
  | { status: 'unexpected_error' }
