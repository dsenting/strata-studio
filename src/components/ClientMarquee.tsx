import { CLIENT_LOGOS } from '../data/studioData'

export function ClientMarquee() {
  const repeated = [...CLIENT_LOGOS, ...CLIENT_LOGOS]

  return (
    <section aria-label="Selected client teams" className="border-y border-white/[0.06] bg-[#070a11]/80 py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono-tech mb-5 text-center text-[10px] tracking-[0.18em] text-slate-400 uppercase">
          Trusted by product teams shipping infrastructure, AI &amp; financial software
        </p>

        <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <div className="animate-marquee flex w-max items-center gap-12">
            {repeated.map((client, idx) => (
              <div
                key={`${client.name}-${idx}`}
                className="flex items-center gap-3 text-slate-400 transition-colors hover:text-slate-100"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-md border border-white/10 bg-white/[0.03] font-mono-tech text-[10px] text-sky-400/90">
                  {client.name.slice(0, 2).toUpperCase()}
                </span>
                <span className="font-display text-sm font-semibold tracking-tight">
                  {client.name}
                </span>
                <span className="font-mono-tech text-[10px] text-slate-600 uppercase">
                  {client.sector}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
