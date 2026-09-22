import { useMemo, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { FaSearch } from 'react-icons/fa'
import SectionHeading from './SectionHeading'
import ProjectCard from './ProjectCard'
import ProjectModal from './ProjectModal'
import { projects, projectCategories } from '../data/projects'

export default function Projects() {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(null)

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchesCategory = category === 'All' || p.category === category
      const matchesQuery = p.title.toLowerCase().includes(query.toLowerCase())
      return matchesCategory && matchesQuery
    })
  }, [category, query])

  return (
    <section id="projects" className="py-28 px-5 sm:px-8 max-w-7xl mx-auto">
      <SectionHeading
        eyebrow="Featured Work"
        title="Projects I've shipped"
        description="A mix of AI/ML experiments, full web applications, and systems-level coursework projects."
      />

      <div className="flex flex-col sm:flex-row gap-4 justify-between mb-10">
        <div className="flex flex-wrap gap-2">
          {projectCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                category === cat
                  ? 'bg-gradient-to-r from-neon-blue to-neon-purple text-white shadow-neon'
                  : 'glass text-ink-200 hover:text-neon-blue'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-400 text-sm" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects..."
            aria-label="Search projects"
            className="w-full pl-10 pr-4 py-2.5 rounded-full glass text-sm placeholder:text-ink-400 focus:outline-none"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="text-center text-ink-400 py-16">No projects match your search.</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} onOpen={setActive} />
            ))}
          </AnimatePresence>
        </div>
      )}

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  )
}
