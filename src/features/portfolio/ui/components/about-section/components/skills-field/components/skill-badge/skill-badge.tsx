import { BrandIcon } from '@/components/shared/brand-icon/brand-icon'

import { hardSkillIcons } from './skill-badge.constants'
import { skillBadgeStyles } from './skill-badge.styles'
import type { SkillBadgeProps } from './skill-badge.types'

export function SkillBadge({
  id,
  name,
  iconKey,
  isOrganized,
}: SkillBadgeProps) {
  return (
    <li id={`hard-skill-${id}`} className={skillBadgeStyles.item}>
      <span className="sr-only">{name}</span>
      <div
        aria-hidden="true"
        data-is-organized={isOrganized}
        className={skillBadgeStyles.badge}
      >
        <BrandIcon
          name={hardSkillIcons[iconKey]}
          className={skillBadgeStyles.icon}
          size={25}
        />
        <span className={skillBadgeStyles.name}>{name}</span>
      </div>
    </li>
  )
}
