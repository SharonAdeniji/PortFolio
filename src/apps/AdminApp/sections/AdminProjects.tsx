import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Trash2, Edit2 } from 'lucide-react'
import { projectsAPI } from '@/services/api'
import AdminProjectForm from '../components/AdminProjectForm'

export default function AdminProjects() {
  const [projects, setProjects] = useState<any[]>([])
  const [selectedProject, setSelectedProject] = useState<any>(null)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    loadProjects()
  }, [])

  const loadProjects = async () => {
    try {
      setIsLoading(true)
      const response = await projectsAPI.getAll()
      setProjects(response.data)
    } catch (error) {
      console.error('Failed to load projects:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleDeleteProject = async (id: string) => {
    if (!confirm('Are you sure you want to delete this project?')) return

    try {
      await projectsAPI.delete(id)
      setProjects(projects.filter((p) => p._id !== id))
    } catch (error) {
      console.error('Failed to delete project:', error)
    }
  }

  const handleProjectSaved = () => {
    loadProjects()
    setIsFormOpen(false)
    setSelectedProject(null)
  }

  if (isLoading) {
    return <div className="p-6">Loading projects...</div>
  }

  return (
    <div className="p-6">
      {isFormOpen || selectedProject ? (
        <AdminProjectForm
          project={selectedProject}
          onSave={handleProjectSaved}
          onCancel={() => {
            setIsFormOpen(false)
            setSelectedProject(null)
          }}
        />
      ) : (
        <>
          <motion.button
            onClick={() => setIsFormOpen(true)}
            className="mb-6 px-6 py-3 bg-clay text-cream font-mono rounded-lg hover:bg-opacity-90 transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            + Add New Project
          </motion.button>

          {/* Projects Table */}
          <div className="overflow-x-auto">
            <table className="w-full font-mono text-sm">
              <thead>
                <tr className="border-b border-stone border-opacity-20">
                  <th className="text-left p-3 text-soil font-bold">Title</th>
                  <th className="text-left p-3 text-soil font-bold">Category</th>
                  <th className="text-left p-3 text-soil font-bold">Featured</th>
                  <th className="text-center p-3 text-soil font-bold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((project, idx) => (
                  <motion.tr
                    key={project._id}
                    className={`border-b border-stone border-opacity-10 ${
                      idx % 2 === 0 ? 'bg-cream' : 'bg-sand'
                    }`}
                    whileHover={{ backgroundColor: 'rgba(212, 149, 106, 0.1)' }}
                  >
                    <td className="p-3 text-soil">{project.title}</td>
                    <td className="p-3 text-stone">{project.category}</td>
                    <td className="p-3">
                      <input
                        type="checkbox"
                        checked={project.featured}
                        readOnly
                        className="w-4 h-4 cursor-pointer"
                      />
                    </td>
                    <td className="p-3 flex justify-center gap-2">
                      <motion.button
                        onClick={() => setSelectedProject(project)}
                        className="p-2 hover:bg-clay hover:text-cream rounded transition-colors"
                        whileHover={{ scale: 1.1 }}
                      >
                        <Edit2 size={16} />
                      </motion.button>
                      <motion.button
                        onClick={() => handleDeleteProject(project._id)}
                        className="p-2 hover:bg-terracotta hover:text-cream rounded transition-colors"
                        whileHover={{ scale: 1.1 }}
                      >
                        <Trash2 size={16} />
                      </motion.button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  )
}
