import type { BrandIconName } from '@/components/shared/brand-icon/brand-icon.types'
import type { SocialIconKey } from '@/features/portfolio/content/portfolio-content.types'

export const socialIcons = {
  github: 'github',
  linkedin: 'linkedin',
} satisfies Record<SocialIconKey, BrandIconName>
