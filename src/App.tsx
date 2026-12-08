import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { CheckCircle2 } from 'lucide-react'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { ClientMarquee } from './components/ClientMarquee'
import { CapabilitiesBento } from './components/CapabilitiesBento'
import { CaseStudies } from './components/CaseStudies'
import { ProcessSection } from './components/ProcessSection'
import { ScopeEstimator } from './components/ScopeEstimator'
import { Testimonials } from './components/Testimonials'
import { Footer } from './components/Footer'
import { CommandPalette } from './components/CommandPalette'
import { InquiryModal } from './components/InquiryModal'
import { SPRING_TACTILE } from './lib/motion'

const SECTION_IDS = ['demos', 'work', 'process', 'estimator'] as const

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('')
  const [commandOpen, setCommandOpen] = useState(false)
  const [inquiryOpen, setInquiryOpen] = useState(false)
  const [inquiryContext, setInquiryContext] = useState('')
  const [showGridOverlay, setShowGridOverlay] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  const notify = useCallback((message: string) => {
    setToast(message)
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), 2800)
    return () => window.clearTimeout(timer)
  }, [toast])

  // Global Cmd/Ctrl + K command palette shortcut
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setCommandOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  // Lightweight scroll-spy for navbar active pill
  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    )
    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target.id) {
          setActiveSection(visible.target.id)
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const openInquiry = useCallback((context?: string) => {
    setInquiryContext(context ?? '')
    setInquiryOpen(true)
  }, [])

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }, [])

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText('hello@strata.studio')
      notify('Copied hello@strata.studio to clipboard')
    } catch {
      notify('Studio email: hello@strata.studio')
    }
  }, [notify])

  const handleToggleGrid = useCallback(() => {
    setShowGridOverlay((prev) => {
      const next = !prev
      notify(next ? 'Architectural grid inspector enabled' : 'Architectural grid inspector hidden')
      return next
    })
  }, [notify])

  return (
    <div className="relative min-h-screen bg-[#06080d] text-slate-100">
      {/* Skip link for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-sky-400 focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#06080d]"
      >
        Skip to main content
      </a>

      {/* Optional architectural grid inspector overlay */}
      {showGridOverlay && (
        <div
          aria-hidden="true"
          className="grid-inspector-overlay pointer-events-none fixed inset-0 z-30"
        />
      )}

      <Navbar
        activeSection={activeSection}
        onOpenCommand={() => setCommandOpen(true)}
        onOpenInquiry={openInquiry}
        showGridOverlay={showGridOverlay}
      />

      <main id="main-content">
        <HeroSection
          onOpenInquiry={openInquiry}
          onOpenCommand={() => setCommandOpen(true)}
          onNotify={notify}
        />
        <ClientMarquee />
        <CapabilitiesBento />
        <CaseStudies onOpenInquiry={openInquiry} />
        <ProcessSection />
        <ScopeEstimator onLockScope={(summary) => openInquiry(summary)} />
        <Testimonials />
      </main>

      <Footer onOpenInquiry={openInquiry} onCopyEmail={handleCopyEmail} />

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onNavigate={scrollToSection}
        onOpenInquiry={openInquiry}
        onCopyEmail={handleCopyEmail}
        showGridOverlay={showGridOverlay}
        onToggleGrid={handleToggleGrid}
      />

      <InquiryModal
        open={inquiryOpen}
        initialContext={inquiryContext}
        onClose={() => setInquiryOpen(false)}
        onNotify={notify}
      />

      {/* Live toast region */}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="pointer-events-none fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2"
      >
        <AnimatePresence>
          {toast && (
            <motion.div
              key={toast}
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={SPRING_TACTILE}
              className="pointer-events-auto flex items-center gap-2.5 rounded-xl border border-white/12 bg-[#0d1422]/95 px-4 py-2.5 text-xs font-medium text-slate-100 shadow-2xl backdrop-blur-xl"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
              <span>{toast}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
