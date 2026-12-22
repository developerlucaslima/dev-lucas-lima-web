import '../globals.css'

import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from 'next-intl/server'

import { ThemeProvider } from '@/components/shared/theme-provider/theme-provider'
import { isSupportedLocale, SUPPORTED_LOCALES } from '@/i18n/config'
import { I18nClientProvider } from '@/i18n/i18n-client-provider/i18n-client-provider'
import { getLanguageAlternates, getLocaleUrl } from '@/i18n/locale-urls'
import { SITE_URL } from '@/lib/site/site-url'

import { fontVariables } from '../fonts'

interface LocaleLayoutProps {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }))
}

export async function generateMetadata({
  params,
}: LocaleLayoutProps): Promise<Metadata> {
  const { locale } = await params
  if (!isSupportedLocale(locale)) notFound()

  const translate = await getTranslations({ locale, namespace: 'Metadata' })
  const title = translate('title')
  const description = translate('description')
  const url = getLocaleUrl(locale)

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: { canonical: url, languages: getLanguageAlternates() },
    openGraph: {
      type: 'website',
      siteName: title,
      title,
      description,
      url,
      locale: locale.replace('-', '_'),
    },
  }
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<LocaleLayoutProps>) {
  const { locale } = await params
  if (!isSupportedLocale(locale)) notFound()

  setRequestLocale(locale)
  const messages = await getMessages()

  return (
    <html
      lang={locale}
      className={`${fontVariables} dark`}
      suppressHydrationWarning
    >
      <body className="bg-background text-foreground font-sans antialiased">
        <I18nClientProvider locale={locale} messages={messages}>
          <ThemeProvider>{children}</ThemeProvider>
        </I18nClientProvider>
      </body>
    </html>
  )
}
