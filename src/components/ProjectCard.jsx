import { motion } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt, FaSearchPlus } from 'react-icons/fa'

export default function ProjectCard({ project, onOpen, index }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.4, delay: (index % 6) * 0.05 }}
      className="glass rounded-2xl overflow-hidden group hover:-translate-y-2 hover:shadow-neon transition-all duration-300"
    >
      <div className="relative h-48 bg-gradient-to-br from-base-800 to-base-700 overflow-hidden">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center p-4">
            <span className="font-display text-xl font-semibold text-ink-400/60 text-center">
              {project.title}
            </span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-base-950/80 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />
        <button
          onClick={() => onOpen(project)}
          aria-label={`Preview ${project.title}`}
          className="absolute inset-0 flex items-center justify-center bg-base-950/0 group-hover:bg-base-950/50 transition-colors"
        >
          <span className="opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 flex items-center gap-2 px-4 py-2 rounded-full glass text-white text-xs font-medium transition-all duration-300 shadow-neon">
            <FaSearchPlus /> View Details
          </span>
        </button>
      </div>

      <div className="p-5">
        <span className="text-xs font-mono text-neon-teal uppercase tracking-wide">
          {project.category}
        </span>
        <h3 className="font-display font-semibold text-lg mt-1">{project.title}</h3>
        <p className="text-sm text-ink-400 mt-2 line-clamp-2">{project.description}</p>

        <div className="flex flex-wrap gap-1.5 mt-4">
          {project.stack.slice(0, 3).map((tech) => (
            <span key={tech} className="text-[11px] font-mono px-2 py-1 rounded-full bg-white/5 text-ink-200">
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-4 mt-5">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer noopener"
            className="flex items-center gap-1.5 text-sm text-ink-200 hover:text-neon-blue transition-colors"
          >
            <FaGithub /> Code
          </a>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer noopener"
              className="flex items-center gap-1.5 text-sm text-ink-200 hover:text-neon-purple transition-colors"
            >
              <FaExternalLinkAlt /> Live
            </a>
          )}
        </div>
      </div>
    </motion.div>
  )
}
