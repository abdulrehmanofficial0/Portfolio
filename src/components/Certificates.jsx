import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaEye, FaDownload, FaTimes, FaCertificate } from 'react-icons/fa'
import SectionHeading from './SectionHeading'
import { certificates } from '../data/certificates'

export default function Certificates() {
  const [active, setActive] = useState(null)

  return (
    <section id="certificates" className="py-28 px-5 sm:px-8 max-w-7xl mx-auto">
      <SectionHeading eyebrow="Certificates" title="Courses & credentials" />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {certificates.map((cert, i) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
            className="glass rounded-2xl overflow-hidden group hover:-translate-y-1.5 hover:shadow-neon transition-all duration-300"
          >
            <div className="h-40 bg-gradient-to-br from-base-800 to-base-700 flex items-center justify-center relative overflow-hidden">
              {cert.image ? (
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                />
              ) : (
                <FaCertificate className="text-4xl text-neon-blue/60" />
              )}
              <button
                onClick={() => setActive(cert)}
                aria-label={`Preview ${cert.title}`}
                className="absolute inset-0 flex items-center justify-center bg-base-950/0 group-hover:bg-base-950/60 transition-colors"
              >
                <FaEye className="opacity-0 group-hover:opacity-100 text-xl text-white transition-opacity" />
              </button>
            </div>
            <div className="p-4">
              <h3 className="font-medium text-sm">{cert.title}</h3>
              <p className="text-xs text-ink-400 mt-1">{cert.issuer} · {cert.date}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[60] bg-base-950/80 backdrop-blur-sm flex items-center justify-center p-5"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="glass rounded-3xl max-w-md w-full p-7 relative text-center"
            >
              <button
                onClick={() => setActive(null)}
                aria-label="Close preview"
                className="absolute top-5 right-5 w-9 h-9 rounded-full glass flex items-center justify-center hover:text-neon-blue"
              >
                <FaTimes />
              </button>
              {active.image ? (
                <img
                  src={active.image}
                  alt={active.title}
                  className="w-full max-h-56 object-contain rounded-xl mb-4 border border-white/10"
                />
              ) : (
                <FaCertificate className="text-5xl text-neon-blue mx-auto" />
              )}
              <h3 className="font-display text-lg font-semibold mt-3">{active.title}</h3>
              <p className="text-sm text-ink-400 mt-1">{active.issuer} · {active.date}</p>
              {active.credentialId && (
                <p className="text-xs font-mono text-neon-teal mt-1">ID: {active.credentialId}</p>
              )}
              <div className="flex items-center justify-center gap-3 mt-6">
                <a
                  href={active.file}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-colors"
                >
                  <FaEye /> View
                </a>
                <a
                  href={active.file}
                  download
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple text-white text-sm font-medium shadow-neon hover:shadow-neon-purple transition-shadow"
                >
                  <FaDownload /> Download
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
