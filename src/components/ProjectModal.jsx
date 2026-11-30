import { motion, AnimatePresence } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt, FaTimes } from 'react-icons/fa'

export default function ProjectModal({ project, onClose }) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] bg-base-950/80 backdrop-blur-sm flex items-center justify-center p-5"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
            className="glass rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-5 sm:p-7 relative"
          >
            <button
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-5 right-5 w-9 h-9 rounded-full glass flex items-center justify-center hover:text-neon-blue z-10"
            >
              <FaTimes />
            </button>

            {project.image && (
              <div className="w-full h-52 sm:h-64 rounded-2xl overflow-hidden mb-6 border border-white/10 shadow-glass">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-center"
                />
              </div>
            )}

            <span className="text-xs font-mono text-neon-teal uppercase tracking-wide">
              {project.category}
            </span>
            <h3 className="font-display text-2xl font-semibold mt-1">{project.title}</h3>
            <p className="text-ink-400 mt-3 leading-relaxed">{project.description}</p>

            <h4 className="font-mono text-xs uppercase tracking-wide text-neon-blue mt-6 mb-2">
              Tech Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span key={tech} className="text-xs font-mono px-3 py-1 rounded-full bg-white/5">
                  {tech}
                </span>
              ))}
            </div>

            <h4 className="font-mono text-xs uppercase tracking-wide text-neon-blue mt-6 mb-2">
              Key Features
            </h4>
            <ul className="space-y-1.5">
              {project.features.map((f) => (
                <li key={f} className="text-sm text-ink-200 flex gap-2">
                  <span className="text-neon-purple">▹</span> {f}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-7">
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer noopener"
                className="flex items-center gap-2 px-5 py-2.5 rounded-full glass font-medium hover:shadow-neon transition-shadow"
              >
                <FaGithub /> View Code
              </a>
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple text-white font-medium shadow-neon"
                >
                  <FaExternalLinkAlt /> Live Demo
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
