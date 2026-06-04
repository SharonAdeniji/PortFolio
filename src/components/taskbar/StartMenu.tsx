import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { useWindowStore } from '@/store/windowStore'
import {
  AboutIcon,
  ProjectsIcon,
  SkillsIcon,
  ContactIcon,
  ResumeIcon,
  PhotographyIcon,
  TerminalIcon,
  TrashIcon,
} from '@/components/desktop/Icons'

type StartMenuProps = {
  onClose: () => void
}

const APPS = [
  { id: 'about', label: 'About Me', icon: AboutIcon },
  { id: 'projects', label: 'Projects', icon: ProjectsIcon },
  { id: 'skills', label: 'Skills', icon: SkillsIcon },
  { id: 'contact', label: 'Contact', icon: ContactIcon },
  { id: 'resume', label: 'Resume', icon: ResumeIcon },
  { id: 'photography', label: 'Photography', icon: PhotographyIcon },
  { id: 'terminal', label: 'Terminal', icon: TerminalIcon },
  { id: 'trash', label: 'Trash', icon: TrashIcon },
]

export default function StartMenu({ onClose }: StartMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null)
  const openWindow = useWindowStore((state) => state.openWindow)

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        onClose()
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [onClose])

  const handleAppClick = (appId: string, label: string) => {
    openWindow(appId, label)
    onClose()
  }

  return (
    <motion.div
      ref={menuRef}
      className="absolute bottom-full left-0 mb-2 w-72 bg-soil rounded-t-3xl shadow-2xl overflow-hidden z-50"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.2 }}
    >
      {/* Header */}
      <div className="p-6 bg-soil">
        <h2 className="font-display text-2xl font-bold text-sand mb-1">Sharon Adeyemi</h2>
        <p className="text-sm text-stone">Developer & Photographer</p>
      </div>

      {/* App List */}
      <div className="px-4 py-4 space-y-1 bg-soil max-h-72 overflow-y-auto">
        {APPS.map((app) => {
          const Icon = app.icon
          return (
            <button
              key={app.id}
              onClick={() => handleAppClick(app.id, app.label)}
              className="w-full flex items-center gap-3 px-4 py-3 hover:bg-bark hover:bg-opacity-50 rounded-lg transition-colors text-left"
            >
              <div className="flex-shrink-0">
                <Icon />
              </div>
              <span className="text-sm font-mono text-cream">{app.label}</span>
            </button>
          )
        })}
      </div>

      {/* Footer */}
      <div className="px-6 py-3 bg-soil border-t border-bark border-opacity-30 text-center">
        <p className="text-xs text-stone">© SharonOS 2025</p>
      </div>
    </motion.div>
  )
}
