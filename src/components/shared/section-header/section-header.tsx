import { ScrollReveal } from '@/components/shared/scroll-reveal/scroll-reveal'

import { sectionHeaderStyles } from './section-header.styles'
import type { SectionHeaderProps } from './section-header.types'

/** Title of a page section, with the same size and rule in every section. */
export function SectionHeader({ id, title, children }: SectionHeaderProps) {
  return (
    <ScrollReveal className={sectionHeaderStyles.root}>
      <h2 id={id} className={sectionHeaderStyles.title}>
        {title}
      </h2>
      <div className={sectionHeaderStyles.rule} />
      {children}
    </ScrollReveal>
  )
}
