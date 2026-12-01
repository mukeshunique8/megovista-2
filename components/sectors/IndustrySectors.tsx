'use client'

import React from 'react'
import {
  Building2,
  Laptop,
  HeartPulse,
  ShoppingBag,
  Truck,
  UtensilsCrossed,
  CheckCircle2,
  TrendingUp,
  ArrowRight,
  Layers,
  Users,
} from 'lucide-react'
import { agencyClients, agencyManifesto, MARQUEE_WORDS } from '@/src/content/megovista'
import { ROUTES } from '@/src/constants/routes'
import { CountUp } from '@/components/reactbits/CountUp'
import { Marquee } from '@/components/reactbits/Marquee'
import { SpotlightCard } from '@/components/reactbits/SpotlightCard'

const SECTOR_ICONS: Record<string, React.ElementType> = {
  CL_01: Building2,
  CL_02: Laptop,
  CL_03: HeartPulse,
  CL_04: ShoppingBag,
  CL_05: Truck,
  CL_06: UtensilsCrossed,
}

export function IndustrySectors() {
  return (
    <section className="relative w-full py-20 sm:py-28 px-6 sm:px-12 lg:px-20 bg-[var(--bg-primary)] text-[var(--text-main)] transition-colors duration-300 border-t border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto">
        {/* ─── OUR PHILOSOPHY HEADER ─── */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 backdrop-blur-md text-xs font-medium tracking-widest uppercase text-violet-600 dark:text-violet-400 mb-4">
            <TrendingUp className="w-3.5 h-3.5 text-violet-500" />
            <span>{agencyManifesto.eyebrow}</span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-light tracking-[-0.035em] leading-[1.08] text-[var(--text-main)] font-sans-tight">
            {agencyManifesto.titlePrimary}{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 dark:from-[#BAE6FD] dark:via-[#93C5FD] dark:to-[#DDD6FE]">
              {agencyManifesto.titleAccent}
            </span>
          </h2>

          <p className="mt-4 sm:mt-5 text-sm sm:text-base md:text-lg text-[var(--text-muted)] font-light leading-relaxed max-w-2xl mx-auto">
            {agencyManifesto.lead}
          </p>
        </div>

        {/* ─── 4 KEY METRICS WITH REACT BITS COUNTUP ─── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-10 sm:mb-12">
          {agencyManifesto.stats.map((stat, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 backdrop-blur-md text-center transition-transform hover:-translate-y-1 duration-300 shadow-sm"
            >
              <div className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-violet-600 dark:from-blue-400 dark:to-violet-400 font-sans-tight">
                <CountUp to={stat.value} suffix={stat.suffix} duration={2} />
              </div>
              <p className="mt-2 text-xs sm:text-sm text-[var(--text-muted)] font-light">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* ─── PHILOSOPHY CTA CALLOUT ─── */}
        <div className="text-center mb-16 sm:mb-20">
          <h3 className="text-lg sm:text-xl font-medium tracking-tight text-[var(--text-main)]">
            {agencyManifesto.ctaHeading}
          </h3>
          <p className="mt-1.5 text-xs sm:text-sm text-[var(--text-muted)] font-light">
            {agencyManifesto.ctaSubtext}
          </p>
          <div className="mt-5">
            <a
              href={ROUTES.contact}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-medium tracking-wide bg-gradient-to-r from-blue-600 to-violet-600 text-white hover:opacity-95 transition-all shadow-md cursor-pointer"
            >
              <span>{agencyManifesto.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* ─── REACT BITS INFINITE MARQUEE ─── */}
        <div className="mb-16 sm:mb-24">
          <Marquee items={MARQUEE_WORDS} speed={32} pauseOnHover={true} />
        </div>

        {/* ─── INDUSTRIES WE SERVE HEADER ─── */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 backdrop-blur-md text-xs font-medium tracking-widest uppercase text-blue-600 dark:text-blue-400 mb-4">
            <Layers className="w-3.5 h-3.5 text-blue-500" />
            <span>{agencyManifesto.industriesEyebrow}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-[-0.035em] leading-[1.1] text-[var(--text-main)] font-sans-tight">
            {agencyManifesto.industriesTitlePrimary}{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 dark:from-[#BAE6FD] dark:via-[#93C5FD] dark:to-[#DDD6FE]">
              {agencyManifesto.industriesTitleAccent}
            </span>
          </h2>

          <p className="mt-4 text-sm sm:text-base text-[var(--text-muted)] font-light leading-relaxed max-w-2xl mx-auto">
            {agencyManifesto.industriesSubtitle}
          </p>

          <div className="mt-5 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/5 dark:bg-white/5 border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-muted)]">
            <span>{agencyManifesto.industriesBadge}</span>
          </div>
        </div>

        {/* ─── 6 INDUSTRY VERTICALS SPOTLIGHT CARDS ─── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14 sm:mb-16">
          {agencyClients.map((client) => {
            const IconComponent = SECTOR_ICONS[client.id] || Building2
            return (
              <SpotlightCard
                key={client.id}
                spotlightColor="rgba(99, 102, 241, 0.15)"
                className="p-6 sm:p-7 hover:border-blue-500/40 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex flex-col justify-between h-full">
                  <div>
                    {/* Top Bar with Icon & Status Pill */}
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-11 h-11 rounded-2xl bg-blue-600/10 dark:bg-blue-500/15 flex items-center justify-center text-blue-600 dark:text-blue-400 shadow-2xs">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                        <CheckCircle2 className="w-3 h-3" />
                        {client.status}
                      </span>
                    </div>

                    {/* Title & Sector Description */}
                    <h4 className="text-base sm:text-lg font-medium text-[var(--text-main)]">
                      {client.name}
                    </h4>
                    <p className="mt-1.5 text-xs text-[var(--text-muted)] font-light leading-relaxed">
                      {client.sector}
                    </p>
                  </div>

                  {/* HR Support Footer */}
                  <div className="mt-6 pt-4 border-t border-[var(--border-subtle)]">
                    <p className="text-xs font-mono text-[var(--text-muted)]">
                      <span className="text-[var(--text-main)] font-medium">HR Support:</span>{' '}
                      {client.engagements}
                    </p>
                  </div>
                </div>
              </SpotlightCard>
            )
          })}
        </div>

        {/* ─── INDUSTRIES BOTTOM CTA BANNER ─── */}
        <div className="p-6 sm:p-8 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 backdrop-blur-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-r from-blue-600/15 to-violet-600/15 border border-blue-500/20 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-medium text-[var(--text-main)]">
                {agencyManifesto.industriesCtaHeading}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[var(--text-muted)] font-light max-w-2xl">
                {agencyManifesto.industriesCtaSubtext}
              </p>
            </div>
          </div>

          <a
            href={ROUTES.contact}
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-medium tracking-wide bg-gradient-to-r from-blue-600 to-violet-600 text-white hover:opacity-95 transition-all shadow-md cursor-pointer"
          >
            <span>{agencyManifesto.industriesCtaLabel}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  )
}

export default IndustrySectors
