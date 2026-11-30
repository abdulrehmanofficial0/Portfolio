import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaSun, FaMoon, FaBars, FaTimes, FaFileDownload } from 'react-icons/fa'
import { navLinks } from '../constants/navLinks'
import { useTheme } from '../context/ThemeContext'

export default function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = navLinks.map((l) => document.querySelector(l.href)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass shadow-glass py-3' : 'bg-transparent py-5'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        <a href="#home" className="font-display font-bold text-xl tracking-tight">
          Abdul<span className="text-gradient">.dev</span>
        </a>

        <ul className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-neon-blue ${
                  active === link.href ? 'text-neon-blue' : 'text-ink-200'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-4">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="w-10 h-10 rounded-full glass flex items-center justify-center hover:shadow-neon transition-shadow"
          >
            {theme === 'dark' ? <FaSun className="text-neon-teal" /> : <FaMoon className="text-neon-purple" />}
          </button>
          <a
            href="/resume/Abdul-Rehman-Resume.pdf"
            target="_blank"
            rel="noreferrer noopener"
            download="Abdul-Rehman-Resume.pdf"
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple text-white text-sm font-medium shadow-neon hover:shadow-neon-purple transition-shadow"
          >
            <FaFileDownload /> Resume
          </a>
        </div>

        <div className="flex lg:hidden items-center gap-3">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="w-10 h-10 rounded-full glass flex items-center justify-center"
          >
            {theme === 'dark' ? <FaSun className="text-neon-teal" /> : <FaMoon className="text-neon-purple" />}
          </button>
          <button
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="w-10 h-10 rounded-full glass flex items-center justify-center"
          >
            <FaBars />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-base-950/95 backdrop-blur-xl lg:hidden overflow-y-auto pb-12"
          >
            <div className="flex justify-end p-5">
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="w-10 h-10 rounded-full glass flex items-center justify-center"
              >
                <FaTimes />
              </button>
            </div>
            <motion.ul
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.06 } } }}
              className="flex flex-col items-center gap-6 mt-10"
            >
              {navLinks.map((link) => (
                <motion.li
                  key={link.href}
                  variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
                >
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="text-2xl font-display text-ink-200 hover:text-neon-blue transition-colors"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
              <motion.li variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}>
                <a
                  href="/resume/Abdul-Rehman-Resume.pdf"
                  target="_blank"
                  rel="noreferrer noopener"
                  download="Abdul-Rehman-Resume.pdf"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple text-white font-medium"
                >
                  <FaFileDownload /> Resume
                </a>
              </motion.li>
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
