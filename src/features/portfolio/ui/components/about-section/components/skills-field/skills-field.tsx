'use client'

import { Button } from '@fradelli/ui/button'
import { useTranslations } from 'next-intl'
import { useCallback, useEffect, useRef, useState } from 'react'

import { usePrefersReducedMotion } from '@/hooks/use-prefers-reduced-motion'
import { useWindowResize } from '@/hooks/use-window-resize'

import { SkillBadge } from './components/skill-badge/skill-badge'
import { useFloatHardSkills } from './hooks/use-float-hard-skills'
import { useOrganizeHardSkills } from './hooks/use-organize-hard-skills'
import { skillsFieldStyles } from './skills-field.styles'
import type { SkillsFieldProps } from './skills-field.types'

export function SkillsField({ children, hardSkills }: SkillsFieldProps) {
  const translate = useTranslations('SkillsField')
  const hardSkillsSectionRef = useRef<HTMLDivElement | null>(null)
  const hardSkillsSectionBottomRef = useRef<HTMLDivElement | null>(null)
  const [isOrganized, setIsOrganized] = useState(false)
  const prefersReducedMotion = usePrefersReducedMotion()

  const { organizeHardSkills } = useOrganizeHardSkills({
    hardSkills,
    hardSkillsSectionRef,
    hardSkillsSectionBottomRef,
  })
  const { floatHardSkills, stopFloating } = useFloatHardSkills({
    hardSkills,
    hardSkillsSectionRef,
  })

  const handleResize = useCallback(() => {
    if (prefersReducedMotion || isOrganized) {
      organizeHardSkills(prefersReducedMotion ? 0 : undefined)
      return
    }

    floatHardSkills()
  }, [floatHardSkills, isOrganized, organizeHardSkills, prefersReducedMotion])

  useWindowResize({ callback: handleResize })

  useEffect(() => {
    stopFloating()
    if (prefersReducedMotion) {
      organizeHardSkills(0)
      return
    }

    if (isOrganized) {
      organizeHardSkills()
      return
    }

    floatHardSkills()
    return stopFloating
  }, [
    floatHardSkills,
    isOrganized,
    organizeHardSkills,
    prefersReducedMotion,
    stopFloating,
  ])

  const toggleSkillsLayout = useCallback(() => {
    if (prefersReducedMotion) return
    setIsOrganized((previousValue) => !previousValue)
  }, [prefersReducedMotion])

  return (
    <div ref={hardSkillsSectionRef} className={skillsFieldStyles.root}>
      {/* A click on a badge is a shortcut for the button below the content. */}
      <ul aria-label={translate('label')} onClick={toggleSkillsLayout}>
        {hardSkills.map((hardSkill) => (
          <SkillBadge
            key={hardSkill.id}
            id={hardSkill.id}
            name={hardSkill.name}
            iconKey={hardSkill.iconKey}
            isOrganized={prefersReducedMotion || isOrganized}
          />
        ))}
      </ul>
      {children}
      {!prefersReducedMotion && (
        <Button
          type="button"
          variant="outline"
          className={skillsFieldStyles.toggle}
          onClick={toggleSkillsLayout}
        >
          {translate(isOrganized ? 'disableGravity' : 'enableGravity')}
        </Button>
      )}
      <div
        ref={hardSkillsSectionBottomRef}
        className={skillsFieldStyles.bottomSpacer}
      />
    </div>
  )
}
