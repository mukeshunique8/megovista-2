'use client'

import { useEffect, useState } from 'react'

/** Fired by IntroLoader the moment its curtain starts lifting. */
export const INTRO_REVEAL_EVENT = 'megovista:intro-reveal'
/** Fired by IntroLoader once it has fully unmounted. */
export const INTRO_COMPLETE_EVENT = 'megovista:intro-complete'
export const INTRO_SEEN_ATTR = 'data-intro-seen'
export const INTRO_SELECTOR = '[data-megovista-intro]'

/**
 * Returns true when page content may start its entrance animations:
 * immediately if the intro already played (or is not mounted),
 * otherwise as soon as the intro curtain begins to lift.
 * Always false during SSR/first render, so markup hydrates identically.
 */
export function useIntroReady() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    if (root.hasAttribute(INTRO_SEEN_ATTR) || !document.querySelector(INTRO_SELECTOR)) {
      setReady(true)
      return
    }
    const onReveal = () => setReady(true)
    window.addEventListener(INTRO_REVEAL_EVENT, onReveal)
    window.addEventListener(INTRO_COMPLETE_EVENT, onReveal)
    return () => {
      window.removeEventListener(INTRO_REVEAL_EVENT, onReveal)
      window.removeEventListener(INTRO_COMPLETE_EVENT, onReveal)
    }
  }, [])

  return ready
}
