import { motion } from 'motion/react'
import { Quote } from 'lucide-react'
import { TESTIMONIALS } from '../data/studioData'
import { VIEWPORT_ONCE, fadeUpVariants, staggerContainerVariants } from '../lib/motion'

export function Testimonials() {
  return (
    <section aria-label="Founder testimonials" className="border-t border-white/[0.06] bg-[#070a11]/60 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <span className="font-mono-tech inline-flex items-center gap-2 text-xs tracking-[0.16em] text-sky-400 uppercase">
              <Quote className="h-3.5 w-3.5" aria-hidden="true" />
              Founder Feedback
            </span>
            <h2 className="font-display mt-3 text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl">
              Built for teams where design quality directly impacts revenue.
            </h2>
          </div>
        </motion.div>

        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mt-10 grid gap-5 lg:grid-cols-3"
        >
          {TESTIMONIALS.map((item) => (
            <motion.figure
              key={item.author}
              variants={fadeUpVariants}
              className="panel-surface flex flex-col justify-between rounded-2xl p-6"
            >
              <blockquote className="text-sm leading-relaxed text-slate-200">
                “{item.quote}”
              </blockquote>

              <figcaption className="mt-6 flex items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
                <div className="flex items-center gap-3">
                  <span className="font-mono-tech flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/12 bg-[#111827] text-xs font-semibold text-sky-300">
                    {item.initials}
                  </span>
                  <div>
                    <div className="text-xs font-semibold text-white">{item.author}</div>
                    <div className="text-[11px] text-slate-400">
                      {item.role}, {item.company}
                    </div>
                  </div>
                </div>
                <span className="font-mono-tech rounded-md border border-emerald-400/20 bg-emerald-400/10 px-2 py-0.5 text-[10px] text-emerald-300">
                  {item.metric}
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
