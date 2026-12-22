import { Badge } from '@fradelli/ui/badge'
import { Button } from '@fradelli/ui/button'
import { Card, CardTitle } from '@fradelli/ui/card'

import { ScrollReveal } from '@/components/shared/scroll-reveal/scroll-reveal'

import { professionalSummarySectionStyles as styles } from './professional-summary-section.styles'
import type { ProfessionalSummarySectionProps } from './professional-summary-section.types'
export function ProfessionalSummarySection({
  content,
}: ProfessionalSummarySectionProps) {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className={styles.section}
    >
      <ScrollReveal className={styles.headingReveal}>
        <h2 id="skills-heading" className={styles.heading}>
          {content.sectionTitle}
        </h2>
        <div className={styles.rule} />
      </ScrollReveal>
      <div className={styles.groups}>
        {content.groups.map((group) => (
          <ScrollReveal key={group.id}>
            <Card surface="solid" className={styles.card}>
              <CardTitle asChild className={styles.title}>
                <h3>{group.title}</h3>
              </CardTitle>
              <p className={styles.description}>{group.description}</p>
              <ul className={styles.technologies}>
                {group.technologies.map((technology) => (
                  <li key={technology}>
                    <Badge variant="secondary" className={styles.technology}>
                      {technology}
                    </Badge>
                  </li>
                ))}
              </ul>
            </Card>
          </ScrollReveal>
        ))}
      </div>
      <div className={styles.educationRow}>
        <ScrollReveal>
          <Card surface="solid" className={styles.card}>
            <CardTitle asChild className={styles.title}>
              <h3>{content.education.sectionTitle}</h3>
            </CardTitle>
            <p>{content.education.course}</p>
            <p className={styles.description}>
              {content.education.institution}
            </p>
            <p className={styles.completion}>{content.education.completion}</p>
            <Button asChild variant="link" className={styles.link}>
              <a
                href={content.education.institutionLink.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {content.education.institutionLink.label}
              </a>
            </Button>
            {content.education.diploma && (
              <Button asChild variant="link" className={styles.link}>
                <a
                  href={content.education.diploma.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {content.education.diploma.label}
                </a>
              </Button>
            )}
            <div className={styles.details}>
              <h4 className={styles.subtitle}>
                {content.education.complementary.title}
              </h4>
              <Button asChild variant="link" className={styles.link}>
                <a
                  href={content.education.complementary.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {content.education.complementary.link.label}
                </a>
              </Button>
              <ul className={styles.list}>
                {content.education.complementary.courses.map((course) => (
                  <li key={course.id}>
                    {course.label}
                    <span className={styles.courseCompletion}>
                      {' '}
                      — {course.completion}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        </ScrollReveal>
        <ScrollReveal>
          <Card surface="solid" className={styles.card}>
            <CardTitle asChild className={styles.title}>
              <h3>{content.languages.title}</h3>
            </CardTitle>
            <ul className={styles.list}>
              {content.languages.items.map((language) => (
                <li key={language}>{language}</li>
              ))}
            </ul>
            <div className={styles.details}>
              <h4 className={styles.subtitle}>
                {content.languages.certificate.title}
              </h4>
              <p className={styles.description}>
                {content.languages.certificate.scope}
              </p>
              <p className={styles.description}>
                {content.languages.certificate.issued}
              </p>
              <Button asChild variant="link" className={styles.link}>
                <a
                  href={content.languages.certificate.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {content.languages.certificate.linkLabel}
                </a>
              </Button>
            </div>
          </Card>
        </ScrollReveal>
      </div>
    </section>
  )
}
