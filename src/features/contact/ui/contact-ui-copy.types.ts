import type { ContactMessageValidationMessages } from '@/features/contact/contracts/contact-message.schema'
import type { ContactMessageField } from '@/features/contact/contracts/contact-result.types'

export interface ContactUiCopy {
  readonly title: string
  readonly introduction: string
  readonly illustration: {
    readonly moonTitle: string
    readonly rocketTitle: string
  }
  readonly form: {
    readonly formTitle: string
    readonly formSubtitle: string
    readonly fields: Readonly<
      Record<
        ContactMessageField,
        { readonly label: string; readonly placeholder: string }
      >
    >
    readonly buttonTexts: {
      readonly isSubmitting: string
      readonly isNotSubmitting: string
    }
  }
  readonly formErrorMessages: ContactMessageValidationMessages
  readonly submitToastMessages: {
    readonly success: { readonly title: string; readonly description: string }
    readonly error: { readonly title: string; readonly description: string }
    readonly rateLimited: {
      readonly title: string
      readonly description: string
    }
    readonly closeLabel: string
  }
}
