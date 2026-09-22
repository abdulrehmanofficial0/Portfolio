import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FaQuoteLeft, FaChevronLeft, FaChevronRight } from 'react-icons/fa'
import SectionHeading from './SectionHeading'
import { testimonials } from '../data/testimonials'

export default function Testimonials() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 6000)
    return () => clearInterval(id)
  }, [])

  const next = () => setIndex((i) => (i + 1) % testimonials.length)
  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length)
  const t = testimonials[index]

  return (
    <section className="py-28 px-5 sm:px-8 max-w-4xl mx-auto">
      <SectionHeading eyebrow="Testimonials" title="What people say" />

      <div className="relative glass rounded-3xl p-10 text-center min-h-[220px] flex flex-col items-center justify-center">
        <FaQuoteLeft className="text-3xl text-neon-blue/50 mb-4" />
        <AnimatePresence mode="wait">
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4 }}
          >
            <p className="text-lg text-ink-200 leading-relaxed max-w-2xl">{t.quote}</p>
            <p className="font-display font-semibold mt-5">{t.name}</p>
            <p className="text-sm text-ink-400">{t.role}</p>
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center gap-4 mt-8">
          <button
            onClick={prev}
            aria-label="Previous testimonial"
            className="w-10 h-10 rounded-full glass flex items-center justify-center hover:text-neon-blue"
          >
            <FaChevronLeft />
          </button>
          <div className="flex gap-2">
            {testimonials.map((item, i) => (
              <button
                key={item.id}
                onClick={() => setIndex(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                className={`w-2 h-2 rounded-full transition-all ${
                  i === index ? 'bg-neon-blue w-6' : 'bg-white/20'
                }`}
              />
            ))}
          </div>
          <button
            onClick={next}
            aria-label="Next testimonial"
            className="w-10 h-10 rounded-full glass flex items-center justify-center hover:text-neon-blue"
          >
            <FaChevronRight />
          </button>
        </div>
      </div>
    </section>
  )
}
