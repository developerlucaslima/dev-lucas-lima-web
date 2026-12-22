import { defineRouting } from 'next-intl/routing'

import { DEFAULT_LOCALE, LOCALE_COOKIE_NAME, SUPPORTED_LOCALES } from './config'

const ONE_YEAR_IN_SECONDS = 60 * 60 * 24 * 365

/** Each language has its own URL. `/` redirects to the visitor's language. */
export const routing = defineRouting({
  locales: SUPPORTED_LOCALES,
  defaultLocale: DEFAULT_LOCALE,
  localePrefix: {
    mode: 'always',
    prefixes: { 'en-US': '/en', 'pt-BR': '/pt' },
  },
  localeCookie: { name: LOCALE_COOKIE_NAME, maxAge: ONE_YEAR_IN_SECONDS },
})
