import { SectionHeader } from '@/components/shared/section-header/section-header'
import { ContactScene } from '@/features/contact/ui/components/contact-scene/contact-scene'

import { contactSectionStyles } from './contact-section.styles'
import type { ContactSectionProps } from './contact-section.types'

export function ContactSection({ copy }: ContactSectionProps) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className={contactSectionStyles.section}
    >
      <SectionHeader id="contact-heading" title={copy.title}>
        <p className={contactSectionStyles.introduction}>{copy.introduction}</p>
      </SectionHeader>
      <ContactScene copy={copy} />
    </section>
  )
}
