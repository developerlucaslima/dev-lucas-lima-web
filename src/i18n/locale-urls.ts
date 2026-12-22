import { SITE_URL } from '@/lib/site/site-url'

import type { AppLocale } from './config'
import { getPathname } from './navigation'

export function getLocaleUrl(locale: AppLocale) {
  return new URL(getPathname({ href: '/', locale }), SITE_URL).toString()
}

/** Values for `hreflang`. `x-default` is the URL that detects the language. */
export function getLanguageAlternates() {
  return {
    'en-US': getLocaleUrl('en-US'),
    'pt-BR': getLocaleUrl('pt-BR'),
    'x-default': new URL('/', SITE_URL).toString(),
  } satisfies Record<AppLocale | 'x-default', string>
}
