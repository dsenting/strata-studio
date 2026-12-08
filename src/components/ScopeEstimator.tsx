import { useMemo, useState } from 'react'
import { motion } from 'motion/react'
import { ArrowUpRight, Calculator, Check, Zap } from 'lucide-react'
import { ESTIMATOR_ADDONS, ESTIMATOR_TIERS } from '../data/studioData'
import { SPRING_TACTILE, VIEWPORT_ONCE, fadeUpVariants } from '../lib/motion'

interface ScopeEstimatorProps {
  onLockScope: (summary: string) => void
}

const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

export function ScopeEstimator({ onLockScope }: ScopeEstimatorProps) {
  const [selectedTierId, setSelectedTierId] = useState<string>(ESTIMATOR_TIERS[1].id)
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>(['motion-pack'])
  const [accelerated, setAccelerated] = useState(false)

  const activeTier =
    ESTIMATOR_TIERS.find((t) => t.id === selectedTierId) ?? ESTIMATOR_TIERS[0]

  const toggleAddon = (id: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  const estimate = useMemo(() => {
    const chosenAddons = ESTIMATOR_ADDONS.filter((a) => selectedAddonIds.includes(a.id))
    const addonsTotal = chosenAddons.reduce((sum, a) => sum + a.price, 0)
    const addonsWeeks = chosenAddons.reduce((sum, a) => sum + a.weeks, 0)

    const subtotal = activeTier.basePrice + addonsTotal
    const total = accelerated ? Math.round(subtotal * 1.2) : subtotal

    const rawWeeks = activeTier.baseWeeks + addonsWeeks
    const weeks = accelerated ? Math.max(2, Math.round(rawWeeks * 0.65)) : Math.ceil(rawWeeks)

    return {
      chosenAddons,
      total,
      weeks,
      summary: `${activeTier.name} (${currencyFormatter.format(total)}, ~${weeks} wks${
        accelerated ? ', Accelerated' : ''
      }${chosenAddons.length > 0 ? ` + ${chosenAddons.map((a) => a.label).join(', ')}` : ''})`,
    }
  }, [activeTier, selectedAddonIds, accelerated])

  return (
    <section id="estimator" className="relative border-t border-white/[0.06] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="max-w-2xl"
        >
          <span className="font-mono-tech inline-flex items-center gap-2 text-xs tracking-[0.16em] text-sky-400 uppercase">
            <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
            Transparent Investment Estimator
          </span>
          <h2 className="font-display mt-3 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
            Configure your sprint scope and see real numbers immediately.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
            Fixed-scope sprints starting at $10,000. Toggle the exact depth you need—no opaque
            agency hourly billing or surprise change orders.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* Left configuration controls */}
          <div className="space-y-6 lg:col-span-7">
            {/* Base tier */}
            <div>
              <div className="font-mono-tech mb-3 text-[11px] tracking-[0.14em] text-slate-400 uppercase">
                1 · Choose Base Engagement
              </div>
              <div className="grid gap-3">
                {ESTIMATOR_TIERS.map((tier) => {
                  const selected = tier.id === selectedTierId
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setSelectedTierId(tier.id)}
                      className={`relative rounded-2xl border p-4 text-left transition-colors sm:p-5 ${
                        selected
                          ? 'border-sky-400/50 bg-[#0d1524]'
                          : 'border-white/[0.08] bg-[#0a0e17] hover:border-white/15'
                      }`}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                              selected ? 'border-sky-400 bg-sky-400' : 'border-white/25'
                            }`}
                          >
                            {selected && <span className="h-1.5 w-1.5 rounded-full bg-[#06080d]" />}
                          </span>
                          <span className="font-display text-base font-semibold text-white">
                            {tier.name}
                          </span>
                        </div>
                        <div className="font-mono-tech text-sm font-semibold text-sky-300">
                          {currencyFormatter.format(tier.basePrice)}{' '}
                          <span className="text-[11px] font-normal text-slate-400">
                            · ~{tier.baseWeeks} wks
                          </span>
                        </div>
                      </div>
                      <p className="mt-2 pl-6.5 text-xs leading-relaxed text-slate-400">
                        {tier.tagline}
                      </p>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Optional modules */}
            <div>
              <div className="font-mono-tech mb-3 text-[11px] tracking-[0.14em] text-slate-400 uppercase">
                2 · Add Specialized Craft Modules
              </div>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {ESTIMATOR_ADDONS.map((addon) => {
                  const active = selectedAddonIds.includes(addon.id)
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      aria-pressed={active}
                      className={`flex flex-col justify-between rounded-xl border p-4 text-left transition-colors ${
                        active
                          ? 'border-sky-400/45 bg-sky-400/[0.08]'
                          : 'border-white/[0.08] bg-[#0a0e17] hover:border-white/15'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-xs font-semibold text-white">{addon.label}</span>
                        <span
                          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                            active
                              ? 'border-sky-400 bg-sky-400 text-[#06080d]'
                              : 'border-white/20 bg-transparent'
                          }`}
                        >
                          {active && <Check className="h-3 w-3" aria-hidden="true" />}
                        </span>
                      </div>
                      <p className="mt-1.5 text-[11px] leading-relaxed text-slate-400">
                        {addon.description}
                      </p>
                      <div className="font-mono-tech mt-3 text-xs font-medium text-sky-300">
                        +{currencyFormatter.format(addon.price)}
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Delivery pace */}
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-[#0a0e17] p-4">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-amber-400/25 bg-amber-400/10 text-amber-300">
                  <Zap className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <div className="text-sm font-semibold text-white">
                    Accelerated Launch Lane (+20%)
                  </div>
                  <p className="text-xs text-slate-400">
                    Two senior engineers paired in parallel for fundraising or conference deadlines.
                  </p>
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={accelerated}
                aria-label="Toggle accelerated launch lane"
                onClick={() => setAccelerated((prev) => !prev)}
                className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
                  accelerated ? 'bg-sky-400' : 'bg-white/15'
                }`}
              >
                <motion.span
                  layout
                  transition={SPRING_TACTILE}
                  className={`block h-4 w-4 rounded-full bg-[#06080d] ${
                    accelerated ? 'ml-6' : 'ml-1'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Right live investment receipt */}
          <div className="lg:col-span-5">
            <div className="panel-surface sticky top-24 rounded-2xl p-6 sm:p-7">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                <span className="font-mono-tech text-[11px] tracking-[0.14em] text-sky-400 uppercase">
                  Estimated Sprint Summary
                </span>
                <span className="font-mono-tech rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-0.5 text-[10px] text-emerald-300">
                  Fixed Fee
                </span>
              </div>

              <div className="mt-5 flex items-baseline justify-between gap-4">
                <div>
                  <div className="text-xs text-slate-400">Estimated Investment</div>
                  <div className="font-display tabular-nums mt-1 text-4xl font-bold tracking-tight text-white">
                    {currencyFormatter.format(estimate.total)}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-400">Target Ship Window</div>
                  <div className="font-mono-tech mt-1 text-xl font-semibold text-sky-300">
                    ~{estimate.weeks} weeks
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-2.5 border-t border-white/[0.08] pt-5 text-xs">
                <div className="flex items-center justify-between text-slate-200">
                  <span>{activeTier.name}</span>
                  <span className="font-mono-tech">{currencyFormatter.format(activeTier.basePrice)}</span>
                </div>
                {estimate.chosenAddons.map((addon) => (
                  <div key={addon.id} className="flex items-center justify-between text-slate-400">
                    <span>+ {addon.label}</span>
                    <span className="font-mono-tech">{currencyFormatter.format(addon.price)}</span>
                  </div>
                ))}
                {accelerated && (
                  <div className="flex items-center justify-between text-amber-300">
                    <span>Accelerated Launch Lane (20%)</span>
                    <span className="font-mono-tech">Included</span>
                  </div>
                )}
              </div>

              <div className="mt-6 border-t border-white/[0.08] pt-5">
                <div className="font-mono-tech mb-2.5 text-[10px] tracking-[0.14em] text-slate-400 uppercase">
                  Included in Base Sprint
                </div>
                <ul className="space-y-2">
                  {activeTier.includes.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs text-slate-300">
                      <Check className="h-3.5 w-3.5 shrink-0 text-sky-400" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <motion.button
                type="button"
                whileTap={{ scale: 0.985 }}
                onClick={() => onLockScope(estimate.summary)}
                className="btn-primary mt-7 flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold"
              >
                <span>Reserve sprint with this scope</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </motion.button>

              <p className="mt-3 text-center text-[11px] text-slate-400">
                50% to start · 50% on verified production handoff. Full IP &amp; code ownership.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
