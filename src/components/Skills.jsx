import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import { skillCategories } from '../data/skills'

export default function Skills() {
  return (
    <section id="skills" className="py-28 px-5 sm:px-8 max-w-7xl mx-auto">
      <SectionHeading
        eyebrow="Skills"
        title="Tools I build with"
        description="A blend of AI/ML tooling, frontend craft, and the backend fundamentals that tie a project together."
      />

      <div className="space-y-14">
        {skillCategories.map((cat, catIndex) => (
          <div key={cat.category}>
            <h3 className="font-display text-lg font-semibold mb-6 text-neon-blue">
              {cat.category}
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {cat.skills.map((skill, i) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.4, delay: (i % 4) * 0.06 }}
                  className="glass rounded-2xl p-5 hover:-translate-y-1.5 hover:shadow-neon transition-all duration-300"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-medium text-sm">{skill.name}</span>
                    <span className="font-mono text-xs text-neon-teal">{skill.level}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: catIndex * 0.05, ease: 'easeOut' }}
                      className="h-full rounded-full bg-gradient-to-r from-neon-blue via-neon-purple to-neon-teal"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
