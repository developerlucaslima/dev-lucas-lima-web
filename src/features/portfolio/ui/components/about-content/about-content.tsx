import { CardContent, CardFooter } from '@fradelli/ui/card'
import { CodeXml } from '@fradelli/ui/lucide-icons'
import Image from 'next/image'

import { AnimatedCard } from '@/components/shared/animated-card/animated-card'
import { BrandIcon } from '@/components/shared/brand-icon/brand-icon'
import { ScrollReveal } from '@/components/shared/scroll-reveal/scroll-reveal'

import { socialIcons } from './about-content.constants'
import { aboutContentStyles } from './about-content.styles'
import type { AboutContentProps } from './about-content.types'

export function AboutContent({ content, heroContent }: AboutContentProps) {
  return (
    <div className={aboutContentStyles.root}>
      <ScrollReveal className={aboutContentStyles.headingReveal}>
        <h2 className={aboutContentStyles.heading}>{content.sectionTitle}</h2>
        <div className={aboutContentStyles.headingRule} />
      </ScrollReveal>
      <div className={aboutContentStyles.contentContainer}>
        <div className={aboutContentStyles.contentRow}>
          <ScrollReveal className={aboutContentStyles.biography} fromX={-50}>
            <article>
              {content.paragraphs.map((paragraph) => (
                <p key={paragraph} className={aboutContentStyles.paragraph}>
                  {paragraph}
                </p>
              ))}
            </article>
          </ScrollReveal>

          <ScrollReveal className={aboutContentStyles.profile} fromX={50}>
            <div className={aboutContentStyles.profileImage}>
              <div className={aboutContentStyles.imageFrame}>
                <Image
                  src={content.image.src}
                  alt={content.image.alt}
                  width={content.image.width}
                  height={content.image.height}
                />
              </div>
              <div className={aboutContentStyles.aboutCardPosition}>
                <AnimatedCard className={aboutContentStyles.aboutCard}>
                  <h3 className={aboutContentStyles.cardTitle}>
                    <CodeXml
                      aria-hidden="true"
                      className={aboutContentStyles.codeIcon}
                      size={20}
                    />
                    <span className={aboutContentStyles.cardName}>
                      {content.aboutCard.title}
                    </span>
                  </h3>
                  <CardContent className={aboutContentStyles.cardContent}>
                    {heroContent.subtitles.map((subtitle) => (
                      <p key={subtitle} className={aboutContentStyles.subtitle}>
                        {subtitle}
                      </p>
                    ))}
                  </CardContent>
                  <CardFooter className={aboutContentStyles.cardFooter}>
                    {content.aboutCard.links.map((link) => {
                      return (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={link.accessibleName}
                          className={aboutContentStyles.links}
                        >
                          <BrandIcon
                            name={socialIcons[link.iconKey]}
                            size={20}
                          />
                        </a>
                      )
                    })}
                  </CardFooter>
                </AnimatedCard>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  )
}
