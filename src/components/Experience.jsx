import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import { experience } from '../data/experience'

export default function Experience() {
  return (
    <section id="experience" className="py-28 px-5 sm:px-8 max-w-5xl mx-auto">
      <SectionHeading eyebrow="Experience" title="Where I've applied what I've learned" />

      <div className="relative border-l border-white/10 ml-3">
        {experience.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="relative pl-8 pb-12 last:pb-0"
          >
            <span className="absolute -left-[7px] top-1.5 w-3.5 h-3.5 rounded-full bg-gradient-to-br from-neon-teal to-neon-blue shadow-neon" />

            <div className="glass rounded-2xl p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-display font-semibold text-lg">{item.role}</h3>
                  <p className="text-sm text-ink-400">{item.org}</p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-white/5 text-neon-teal">
                    {item.duration}
                  </span>
                  <span className="text-[11px] font-mono text-ink-400">{item.type}</span>
                </div>
              </div>

              <ul className="mt-4 space-y-1.5">
                {item.points.map((p) => (
                  <li key={p} className="text-sm text-ink-200 flex gap-2">
                    <span className="text-neon-purple">▹</span> {p}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
