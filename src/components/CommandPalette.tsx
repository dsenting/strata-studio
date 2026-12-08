import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowUpRight,
  Briefcase,
  Calculator,
  Clock,
  Copy,
  Grid2x2,
  Search,
  Sparkles,
  X,
} from 'lucide-react'
import { SPRING_TACTILE } from '../lib/motion'

interface CommandPaletteProps {
  open: boolean
  onClose: () => void
  onNavigate: (sectionId: string) => void
  onOpenInquiry: (context?: string) => void
  onCopyEmail: () => void
  showGridOverlay: boolean
  onToggleGrid: () => void
}

interface CommandItem {
  id: string
  label: string
  category: string
  shortcut?: string
  icon: typeof Sparkles
  run: () => void
}

export function CommandPalette({
  open,
  onClose,
  onNavigate,
  onOpenInquiry,
  onCopyEmail,
  showGridOverlay,
  onToggleGrid,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)

  const commands = useMemo<CommandItem[]>(
    () => [
      {
        id: 'book-sprint',
        label: 'Book a 4-week discovery sprint',
        category: 'Actions',
        shortcut: 'B',
        icon: Sparkles,
        run: () => onOpenInquiry('Flagship Studio Sprint'),
      },
      {
        id: 'copy-email',
        label: 'Copy studio email (hello@strata.studio)',
        category: 'Actions',
        shortcut: 'C',
        icon: Copy,
        run: onCopyEmail,
      },
      {
        id: 'toggle-grid',
        label: showGridOverlay
          ? 'Hide architectural layout grid overlay'
          : 'Inspect architectural layout grid overlay',
        category: 'Developer',
        shortcut: 'G',
        icon: Grid2x2,
        run: onToggleGrid,
      },
      {
        id: 'goto-demos',
        label: 'Jump to Interactive Demos',
        category: 'Navigation',
        icon: ArrowUpRight,
        run: () => onNavigate('demos'),
      },
      {
        id: 'goto-work',
        label: 'Jump to Selected Case Studies',
        category: 'Navigation',
        icon: Briefcase,
        run: () => onNavigate('work'),
      },
      {
        id: 'goto-process',
        label: 'Jump to Four-Week Sprint Process',
        category: 'Navigation',
        icon: Clock,
        run: () => onNavigate('process'),
      },
      {
        id: 'goto-estimator',
        label: 'Jump to Scope & Investment Estimator',
        category: 'Navigation',
        icon: Calculator,
        run: () => onNavigate('estimator'),
      },
    ],
    [onCopyEmail, onNavigate, onOpenInquiry, onToggleGrid, showGridOverlay],
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return commands
    return commands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(q) || cmd.category.toLowerCase().includes(q),
    )
  }, [commands, query])

  useEffect(() => {
    if (!open) return
    previousFocusRef.current = document.activeElement as HTMLElement | null
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    setQuery('')
    setActiveIndex(0)
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 20)
    return () => {
      window.clearTimeout(focusTimer)
      document.body.style.overflow = prevOverflow
      previousFocusRef.current?.focus()
    }
  }, [open])

  useEffect(() => {
    setActiveIndex(0)
  }, [query])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      } else if (event.key === 'ArrowDown') {
        event.preventDefault()
        setActiveIndex((prev) => (filtered.length === 0 ? 0 : (prev + 1) % filtered.length))
      } else if (event.key === 'ArrowUp') {
        event.preventDefault()
        setActiveIndex((prev) =>
          filtered.length === 0 ? 0 : (prev - 1 + filtered.length) % filtered.length,
        )
      } else if (event.key === 'Enter' && filtered[activeIndex]) {
        event.preventDefault()
        filtered[activeIndex].run()
        onClose()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, filtered, activeIndex, onClose])

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={SPRING_TACTILE}
            className="panel-surface relative z-10 w-full max-w-lg overflow-hidden rounded-2xl"
          >
            <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Type a command or jump to a section..."
                aria-label="Search commands"
                className="w-full bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="rounded-md border border-white/10 bg-white/[0.04] p-1 text-slate-400 hover:text-white"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2" role="listbox" aria-label="Commands">
              {filtered.length === 0 ? (
                <div className="px-4 py-8 text-center text-xs text-slate-400">
                  No commands match “{query}”.
                </div>
              ) : (
                filtered.map((cmd, index) => {
                  const Icon = cmd.icon
                  const isActive = index === activeIndex
                  return (
                    <button
                      key={cmd.id}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => {
                        cmd.run()
                        onClose()
                      }}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-xs transition-colors ${
                        isActive
                          ? 'bg-sky-400/15 text-white'
                          : 'text-slate-300 hover:bg-white/[0.05]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            isActive ? 'text-sky-300' : 'text-slate-400'
                          }`}
                          aria-hidden="true"
                        />
                        <span className="truncate font-medium">{cmd.label}</span>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <span className="font-mono-tech text-[10px] text-slate-500">
                          {cmd.category}
                        </span>
                        {cmd.shortcut && (
                          <kbd className="font-mono-tech rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 text-[10px] text-slate-400">
                            {cmd.shortcut}
                          </kbd>
                        )}
                      </div>
                    </button>
                  )
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-white/[0.08] bg-[#070b12] px-4 py-2 font-mono-tech text-[10px] text-slate-500">
              <span>↑↓ navigate · ↵ select</span>
              <span>esc close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
