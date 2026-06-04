import { useState } from 'react'
import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import { projectsAPI } from '@/services/api'

type Props = {
  project?: any
  onSave: () => void
  onCancel: () => void
}

export default function AdminProjectForm({ project, onSave, onCancel }: Props) {
  const [formData, setFormData] = useState({
    title: project?.title || '',
    description: project?.description || '',
    shortDescription: project?.shortDescription || '',
    category: project?.category || 'web',
    technologies: project?.technologies || [],
    githubUrl: project?.githubUrl || '',
    demoUrl: project?.demoUrl || '',
    featured: project?.featured || false,
  })
  const [technologies, setTechnologies] = useState<string[]>(project?.technologies || [])
  const [techInput, setTechInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }))
  }

  const handleAddTechnology = () => {
    if (techInput.trim() && !technologies.includes(techInput.trim())) {
      const updated = [...technologies, techInput.trim()]
      setTechnologies(updated)
      setFormData((prev) => ({ ...prev, technologies: updated }))
      setTechInput('')
    }
  }

  const handleRemoveTechnology = (tech: string) => {
    const updated = technologies.filter((t: string) => t !== tech)
    setTechnologies(updated)
    setFormData((prev) => ({ ...prev, technologies: updated }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      if (project) {
        await projectsAPI.update(project._id, formData as any)
      } else {
        await projectsAPI.create(formData as any)
      }
      onSave()
    } catch (error) {
      console.error('Failed to save project:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="p-6 max-w-2xl">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-display text-2xl font-bold text-soil">
          {project ? 'Edit Project' : 'New Project'}
        </h2>
        <motion.button onClick={onCancel} whileHover={{ scale: 1.1 }} className="text-stone hover:text-soil">
          <X size={24} />
        </motion.button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block font-mono text-xs text-stone uppercase mb-2">Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 bg-sand border border-bark rounded font-mono text-sm text-soil focus:outline-none focus:border-clay"
            />
          </div>

          <div>
            <label className="block font-mono text-xs text-stone uppercase mb-2">Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-sand border border-bark rounded font-mono text-sm text-soil focus:outline-none focus:border-clay"
            >
              <option value="web">Web</option>
              <option value="design">Design</option>
              <option value="photography">Photography</option>
              <option value="opensource">Open Source</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block font-mono text-xs text-stone uppercase mb-2">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            rows={3}
            className="w-full px-3 py-2 bg-sand border border-bark rounded font-mono text-sm text-soil focus:outline-none focus:border-clay resize-vertical"
          />
        </div>

        <div>
          <label className="block font-mono text-xs text-stone uppercase mb-2">Short Description</label>
          <input
            type="text"
            name="shortDescription"
            value={formData.shortDescription}
            onChange={handleChange}
            className="w-full px-3 py-2 bg-sand border border-bark rounded font-mono text-sm text-soil focus:outline-none focus:border-clay"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block font-mono text-xs text-stone uppercase mb-2">GitHub URL</label>
            <input
              type="url"
              name="githubUrl"
              value={formData.githubUrl}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-sand border border-bark rounded font-mono text-sm text-soil focus:outline-none focus:border-clay"
            />
          </div>

          <div>
            <label className="block font-mono text-xs text-stone uppercase mb-2">Demo URL</label>
            <input
              type="url"
              name="demoUrl"
              value={formData.demoUrl}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-sand border border-bark rounded font-mono text-sm text-soil focus:outline-none focus:border-clay"
            />
          </div>
        </div>

        {/* Technologies */}
        <div>
          <label className="block font-mono text-xs text-stone uppercase mb-2">Technologies</label>
          <div className="flex gap-2 mb-3">
            <input
              type="text"
              value={techInput}
              onChange={(e) => setTechInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTechnology())}
              placeholder="Add tech and press Enter"
              className="flex-1 px-3 py-2 bg-sand border border-bark rounded font-mono text-sm text-soil focus:outline-none focus:border-clay"
            />
            <motion.button
              type="button"
              onClick={handleAddTechnology}
              className="px-4 py-2 bg-clay text-cream rounded font-mono text-sm"
              whileHover={{ scale: 1.05 }}
            >
              Add
            </motion.button>
          </div>

          <div className="flex flex-wrap gap-2">
            {technologies.map((tech: string) => (
              <div key={tech} className="px-3 py-1 bg-moss text-cream rounded-full font-mono text-xs flex items-center gap-2">
                {tech}
                <button
                  type="button"
                  onClick={() => handleRemoveTechnology(tech)}
                  className="hover:opacity-70"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Toggle */}
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            name="featured"
            checked={formData.featured}
            onChange={handleChange}
            className="w-5 h-5 cursor-pointer"
          />
          <label className="font-mono text-sm text-soil cursor-pointer">Featured Project</label>
        </div>

        {/* Submit */}
        <div className="flex gap-3 pt-6 border-t border-stone border-opacity-20">
          <motion.button
            type="submit"
            disabled={isLoading}
            className="px-6 py-3 bg-clay text-cream font-mono rounded hover:bg-opacity-90 disabled:opacity-50"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {isLoading ? 'Saving...' : project ? 'Update Project' : 'Create Project'}
          </motion.button>
          <motion.button
            type="button"
            onClick={onCancel}
            className="px-6 py-3 bg-stone bg-opacity-20 text-soil font-mono rounded hover:bg-opacity-30"
            whileHover={{ scale: 1.05 }}
          >
            Cancel
          </motion.button>
        </div>
      </form>
    </div>
  )
}
