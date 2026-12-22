import { toast } from '@fradelli/ui/toast'
import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useMemo } from 'react'
import { useForm } from 'react-hook-form'

import { submitContactMessage } from '@/features/contact/actions/submit-contact-message'
import {
  type ContactMessageInput,
  createContactMessageSchema,
} from '@/features/contact/contracts/contact-message.schema'
import type {
  ContactMessageField,
  ContactMessageResult,
} from '@/features/contact/contracts/contact-result.types'
import type { ContactUiCopy } from '@/features/contact/ui/contact-ui-copy.types'

const DEFAULT_VALUES: ContactMessageInput = {
  name: '',
  email: '',
  message: '',
}

const FIELDS = [
  'name',
  'email',
  'message',
] as const satisfies readonly ContactMessageField[]

interface ContactMeSubmitProps {
  formErrorMessages: ContactUiCopy['formErrorMessages']
  shouldAnimate: () => void
  submitToastMessages: ContactUiCopy['submitToastMessages']
}

export function useContactMeSubmit({
  formErrorMessages,
  shouldAnimate,
  submitToastMessages,
}: ContactMeSubmitProps) {
  const schema = useMemo(
    () => createContactMessageSchema(formErrorMessages),
    [formErrorMessages],
  )
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    getFieldState,
    setError,
    trigger,
  } = useForm<ContactMessageInput>({
    defaultValues: DEFAULT_VALUES,
    resolver: zodResolver(schema),
  })

  useEffect(() => {
    const invalidFields = schema
      .keyof()
      .options.filter((field) => getFieldState(field).invalid)

    if (invalidFields.length > 0) trigger(invalidFields)
  }, [getFieldState, schema, trigger])

  const onSubmit = async (data: ContactMessageInput) => {
    let result: ContactMessageResult

    try {
      result = await submitContactMessage(data)
    } catch {
      result = { status: 'unexpected_error' }
    }

    if (result.status === 'validation_error') {
      const { fieldErrors } = result
      const invalidFields = FIELDS.filter((field) => fieldErrors[field])

      invalidFields.forEach((field, index) => {
        const code = fieldErrors[field]
        if (!code) return
        setError(
          field,
          { type: 'server', message: formErrorMessages[code] },
          { shouldFocus: index === 0 },
        )
      })
      if (invalidFields.length > 0) return
    }

    if (result.status !== 'success') {
      toast.add({
        type: 'error',
        title: submitToastMessages.error.title,
        description: submitToastMessages.error.description,
      })
      return
    }
    toast.add({
      type: 'success',
      title: submitToastMessages.success.title,
      description: submitToastMessages.success.description,
    })
    reset()
    shouldAnimate()
  }

  return {
    register,
    handleSubmit,
    errors,
    isSubmitting,
    onSubmit,
  }
}
