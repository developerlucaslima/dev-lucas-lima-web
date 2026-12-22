import type { MetadataRoute } from 'next'

import { SUPPORTED_LOCALES } from '@/i18n/config'
import { getLanguageAlternates, getLocaleUrl } from '@/i18n/locale-urls'

export default function sitemap(): MetadataRoute.Sitemap {
  return SUPPORTED_LOCALES.map((locale) => ({
    url: getLocaleUrl(locale),
    alternates: { languages: getLanguageAlternates() },
  }))
}
