import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaMapMarkerAlt, FaGraduationCap, FaCode, FaBrain } from 'react-icons/fa'
import SectionHeading from './SectionHeading'
import { stats } from '../data/stats'

function Counter({ end, duration = 2, suffix = '' }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let startTimestamp = null
    let frameId
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp
      const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1)
      const easeOutProgress = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(easeOutProgress * end))
      if (progress < 1) {
        frameId = window.requestAnimationFrame(step)
      } else {
        setCount(end)
      }
    }
    frameId = window.requestAnimationFrame(step)
    return () => {
      if (frameId) window.cancelAnimationFrame(frameId)
    }
  }, [end, duration])

  return <span>{count}{suffix}</span>
}

const infoCards = [
  { icon: FaGraduationCap, label: 'Currently', value: 'BS Artificial Intelligence' },
  { icon: FaCode, label: 'Focus', value: 'AI, ML & Python Development' },
  { icon: FaBrain, label: 'Learning', value: 'Deep Learning, YOLOv8 & OpenCV' },
  { icon: FaMapMarkerAlt, label: 'Based in', value: 'Lahore, Pakistan' },
]

export default function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 })

  return (
    <section id="about" className="py-28 px-5 sm:px-8 max-w-7xl mx-auto">
      <SectionHeading
        eyebrow="About Me"
        title="Turning curiosity into working systems"
        description="A quick look at who I am, what I'm learning, and the kind of problems I like to solve."
      />

      <div className="grid lg:grid-cols-2 gap-14 items-start">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="space-y-5"
        >
          <p className="text-ink-200 leading-relaxed">
            I'm Abdul Rehman, an Artificial Intelligence student at Superior University, Lahore,
            with strong hands-on expertise in Python, machine learning, data analysis, and modern
            development tools. I enjoy the full arc of a project — framing the problem, wrangling
            and cleaning data, training predictive models with Scikit-learn, and wrapping solutions
            into clean, interactive applications.
          </p>
          <p className="text-ink-400 leading-relaxed">
            My core focus is machine learning algorithms, deep learning (YOLOv8, OpenCV), and data
            analytics with Pandas and Streamlit. Certified in Data Analytics, Business Intelligence,
            and Freelancing by the Government of Pakistan DigiSkills program, I actively build
            end-to-end AI and desktop systems to solve real-world problems.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 pt-4">
            {infoCards.map(({ icon: Icon, label, value }) => (
              <div key={label} className="glass rounded-2xl p-4 flex items-start gap-3">
                <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center text-white shrink-0">
                  <Icon size={16} />
                </span>
                <div>
                  <p className="text-xs text-ink-400 font-mono uppercase tracking-wide">{label}</p>
                  <p className="font-medium text-sm mt-0.5">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          ref={ref}
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 gap-5"
        >
          {stats.map((stat) => (
            <div
              key={stat.id}
              className="glass rounded-2xl p-6 text-center hover:shadow-neon transition-shadow hover:-translate-y-1 duration-300"
            >
              <p className="font-display text-4xl font-bold text-gradient">
                {inView ? <Counter end={stat.value} duration={2} suffix={stat.suffix} /> : '0'}
              </p>
              <p className="text-xs mt-2 text-ink-400 font-mono uppercase tracking-wide">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
