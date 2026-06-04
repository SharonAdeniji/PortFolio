import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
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

type MobileHomeScreenProps = {
  onOpenApp: (appId: string) => void
}

const APPS = [
  { id: 'about', label: 'About', icon: AboutIcon },
  { id: 'projects', label: 'Projects', icon: ProjectsIcon },
  { id: 'skills', label: 'Skills', icon: SkillsIcon },
  { id: 'contact', label: 'Contact', icon: ContactIcon },
  { id: 'resume', label: 'Resume', icon: ResumeIcon },
  { id: 'photography', label: 'Photos', icon: PhotographyIcon },
  { id: 'terminal', label: 'Terminal', icon: TerminalIcon },
  { id: 'trash', label: 'Trash', icon: TrashIcon },
]

export default function MobileHomeScreen({ onOpenApp }: MobileHomeScreenProps) {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <motion.div
      className="w-full h-full bg-sand flex flex-col"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100' height='100' fill='%23E8DCC8' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E")`,
        backgroundSize: '100px 100px',
      }}
    >
      {/* Header */}
      <div className="flex flex-col items-center justify-center py-8 px-4">
        <h1 className="font-display text-3xl font-bold text-soil mb-2">SharonOS</h1>
        <p className="font-mono text-sm text-stone">
          {time.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
          })}
        </p>
      </div>

      {/* Apps Grid */}
      <div className="flex-1 overflow-y-auto px-4 pb-20">
        <div className="grid grid-cols-4 gap-4">
          {APPS.map((app, idx) => {
            const Icon = app.icon
            return (
              <motion.button
                key={app.id}
                onClick={() => onOpenApp(app.id)}
                className="flex flex-col items-center gap-2 active:scale-95 transition-transform"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.05 }}
              >
                <div className="w-16 h-16 rounded-2xl bg-clay flex items-center justify-center shadow-md">
                  <div className="scale-150">
                    <Icon />
                  </div>
                </div>
                <p className="font-mono text-xs text-soil text-center truncate w-full">{app.label}</p>
              </motion.button>
            )
          })}
        </div>
      </div>
    </motion.div>
  )
}
