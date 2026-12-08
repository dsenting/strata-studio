import { useEffect, useState } from 'react'
import { ArrowUpRight, Check, Copy } from 'lucide-react'

interface FooterProps {
  onOpenInquiry: (context?: string) => void
  onCopyEmail: () => void
}

export function Footer({ onOpenInquiry, onCopyEmail }: FooterProps) {
  const [copied, setCopied] = useState(false)
  const [utcTime, setUtcTime] = useState(() =>
    new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'America/Los_Angeles',
      hour12: false,
    }).format(new Date()),
  )

  useEffect(() => {
    const id = window.setInterval(() => {
      setUtcTime(
        new Intl.DateTimeFormat('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          timeZone: 'America/Los_Angeles',
          hour12: false,
        }).format(new Date()),
      )
    }, 30_000)
    return () => window.clearInterval(id)
  }, [])

  const handleCopy = () => {
    onCopyEmail()
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <footer className="border-t border-white/[0.08] bg-[#05070c]">
      {/* Final architectural CTA band */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="panel-surface relative overflow-hidden rounded-3xl p-8 sm:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-sky-400/12 blur-3xl"
          />
          <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="font-mono-tech inline-flex items-center gap-2 text-xs tracking-[0.16em] text-emerald-400 uppercase">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Q1 2027 Availability · 2 Sprint Slots Open
              </span>
              <h2 className="font-display mt-3 text-3xl font-semibold tracking-[-0.035em] text-white sm:text-5xl">
                Ready for a flagship site your engineering team is proud to inspect?
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Send your product link and launch timeline. You will speak directly with the design
                engineers shipping your code.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenInquiry('Q1 2027 Flagship Sprint')}
                className="btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold"
              >
                <span>Start a sprint</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleCopy}
                className="btn-secondary inline-flex items-center gap-2 rounded-xl px-4 py-3.5 text-xs font-medium"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                    <span>Copied hello@strata.studio</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    <span>hello@strata.studio</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Footer metadata bar */}
        <div className="mt-12 flex flex-col justify-between gap-6 border-t border-white/[0.07] pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-4">
            <span className="font-display font-semibold text-white">STRATA STUDIO</span>
            <span className="text-slate-600">·</span>
            <span className="font-mono-tech text-[11px]">San Francisco · {utcTime} PST</span>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5">
            <a href="#demos" className="transition-colors hover:text-white">
              Demos
            </a>
            <a href="#work" className="transition-colors hover:text-white">
              Work
            </a>
            <a href="#process" className="transition-colors hover:text-white">
              Process
            </a>
            <a href="#estimator" className="transition-colors hover:text-white">
              Pricing
            </a>
            <span className="font-mono-tech text-[11px] text-slate-500">© 2026 Strata</span>
          </nav>
        </div>
      </div>
    </footer>
  )
}
