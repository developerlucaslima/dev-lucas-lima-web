import { Button, buttonVariants } from '@fradelli/ui/button'
import { Card, CardTitle } from '@fradelli/ui/card'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@fradelli/ui/collapsible'
import { ChevronRight } from '@fradelli/ui/lucide-icons'

import { cn } from '@/lib/styles/cn'

import { experienceCardStyles } from './experience-card.styles'
import type { ExperienceCardProps } from './experience-card.types'
export function ExperienceCard({
  content,
  detailsLabel,
  companyLinkLabel,
}: ExperienceCardProps) {
  return (
    <article aria-labelledby={`experience-${content.id}`}>
      <Card surface="solid" className={experienceCardStyles.card}>
        <p className={experienceCardStyles.date}>{content.date}</p>
        <CardTitle asChild className={experienceCardStyles.company}>
          <h3 id={`experience-${content.id}`}>{content.company}</h3>
        </CardTitle>
        <p className={experienceCardStyles.role}>{content.title}</p>
        <p className={experienceCardStyles.summary}>{content.summary}</p>
        {content.contributions.length > 0 && (
          <Collapsible className={experienceCardStyles.details}>
            <CollapsibleTrigger
              aria-label={`${detailsLabel}: ${content.company}`}
              className={cn(
                buttonVariants({ variant: 'ghost' }),
                experienceCardStyles.trigger,
              )}
            >
              {detailsLabel}
              <ChevronRight
                aria-hidden="true"
                className={experienceCardStyles.chevron}
              />
            </CollapsibleTrigger>
            <CollapsibleContent hiddenUntilFound>
              <ul className={experienceCardStyles.contributions}>
                {content.contributions.map((contribution) => (
                  <li key={contribution}>{contribution}</li>
                ))}
              </ul>
            </CollapsibleContent>
          </Collapsible>
        )}
        {content.href && (
          <Button asChild variant="link" className={experienceCardStyles.link}>
            <a href={content.href} target="_blank" rel="noopener noreferrer">
              {companyLinkLabel} · {content.company}
            </a>
          </Button>
        )}
      </Card>
    </article>
  )
}
