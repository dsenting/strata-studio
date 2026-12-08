import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Check, Clock, Terminal } from 'lucide-react'
import { SPRINT_WEEKS } from '../data/studioData'
import { EASE_EDITORIAL, SPRING_TACTILE, VIEWPORT_ONCE, fadeUpVariants } from '../lib/motion'

export function ProcessSection() {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const current = SPRINT_WEEKS[selectedIndex]

  return (
    <section id="process" className="relative border-y border-white/[0.06] bg-[#070a11]/70 py-20 sm:py-28">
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
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              Four-Week Sprint Cadence
            </span>
            <h2 className="font-display mt-3 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
              No four-month retainers. You see production code in week two.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-400">
            Senior principals design and code directly—no account managers playing telephone, no
            surprise handoff gaps.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* Stepper list */}
          <div className="space-y-2.5 lg:col-span-5" role="tablist" aria-label="Sprint weeks">
            {SPRINT_WEEKS.map((item, idx) => {
              const active = idx === selectedIndex
              return (
                <button
                  key={item.week}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelectedIndex(idx)}
                  className={`relative flex w-full items-center justify-between gap-4 rounded-xl border p-4 text-left transition-colors ${
                    active
                      ? 'border-sky-400/40 bg-[#0d1422] text-white'
                      : 'border-white/[0.07] bg-[#0a0e17] text-slate-300 hover:border-white/15 hover:bg-[#0d1320]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="sprint-week-accent"
                      transition={SPRING_TACTILE}
                      className="absolute inset-y-3 left-0 w-0.5 rounded-full bg-sky-400"
                    />
                  )}
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`font-mono-tech flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border text-xs font-semibold ${
                        active
                          ? 'border-sky-400/40 bg-sky-400/15 text-sky-300'
                          : 'border-white/10 bg-white/[0.03] text-slate-400'
                      }`}
                    >
                      W{item.week}
                    </span>
                    <div>
                      <div className="font-mono-tech text-[10px] tracking-[0.14em] text-slate-400 uppercase">
                        Week {item.week}
                      </div>
                      <div className="text-sm font-semibold">{item.phase}</div>
                    </div>
                  </div>
                  <span className="font-mono-tech hidden rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 text-[10px] text-slate-400 sm:inline">
                    {item.artifactTag}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Detail panel */}
          <div className="panel-surface flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.week}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 text-[11px] text-sky-300">
                    <Terminal className="h-3 w-3" aria-hidden="true" />
                    Week {current.week} · {current.phase}
                  </span>
                  <span className="font-mono-tech text-xs text-slate-400">
                    Shipped artifact: <strong className="text-slate-200">{current.artifactTag}</strong>
                  </span>
                </div>

                <h3 className="font-display mt-5 text-2xl font-semibold tracking-tight text-white">
                  {current.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {current.summary}
                </p>

                <div className="mt-7 border-t border-white/[0.08] pt-6">
                  <div className="font-mono-tech mb-3 text-[10px] tracking-[0.14em] text-slate-400 uppercase">
                    Concrete Deliverables
                  </div>
                  <ul className="space-y-2.5">
                    {current.deliverables.map((deliverable) => (
                      <li key={deliverable} className="flex items-start gap-2.5 text-sm text-slate-200">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-400/10 text-emerald-300">
                          <Check className="h-3 w-3" aria-hidden="true" />
                        </span>
                        <span>{deliverable}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Progress meter */}
            <div className="mt-8 border-t border-white/[0.07] pt-5">
              <div className="mb-2 flex items-center justify-between font-mono-tech text-[11px] text-slate-400">
                <span>Sprint Completion</span>
                <span className="text-sky-300">{(selectedIndex + 1) * 25}%</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
                <motion.div
                  initial={false}
                  animate={{ scaleX: (selectedIndex + 1) / SPRINT_WEEKS.length }}
                  transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
                  style={{ transformOrigin: '0% 50%' }}
                  className="h-full rounded-full bg-gradient-to-r from-sky-500 to-sky-300"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
