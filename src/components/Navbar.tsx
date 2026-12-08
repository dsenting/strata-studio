import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Command, Menu, X } from 'lucide-react'
import { EASE_EDITORIAL, SPRING_TACTILE } from '../lib/motion'

interface NavbarProps {
  activeSection: string
  onOpenCommand: () => void
  onOpenInquiry: (context?: string) => void
  showGridOverlay: boolean
}

const NAV_LINKS = [
  { id: 'demos', label: 'Demos' },
  { id: 'work', label: 'Work' },
  { id: 'process', label: 'Process' },
  { id: 'estimator', label: 'Pricing' },
] as const

export function Navbar({
  activeSection,
  onOpenCommand,
  onOpenInquiry,
  showGridOverlay,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && mobileOpen) {
        setMobileOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/[0.08] bg-[#06080d]/82 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand mark */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 rounded-lg py-1 pr-2 focus-visible:outline-2"
          aria-label="Strata Studio home"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#0d1320] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-colors group-hover:border-sky-400/40">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3.5 8.5L12 4.25L20.5 8.5L12 12.75L3.5 8.5Z"
                fill="#38bdf8"
              />
              <path
                d="M3.5 13L12 17.25L20.5 13"
                stroke="#e2e8f0"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M3.5 17.5L12 21.75L20.5 17.5"
                stroke="#64748b"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="flex items-baseline gap-2">
            <span className="font-display text-sm font-semibold tracking-tight text-white">
              STRATA
            </span>
            <span className="font-mono-tech hidden text-[10px] tracking-[0.16em] text-slate-400 uppercase sm:inline">
              STUDIO
            </span>
          </span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          <div className="flex items-center rounded-full border border-white/[0.08] bg-[#0b0f17]/80 p-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    isActive ? 'text-white' : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={SPRING_TACTILE}
                      className="absolute inset-0 rounded-full border border-white/10 bg-white/[0.08]"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              )
            })}
          </div>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          {showGridOverlay && (
            <span className="font-mono-tech hidden rounded-md border border-sky-400/30 bg-sky-400/10 px-2 py-1 text-[10px] tracking-wider text-sky-300 uppercase lg:inline-flex">
              Grid On
            </span>
          )}

          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open command palette"
            className="hidden items-center gap-2 rounded-lg border border-white/[0.09] bg-[#0c111b]/90 px-2.5 py-1.5 text-xs text-slate-300 transition-colors hover:border-white/20 hover:text-white sm:inline-flex"
          >
            <Command className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            <span>Commands</span>
            <kbd className="font-mono-tech rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 text-[10px] text-slate-400">
              ⌘K
            </kbd>
          </button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.98 }}
            onClick={() => onOpenInquiry('Flagship Studio Sprint')}
            className="btn-primary hidden items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold sm:inline-flex"
          >
            <span>Start a sprint</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#0d1320] text-slate-200 transition-colors hover:border-white/20 md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
            className="border-b border-white/10 bg-[#090d16]/96 px-4 pb-5 pt-3 backdrop-blur-2xl md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-white/[0.06] hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="mt-4 flex items-center gap-2 border-t border-white/[0.08] pt-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  onOpenCommand()
                }}
                className="btn-secondary flex-1 rounded-lg px-3 py-2.5 text-xs font-medium"
              >
                Command Palette
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  onOpenInquiry('Flagship Studio Sprint')
                }}
                className="btn-primary flex-1 rounded-lg px-3 py-2.5 text-xs font-semibold"
              >
                Start a sprint
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
