import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  Activity,
  AlertTriangle,
  Check,
  CheckCircle2,
  Command,
  Copy,
  KeyRound,
  Layers,
  Play,
  RefreshCw,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react'
import { EASE_EDITORIAL, SPRING_TACTILE } from '../lib/motion'

interface HeroWorkbenchProps {
  onOpenCommand: () => void
  onNotify: (message: string) => void
}

type WorkbenchTab = 'product' | 'tokens' | 'audit'
type ProductModule = 'checkout' | 'telemetry' | 'keys'
type SurfaceState = 'live' | 'loading' | 'alert'

const ACCENT_PRESETS = [
  { id: 'sky', name: 'Glacier Sky', hex: '#38bdf8', soft: 'rgba(56, 189, 248, 0.14)' },
  { id: 'emerald', name: 'Signal Mint', hex: '#34d399', soft: 'rgba(52, 211, 153, 0.14)' },
  { id: 'indigo', name: 'Deep Indigo', hex: '#818cf8', soft: 'rgba(129, 140, 248, 0.14)' },
  { id: 'amber', name: 'Amber Pulse', hex: '#fbbf24', soft: 'rgba(251, 191, 36, 0.14)' },
] as const

const RADIUS_PRESETS = [
  { label: '6px', value: 6, name: 'Sharp' },
  { label: '12px', value: 12, name: 'Refined' },
  { label: '18px', value: 18, name: 'Soft' },
] as const

const AUDIT_STAGES = [
  { id: 'types', label: 'TypeScript Strict Gate', detail: '0 errors across 42 modules', ms: 184 },
  { id: 'tokens', label: 'Semantic Token Lint', detail: '100% mapped variables', ms: 92 },
  { id: 'a11y', label: 'WCAG 2.1 AA Contrast', detail: 'Min 7.4:1 text contrast', ms: 146 },
  { id: 'edge', label: 'Edge Bundle & Vitals', detail: '116 kB gzip · 0.58s LCP', ms: 215 },
] as const

export function HeroWorkbench({ onOpenCommand, onNotify }: HeroWorkbenchProps) {
  const [activeTab, setActiveTab] = useState<WorkbenchTab>('product')
  const [selectedModule, setSelectedModule] = useState<ProductModule>('checkout')
  const [surfaceState, setSurfaceState] = useState<SurfaceState>('live')
  const [interactions, setInteractions] = useState(1)
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual')
  const [keyRotated, setKeyRotated] = useState(false)

  // Token engine state
  const [accentIdx, setAccentIdx] = useState(0)
  const [radiusIdx, setRadiusIdx] = useState(1)
  const [elevated, setElevated] = useState(true)
  const [copiedCss, setCopiedCss] = useState(false)

  // Audit runner state
  const [auditRunning, setAuditRunning] = useState(false)
  const [completedStages, setCompletedStages] = useState<number>(AUDIT_STAGES.length)
  const [auditRunCount, setAuditRunCount] = useState(1)

  const currentAccent = ACCENT_PRESETS[accentIdx]
  const currentRadius = RADIUS_PRESETS[radiusIdx]

  const registerInteraction = () => setInteractions((n) => n + 1)

  useEffect(() => {
    if (!auditRunning) return
    setCompletedStages(0)
    const timers: number[] = []

    AUDIT_STAGES.forEach((_, idx) => {
      const id = window.setTimeout(() => {
        setCompletedStages(idx + 1)
        if (idx === AUDIT_STAGES.length - 1) {
          setAuditRunning(false)
          setAuditRunCount((c) => c + 1)
          onNotify('Production audit passed — 99.6 Lighthouse score')
        }
      }, (idx + 1) * 340)
      timers.push(id)
    })

    return () => timers.forEach((t) => window.clearTimeout(t))
  }, [auditRunning, onNotify])

  const generatedCss = `:root {
  --surface-card: ${elevated ? '#111827' : '#090d15'};
  --accent-primary: ${currentAccent.hex};
  --radius-control: ${currentRadius.value}px;
  --border-hairline: rgba(255, 255, 255, 0.09);
}`

  const handleCopyTokens = async () => {
    registerInteraction()
    try {
      await navigator.clipboard.writeText(generatedCss)
      setCopiedCss(true)
      onNotify('Design tokens copied to clipboard')
      window.setTimeout(() => setCopiedCss(false), 1800)
    } catch {
      onNotify('Select and copy CSS tokens directly')
    }
  }

  return (
    <div className="panel-surface relative overflow-hidden rounded-2xl">
      {/* Subtle top-center ambient edge reflection */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/55 to-transparent"
      />

      {/* Window top chrome */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#080c14]/90 px-4 py-3 sm:px-5">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          </div>
          <span className="font-mono-tech text-[11px] text-slate-400">
            strata://workbench
            <span className="hidden text-slate-600 sm:inline"> — live interactive preview</span>
          </span>
        </div>

        {/* Workspace tabs */}
        <div
          role="tablist"
          aria-label="Interactive workbench modes"
          className="flex items-center gap-1 rounded-lg border border-white/[0.08] bg-[#06080d] p-0.5"
        >
          {(
            [
              { id: 'product', label: 'Product UI', icon: Layers },
              { id: 'tokens', label: 'Token Engine', icon: SlidersHorizontal },
              { id: 'audit', label: 'Perf Audit', icon: ShieldCheck },
            ] as const
          ).map(({ id, label, icon: Icon }) => {
            const active = activeTab === id
            return (
              <button
                key={id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => {
                  setActiveTab(id)
                  registerInteraction()
                }}
                className={`relative flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  active ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="workbench-tab-pill"
                    transition={SPRING_TACTILE}
                    className="absolute inset-0 rounded-md border border-white/10 bg-[#151e2e]"
                  />
                )}
                <Icon className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
                <span className="relative z-10">{label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Main interactive body */}
      <div className="min-h-[385px] p-4 sm:p-6">
        <AnimatePresence mode="wait">
          {activeTab === 'product' && (
            <motion.div
              key="product"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
              className="grid gap-4 lg:grid-cols-12"
            >
              {/* Left sidebar modules */}
              <div className="flex flex-col justify-between rounded-xl border border-white/[0.07] bg-[#070b12] p-3 lg:col-span-4">
                <div>
                  <div className="mb-2.5 flex items-center justify-between px-1.5">
                    <span className="font-mono-tech text-[10px] tracking-[0.14em] text-slate-400 uppercase">
                      Modules
                    </span>
                    <span className="font-mono-tech text-[10px] text-emerald-400">
                      ● Ready
                    </span>
                  </div>
                  <div className="space-y-1">
                    {(
                      [
                        {
                          id: 'checkout',
                          title: 'Plan & Seat Checkout',
                          meta: 'Instant pricing state',
                          icon: Sparkles,
                        },
                        {
                          id: 'telemetry',
                          title: 'Edge Latency Stream',
                          meta: '4 global regions',
                          icon: Activity,
                        },
                        {
                          id: 'keys',
                          title: 'API Key Rotation',
                          meta: 'Zero-downtime secret',
                          icon: KeyRound,
                        },
                      ] as const
                    ).map(({ id, title, meta, icon: Icon }) => {
                      const active = selectedModule === id
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => {
                            setSelectedModule(id)
                            setSurfaceState('live')
                            registerInteraction()
                          }}
                          className={`flex w-full items-start gap-2.5 rounded-lg border px-3 py-2.5 text-left transition-colors ${
                            active
                              ? 'border-sky-400/35 bg-sky-400/[0.08] text-white'
                              : 'border-transparent bg-transparent text-slate-300 hover:bg-white/[0.04]'
                          }`}
                        >
                          <Icon
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              active ? 'text-sky-400' : 'text-slate-500'
                            }`}
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <div className="text-xs font-medium">{title}</div>
                            <div className="text-[11px] text-slate-400">{meta}</div>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* State simulator */}
                <div className="mt-4 border-t border-white/[0.07] pt-3">
                  <div className="mb-2 px-1 text-[10px] font-medium tracking-[0.12em] text-slate-400 uppercase font-mono-tech">
                    Test UI State
                  </div>
                  <div className="grid grid-cols-3 gap-1 rounded-lg bg-[#0c111b] p-1">
                    {(['live', 'loading', 'alert'] as const).map((state) => (
                      <button
                        key={state}
                        type="button"
                        onClick={() => {
                          setSurfaceState(state)
                          registerInteraction()
                        }}
                        className={`rounded-md py-1 text-[11px] font-medium capitalize transition-colors ${
                          surfaceState === state
                            ? 'bg-white/12 text-white'
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {state}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right live component surface */}
              <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#0b101a] p-4 sm:p-5 lg:col-span-8">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] pb-3">
                  <div>
                    <div className="font-mono-tech text-[10px] tracking-[0.14em] text-sky-400 uppercase">
                      Live Interactive Surface
                    </div>
                    <h3 className="mt-0.5 text-sm font-semibold text-white">
                      {selectedModule === 'checkout' && 'Enterprise Seat Configurator'}
                      {selectedModule === 'telemetry' && 'Regional Edge Response Monitor'}
                      {selectedModule === 'keys' && 'Production Secret Vault'}
                    </h3>
                  </div>
                  <span
                    className={`font-mono-tech inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] uppercase ${
                      surfaceState === 'live'
                        ? 'border-emerald-400/25 bg-emerald-400/10 text-emerald-300'
                        : surfaceState === 'loading'
                          ? 'border-sky-400/25 bg-sky-400/10 text-sky-300'
                          : 'border-amber-400/25 bg-amber-400/10 text-amber-300'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        surfaceState === 'live'
                          ? 'bg-emerald-400'
                          : surfaceState === 'loading'
                            ? 'motion-safe:animate-pulse bg-sky-400'
                            : 'bg-amber-400'
                      }`}
                    />
                    {surfaceState}
                  </span>
                </div>

                {/* Dynamic state body */}
                {surfaceState === 'loading' ? (
                  <div className="space-y-3 py-4" aria-label="Loading skeleton preview">
                    <div className="h-10 w-3/5 animate-pulse rounded-lg bg-white/[0.07]" />
                    <div className="grid grid-cols-3 gap-3">
                      <div className="h-20 animate-pulse rounded-lg bg-white/[0.05]" />
                      <div className="h-20 animate-pulse rounded-lg bg-white/[0.05]" />
                      <div className="h-20 animate-pulse rounded-lg bg-white/[0.05]" />
                    </div>
                    <div className="h-10 w-full animate-pulse rounded-lg bg-white/[0.06]" />
                  </div>
                ) : surfaceState === 'alert' ? (
                  <div className="my-auto rounded-xl border border-amber-400/25 bg-amber-400/[0.06] p-4">
                    <div className="flex items-start gap-3">
                      <AlertTriangle
                        className="mt-0.5 h-5 w-5 shrink-0 text-amber-400"
                        aria-hidden="true"
                      />
                      <div className="space-y-2">
                        <div className="text-sm font-semibold text-amber-100">
                          Rate spike detected on eu-central-1
                        </div>
                        <p className="text-xs leading-relaxed text-amber-200/80">
                          Graceful error states are engineered first-class—clear recovery paths,
                          preserved user inputs, and zero layout collapse.
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setSurfaceState('live')
                            registerInteraction()
                            onNotify('Surface recovered cleanly to live state')
                          }}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300/30 bg-amber-300/15 px-3 py-1.5 text-xs font-medium text-amber-100 transition-colors hover:bg-amber-300/25"
                        >
                          <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                          Restore Healthy State
                        </button>
                      </div>
                    </div>
                  </div>
                ) : selectedModule === 'checkout' ? (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.07] bg-[#0f1623] p-3.5">
                      <div>
                        <div className="text-xs text-slate-400">Growth Cluster · 25 Seats</div>
                        <div className="mt-1 flex items-baseline gap-1.5">
                          <span className="font-display tabular-nums text-2xl font-bold text-white">
                            {billingCycle === 'annual' ? '$1,480' : '$1,850'}
                          </span>
                          <span className="text-xs text-slate-400">/ month</span>
                        </div>
                      </div>
                      <div className="inline-flex rounded-lg border border-white/[0.08] bg-[#070b12] p-0.5">
                        {(['monthly', 'annual'] as const).map((cycle) => (
                          <button
                            key={cycle}
                            type="button"
                            onClick={() => {
                              setBillingCycle(cycle)
                              registerInteraction()
                            }}
                            className={`rounded-md px-2.5 py-1 text-[11px] font-medium capitalize transition-colors ${
                              billingCycle === cycle
                                ? 'bg-sky-400/20 text-sky-200'
                                : 'text-slate-400 hover:text-white'
                            }`}
                          >
                            {cycle} {cycle === 'annual' && '· -20%'}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-2.5 text-center">
                      {[
                        { label: 'Conversion Lift', value: '+34%' },
                        { label: 'Checkout Steps', value: '1 screen' },
                        { label: 'Input Latency', value: '9 ms' },
                      ].map((item) => (
                        <div
                          key={item.label}
                          className="rounded-lg border border-white/[0.06] bg-[#080c14] px-2.5 py-3"
                        >
                          <div className="font-mono-tech text-sm font-semibold text-white">
                            {item.value}
                          </div>
                          <div className="mt-0.5 text-[11px] text-slate-400">{item.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : selectedModule === 'telemetry' ? (
                  <div className="space-y-3">
                    {[
                      { region: 'us-east-1 (Virginia)', p50: '11 ms', p99: '24 ms', load: 86 },
                      { region: 'eu-central-1 (Frankfurt)', p50: '16 ms', p99: '31 ms', load: 74 },
                      { region: 'ap-northeast-1 (Tokyo)', p50: '19 ms', p99: '38 ms', load: 62 },
                    ].map((row) => (
                      <div
                        key={row.region}
                        className="rounded-lg border border-white/[0.06] bg-[#080c14] p-3"
                      >
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-slate-200">{row.region}</span>
                          <span className="font-mono-tech text-[11px] text-sky-300">
                            p50 {row.p50} · p99 {row.p99}
                          </span>
                        </div>
                        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                          <motion.div
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: row.load / 100 }}
                            transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
                            style={{ transformOrigin: '0% 50%' }}
                            className="h-full rounded-full bg-gradient-to-r from-sky-500 to-sky-300"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-3.5">
                    <div className="rounded-xl border border-white/[0.08] bg-[#080c14] p-3.5">
                      <div className="flex items-center justify-between">
                        <span className="font-mono-tech text-[11px] text-slate-400">
                          LIVE PRODUCTION TOKEN
                        </span>
                        <span className="font-mono-tech text-[10px] text-emerald-400">
                          {keyRotated ? 'Rotated just now' : 'Active · 14d'}
                        </span>
                      </div>
                      <div className="font-mono-tech mt-2 truncate rounded-md border border-white/[0.06] bg-[#0e1420] px-3 py-2 text-xs text-slate-200">
                        {keyRotated
                          ? 'sk_live_strata_9f8a4c21e0b7d3•••91a4'
                          : 'sk_live_strata_4b2e91a0c7f5a1•••38c2'}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setKeyRotated((r) => !r)
                        registerInteraction()
                        onNotify('Zero-downtime secret rotation simulated')
                      }}
                      className="btn-secondary inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium"
                    >
                      <RefreshCw className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                      Simulate Zero-Downtime Rotation
                    </button>
                  </div>
                )}

                <div className="mt-4 flex items-center justify-between border-t border-white/[0.07] pt-3 text-[11px] text-slate-400">
                  <span>Click tabs, modules, or states above to inspect real behavior.</span>
                  <span className="font-mono-tech text-slate-300">
                    {interactions} clicks
                  </span>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'tokens' && (
            <motion.div
              key="tokens"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
              className="grid gap-4 lg:grid-cols-12"
            >
              {/* Token controls */}
              <div className="space-y-4 rounded-xl border border-white/[0.07] bg-[#070b12] p-4 lg:col-span-5">
                <div>
                  <div className="font-mono-tech mb-2 text-[10px] tracking-[0.14em] text-slate-400 uppercase">
                    Primary Accent
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {ACCENT_PRESETS.map((preset, idx) => (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => {
                          setAccentIdx(idx)
                          registerInteraction()
                        }}
                        className={`flex items-center gap-2 rounded-lg border px-2.5 py-2 text-left text-xs transition-colors ${
                          accentIdx === idx
                            ? 'border-white/25 bg-white/[0.08] text-white'
                            : 'border-white/[0.07] bg-[#0c111b] text-slate-300 hover:border-white/15'
                        }`}
                      >
                        <span
                          className="h-3 w-3 shrink-0 rounded-full"
                          style={{ backgroundColor: preset.hex }}
                        />
                        <span className="truncate">{preset.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="font-mono-tech mb-2 text-[10px] tracking-[0.14em] text-slate-400 uppercase">
                    Control Radius
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {RADIUS_PRESETS.map((preset, idx) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => {
                          setRadiusIdx(idx)
                          registerInteraction()
                        }}
                        className={`rounded-lg border py-1.5 text-xs font-medium transition-colors ${
                          radiusIdx === idx
                            ? 'border-white/25 bg-white/[0.09] text-white'
                            : 'border-white/[0.07] bg-[#0c111b] text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {preset.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-lg border border-white/[0.07] bg-[#0c111b] px-3 py-2.5">
                  <div>
                    <div className="text-xs font-medium text-slate-200">Elevated Surface</div>
                    <div className="text-[11px] text-slate-400">Toggle card tonal depth</div>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={elevated}
                    aria-label="Toggle elevated surface depth"
                    onClick={() => {
                      setElevated((e) => !e)
                      registerInteraction()
                    }}
                    className={`relative h-6 w-11 rounded-full transition-colors ${
                      elevated ? 'bg-sky-500/80' : 'bg-white/15'
                    }`}
                  >
                    <span
                      className={`block h-4 w-4 rounded-full bg-white transition-transform ${
                        elevated ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* Live specimen + CSS output */}
              <div className="flex flex-col justify-between gap-4 rounded-xl border border-white/[0.08] bg-[#0b101a] p-4 sm:p-5 lg:col-span-7">
                <div
                  className="border border-white/10 p-4 transition-all duration-200"
                  style={{
                    backgroundColor: elevated ? '#111827' : '#080c14',
                    borderRadius: `${currentRadius.value + 4}px`,
                  }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="font-mono-tech inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-medium uppercase"
                      style={{
                        backgroundColor: currentAccent.soft,
                        color: currentAccent.hex,
                        borderRadius: `${currentRadius.value}px`,
                      }}
                    >
                      Live Token Specimen
                    </span>
                    <span className="font-mono-tech text-[11px] text-slate-400">
                      {currentAccent.hex}
                    </span>
                  </div>
                  <div className="mt-3 text-sm font-semibold text-white">
                    Every component inherits one source of truth.
                  </div>
                  <p className="mt-1 text-xs text-slate-400">
                    Change accent, radius, or depth on the left—buttons, chips, and code update
                    instantly with zero stylesheet drift.
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={registerInteraction}
                      className="px-3.5 py-2 text-xs font-semibold text-[#06080d] transition-transform active:scale-95"
                      style={{
                        backgroundColor: currentAccent.hex,
                        borderRadius: `${currentRadius.value}px`,
                      }}
                    >
                      Deploy Release
                    </button>
                    <button
                      type="button"
                      onClick={registerInteraction}
                      className="border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-white/25"
                      style={{ borderRadius: `${currentRadius.value}px` }}
                    >
                      Inspect Diff
                    </button>
                  </div>
                </div>

                {/* Live CSS output */}
                <div className="rounded-xl border border-white/[0.08] bg-[#06080d] p-3.5">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-mono-tech text-[10px] tracking-[0.14em] text-slate-400 uppercase">
                      tokens.css
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyTokens}
                      className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 text-[11px] text-slate-300 transition-colors hover:border-white/20 hover:text-white"
                    >
                      {copiedCss ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" aria-hidden="true" />
                          <span>Copy CSS</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="font-mono-tech overflow-x-auto text-[11px] leading-relaxed text-slate-300">
                    <code>{generatedCss}</code>
                  </pre>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'audit' && (
            <motion.div
              key="audit"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
              className="space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#080c14] px-4 py-3.5">
                <div>
                  <div className="font-mono-tech text-[10px] tracking-[0.14em] text-sky-400 uppercase">
                    Pre-Ship Verification Pipeline · Run #{auditRunCount}
                  </div>
                  <div className="mt-0.5 text-sm font-semibold text-white">
                    Automated speed, accessibility, and type-safety gates on every deploy.
                  </div>
                </div>
                <button
                  type="button"
                  disabled={auditRunning}
                  onClick={() => {
                    registerInteraction()
                    setAuditRunning(true)
                  }}
                  className="btn-primary inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold disabled:opacity-60"
                >
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{auditRunning ? 'Running Checks...' : 'Re-run Audit'}</span>
                </button>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { label: 'LCP (Largest Paint)', value: '0.58s', target: '< 1.2s' },
                  { label: 'INP (Interaction)', value: '14 ms', target: '< 100ms' },
                  { label: 'CLS (Layout Shift)', value: '0.000', target: '< 0.05' },
                  { label: 'Accessibility', value: '100 / 100', target: 'WCAG AA' },
                ].map((vital) => (
                  <div
                    key={vital.label}
                    className="rounded-xl border border-white/[0.07] bg-[#0b101a] p-3.5"
                  >
                    <div className="text-[11px] text-slate-400">{vital.label}</div>
                    <div className="font-mono-tech mt-1.5 text-xl font-semibold text-white">
                      {auditRunning ? '—' : vital.value}
                    </div>
                    <div className="font-mono-tech mt-1 text-[10px] text-emerald-400">
                      Target {vital.target}
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2">
                {AUDIT_STAGES.map((stage, idx) => {
                  const done = completedStages > idx
                  const running = auditRunning && completedStages === idx
                  return (
                    <div
                      key={stage.id}
                      className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-[#070b12] px-3.5 py-3"
                    >
                      <div className="flex items-center gap-2.5">
                        {done ? (
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 text-emerald-400"
                            aria-hidden="true"
                          />
                        ) : (
                          <span
                            className={`h-3.5 w-3.5 shrink-0 rounded-full border ${
                              running
                                ? 'animate-spin border-sky-400 border-t-transparent'
                                : 'border-white/20'
                            }`}
                          />
                        )}
                        <div>
                          <div className="text-xs font-medium text-slate-100">{stage.label}</div>
                          <div className="text-[11px] text-slate-400">{stage.detail}</div>
                        </div>
                      </div>
                      <span className="font-mono-tech text-[11px] text-slate-400">
                        {done ? `${stage.ms}ms` : running ? '...' : 'queued'}
                      </span>
                    </div>
                  )
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom telemetry bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] bg-[#070a11] px-4 py-2.5 text-[11px] text-slate-400 sm:px-5">
        <div className="flex items-center gap-3 font-mono-tech">
          <span className="inline-flex items-center gap-1.5 text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            All systems nominal
          </span>
          <span className="hidden text-slate-600 sm:inline">|</span>
          <span className="hidden sm:inline">React 19 · TypeScript · Tailwind v4 · Motion</span>
        </div>
        <button
          type="button"
          onClick={onOpenCommand}
          className="font-mono-tech inline-flex items-center gap-1.5 text-slate-300 transition-colors hover:text-sky-300"
        >
          <Command className="h-3 w-3" aria-hidden="true" />
          <span>Press ⌘K for quick commands</span>
        </button>
      </div>
    </div>
  )
}
