import { useEffect, useRef } from 'react'
import Typed from 'typed.js'
import { motion } from 'framer-motion'
import { FaFileDownload, FaPaperPlane, FaArrowRight, FaChevronDown } from 'react-icons/fa'
import NeuralNetworkCanvas from './NeuralNetworkCanvas'
import { socials } from '../constants/socials'
import profileImg from '../assets/images/abdul-rehman.jpg'

export default function Hero() {
  const typedEl = useRef(null)

  useEffect(() => {
    const typed = new Typed(typedEl.current, {
      strings: [
        'AI Developer',
        'Machine Learning Engineer',
        'Frontend Developer',
        'Python Developer',
        'Web Developer',
      ],
      typeSpeed: 55,
      backSpeed: 30,
      backDelay: 1400,
      loop: true,
    })
    return () => typed.destroy()
  }, [])

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-start lg:items-center overflow-hidden grid-dots-bg"
    >
      <div className="absolute inset-0 bg-glow-radial" />
      <NeuralNetworkCanvas className="absolute inset-0 w-full h-full opacity-70" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-28 pb-16 lg:pt-32 lg:pb-20 grid lg:grid-cols-[1.1fr_0.9fr] gap-8 lg:gap-14 items-center w-full">
        {/* Text Content: order-2 on mobile (under image), order-1 on desktop */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="order-2 lg:order-1 text-center lg:text-left flex flex-col items-center lg:items-start"
        >
          <h1 className="font-display font-bold text-3xl sm:text-5xl lg:text-6xl leading-[1.1] break-words">
            Hi, I'm <span className="text-gradient">Abdul Rehman</span>
          </h1>
          <p className="font-display text-xl sm:text-2xl lg:text-3xl mt-3 text-ink-200">
            <span ref={typedEl} />
            <span className="text-neon-blue">|</span>
          </p>
          <p className="mt-5 max-w-xl text-ink-400 leading-relaxed text-sm sm:text-base">
            BS Artificial Intelligence student building at the intersection of{' '}
            <span className="text-neon-teal">machine learning</span> and{' '}
            <span className="text-neon-blue">modern web interfaces</span> — turning data and
            ideas into products people can actually use.
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 mt-7 sm:mt-9 w-full sm:w-auto">
            <a
              href="/resume/Abdul-Rehman-Resume.pdf"
              target="_blank"
              rel="noreferrer noopener"
              download="Abdul-Rehman-Resume.pdf"
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple text-white font-medium shadow-neon hover:shadow-neon-purple hover:-translate-y-0.5 transition-all text-center text-sm sm:text-base"
            >
              <FaFileDownload /> View / Download Resume
            </a>
            <a
              href="#contact"
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-full glass font-medium hover:shadow-neon transition-shadow text-center text-sm sm:text-base"
            >
              <FaPaperPlane /> Hire Me
            </a>
            <a
              href="#projects"
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-full font-medium text-ink-200 hover:text-neon-blue transition-colors text-center text-sm sm:text-base"
            >
              View Projects <FaArrowRight />
            </a>
          </div>

          <div className="flex justify-center lg:justify-start gap-4 mt-8 lg:mt-10">
            {socials.map(({ label, href, icon: Icon }, i) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.08 }}
                className="w-11 h-11 rounded-full glass flex items-center justify-center text-lg hover:text-neon-blue hover:shadow-neon hover:-translate-y-1 transition-all"
              >
                <Icon />
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Profile Image: order-1 on mobile (TOP), order-2 on desktop */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
          className="order-1 lg:order-2 relative mx-auto animate-float"
        >
          <div className="absolute -inset-4 sm:-inset-6 bg-gradient-to-tr from-neon-blue/30 via-neon-purple/20 to-neon-teal/30 blur-2xl sm:blur-3xl rounded-full" />
          <div className="relative w-44 h-44 sm:w-60 sm:h-60 lg:w-80 lg:h-80 rounded-[2rem] glass shadow-glass overflow-hidden border border-white/10 group">
            <img
              src={profileImg}
              alt="Abdul Rehman - AI Developer"
              className="w-full h-full object-cover object-[center_38%] transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-ink-400 hover:text-neon-blue transition-colors"
      >
        <FaChevronDown size={20} />
      </motion.a>
    </section>
  )
}
