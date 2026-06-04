import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { LogOut } from 'lucide-react'
import AdminProjects from './sections/AdminProjects'
import AdminMessages from './sections/AdminMessages'
import AdminSettings from './sections/AdminSettings'

type Section = 'projects' | 'messages' | 'settings'

export default function AdminApp() {
  const [activeSection, setActiveSection] = useState<Section>('projects')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Verify admin access on mount
    setIsLoading(false)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('auth_token')
    window.location.reload()
  }

  if (isLoading) {
    return <div className="w-full h-full flex items-center justify-center bg-cream">Loading...</div>
  }

  return (
    <div className="flex h-full bg-cream">
      {/* Sidebar */}
      <div className="w-52 bg-soil border-r border-bark border-opacity-30 flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-bark border-opacity-30">
          <p className="font-display text-lg font-bold text-sand">Admin</p>
          <p className="font-mono text-xs text-stone mt-1">Control Panel</p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {[
            { id: 'projects', label: 'Projects' },
            { id: 'messages', label: 'Messages' },
            { id: 'settings', label: 'Settings' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id as Section)}
              className={`w-full text-left px-4 py-3 rounded-lg font-mono text-sm transition-colors ${
                activeSection === item.id
                  ? 'bg-clay text-cream'
                  : 'text-stone hover:text-sand hover:bg-bark hover:bg-opacity-50'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-bark border-opacity-30">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-terracotta text-cream rounded-lg hover:bg-opacity-80 transition-colors font-mono text-sm"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden flex flex-col">
        {/* Content Header */}
        <div className="border-b border-stone border-opacity-20 p-6">
          <h1 className="font-display text-2xl font-bold text-soil">
            {activeSection === 'projects' && 'Projects'}
            {activeSection === 'messages' && 'Messages'}
            {activeSection === 'settings' && 'Settings'}
          </h1>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            {activeSection === 'projects' && (
              <motion.div key="projects" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <AdminProjects />
              </motion.div>
            )}
            {activeSection === 'messages' && (
              <motion.div key="messages" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <AdminMessages />
              </motion.div>
            )}
            {activeSection === 'settings' && (
              <motion.div key="settings" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <AdminSettings />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
