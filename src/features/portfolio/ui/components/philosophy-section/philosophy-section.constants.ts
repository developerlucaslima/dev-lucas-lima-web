import {
  Clock,
  Clover,
  HandHelping,
  SmilePlus,
} from '@fradelli/ui/lucide-icons'

import type { PhilosophyIconKey } from '@/features/portfolio/content/portfolio-content.types'

export const philosophyIcons = {
  clock: Clock,
  clover: Clover,
  handHelping: HandHelping,
  smilePlus: SmilePlus,
} satisfies Record<PhilosophyIconKey, typeof Clock>
