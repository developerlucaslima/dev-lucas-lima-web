'use client'

import { heroIntroStyles } from './hero-intro.styles'
import type { HeroIntroProps } from './hero-intro.types'
import { useFadeIn } from './hooks/use-fade-in'
import { useScrollFadeOut } from './hooks/use-scroll-fade-out'
import { useTypewriter } from './hooks/use-typewriter'

export function HeroIntro({ subtitles, scrollDown }: HeroIntroProps) {
  const { textRef } = useTypewriter<HTMLSpanElement>({ texts: subtitles })
  const subtitleRef = useFadeIn<HTMLParagraphElement>()
  const scrollMessageRef = useScrollFadeOut<HTMLParagraphElement>()

  return (
    <>
      <div className={heroIntroStyles.subtitleContainer}>
        <p className="sr-only">{subtitles.join(', ')}</p>
        <p
          ref={subtitleRef}
          aria-hidden="true"
          className={heroIntroStyles.subtitle}
        >
          <span>&lt;</span>
          <span ref={textRef}>{subtitles[0]}</span>
          <span className={heroIntroStyles.caret}>|</span>
          <span>/&gt;</span>
        </p>
      </div>

      <p ref={scrollMessageRef} className={heroIntroStyles.scrollMessage}>
        {scrollDown}
      </p>
    </>
  )
}
