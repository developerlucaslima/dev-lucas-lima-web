import { Button } from '@fradelli/ui/button'
import { useLocale, useTranslations } from 'next-intl'

import { SUPPORTED_LOCALES } from '../config'
import { Link } from '../navigation'
import { localeAbbreviations, localeLabels } from './locale-switcher.constants'
import { localeSwitcherStyles } from './locale-switcher.styles'

export function LocaleSwitcher() {
  const activeLocale = useLocale()
  const translate = useTranslations('LocaleSwitcher')

  return (
    <nav aria-label={translate('label')} className={localeSwitcherStyles.group}>
      {SUPPORTED_LOCALES.map((locale) => (
        <Button
          asChild
          variant={locale === activeLocale ? 'default' : 'ghost'}
          size="sm"
          key={locale}
          className={localeSwitcherStyles.button}
        >
          <Link
            aria-current={locale === activeLocale ? 'page' : undefined}
            aria-label={translate(localeLabels[locale])}
            href="/"
            hrefLang={locale}
            locale={locale}
            scroll={false}
          >
            {localeAbbreviations[locale]}
          </Link>
        </Button>
      ))}
    </nav>
  )
}
