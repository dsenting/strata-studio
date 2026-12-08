import { useMemo, useState } from 'react'
import { motion } from 'motion/react'
import { Gauge, Layers, Play, Search, Sliders, Sparkles } from 'lucide-react'
import { EASE_EDITORIAL, SPRING_TACTILE, VIEWPORT_ONCE, fadeUpVariants } from '../lib/motion'

type DensityMode = 'compact' | 'default' | 'editorial'
type SpringPresetKey = 'crisp' | 'snappy' | 'fluid'
type RouteKey = '/' | '/workbench' | '/pricing'
type TicketFilter = 'all' | 'shipped' | 'qa'

const SPRING_PRESETS: Record<
  SpringPresetKey,
  { label: string; stiffness: number; damping: number; mass: number; note: string }
> = {
  crisp: { label: 'Crisp', stiffness: 420, damping: 34, mass: 0.85, note: 'Tabs & pills' },
  snappy: { label: 'Snappy', stiffness: 580, damping: 28, mass: 0.75, note: 'Command triggers' },
  fluid: { label: 'Fluid', stiffness: 210, damping: 24, mass: 1.1, note: 'Drawers & modals' },
}

const ROUTE_METRICS: Record<
  RouteKey,
  { lcp: string; lcpPct: number; inp: string; inpPct: number; gzip: string; gzipPct: number }
> = {
  '/': { lcp: '0.58s', lcpPct: 96, inp: '14 ms', inpPct: 95, gzip: '64 kB', gzipPct: 92 },
  '/workbench': { lcp: '0.71s', lcpPct: 91, inp: '18 ms', inpPct: 92, gzip: '82 kB', gzipPct: 86 },
  '/pricing': { lcp: '0.49s', lcpPct: 98, inp: '11 ms', inpPct: 97, gzip: '51 kB', gzipPct: 96 },
}

const SPRINT_TICKETS = [
  { id: 'STR-104', title: 'Command palette fuzzy matcher', status: 'shipped', latency: '6ms' },
  { id: 'STR-108', title: 'Dark-slate hairline token audit', status: 'shipped', latency: '0ms' },
  { id: 'STR-112', title: 'Interactive scope estimator math', status: 'qa', latency: '9ms' },
  { id: 'STR-115', title: 'Reduced-motion parallax guard', status: 'shipped', latency: '4ms' },
] as const

export function CapabilitiesBento() {
  // Card 1: Density system
  const [density, setDensity] = useState<DensityMode>('default')

  // Card 2: Motion spring sandbox
  const [springKey, setSpringKey] = useState<SpringPresetKey>('crisp')
  const [springToggle, setSpringToggle] = useState(false)

  // Card 3: Route performance monitor
  const [routeKey, setRouteKey] = useState<RouteKey>('/')

  // Card 4: Live filter table
  const [ticketFilter, setTicketFilter] = useState<TicketFilter>('all')
  const [query, setQuery] = useState('')

  const filteredTickets = useMemo(() => {
    const q = query.trim().toLowerCase()
    return SPRINT_TICKETS.filter((item) => {
      const matchesStatus = ticketFilter === 'all' || item.status === ticketFilter
      const matchesQuery =
        q.length === 0 ||
        item.title.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q)
      return matchesStatus && matchesQuery
    })
  }, [ticketFilter, query])

  const activeSpring = SPRING_PRESETS[springKey]
  const activeRoute = ROUTE_METRICS[routeKey]

  return (
    <section id="demos" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="max-w-2xl"
        >
          <span className="font-mono-tech inline-flex items-center gap-2 text-xs tracking-[0.16em] text-sky-400 uppercase">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Interactive Craft Demos
          </span>
          <h2 className="font-display mt-3 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
            Every capability proven with live software, not flat mockups.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
            When enterprise buyers land on your site, static screenshots create skepticism. We
            build real interactive micro-surfaces that demonstrate product rigor in seconds.
          </p>
        </motion.div>

        {/* Asymmetric 12-column Bento Grid */}
        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          {/* Card 1: Density & Token Architecture */}
          <motion.article
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="panel-surface-interactive flex flex-col justify-between rounded-2xl p-5 sm:p-6 lg:col-span-7"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-sky-400">
                  <Layers className="h-4 w-4" aria-hidden="true" />
                  <span className="font-mono-tech text-[11px] tracking-[0.12em] uppercase">
                    01 · Component Density
                  </span>
                </div>
                <div className="flex items-center gap-1 rounded-lg border border-white/[0.08] bg-[#070b12] p-0.5">
                  {(['compact', 'default', 'editorial'] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setDensity(mode)}
                      className={`relative rounded-md px-2.5 py-1 text-[11px] font-medium capitalize transition-colors ${
                        density === mode ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {density === mode && (
                        <motion.span
                          layoutId="density-mode-pill"
                          transition={SPRING_TACTILE}
                          className="absolute inset-0 rounded-md bg-white/12"
                        />
                      )}
                      <span className="relative z-10">{mode}</span>
                    </button>
                  ))}
                </div>
              </div>

              <h3 className="font-display mt-4 text-xl font-semibold text-white">
                Token-driven layouts built for real product complexity
              </h3>
              <p className="mt-2 text-sm text-slate-400">
                Switch density modes to see spacing, row cadence, and hairline typography adapt
                consistently across components.
              </p>
            </div>

            {/* Interactive density preview */}
            <div className="mt-6 rounded-xl border border-white/[0.07] bg-[#070b12] p-4">
              <div
                className={`rounded-lg border border-white/[0.07] bg-[#0d1320] transition-all duration-200 ${
                  density === 'compact'
                    ? 'space-y-2 p-3'
                    : density === 'default'
                      ? 'space-y-3 p-4'
                      : 'space-y-4 p-5'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-mono-tech text-[10px] tracking-[0.12em] text-slate-400 uppercase">
                      API Usage · Current Cycle
                    </div>
                    <div
                      className={`font-display tabular-nums font-semibold text-white transition-all ${
                        density === 'compact'
                          ? 'mt-0.5 text-base'
                          : density === 'default'
                            ? 'mt-1 text-xl'
                            : 'mt-1.5 text-2xl'
                      }`}
                    >
                      4,812,940 requests
                    </div>
                  </div>
                  <span className="font-mono-tech rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1 text-[10px] text-emerald-300">
                    99.99% ok
                  </span>
                </div>
                <div
                  className={`grid grid-cols-3 transition-all ${
                    density === 'compact' ? 'gap-1.5' : density === 'default' ? 'gap-2.5' : 'gap-3.5'
                  }`}
                >
                  {[
                    { k: 'Compute', v: '$612.40' },
                    { k: 'Bandwidth', v: '$148.00' },
                    { k: 'Storage', v: '$89.20' },
                  ].map((item) => (
                    <div
                      key={item.k}
                      className={`rounded-md border border-white/[0.06] bg-[#080c14] transition-all ${
                        density === 'compact' ? 'p-2' : density === 'default' ? 'p-2.5' : 'p-3.5'
                      }`}
                    >
                      <div className="text-[10px] text-slate-400">{item.k}</div>
                      <div className="font-mono-tech mt-0.5 text-xs font-medium text-slate-100">
                        {item.v}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.article>

          {/* Card 2: Motion Physics Sandbox */}
          <motion.article
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="panel-surface-interactive flex flex-col justify-between rounded-2xl p-5 sm:p-6 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sky-400">
                  <Sliders className="h-4 w-4" aria-hidden="true" />
                  <span className="font-mono-tech text-[11px] tracking-[0.12em] uppercase">
                    02 · Motion Physics
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSpringToggle((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/30 bg-sky-400/10 px-2.5 py-1 text-[11px] font-medium text-sky-200 transition-colors hover:bg-sky-400/20"
                >
                  <Play className="h-3 w-3" aria-hidden="true" />
                  Trigger
                </button>
              </div>
              <h3 className="font-display mt-4 text-xl font-semibold text-white">
                Calibrated spring choreography
              </h3>
              <p className="mt-2 text-sm text-slate-400">
                GPU-composited springs with reduced-motion parity—never sluggish fades or bouncy
                gimmicks.
              </p>
            </div>

            <div className="mt-6 space-y-4 rounded-xl border border-white/[0.07] bg-[#070b12] p-4">
              <div className="grid grid-cols-3 gap-1.5">
                {(Object.keys(SPRING_PRESETS) as SpringPresetKey[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setSpringKey(key)
                      setSpringToggle((prev) => !prev)
                    }}
                    className={`rounded-lg border py-1.5 text-xs font-medium transition-colors ${
                      springKey === key
                        ? 'border-sky-400/40 bg-sky-400/12 text-white'
                        : 'border-white/[0.07] bg-[#0c111b] text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {SPRING_PRESETS[key].label}
                  </button>
                ))}
              </div>

              {/* Calibrated track */}
              <button
                type="button"
                aria-label="Replay spring animation"
                onClick={() => setSpringToggle((prev) => !prev)}
                className="relative flex h-14 w-full items-center rounded-xl border border-white/[0.08] bg-[#0c111b] px-2.5"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-4 h-px bg-gradient-to-r from-white/10 via-sky-400/35 to-white/10"
                />
                <motion.div
                  layout
                  transition={{
                    type: 'spring',
                    stiffness: activeSpring.stiffness,
                    damping: activeSpring.damping,
                    mass: activeSpring.mass,
                  }}
                  className={`relative z-10 flex h-9 w-24 items-center justify-center rounded-lg border border-sky-300/40 bg-sky-400/20 font-mono-tech text-[11px] font-medium text-sky-100 shadow-[0_0_24px_rgba(56,189,248,0.28)] ${
                    springToggle ? 'ml-auto' : 'mr-auto'
                  }`}
                >
                  {activeSpring.label}
                </motion.div>
              </button>

              <div className="flex items-center justify-between font-mono-tech text-[11px] text-slate-400">
                <span>
                  k={activeSpring.stiffness} · c={activeSpring.damping}
                </span>
                <span className="text-sky-300">{activeSpring.note}</span>
              </div>
            </div>
          </motion.article>

          {/* Card 3: Core Web Vitals Budget */}
          <motion.article
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="panel-surface-interactive flex flex-col justify-between rounded-2xl p-5 sm:p-6 lg:col-span-5"
          >
            <div>
              <div className="flex items-center gap-2 text-sky-400">
                <Gauge className="h-4 w-4" aria-hidden="true" />
                <span className="font-mono-tech text-[11px] tracking-[0.12em] uppercase">
                  03 · Performance Budget
                </span>
              </div>
              <h3 className="font-display mt-4 text-xl font-semibold text-white">
                Sub-second speed without visual compromise
              </h3>
              <p className="mt-2 text-sm text-slate-400">
                Strict bundle budgets, clean vector visuals, and zero layout shift across every
                critical route.
              </p>
            </div>

            <div className="mt-6 space-y-4 rounded-xl border border-white/[0.07] bg-[#070b12] p-4">
              <div className="flex items-center gap-1.5">
                {(['/', '/workbench', '/pricing'] as const).map((route) => (
                  <button
                    key={route}
                    type="button"
                    onClick={() => setRouteKey(route)}
                    className={`font-mono-tech rounded-md border px-2.5 py-1 text-[11px] transition-colors ${
                      routeKey === route
                        ? 'border-sky-400/40 bg-sky-400/12 text-sky-200'
                        : 'border-white/[0.07] bg-[#0c111b] text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {route}
                  </button>
                ))}
              </div>

              <div className="space-y-3">
                {[
                  { label: 'Largest Contentful Paint', value: activeRoute.lcp, pct: activeRoute.lcpPct },
                  { label: 'Interaction to Next Paint', value: activeRoute.inp, pct: activeRoute.inpPct },
                  { label: 'Initial JS Gzip', value: activeRoute.gzip, pct: activeRoute.gzipPct },
                ].map((metric) => (
                  <div key={metric.label}>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-400">{metric.label}</span>
                      <span className="font-mono-tech font-medium text-white">{metric.value}</span>
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
                      <motion.div
                        initial={false}
                        animate={{ scaleX: metric.pct / 100 }}
                        transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
                        style={{ transformOrigin: '0% 50%' }}
                        className="h-full rounded-full bg-gradient-to-r from-sky-500 to-emerald-400"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.article>

          {/* Card 4: Live Filter & Search Ergonomics */}
          <motion.article
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="panel-surface-interactive flex flex-col justify-between rounded-2xl p-5 sm:p-6 lg:col-span-7"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sky-400">
                  <Search className="h-4 w-4" aria-hidden="true" />
                  <span className="font-mono-tech text-[11px] tracking-[0.12em] uppercase">
                    04 · Instant Query Ergonomics
                  </span>
                </div>
                <span className="font-mono-tech text-[11px] text-slate-400">
                  {filteredTickets.length} of {SPRINT_TICKETS.length} deliverables
                </span>
              </div>
              <h3 className="font-display mt-4 text-xl font-semibold text-white">
                Zero-lag filtering, keyboard focus, and graceful empty states
              </h3>
              <p className="mt-2 text-sm text-slate-400">
                Try filtering or typing below—real-world SaaS interfaces are judged by how fast
                routine tasks feel.
              </p>
            </div>

            <div className="mt-6 rounded-xl border border-white/[0.07] bg-[#070b12] p-4">
              <div className="flex flex-wrap items-center gap-2">
                <label className="relative flex-1 min-w-[180px]">
                  <span className="sr-only">Filter sprint deliverables</span>
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Filter deliverables (e.g. token, command)..."
                    className="w-full rounded-lg border border-white/[0.08] bg-[#0d1320] py-2 pl-8 pr-3 text-xs text-slate-100 placeholder:text-slate-500 focus:border-sky-400/50 focus:outline-none"
                  />
                </label>
                <div className="flex items-center gap-1 rounded-lg border border-white/[0.08] bg-[#0d1320] p-0.5">
                  {(
                    [
                      { id: 'all', label: 'All' },
                      { id: 'shipped', label: 'Shipped' },
                      { id: 'qa', label: 'In QA' },
                    ] as const
                  ).map((pill) => (
                    <button
                      key={pill.id}
                      type="button"
                      onClick={() => setTicketFilter(pill.id)}
                      className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors ${
                        ticketFilter === pill.id
                          ? 'bg-white/12 text-white'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {pill.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-3 space-y-1.5">
                {filteredTickets.length === 0 ? (
                  <div className="flex items-center justify-between rounded-lg border border-dashed border-white/12 bg-[#0b101a] px-3.5 py-4 text-xs text-slate-400">
                    <span>No deliverables match “{query}”.</span>
                    <button
                      type="button"
                      onClick={() => {
                        setQuery('')
                        setTicketFilter('all')
                      }}
                      className="text-sky-400 hover:text-sky-300"
                    >
                      Reset filters
                    </button>
                  </div>
                ) : (
                  filteredTickets.map((ticket) => (
                    <div
                      key={ticket.id}
                      className="flex items-center justify-between gap-3 rounded-lg border border-white/[0.06] bg-[#0b101a] px-3 py-2.5 text-xs"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="font-mono-tech shrink-0 text-[11px] text-slate-500">
                          {ticket.id}
                        </span>
                        <span className="truncate font-medium text-slate-200">{ticket.title}</span>
                      </div>
                      <div className="flex shrink-0 items-center gap-2.5">
                        <span className="font-mono-tech hidden text-[11px] text-slate-400 sm:inline">
                          {ticket.latency}
                        </span>
                        <span
                          className={`font-mono-tech rounded-full px-2 py-0.5 text-[10px] uppercase ${
                            ticket.status === 'shipped'
                              ? 'bg-emerald-400/12 text-emerald-300'
                              : 'bg-amber-400/12 text-amber-300'
                          }`}
                        >
                          {ticket.status === 'shipped' ? 'Shipped' : 'In QA'}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  )
}
