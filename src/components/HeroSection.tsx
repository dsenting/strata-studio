import { motion } from 'motion/react'
import { ArrowRight, Calculator, Sparkles } from 'lucide-react'
import { HERO_METRICS } from '../data/studioData'
import { EASE_EDITORIAL, fadeUpVariants, staggerContainerVariants } from '../lib/motion'
import { HeroWorkbench } from './HeroWorkbench'

interface HeroSectionProps {
  onOpenInquiry: (context?: string) => void
  onOpenCommand: () => void
  onNotify: (message: string) => void
}

export function HeroSection({ onOpenInquiry, onOpenCommand, onNotify }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden pb-16 pt-28 sm:pb-24 sm:pt-32 lg:pt-36"
    >
      {/* Subtle architectural grid & disciplined glacier ambient glow */}
      <div
        aria-hidden="true"
        className="bg-architectural-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_15%,#000_35%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[-12rem] h-[34rem] w-[58rem] -translate-x-1/2 rounded-full bg-sky-400/[0.09] blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          animate="visible"
          className="mx-auto max-w-4xl text-center"
        >
          {/* Availability badge */}
          <motion.div variants={fadeUpVariants} className="mb-6 flex justify-center">
            <button
              type="button"
              onClick={() => onOpenInquiry('Q1 2027 Sprint Slot')}
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/[0.1] bg-[#0b101b]/90 px-3.5 py-1.5 text-xs text-slate-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-colors hover:border-sky-400/35"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full motion-safe:animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="font-mono-tech text-[11px] tracking-wide text-slate-300">
                Booking Q1 2027 · 2 sprint slots open
              </span>
              <ArrowRight
                className="h-3.5 w-3.5 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-sky-300"
                aria-hidden="true"
              />
            </button>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeUpVariants}
            className="font-display text-balance text-4xl font-semibold tracking-[-0.04em] text-white sm:text-6xl lg:text-[4.25rem] lg:leading-[1.04]"
          >
            Interfaces engineered to{' '}
            <span className="bg-gradient-to-b from-white via-sky-100 to-sky-400 bg-clip-text text-transparent">
              command category trust.
            </span>
          </motion.h1>

          {/* Subhead */}
          <motion.p
            variants={fadeUpVariants}
            className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-slate-300 sm:text-lg"
          >
            Strata partners with seed-to-Series C founders to design and engineer flagship web
            platforms, live interactive product previews, and token-driven design systems—shipped
            in focused 4-week sprints.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeUpVariants}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <motion.button
              type="button"
              whileTap={{ scale: 0.985 }}
              onClick={() => onOpenInquiry('Flagship 4-Week Sprint')}
              className="btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>Book a discovery call</span>
            </motion.button>

            <motion.a
              href="#estimator"
              whileTap={{ scale: 0.985 }}
              className="btn-secondary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium"
            >
              <Calculator className="h-4 w-4 text-sky-400" aria-hidden="true" />
              <span>Estimate scope &amp; budget</span>
            </motion.a>
          </motion.div>

          {/* Key technical proof strip */}
          <motion.dl
            variants={fadeUpVariants}
            className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4"
          >
            {HERO_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border border-white/[0.07] bg-[#0a0f18]/80 px-4 py-3 text-left"
              >
                <dt className="text-[11px] text-slate-400">{metric.label}</dt>
                <dd className="font-mono-tech mt-1 text-lg font-semibold text-white">
                  {metric.value}
                </dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* Flagship Live Interactive Workbench */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.24, ease: EASE_EDITORIAL }}
          className="mt-12 sm:mt-14"
        >
          <HeroWorkbench onOpenCommand={onOpenCommand} onNotify={onNotify} />
        </motion.div>
      </div>
    </section>
  )
}
