import type { ReactNode } from 'react'

export interface SectionHeaderProps {
  /** Id that the section uses in `aria-labelledby`. */
  readonly id: string
  readonly title: string
  /** Text below the title. */
  readonly children?: ReactNode
}
