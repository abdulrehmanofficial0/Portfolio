import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import { education } from '../data/education'

export default function Education() {
  return (
    <section id="education" className="py-28 px-5 sm:px-8 max-w-5xl mx-auto">
      <SectionHeading eyebrow="Education" title="Academic background" />

      <div className="relative border-l border-white/10 ml-3">
        {education.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="relative pl-8 pb-12 last:pb-0"
          >
            <span className="absolute -left-[7px] top-1.5 w-3.5 h-3.5 rounded-full bg-gradient-to-br from-neon-blue to-neon-purple shadow-neon" />

            <div className="glass rounded-2xl p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display font-semibold text-lg">{item.degree}</h3>
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-white/5 text-neon-teal">
                  {item.duration}
                </span>
              </div>
              <p className="text-sm text-ink-400 mt-1">{item.institute} · {item.detail}</p>

              <h4 className="font-mono text-xs uppercase tracking-wide text-neon-blue mt-4 mb-2">
                Relevant Coursework
              </h4>
              <div className="flex flex-wrap gap-2">
                {item.coursework.map((c) => (
                  <span key={c} className="text-xs px-3 py-1 rounded-full bg-white/5 text-ink-200">
                    {c}
                  </span>
                ))}
              </div>

              {item.achievements?.length > 0 && (
                <ul className="mt-4 space-y-1.5">
                  {item.achievements.map((a) => (
                    <li key={a} className="text-sm text-ink-200 flex gap-2">
                      <span className="text-neon-purple">▹</span> {a}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
