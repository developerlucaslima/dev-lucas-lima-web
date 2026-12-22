import { CardContent, CardFooter, CardTitle } from '@fradelli/ui/card'

import { AnimatedCard } from '@/components/shared/animated-card/animated-card'
import { ScrollReveal } from '@/components/shared/scroll-reveal/scroll-reveal'
import { SectionHeader } from '@/components/shared/section-header/section-header'

import { philosophyIcons } from './philosophy-section.constants'
import { philosophySectionStyles } from './philosophy-section.styles'
import type { PhilosophySectionProps } from './philosophy-section.types'

export function PhilosophySection({ content }: PhilosophySectionProps) {
  return (
    <section
      id="philosophy"
      aria-labelledby="philosophy-heading"
      className={philosophySectionStyles.section}
    >
      <SectionHeader id="philosophy-heading" title={content.sectionTitle} />
      <div className={philosophySectionStyles.cards}>
        {content.cards.map((card, index) => {
          const Icon = philosophyIcons[card.iconKey]

          return (
            <ScrollReveal
              key={card.title}
              fromX={index % 2 === 0 ? 40 : -40}
              delay={index * 0.15}
            >
              <AnimatedCard className={philosophySectionStyles.card}>
                <CardTitle
                  asChild
                  className={philosophySectionStyles.cardTitle}
                >
                  <h3>
                    <Icon className={philosophySectionStyles.icon} size={20} />
                    <span>{card.title}</span>
                  </h3>
                </CardTitle>
                <CardContent className={philosophySectionStyles.description}>
                  {card.description}
                </CardContent>
                <CardFooter className={philosophySectionStyles.footer}>
                  {card.footer}
                </CardFooter>
              </AnimatedCard>
            </ScrollReveal>
          )
        })}
      </div>
    </section>
  )
}
