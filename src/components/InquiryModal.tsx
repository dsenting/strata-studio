import { useEffect, useRef, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, CheckCircle2, Loader2, Sparkles, X } from 'lucide-react'
import { SPRING_TACTILE } from '../lib/motion'

interface InquiryModalProps {
  open: boolean
  initialContext: string
  onClose: () => void
  onNotify: (message: string) => void
}

interface FormErrors {
  name?: string
  email?: string
  brief?: string
}

const BUDGET_OPTIONS = ['$10k – $15k', '$15k – $25k', '$25k – $40k+'] as const

export function InquiryModal({ open, initialContext, onClose, onNotify }: InquiryModalProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [budget, setBudget] = useState<string>(BUDGET_OPTIONS[1])
  const [brief, setBrief] = useState('')
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitting, setSubmitting] = useState(false)
  const [submittedRef, setSubmittedRef] = useState<string | null>(null)
  const nameInputRef = useRef<HTMLInputElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!open) return
    previousFocusRef.current = document.activeElement as HTMLElement | null
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    setErrors({})
    setSubmittedRef(null)
    if (initialContext) {
      setBrief((prev) =>
        !prev.trim() || prev.startsWith('Interested in: ')
          ? `Interested in: ${initialContext}.`
          : prev,
      )
    }
    const timer = window.setTimeout(() => nameInputRef.current?.focus(), 40)
    return () => {
      window.clearTimeout(timer)
      document.body.style.overflow = prevOverflow
      previousFocusRef.current?.focus()
    }
  }, [open, initialContext])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  const validate = (): FormErrors => {
    const next: FormErrors = {}
    if (name.trim().length < 2) next.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid work email.'
    }
    if (brief.trim().length < 15) {
      next.brief = 'Share a sentence or two on what you are shipping (min 15 chars).'
    }
    return next
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const validationErrors = validate()
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return

    setSubmitting(true)
    window.setTimeout(() => {
      const refCode = `STR-${Math.floor(1000 + Math.random() * 9000)}`
      setSubmitting(false)
      setSubmittedRef(refCode)
      onNotify(`Brief logged (${refCode}) — principals reply within 24 hours`)
    }, 650)
  }

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="inquiry-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={SPRING_TACTILE}
            className="panel-surface relative z-10 max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl p-6 sm:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono-tech inline-flex items-center gap-1.5 text-[11px] tracking-[0.14em] text-sky-400 uppercase">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Q1 2027 Sprint Intake
                </span>
                <h2
                  id="inquiry-dialog-title"
                  className="font-display mt-1 text-2xl font-semibold text-white"
                >
                  Start a conversation with the principals
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close inquiry modal"
                className="rounded-lg border border-white/10 bg-white/[0.04] p-2 text-slate-300 hover:border-white/20 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {initialContext && !submittedRef && (
              <div className="mt-4 rounded-xl border border-sky-400/25 bg-sky-400/[0.08] px-3.5 py-2.5 text-xs text-sky-200">
                <span className="font-mono-tech text-[10px] tracking-wider text-sky-400 uppercase">
                  Selected Scope:{' '}
                </span>
                {initialContext}
              </div>
            )}

            {submittedRef ? (
              <div className="mt-6 rounded-2xl border border-emerald-400/25 bg-emerald-400/[0.07] p-6 text-center">
                <CheckCircle2
                  className="mx-auto h-10 w-10 text-emerald-400"
                  aria-hidden="true"
                />
                <h3 className="font-display mt-4 text-xl font-semibold text-white">
                  Sprint brief received
                </h3>
                <p className="mt-2 text-sm text-slate-300">
                  Reference <span className="font-mono-tech text-emerald-300">{submittedRef}</span>.
                  A founding design engineer will reply to{' '}
                  <strong className="text-white">{email}</strong> within one business day with a
                  proposed 25-minute technical review slot.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="btn-primary mt-6 inline-flex items-center justify-center rounded-xl px-5 py-2.5 text-xs font-semibold"
                >
                  Return to Strata Studio
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="inquiry-name" className="block text-xs font-medium text-slate-300">
                      Your name *
                    </label>
                    <input
                      ref={nameInputRef}
                      id="inquiry-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'inquiry-name-error' : undefined}
                      placeholder="Alex Rivera"
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#080c14] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400/60 focus:outline-none"
                    />
                    {errors.name && (
                      <p id="inquiry-name-error" className="mt-1 text-xs text-rose-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="inquiry-email" className="block text-xs font-medium text-slate-300">
                      Work email *
                    </label>
                    <input
                      id="inquiry-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'inquiry-email-error' : undefined}
                      placeholder="alex@company.com"
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#080c14] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400/60 focus:outline-none"
                    />
                    {errors.email && (
                      <p id="inquiry-email-error" className="mt-1 text-xs text-rose-400">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="inquiry-company" className="block text-xs font-medium text-slate-300">
                    Company or product URL
                  </label>
                  <input
                    id="inquiry-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="acme.dev"
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#080c14] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400/60 focus:outline-none"
                  />
                </div>

                <div>
                  <span className="block text-xs font-medium text-slate-300">
                    Target sprint budget
                  </span>
                  <div className="mt-1.5 grid grid-cols-3 gap-2">
                    {BUDGET_OPTIONS.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setBudget(option)}
                        className={`font-mono-tech rounded-xl border py-2 text-xs transition-colors ${
                          budget === option
                            ? 'border-sky-400/50 bg-sky-400/15 text-white'
                            : 'border-white/10 bg-[#080c14] text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="inquiry-brief" className="block text-xs font-medium text-slate-300">
                    What are we shipping together? *
                  </label>
                  <textarea
                    id="inquiry-brief"
                    rows={4}
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    aria-invalid={Boolean(errors.brief)}
                    aria-describedby={errors.brief ? 'inquiry-brief-error' : undefined}
                    placeholder="Share your launch window, current product link, and what success looks like..."
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#080c14] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400/60 focus:outline-none"
                  />
                  {errors.brief && (
                    <p id="inquiry-brief-error" className="mt-1 text-xs text-rose-400">
                      {errors.brief}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <span className="font-mono-tech text-[11px] text-slate-400">
                    Direct to founders · NDA friendly
                  </span>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                        <span>Submitting brief...</span>
                      </>
                    ) : (
                      <>
                        <span>Send sprint brief</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
