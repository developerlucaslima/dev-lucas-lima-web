import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@fradelli/ui/tooltip'
import { useTranslations } from 'next-intl'

import { BrandIcon } from '@/components/shared/brand-icon/brand-icon'

import { hardSkillIcons } from './skill-badge.constants'
import { skillBadgeStyles } from './skill-badge.styles'
import type { SkillBadgeProps } from './skill-badge.types'

export function SkillBadge({
  id,
  name,
  iconKey,
  onClick,
  isOrganized,
  isMotionDisabled = false,
}: SkillBadgeProps) {
  const translate = useTranslations('SkillBadge')

  return (
    <Tooltip>
      <TooltipTrigger
        type="button"
        disabled={isMotionDisabled}
        id={`hard-skill-${id}`}
        aria-label={translate('toggleLayout', { skill: name })}
        aria-pressed={isOrganized}
        className={skillBadgeStyles.trigger}
        onClick={onClick}
      >
        <div data-is-organized={isOrganized} className={skillBadgeStyles.badge}>
          <BrandIcon
            name={hardSkillIcons[iconKey]}
            className={skillBadgeStyles.icon}
            size={25}
          />
          <span aria-hidden="true" className={skillBadgeStyles.name}>
            {name}
          </span>
        </div>
      </TooltipTrigger>
      <TooltipContent>
        <p className={skillBadgeStyles.tooltip}>
          {isMotionDisabled
            ? translate('motionDisabled')
            : isOrganized
              ? translate('disableGravity')
              : translate('enableGravity')}
        </p>
      </TooltipContent>
    </Tooltip>
  )
}
