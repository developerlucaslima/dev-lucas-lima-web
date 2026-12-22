import { z } from 'zod'

const hasHeaderControlCharacters = (value: string) =>
  Array.from(value).some((character) => {
    const codePoint = character.codePointAt(0) ?? 0

    return codePoint <= 0x1f || (codePoint >= 0x7f && codePoint <= 0x9f)
  })

export const CONTACT_VALIDATION_CODES = [
  'nameMin',
  'nameMax',
  'nameControlCharacters',
  'emailInvalid',
  'messageMin',
  'messageMax',
] as const

export type ContactValidationCode = (typeof CONTACT_VALIDATION_CODES)[number]

export type ContactMessageValidationMessages = Readonly<
  Record<ContactValidationCode, string>
>

export function createContactMessageSchema(
  messages: ContactMessageValidationMessages,
) {
  return z
    .object({
      name: z
        .string()
        .trim()
        .min(2, { message: messages.nameMin })
        .max(100, { message: messages.nameMax })
        .refine((name) => !hasHeaderControlCharacters(name), {
          message: messages.nameControlCharacters,
        }),
      email: z
        .string()
        .trim()
        .max(254, { message: messages.emailInvalid })
        .email({ message: messages.emailInvalid }),
      message: z
        .string()
        .trim()
        .min(20, { message: messages.messageMin })
        .max(5000, { message: messages.messageMax }),
    })
    .strict()
}

/** Server schema: each message is a code, and the UI shows it in the active language. */
export const contactMessageSchema = createContactMessageSchema({
  nameMin: 'nameMin',
  nameMax: 'nameMax',
  nameControlCharacters: 'nameControlCharacters',
  emailInvalid: 'emailInvalid',
  messageMin: 'messageMin',
  messageMax: 'messageMax',
} satisfies Record<ContactValidationCode, ContactValidationCode>)

export function isContactValidationCode(
  value: string,
): value is ContactValidationCode {
  return CONTACT_VALIDATION_CODES.some((code) => code === value)
}

export type ContactMessageInput = z.infer<typeof contactMessageSchema>
