'use client'

import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { Plus_Jakarta_Sans } from 'next/font/google'
import { motion, useReducedMotion } from 'framer-motion'
import { introContent } from '@/src/content/megovista'
import {
  INTRO_COMPLETE_EVENT,
  INTRO_REVEAL_EVENT,
  INTRO_SEEN_ATTR,
} from '@/components/intro/useIntroReady'

/**
 * Typography-only cinematic intro.
 * The MEGOVISTA wordmark is filled from the bottom by an organic rising wave,
 * clipped strictly to the glyph shapes, then the dark overlay lifts away.
 *
 * - Plays once per browser session (sessionStorage); a pre-paint script hides it
 *   on repeat loads so there is no flash.
 * - Locks scrolling (wheel/touch/keys + Lenis if present) while active.
 * - Respects prefers-reduced-motion.
 */

const wordmarkFont = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['800'],
  display: 'block',
})

const STORAGE_KEY = 'mv-intro-seen'
const SEEN_ATTR = INTRO_SEEN_ATTR
const COMPLETE_EVENT = INTRO_COMPLETE_EVENT

// SVG user-space geometry (font-size 100, baseline at y = 0)
const FONT_SIZE = 100
const CAP_HEIGHT = 72 // Plus Jakarta Sans cap height ≈ 0.72em
const PAD_X = 2
const PAD_Y = 4
const WAVE_AMP = 4.2
const WAVE_LEN = 64
const LIQUID_DEPTH = CAP_HEIGHT * 3

// Rise range: from just under the baseline to fully above the cap line
const RISE_FROM = WAVE_AMP * 2 + 4
const RISE_TO = -(CAP_HEIGHT + WAVE_AMP * 4 + 8)

// Timing (seconds)
const INK_FADE = 0.7
const FILL_DELAY = 0.35
const FILL_DURATION = 2.8
const HOLD_MS = 550
const EXIT_WORD = 0.95
const EXIT_CURTAIN = 1.15
const EXIT_CURTAIN_DELAY = 0.18

const EASE_LIQUID = [0.62, 0.02, 0.28, 1] as const
const EASE_CINEMA = [0.76, 0, 0.24, 1] as const

type Phase = 'idle' | 'fill' | 'exit' | 'done'
type Box = { x: number; width: number }

const PRE_PAINT_SCRIPT = `try{if(sessionStorage.getItem('${STORAGE_KEY}')==='1'){document.documentElement.setAttribute('${SEEN_ATTR}','')}}catch(e){}`
const NO_JS_STYLE = `[data-megovista-intro]{display:none!important}`

/** Smooth sine-like wave edge along y = 0 with a liquid body below it. */
function buildWavePath(x0: number, x1: number, amp: number, len: number, depth: number) {
  const half = len / 2
  let x = x0 + half
  let d = `M ${x0} 0 Q ${x0 + len / 4} ${-amp} ${x} 0`
  while (x < x1) {
    x += half
    d += ` T ${x} 0`
  }
  return `${d} L ${x} ${depth} L ${x0} ${depth} Z`
}

const SCROLL_KEYS = new Set([' ', 'ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End'])

type LenisLike = { stop?: () => void; start?: () => void }

export default function IntroLoader({ onComplete }: { onComplete?: () => void }) {
  const reduceMotion = useReducedMotion()
  const [phase, setPhase] = useState<Phase>('idle')
  const [box, setBox] = useState<Box | null>(null)
  const measureRef = useRef<SVGTextElement>(null)
  const timer = useRef<number | undefined>(undefined)
  const clipId = `mv-intro-clip-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

  // 1. Decide whether to play, then measure the wordmark once the font is ready.
  useEffect(() => {
    let seen = false
    try {
      seen = sessionStorage.getItem(STORAGE_KEY) === '1'
    } catch {
      /* storage unavailable: play the intro */
    }
    if (seen) {
      setPhase('done')
      return
    }

    let cancelled = false
    const measure = () => {
      if (cancelled || !measureRef.current) return
      const b = measureRef.current.getBBox()
      setBox({ x: b.x, width: b.width })
      setPhase('fill')
    }

    const fontLoad = document.fonts
      ? document.fonts.load(`800 ${FONT_SIZE}px ${wordmarkFont.style.fontFamily}`).catch(() => undefined)
      : Promise.resolve()
    const timeout = new Promise((resolve) => window.setTimeout(resolve, 1500))
    Promise.race([fontLoad, timeout]).then(() => requestAnimationFrame(measure))

    return () => {
      cancelled = true
    }
  }, [])

  // 2. Lock scrolling while the intro is on screen (native + Lenis).
  const locked = phase === 'idle' || phase === 'fill' || phase === 'exit'
  useEffect(() => {
    if (!locked) return
    const lenis = (window as unknown as { lenis?: LenisLike }).lenis
    lenis?.stop?.()
    window.scrollTo(0, 0)

    const block = (e: Event) => e.preventDefault()
    const blockKeys = (e: KeyboardEvent) => {
      if (SCROLL_KEYS.has(e.key)) e.preventDefault()
    }
    const opts = { passive: false, capture: true } as const
    window.addEventListener('wheel', block, opts)
    window.addEventListener('touchmove', block, opts)
    window.addEventListener('keydown', blockKeys, opts)

    return () => {
      window.removeEventListener('wheel', block, opts)
      window.removeEventListener('touchmove', block, opts)
      window.removeEventListener('keydown', blockKeys, opts)
      lenis?.start?.()
    }
  }, [locked])

  // 3. Deterministic timeline: fill -> hold -> exit -> done.
  useEffect(() => {
    if (phase !== 'fill' && phase !== 'exit') return
    if (phase === 'exit') window.dispatchEvent(new Event(INTRO_REVEAL_EVENT))
    const ms =
      phase === 'fill'
        ? reduceMotion
          ? 650
          : (FILL_DELAY + FILL_DURATION) * 1000 + HOLD_MS
        : reduceMotion
          ? 450
          : (EXIT_CURTAIN_DELAY + EXIT_CURTAIN) * 1000
    timer.current = window.setTimeout(phase === 'fill' ? () => setPhase('exit') : finish, ms)
    return () => window.clearTimeout(timer.current)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, reduceMotion])

  const wave = useMemo(() => {
    if (!box) return null
    const x0 = box.x - WAVE_LEN * 2
    const x1 = box.x + box.width + WAVE_LEN * 2
    return {
      front: buildWavePath(x0, x1, WAVE_AMP, WAVE_LEN, LIQUID_DEPTH),
      back: buildWavePath(x0, x1, WAVE_AMP * 1.15, WAVE_LEN * 1.35, LIQUID_DEPTH),
    }
  }, [box])

  function finish() {
    try {
      sessionStorage.setItem(STORAGE_KEY, '1')
    } catch {
      /* ignore */
    }
    document.documentElement.setAttribute(SEEN_ATTR, '')
    setPhase('done')
    window.dispatchEvent(new Event(COMPLETE_EVENT))
    onComplete?.()
  }

  if (phase === 'done') return null

  const viewBox = box
    ? `${box.x - PAD_X} ${-CAP_HEIGHT - PAD_Y} ${box.width + PAD_X * 2} ${CAP_HEIGHT + PAD_Y * 2}`
    : `0 ${-CAP_HEIGHT - PAD_Y} 700 ${CAP_HEIGHT + PAD_Y * 2}`

  const filling = phase === 'fill' || phase === 'exit'
  const exiting = phase === 'exit'

  const textProps = {
    fontSize: FONT_SIZE,
    fontWeight: 800,
    style: { fontFamily: wordmarkFont.style.fontFamily, letterSpacing: '-0.025em' },
  } as const

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: PRE_PAINT_SCRIPT }} />
      <noscript>
        <style dangerouslySetInnerHTML={{ __html: NO_JS_STYLE }} />
      </noscript>

      <motion.div
        data-megovista-intro=""
        role="status"
        aria-live="polite"
        aria-label={introContent.ariaLabel}
        className="fixed inset-0 z-[9999] flex h-[100dvh] w-screen items-center justify-center bg-[var(--intro-bg)]"
        initial={false}
        animate={
          exiting
            ? reduceMotion
              ? { opacity: 0 }
              : { clipPath: 'inset(0% 0% 100% 0%)' }
            : { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }
        }
        transition={
          reduceMotion
            ? { duration: 0.45, ease: 'easeOut' }
            : { duration: EXIT_CURTAIN, delay: EXIT_CURTAIN_DELAY, ease: EASE_CINEMA }
        }
      >
        <motion.div
          className="flex w-full items-center justify-center px-[4vw]"
          initial={false}
          animate={
            exiting && !reduceMotion
              ? { scale: 1.045, y: '-4vh', opacity: 0 }
              : { scale: 1, y: 0, opacity: 1 }
          }
          transition={{ duration: EXIT_WORD, ease: EASE_CINEMA }}
        >
          <svg
            viewBox={viewBox}
            className="h-auto w-[92vw] max-w-[1680px] overflow-visible md:w-[86vw]"
            aria-hidden="true"
            focusable="false"
          >
            <defs>
              <clipPath id={clipId}>
                <text {...textProps}>{introContent.wordmark}</text>
              </clipPath>
            </defs>

            {/* Invisible measuring copy (getBBox needs a rendered element) */}
            <text ref={measureRef} {...textProps} className="fill-transparent">
              {introContent.wordmark}
            </text>

            {/* Dormant ink: the word barely visible before the liquid arrives */}
            <motion.text
              {...textProps}
              className="fill-[var(--intro-ink)]"
              initial={{ opacity: 0 }}
              animate={{ opacity: box ? 1 : 0 }}
              transition={{ duration: reduceMotion ? 0 : INK_FADE, ease: 'easeOut' }}
            >
              {introContent.wordmark}
            </motion.text>

            {/* Liquid: everything below is clipped to the glyph shapes */}
            {wave && (
              <g clipPath={`url(#${clipId})`}>
                <motion.g
                  initial={{ y: reduceMotion ? RISE_TO : RISE_FROM }}
                  animate={{ y: filling ? RISE_TO : RISE_FROM }}
                  transition={
                    reduceMotion
                      ? { duration: 0 }
                      : { duration: FILL_DURATION, delay: FILL_DELAY, ease: EASE_LIQUID }
                  }
                >
                  {/* Leading translucent swell, drifting the opposite way */}
                  <g transform={`translate(0 ${-WAVE_AMP * 1.8})`}>
                    <motion.path
                      d={wave.back}
                      className="fill-[var(--intro-fill-soft)]"
                      initial={{ x: -WAVE_LEN * 1.35 }}
                      animate={reduceMotion ? undefined : { x: 0 }}
                      transition={{ duration: 3.4, ease: 'linear', repeat: Infinity }}
                    />
                  </g>
                  {/* Main body of liquid */}
                  <motion.path
                    d={wave.front}
                    className="fill-[var(--intro-fill)]"
                    initial={{ x: 0 }}
                    animate={reduceMotion ? undefined : { x: -WAVE_LEN }}
                    transition={{ duration: 2.2, ease: 'linear', repeat: Infinity }}
                  />
                </motion.g>
              </g>
            )}
          </svg>
        </motion.div>
      </motion.div>
    </>
  )
}
