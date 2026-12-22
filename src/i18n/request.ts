import { getRequestConfig } from 'next-intl/server'

import { I18N_FALLBACK_TIME_ZONE, resolveLocale } from './config'
import { getAppMessages } from './messages'

export default getRequestConfig(async ({ requestLocale }) => {
  const locale = resolveLocale(await requestLocale)

  return {
    locale,
    messages: getAppMessages(locale),
    timeZone: I18N_FALLBACK_TIME_ZONE,
  }
})
