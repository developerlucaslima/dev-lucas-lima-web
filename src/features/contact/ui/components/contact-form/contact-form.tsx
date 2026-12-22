'use client'

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@fradelli/ui/card'
import { Field, FieldError, FieldLabel } from '@fradelli/ui/field'
import { Input } from '@fradelli/ui/input'
import { Send } from '@fradelli/ui/lucide-icons'
import { PendingButton } from '@fradelli/ui/pending-button'
import { Textarea } from '@fradelli/ui/textarea'

import { textInputs } from './contact-form.constants'
import { contactFormStyles } from './contact-form.styles'
import type { ContactFormProps } from './contact-form.types'
import { useContactMeSubmit } from './hooks/use-contact-me-submit'

export function ContactForm({
  copy,
  formErrorMessages,
  submitToastMessages,
  shouldAnimate,
}: ContactFormProps) {
  const { errors, handleSubmit, isSubmitting, onSubmit, register } =
    useContactMeSubmit({
      formErrorMessages,
      shouldAnimate,
      submitToastMessages,
    })

  return (
    <Card surface="solid" className={contactFormStyles.card}>
      <CardHeader className={contactFormStyles.header}>
        <CardTitle asChild className={contactFormStyles.title}>
          <h3>{copy.formTitle}</h3>
        </CardTitle>
        <CardDescription className={contactFormStyles.description}>
          {copy.formSubtitle}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          noValidate
          onSubmit={handleSubmit(onSubmit)}
          className={contactFormStyles.form}
        >
          {textInputs.map(({ name: fieldName, type }) => {
            const field = copy.fields[fieldName]
            const fieldError = errors[fieldName]?.message
            const errorId = `${fieldName}-error`

            return (
              <Field
                key={fieldName}
                data-invalid={Boolean(fieldError)}
                className={contactFormStyles.field}
              >
                <FieldLabel htmlFor={fieldName}>{field.label}</FieldLabel>
                <Input
                  id={fieldName}
                  type={type}
                  placeholder={field.placeholder}
                  autoComplete={fieldName}
                  aria-invalid={Boolean(fieldError)}
                  aria-describedby={fieldError ? errorId : undefined}
                  {...register(fieldName)}
                />
                {fieldError && (
                  <FieldError id={errorId}>{fieldError}</FieldError>
                )}
              </Field>
            )
          })}
          <Field
            data-invalid={Boolean(errors.message)}
            className={contactFormStyles.field}
          >
            <FieldLabel htmlFor="message">
              {copy.fields.message.label}
            </FieldLabel>
            <Textarea
              id="message"
              placeholder={copy.fields.message.placeholder}
              className={contactFormStyles.message}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'message-error' : undefined}
              {...register('message')}
            />
            {errors.message && (
              <FieldError id="message-error">
                {errors.message.message}
              </FieldError>
            )}
          </Field>
          <CardFooter>
            <PendingButton
              className={contactFormStyles.submitButton}
              variant="default"
              type="submit"
              pending={isSubmitting}
              pendingLabel={copy.buttonTexts.isSubmitting}
            >
              <Send aria-hidden="true" />
              {copy.buttonTexts.isNotSubmitting}
            </PendingButton>
          </CardFooter>
        </form>
      </CardContent>
    </Card>
  )
}
