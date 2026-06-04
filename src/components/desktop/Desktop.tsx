import { useState, useCallback, useEffect } from 'react'
import { useWindowStore } from '@/store/windowStore'
import DesktopIcon from './DesktopIcon'
import ContextMenu from './ContextMenu'
import WindowManager from '@/components/windows/WindowManager'
import Taskbar from '@/components/taskbar/Taskbar'
import MobileHomeScreen from '@/components/mobile/MobileHomeScreen'
import {
  AboutIcon,
  ProjectsIcon,
  SkillsIcon,
  ContactIcon,
  ResumeIcon,
  PhotographyIcon,
  TerminalIcon,
  TrashIcon,
} from './Icons'

const PAPER_TEXTURE = `data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100' height='100' fill='%23E8DCC8' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E`

const DESKTOP_ICONS = [
  { id: 'about', label: 'About Me', icon: AboutIcon, appId: 'about' },
  { id: 'projects', label: 'Projects', icon: ProjectsIcon, appId: 'projects' },
  { id: 'skills', label: 'Skills', icon: SkillsIcon, appId: 'skills' },
  { id: 'contact', label: 'Contact', icon: ContactIcon, appId: 'contact' },
  { id: 'resume', label: 'Resume', icon: ResumeIcon, appId: 'resume' },
  { id: 'photography', label: 'Photography', icon: PhotographyIcon, appId: 'photography' },
  { id: 'terminal', label: 'Terminal', icon: TerminalIcon, appId: 'terminal' },
  { id: 'trash', label: 'Trash', icon: TrashIcon, appId: 'trash' },
]

const isMobile = () => typeof window !== 'undefined' && window.innerWidth < 768

export default function Desktop() {
  const openWindow = useWindowStore((state) => state.openWindow)
  const windows = useWindowStore((state) => state.windows)
  const [contextMenu, setContextMenu] = useState({ isOpen: false, x: 0, y: 0 })
  const [mobile, setMobile] = useState(isMobile())
  const [showHomeScreen, setShowHomeScreen] = useState(true)

  useEffect(() => {
    const handleResize = () => setMobile(isMobile())
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // On mobile, show home screen only when no windows are open
  useEffect(() => {
    if (mobile) {
      setShowHomeScreen(windows.length === 0)
    }
  }, [windows, mobile])

  const handleDesktopRightClick = (e: React.MouseEvent) => {
    if (mobile) return
    e.preventDefault()
    setContextMenu({ isOpen: true, x: e.clientX, y: e.clientY })
  }

  const handleDesktopClick = () => {
    setContextMenu({ isOpen: false, x: 0, y: 0 })
  }

  const handleOpenApp = useCallback(
    (appId: string) => {
      const icon = DESKTOP_ICONS.find((i) => i.appId === appId)
      if (icon) {
        openWindow(appId, icon.label)
      }
    },
    [openWindow]
  )

  // Mobile view
  if (mobile) {
    return (
      <div className="fixed inset-0 bg-sand overflow-hidden flex flex-col">
        {showHomeScreen && <MobileHomeScreen onOpenApp={handleOpenApp} />}
        <WindowManager />
        <Taskbar isMobile showHomeButton onHomeClick={() => setShowHomeScreen(true)} />
      </div>
    )
  }

  // Desktop view
  return (
    <div
      className="fixed inset-0 overflow-hidden"
      style={{
        backgroundColor: '#E8DCC8',
        backgroundImage: `url("${PAPER_TEXTURE}")`,
        backgroundSize: '100px 100px',
      }}
      onContextMenu={handleDesktopRightClick}
      onClick={handleDesktopClick}
    >
      {/* Desktop Icons Grid */}
      <div className="absolute left-[120px] top-[60px] grid grid-cols-2 gap-6">
        {DESKTOP_ICONS.map((item) => (
          <DesktopIcon
            key={item.id}
            icon={<item.icon />}
            label={item.label}
            onOpen={() => handleOpenApp(item.appId)}
          />
        ))}
      </div>

      {/* Open Windows */}
      <WindowManager />

      {/* Context Menu */}
      <ContextMenu
        x={contextMenu.x}
        y={contextMenu.y}
        isOpen={contextMenu.isOpen}
        onClose={() => setContextMenu({ isOpen: false, x: 0, y: 0 })}
        onChangeWallpaper={() => {
          // TODO: Implement wallpaper change
        }}
        onOpenTerminal={() => handleOpenApp('terminal')}
        onRefresh={() => window.location.reload()}
      />

      {/* Taskbar */}
      <Taskbar isMobile={false} />
    </div>
  )
  
}
