import { motion } from 'framer-motion'
import { Github, ExternalLink } from 'lucide-react'
import { Project } from '@/data/projects'

type ProjectCardProps = {
  project: Project
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <motion.div
      className="bg-sand rounded-lg overflow-hidden border border-parchment shadow-sm hover:shadow-md transition-shadow"
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      {/* Image */}
      <div className="relative h-40 bg-stone bg-opacity-10 overflow-hidden rounded-t-lg">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover"
          onError={(e) => {
            const img = e.target as HTMLImageElement
            img.src = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22300%22%3E%3Crect fill=%22%239E9488%22 width=%22400%22 height=%22300%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 dy=%22.3em%22 fill=%22white%22 font-family=%22monospace%22 font-size=%2214%22%3EProject Image%3C/text%3E%3C/svg%3E'
          }}
        />
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col">
        <h3 className="font-mono text-sm font-bold text-soil mb-2">{project.title}</h3>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1 mb-3">
          {project.technologies.slice(0, 2).map((tech) => (
            <span key={tech} className="px-2 py-1 bg-moss text-cream text-xs rounded-full font-mono">
              {tech}
            </span>
          ))}
          {project.technologies.length > 2 && (
            <span className="px-2 py-1 bg-stone bg-opacity-20 text-soil text-xs rounded-full font-mono">
              +{project.technologies.length - 2}
            </span>
          )}
        </div>

        {/* Links */}
        <div className="flex gap-2 mt-auto">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 hover:bg-parchment rounded transition-colors text-clay"
              title="View on GitHub"
            >
              <Github size={16} />
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 hover:bg-parchment rounded transition-colors text-clay"
              title="View Demo"
            >
              <ExternalLink size={16} />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  )
}
