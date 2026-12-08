import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Briefcase, CheckCircle2, X } from 'lucide-react'
import { CASE_STUDIES, type CaseStudy } from '../data/studioData'
import { EASE_EDITORIAL, SPRING_TACTILE, VIEWPORT_ONCE, fadeUpVariants } from '../lib/motion'

interface CaseStudiesProps {
  onOpenInquiry: (context?: string) => void
}

const CATEGORIES = ['All', 'Launch Engine', 'Design System', 'Product UI'] as const
type FilterCategory = (typeof CATEGORIES)[number]

function CaseStudyVisual({ study }: { study: CaseStudy }) {
  if (study.previewType === 'compute') {
    return (
      <div className="relative h-44 overflow-hidden rounded-xl border border-white/[0.08] bg-[#070b12] p-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-sky-400/15 blur-2xl"
        />
        <div className="flex items-center justify-between font-mono-tech text-[10px] text-slate-400">
          <span>CLUSTER TOPOLOGY · H200</span>
          <span className="text-sky-300">0.62s LCP</span>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {[
            { node: 'us-east', util: '94%', ms: '11ms' },
            { node: 'eu-west', util: '81%', ms: '16ms' },
            { node: 'ap-east', util: '76%', ms: '21ms' },
          ].map((cluster) => (
            <div
              key={cluster.node}
              className="rounded-lg border border-white/[0.08] bg-[#0d1422] p-2.5"
            >
              <div className="font-mono-tech text-[10px] text-slate-400">{cluster.node}</div>
              <div className="font-mono-tech mt-1 text-sm font-semibold text-white">
                {cluster.util}
              </div>
              <div className="font-mono-tech text-[10px] text-sky-400">{cluster.ms}</div>
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center gap-2 font-mono-tech text-[10px] text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          <span>48% lift in qualified enterprise demos</span>
        </div>
      </div>
    )
  }

  if (study.previewType === 'treasury') {
    return (
      <div className="relative h-44 overflow-hidden rounded-xl border border-white/[0.08] bg-[#070b12] p-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-emerald-400/15 blur-2xl"
        />
        <div className="flex items-center justify-between font-mono-tech text-[10px] text-slate-400">
          <span>TREASURY SYSTEM · v4.2</span>
          <span className="text-emerald-300">142 TOKENS</span>
        </div>
        <div className="mt-3.5 space-y-2">
          {[
            { label: 'Operating Reserve', amount: '$14,820,400.00', delta: '+4.82%' },
            { label: 'Automated Yield', amount: '$6,240,115.50', delta: '5.15% APY' },
          ].map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between rounded-lg border border-white/[0.07] bg-[#0d1422] px-3 py-2"
            >
              <span className="text-[11px] text-slate-300">{row.label}</span>
              <div className="text-right">
                <div className="font-mono-tech text-xs font-semibold text-white">{row.amount}</div>
                <div className="font-mono-tech text-[10px] text-emerald-400">{row.delta}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="relative h-44 overflow-hidden rounded-xl border border-white/[0.08] bg-[#070b12] p-4">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-indigo-400/18 blur-2xl"
      />
      <div className="flex items-center justify-between font-mono-tech text-[10px] text-slate-400">
        <span>TRACE WATERFALL · 60 FPS</span>
        <span className="text-indigo-300">148ms TOTAL</span>
      </div>
      <div className="mt-4 space-y-2.5">
        {[
          { span: 'router.dispatch', left: '0%', width: '24%', ms: '18ms', color: 'bg-sky-400' },
          { span: 'embed.retrieve', left: '20%', width: '36%', ms: '52ms', color: 'bg-indigo-400' },
          { span: 'llm.stream_out', left: '50%', width: '48%', ms: '78ms', color: 'bg-emerald-400' },
        ].map((trace) => (
          <div key={trace.span} className="space-y-1">
            <div className="flex items-center justify-between font-mono-tech text-[10px] text-slate-300">
              <span>{trace.span}</span>
              <span className="text-slate-400">{trace.ms}</span>
            </div>
            <div className="relative h-2 rounded-full bg-white/[0.06]">
              <div
                style={{ left: trace.left, width: trace.width }}
                className={`absolute top-0 h-full rounded-full ${trace.color}`}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function CaseStudies({ onOpenInquiry }: CaseStudiesProps) {
  const [filter, setFilter] = useState<FilterCategory>('All')
  const [activeStudy, setActiveStudy] = useState<CaseStudy | null>(null)

  const visibleStudies =
    filter === 'All' ? CASE_STUDIES : CASE_STUDIES.filter((item) => item.category === filter)

  useEffect(() => {
    if (!activeStudy) return
    const previousFocus = document.activeElement as HTMLElement | null
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveStudy(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = prevOverflow
      previousFocus?.focus()
    }
  }, [activeStudy])

  return (
    <section id="work" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <span className="font-mono-tech inline-flex items-center gap-2 text-xs tracking-[0.16em] text-sky-400 uppercase">
              <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
              Selected Work
            </span>
            <h2 className="font-display mt-3 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
              Shipped interfaces backed by hard conversion and latency numbers.
            </h2>
          </div>

          {/* Filter pills */}
          <div
            role="tablist"
            aria-label="Filter case studies by discipline"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.08] bg-[#0b0f17] p-1"
          >
            {CATEGORIES.map((category) => {
              const active = filter === category
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setFilter(category)}
                  className={`relative rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    active ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="work-filter-pill"
                      transition={SPRING_TACTILE}
                      className="absolute inset-0 rounded-lg bg-white/12"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              )
            })}
          </div>
        </motion.div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {visibleStudies.map((study) => (
            <motion.article
              key={study.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, ease: EASE_EDITORIAL }}
              className="panel-surface-interactive group flex flex-col justify-between rounded-2xl p-5"
            >
              <div>
                <CaseStudyVisual study={study} />

                <div className="mt-5 flex items-center justify-between">
                  <span className="font-mono-tech text-[11px] tracking-[0.12em] text-sky-400 uppercase">
                    {study.category}
                  </span>
                  <span className="font-mono-tech text-[11px] text-slate-500">{study.year}</span>
                </div>

                <h3 className="font-display mt-2 text-xl font-semibold text-white">
                  {study.client}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{study.headline}</p>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">{study.summary}</p>
              </div>

              <div className="mt-6">
                <dl className="grid grid-cols-3 gap-2 border-y border-white/[0.07] py-3.5">
                  {study.metrics.map((metric) => (
                    <div key={metric.label}>
                      <dd className="font-mono-tech text-sm font-semibold text-white">
                        {metric.value}
                      </dd>
                      <dt className="mt-0.5 text-[10px] text-slate-400">{metric.label}</dt>
                    </div>
                  ))}
                </dl>

                <button
                  type="button"
                  onClick={() => setActiveStudy(study)}
                  className="mt-4 flex w-full items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-2.5 text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/35 hover:bg-sky-400/10 hover:text-white"
                >
                  <span>Inspect architecture &amp; metrics</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Case Study Deep-Dive Dialog */}
      <AnimatePresence>
        {activeStudy && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-dialog-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveStudy(null)}
              className="fixed inset-0 bg-black/75 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={SPRING_TACTILE}
              className="panel-surface relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6 sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono-tech text-[11px] tracking-[0.14em] text-sky-400 uppercase">
                    {activeStudy.category} · {activeStudy.year}
                  </span>
                  <h3
                    id="case-study-dialog-title"
                    className="font-display mt-1 text-2xl font-semibold text-white"
                  >
                    {activeStudy.client}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveStudy(null)}
                  aria-label="Close case study details"
                  className="rounded-lg border border-white/10 bg-white/[0.04] p-2 text-slate-300 transition-colors hover:border-white/20 hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-5">
                <CaseStudyVisual study={activeStudy} />
              </div>

              <dl className="mt-5 grid grid-cols-3 gap-3">
                {activeStudy.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-white/[0.08] bg-[#080c14] p-3"
                  >
                    <dd className="font-mono-tech text-lg font-semibold text-white">
                      {metric.value}
                    </dd>
                    <dt className="mt-0.5 text-[11px] text-slate-400">{metric.label}</dt>
                  </div>
                ))}
              </dl>

              <div className="mt-6 space-y-4 text-sm">
                <div>
                  <h4 className="font-mono-tech text-[11px] tracking-[0.12em] text-slate-400 uppercase">
                    The Bottleneck
                  </h4>
                  <p className="mt-1.5 leading-relaxed text-slate-300">{activeStudy.challenge}</p>
                </div>
                <div>
                  <h4 className="font-mono-tech text-[11px] tracking-[0.12em] text-slate-400 uppercase">
                    Architectural Execution
                  </h4>
                  <p className="mt-1.5 leading-relaxed text-slate-300">
                    {activeStudy.architecture}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {activeStudy.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-tech inline-flex items-center gap-1 rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] text-slate-300"
                  >
                    <CheckCircle2 className="h-3 w-3 text-sky-400" aria-hidden="true" />
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-white/[0.08] pt-5">
                <button
                  type="button"
                  onClick={() => setActiveStudy(null)}
                  className="btn-secondary rounded-lg px-4 py-2 text-xs font-medium"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const context = `Similar to ${activeStudy.client} (${activeStudy.category})`
                    setActiveStudy(null)
                    onOpenInquiry(context)
                  }}
                  className="btn-primary inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold"
                >
                  <span>Build something like this</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}
