import { Button } from '@fradelli/ui/button'
import { CardContent, CardFooter, CardTitle } from '@fradelli/ui/card'
import { CodeXml } from '@fradelli/ui/lucide-icons'
import Image from 'next/image'

import { AnimatedCard } from '@/components/shared/animated-card/animated-card'
import { BrandIcon } from '@/components/shared/brand-icon/brand-icon'
import { ScrollReveal } from '@/components/shared/scroll-reveal/scroll-reveal'
import { SectionHeader } from '@/components/shared/section-header/section-header'

import { socialIcons } from './about-content.constants'
import { aboutContentStyles } from './about-content.styles'
import type { AboutContentProps } from './about-content.types'

export function AboutContent({ content, heroContent }: AboutContentProps) {
  return (
    <div className={aboutContentStyles.root}>
      <SectionHeader id="about-heading" title={content.sectionTitle} />
      <div className={aboutContentStyles.contentContainer}>
        <div className={aboutContentStyles.contentRow}>
          <ScrollReveal className={aboutContentStyles.biography} fromX={-50}>
            <div>
              {content.paragraphs.map((paragraph) => (
                <p key={paragraph} className={aboutContentStyles.paragraph}>
                  {paragraph}
                </p>
              ))}
            </div>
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
                  <CardTitle asChild className={aboutContentStyles.cardTitle}>
                    <h3>
                      <CodeXml
                        aria-hidden="true"
                        className={aboutContentStyles.codeIcon}
                        size={20}
                      />
                      <span className={aboutContentStyles.cardName}>
                        {content.aboutCard.title}
                      </span>
                    </h3>
                  </CardTitle>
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
                        <Button
                          key={link.href}
                          asChild
                          variant="ghost"
                          size="icon-lg"
                        >
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={link.accessibleName}
                          >
                            <BrandIcon
                              name={socialIcons[link.iconKey]}
                              size={20}
                            />
                          </a>
                        </Button>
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
