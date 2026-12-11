'use client'

import React, { useState, useEffect } from 'react'
import { motion, useReducedMotion, type Transition } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { useTheme } from 'next-themes'
import { GradientWaves } from '@/components/reactbits/GradientWaves'
import { useIntroReady } from '@/components/intro/useIntroReady'
import { heroContent } from '@/src/content/megovista'

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const

// One quick, smooth cascade: headline lines → copy → actions → scope strip.
const T = {
  line1: 0.05,
  line2: 0.17,
  copy: 0.32,
  actions: 0.42,
  strip: 0.52,
  stripStep: 0.08,
}

/**
 * Masked line reveal: the line slides up from behind an invisible clip edge.
 * Animating the line as one element keeps gradient (bg-clip-text) fills intact.
 */
function RevealLine({
  children,
  ready,
  delay,
  className = '',
}: {
  children: React.ReactNode
  ready: boolean
  delay: number
  className?: string
}) {
  const reduce = useReducedMotion()
  return (
    <span className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
      <motion.span
        className={`block will-change-transform ${className}`}
        initial={{ y: reduce ? 0 : '105%', opacity: reduce ? 0 : 1 }}
        animate={ready ? { y: 0, opacity: 1 } : undefined}
        transition={{ duration: reduce ? 0.35 : 0.85, delay, ease: EASE_OUT_EXPO }}
      >
        {children}
      </motion.span>
    </span>
  )
}

/** GPU-friendly fade-up (transform + opacity only) for supporting copy. */
function useFadeUp(ready: boolean) {
  const reduce = useReducedMotion()
  return (delay: number) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 16 },
    animate: ready ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: reduce ? 0.35 : 0.7, delay, ease: EASE_OUT_EXPO } as Transition,
    style: { willChange: 'transform, opacity' },
  })
}

export function ExecutiveHero() {
  const { theme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const ready = useIntroReady()
  const fadeUp = useFadeUp(ready)

  useEffect(() => {
    setMounted(true)
  }, [])

  const isDark = mounted ? resolvedTheme === 'dark' || theme === 'dark' : true

  return (
    <section id="home" className="relative min-h-[calc(100svh-5rem)] lg:h-[calc(100dvh-5rem)] lg:min-h-[600px] w-full overflow-hidden flex flex-col justify-between gap-12 pt-8 sm:pt-12 lg:pt-16 pb-8 sm:pb-12 lg:pb-14 px-6 sm:px-12 lg:px-20 bg-[var(--bg-primary)] text-[var(--text-main)] transition-colors duration-300">
      {/* ─── REACT BITS GRADIENT WAVES (DYNAMIC WEBGL BEHIND HERO) ─── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
      >
        {/* Layer 1: The Interactive WebGL GradientWaves shader */}
        <GradientWaves
          horizonColor={isDark ? '#0A0F1D' : '#E2E8F0'}
          waveColor={isDark ? '#1D4ED8' : '#3B82F6'}
          crestColor={isDark ? '#8B5CF6' : '#7C3AED'}
          backgroundColor="transparent"
          lightMode={!isDark}
          speed={0.32}
          amplitude={2.6}
          waveScale={0.55}
          waveRatio={0.9}
          swell={28}
          turbulence={18}
          tilt={65}
          zoom={1.05}
          height={5.2}
          fogDepth={16}
          relief={0.95}
          sheen={0.4}
          brightness={isDark ? 1.05 : 0.9}
          opacity={isDark ? 0.75 : 0.45}
          grain={0.12}
          quality="medium"
          mouseInteraction={true}
          parallaxStrength={0.25}
          mouseStrength={0.45}
          className="w-full h-full"
        />

        {/* Layer 2: Ethereal Aurora Glow ensuring rich Royal Blue & Violet ambience */}
        <div className="absolute bottom-[-15%] left-[-20%] right-[-20%] h-[75%] rounded-[100%] bg-gradient-to-t from-blue-600/20 via-blue-500/10 to-transparent dark:from-[#1D4ED8]/55 dark:via-[#2563EB]/35 blur-[90px] sm:blur-[130px] opacity-80 dark:opacity-90 pointer-events-none" />

        <div className="absolute bottom-[-12%] left-[-10%] w-[75%] h-[65%] rounded-full bg-violet-600/15 dark:bg-[#7C3AED]/35 blur-[100px] sm:blur-[140px] opacity-75 dark:opacity-85 pointer-events-none" />

        {/* Layer 3: Dark Mode Ambient Vignette on Upper Screen for Contrast */}
        <div className="absolute inset-0 dark:bg-radial dark:from-transparent dark:via-black/10 dark:to-black/55 pointer-events-none" />
      </div>

      {/* ─── TOP: EYEBROW BADGE + DISPLAY HEADLINE ─── */}
      <div className="relative z-10 max-w-6xl">
        <h1 className="text-[2.6rem] sm:text-6xl md:text-7xl lg:text-[5.5rem] xl:text-[6.75rem] font-light tracking-[-0.04em] leading-[1.02] text-[var(--text-main)] font-sans-tight">
          <RevealLine ready={ready} delay={T.line1}>
            {heroContent.titlePrimary}
          </RevealLine>
          {/* Accent line: gradient lives on the moving element so bg-clip-text renders */}
          <RevealLine
            ready={ready}
            delay={T.line2}
            className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 dark:from-[#BAE6FD] dark:via-[#93C5FD] dark:to-[#DDD6FE]"
          >
            {heroContent.titleAccent}
          </RevealLine>
        </h1>
      </div>

      {/* ─── BOTTOM ROW: PROOF STRIP (LEFT) + COPY & CTAs (RIGHT) ─── */}
      <div className="relative z-10 flex flex-col-reverse gap-10 lg:flex-row lg:items-end lg:justify-between">
        {/* Proof strip */}
        <dl className="grid grid-cols-3 gap-4 sm:gap-10 lg:max-w-xl">
          {heroContent.highlights.map((item, i) => (
            <motion.div
              key={item.label}
              {...fadeUp(T.strip + i * T.stripStep)}
              className="border-l border-[var(--border-subtle)] dark:border-white/15 pl-3 sm:pl-5"
            >
              <dt className="sr-only">{item.label}</dt>
              <dd className="text-lg sm:text-2xl lg:text-[1.65rem] font-light tracking-[-0.02em] leading-tight sm:whitespace-nowrap text-[var(--text-main)] tabular-nums">
                {item.value}
              </dd>
              <dd className="mt-2 sm:mt-3 text-[10px] sm:text-xs font-medium uppercase tracking-[0.12em] text-[var(--text-muted)] leading-snug">
                {item.label}
              </dd>
            </motion.div>
          ))}
        </dl>

        {/* Description + actions */}
        <div className="flex flex-col items-start max-w-md lg:max-w-[27rem] space-y-6">
          <motion.p
            {...fadeUp(T.copy)}
            className="text-sm sm:text-[0.95rem] md:text-base text-[var(--text-muted)] font-light leading-relaxed"
          >
            {heroContent.description}
          </motion.p>

        <motion.div
          {...fadeUp(T.actions)}
          className="flex flex-wrap items-center gap-x-6 gap-y-4"
        >
          <a
            href={heroContent.ctaSecondary.href}
            className="group inline-flex items-center gap-3 pl-1.5 pr-5 sm:pr-6 py-1 sm:py-1.5 rounded-full border border-[var(--border-subtle)] dark:border-white/25 bg-[var(--bg-surface)]/80 dark:bg-white/10 hover:bg-[var(--bg-surface)] dark:hover:bg-white/15 backdrop-blur-md text-[var(--text-main)] dark:text-white text-xs sm:text-sm font-medium tracking-wide transition-all shadow-xs hover:shadow-md hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
          >
            {/* Circular Badge with Arrow (Theme Adaptive) */}
            <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[var(--primary)] text-white dark:bg-white dark:text-black flex items-center justify-center shrink-0 transition-transform group-hover:translate-x-0.5 shadow-xs">
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white dark:text-black stroke-[2.2]" />
            </span>
            <span>{heroContent.ctaSecondary.label}</span>
          </a>

          <a
            href={heroContent.ctaPrimary.href}
            className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium tracking-wide text-[var(--text-main)] transition-colors hover:text-[var(--primary)]"
          >
            <span className="relative">
              {heroContent.ctaPrimary.label}
              <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-300 group-hover:scale-x-100" />
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </motion.div>
        </div>
      </div>
    </section>
  )
}

export default ExecutiveHero
