import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Grid3x3, List } from 'lucide-react'
import { PROJECTS } from '@/data/projects'
import ProjectCard from './ProjectCard'

type Filter = 'all' | 'web' | 'design' | 'photography' | 'opensource'
type ViewMode = 'grid' | 'list'

const FILTER_OPTIONS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'web', label: 'Web Apps' },
  { id: 'design', label: 'Design' },
  { id: 'photography', label: 'Photography' },
  { id: 'opensource', label: 'Open Source' },
]

export default function ProjectsApp() {
  const [activeFilter, setActiveFilter] = useState<Filter>('all')
  const [viewMode, setViewMode] = useState<ViewMode>('grid')

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => {
          if (activeFilter === 'web') return p.category === 'web'
          if (activeFilter === 'design') return p.category === 'design'
          if (activeFilter === 'photography') return p.category === 'photography'
          if (activeFilter === 'opensource') return p.category === 'opensource'
          return true
        })

  const recentProjects = PROJECTS.slice(0, 3)

  return (
    <div className="flex h-full bg-cream">
      {/* Sidebar */}
      <div className="w-52 bg-parchment border-r border-stone border-opacity-20 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-4 py-4 border-b border-stone border-opacity-20">
          <p className="text-xs font-mono text-stone uppercase tracking-widest">Projects</p>
        </div>

        {/* Filters */}
        <nav className="flex-1 overflow-y-auto">
          <div className="py-2">
            {FILTER_OPTIONS.map((option) => (
              <motion.button
                key={option.id}
                onClick={() => setActiveFilter(option.id)}
                className={`w-full text-left px-4 py-2 h-9 font-mono text-sm transition-all border-l-2 ${
                  activeFilter === option.id
                    ? 'bg-transparent text-clay border-terracotta'
                    : 'text-stone border-transparent hover:text-soil'
                }`}
                whileHover={{ x: 2 }}
              >
                {option.label}
              </motion.button>
            ))}
          </div>
        </nav>

        {/* Recent Section */}
        <div className="border-t border-stone border-opacity-20 p-4">
          <p className="text-xs font-mono text-stone uppercase tracking-widest mb-3">Recent</p>
          <div className="space-y-2">
            {recentProjects.map((project) => (
              <div
                key={project.id}
                className="text-xs font-mono text-soil hover:text-clay cursor-pointer truncate transition-colors"
                title={project.title}
              >
                {project.title}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Toolbar */}
        <div className="h-9 bg-cream border-b border-stone border-opacity-20 flex items-center justify-between px-4">
          <div className="flex gap-1">
            <button className="p-1 hover:bg-parchment rounded transition-colors text-stone opacity-50 cursor-not-allowed">
              <ChevronLeft size={16} />
            </button>
            <button className="p-1 hover:bg-parchment rounded transition-colors text-stone opacity-50 cursor-not-allowed">
              <ChevronRight size={16} />
            </button>
          </div>

          <p className="font-mono text-xs text-stone">Sharon / Projects / {FILTER_OPTIONS.find((f) => f.id === activeFilter)?.label || 'All'}</p>

          <div className="flex gap-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1 rounded transition-colors ${
                viewMode === 'grid' ? 'bg-clay text-cream' : 'hover:bg-parchment text-stone'
              }`}
              title="Grid view"
            >
              <Grid3x3 size={16} />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1 rounded transition-colors ${
                viewMode === 'list' ? 'bg-clay text-cream' : 'hover:bg-parchment text-stone'
              }`}
              title="List view"
            >
              <List size={16} />
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6">
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 auto-rows-max">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          ) : (
            <div className="space-y-3 max-w-4xl">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  className="p-4 bg-sand rounded-lg border border-parchment hover:shadow-md transition-shadow cursor-pointer"
                  whileHover={{ x: 2 }}
                >
                  <h3 className="font-mono font-bold text-soil mb-1">{project.title}</h3>
                  <p className="text-sm text-stone mb-3 line-clamp-2">{project.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-1">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="px-2 py-0.5 bg-moss text-cream text-xs rounded font-mono">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-clay hover:text-terracotta">
                          <span className="text-xs font-mono">GitHub</span>
                        </a>
                      )}
                      {project.demo && (
                        <a href={project.demo} target="_blank" rel="noopener noreferrer" className="text-clay hover:text-terracotta">
                          <span className="text-xs font-mono">Demo</span>
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
