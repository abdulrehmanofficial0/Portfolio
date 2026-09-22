import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import { services } from '../data/stats'

export default function Services() {
  return (
    <section id="services" className="py-28 px-5 sm:px-8 max-w-7xl mx-auto">
      <SectionHeading
        eyebrow="Services"
        title="What I can help you build"
        description="From a first prototype to a polished, production-ready product."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((service, i) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
            className="glass rounded-2xl p-6 group hover:-translate-y-2 hover:shadow-neon transition-all duration-300"
          >
            <span className="font-mono text-xs text-neon-blue">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="font-display font-semibold text-lg mt-3 group-hover:text-gradient">
              {service.title}
            </h3>
            <p className="text-sm text-ink-400 mt-2 leading-relaxed">{service.detail}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
