import { Toaster } from '@fradelli/ui/toast'
import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'

import { ContactSection } from '@/features/contact/ui/components/contact-section/contact-section'
import { getLocaleContactCopy } from '@/features/contact/ui/get-locale-contact-copy'
import { getPortfolioContent } from '@/features/portfolio/content/get-portfolio-content'
import { AboutContent } from '@/features/portfolio/ui/components/about-content/about-content'
import { AboutSection } from '@/features/portfolio/ui/components/about-section/about-section'
import { HeroSection } from '@/features/portfolio/ui/components/hero-section/hero-section'
import { JourneySection } from '@/features/portfolio/ui/components/journey-section/journey-section'
import { PhilosophySection } from '@/features/portfolio/ui/components/philosophy-section/philosophy-section'
import { PortfolioFooter } from '@/features/portfolio/ui/components/portfolio-footer/portfolio-footer'
import { PortfolioNavigation } from '@/features/portfolio/ui/components/portfolio-navigation/portfolio-navigation'
import { ProductsSection } from '@/features/portfolio/ui/components/products-section/products-section'
import { ProfessionalSummarySection } from '@/features/portfolio/ui/components/professional-summary-section/professional-summary-section'
import { SpaceBackground } from '@/features/portfolio/ui/components/space-background/space-background'
import { isSupportedLocale } from '@/i18n/config'
import { LocaleSwitcher } from '@/i18n/locale-switcher/locale-switcher'

/** The page is static. A daily refresh keeps the footer year right. */
export const revalidate = 86400

interface HomeProps {
  params: Promise<{ locale: string }>
}

export default async function Home({ params }: HomeProps) {
  const { locale } = await params
  if (!isSupportedLocale(locale)) notFound()

  setRequestLocale(locale)
  const content = getPortfolioContent(locale)
  const contactCopy = getLocaleContactCopy(locale)

  return (
    <div className="min-h-screen max-w-screen overflow-hidden">
      <a href="#content" className="skip-link">
        {content.navigation.skipLabel}
      </a>
      <Toaster
        closeLabel={contactCopy.submitToastMessages.closeLabel}
        timeout={7000}
      />
      <SpaceBackground />
      <header>
        <LocaleSwitcher />
        <HeroSection content={content.hero} />
        <PortfolioNavigation
          label={content.navigation.label}
          links={content.navigation.links}
        />
      </header>
      <main id="content" tabIndex={-1}>
        <AboutSection hardSkills={content.hardSkills}>
          <AboutContent content={content.about} heroContent={content.hero} />
        </AboutSection>
        <ProductsSection content={content.products} />
        <JourneySection content={content.journey} />
        <ProfessionalSummarySection content={content.professionalSummary} />
        <PhilosophySection content={content.philosophy} />
        <ContactSection copy={contactCopy} />
      </main>
      <PortfolioFooter name={content.hero.sectionTitle} />
    </div>
  )
}
