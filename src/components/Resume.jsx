import { motion } from 'framer-motion'
import { FaFileDownload, FaFilePdf } from 'react-icons/fa'
import SectionHeading from './SectionHeading'

export default function Resume() {
  return (
    <section className="py-28 px-5 sm:px-8 max-w-4xl mx-auto">
      <SectionHeading eyebrow="Resume" title="One-page summary of my work" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
        className="glass rounded-3xl p-10 flex flex-col items-center text-center"
      >
        <span className="w-16 h-16 rounded-2xl bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center text-white">
          <FaFilePdf size={26} />
        </span>
        <h3 className="font-display text-xl font-semibold mt-5">Abdul Rehman — Resume</h3>
        <p className="text-sm text-ink-400 mt-2 max-w-md">
          A concise overview of my education, skills, projects and experience — ready to share
          with recruiters and clients.
        </p>
        <div className="flex flex-wrap gap-4 mt-7">
          <a
            href="/resume/Abdul-Rehman-Resume.pdf"
            target="_blank"
            rel="noreferrer noopener"
            className="px-6 py-3 rounded-full glass font-medium hover:shadow-neon transition-shadow"
          >
            Preview Resume
          </a>
          <a
            href="/resume/Abdul-Rehman-Resume.pdf"
            download="Abdul_Rehman_Resume.pdf"
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple text-white font-medium shadow-neon hover:shadow-neon-purple transition-shadow"
          >
            <FaFileDownload /> Download PDF
          </a>
        </div>
      </motion.div>
    </section>
  )
}
