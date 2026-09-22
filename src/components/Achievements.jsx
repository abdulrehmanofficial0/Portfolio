import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import { achievements } from '../data/achievements'

export default function Achievements() {
  return (
    <section id="achievements" className="py-28 px-5 sm:px-8 max-w-7xl mx-auto">
      <SectionHeading eyebrow="Achievements" title="Milestones along the way" />

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {achievements.map(({ id, icon: Icon, title, detail }, i) => (
          <motion.div
            key={id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4, delay: (i % 4) * 0.08 }}
            className="glass rounded-2xl p-6 text-center hover:-translate-y-1.5 hover:shadow-neon-purple transition-all duration-300"
          >
            <span className="w-12 h-12 rounded-2xl bg-gradient-to-br from-neon-purple to-neon-blue flex items-center justify-center text-white mx-auto">
              <Icon size={18} />
            </span>
            <h3 className="font-display font-semibold mt-4">{title}</h3>
            <p className="text-sm text-ink-400 mt-2 leading-relaxed">{detail}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
