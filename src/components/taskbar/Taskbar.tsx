import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useWindowStore } from '@/store/windowStore'
import { Home } from 'lucide-react'
import StartMenu from './StartMenu'
import TaskbarIcon from './TaskbarIcon'

type TaskbarProps = {
  isMobile?: boolean
  showHomeButton?: boolean
  onHomeClick?: () => void
}

export default function Taskbar({ isMobile = false, showHomeButton = false, onHomeClick }: TaskbarProps) {
  const windows = useWindowStore((state) => state.windows)
  const { focusWindow, minimizeWindow, maximizeWindow } = useWindowStore()
  const [startMenuOpen, setStartMenuOpen] = useState(false)
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 60000)
    return () => clearInterval(timer)
  }, [])

  const handleWindowClick = (windowId: string, isMinimized: boolean) => {
    if (isMinimized) {
      maximizeWindow(windowId)
      focusWindow(windowId)
    } else {
      focusWindow(windowId)
      minimizeWindow(windowId)
    }
  }

  const focusedWindow = windows.find((w) => w.isFocused)

  const timeString = time.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  })

  const dateString = time.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  })

  if (isMobile) {
    return (
      <motion.div
        className="fixed bottom-0 left-0 right-0 h-16 bg-bark bg-opacity-95 border-t border-clay border-opacity-40 flex items-center justify-between px-4 z-30"
        style={{
          backdropFilter: 'blur(8px)',
        }}
      >
        {/* Home Button */}
        {showHomeButton && (
          <motion.button
            onClick={onHomeClick}
            className="text-sand hover:text-terracotta transition-colors"
            whileTap={{ scale: 0.9 }}
          >
            <Home size={28} />
          </motion.button>
        )}

        {/* Running Apps */}
        <div className="flex-1 flex items-center justify-center gap-2">
          {windows.length === 0 ? (
            <p className="text-stone text-xs font-mono">No windows open</p>
          ) : (
            windows.map((windowState) => (
              <TaskbarIcon
                key={windowState.id}
                window={windowState}
                isFocused={windowState.id === focusedWindow?.id}
                isMinimized={windowState.isMinimized}
                onClick={() => handleWindowClick(windowState.id, windowState.isMinimized)}
              />
            ))
          )}
        </div>

        {/* Time */}
        <div className="flex flex-col items-end font-mono text-sand">
          <p className="text-xs leading-none">{timeString}</p>
        </div>
      </motion.div>
    )
  }

  // Desktop Taskbar (unchanged)
  return (
    <motion.div
      className="fixed bottom-0 left-0 right-0 h-14 bg-bark bg-opacity-95 border-t border-clay border-opacity-40 flex items-center justify-between px-4 z-40"
      style={{
        backdropFilter: 'blur(8px)',
      }}
    >
      {/* Start Button */}
      <div className="relative">
        <button
          onClick={() => setStartMenuOpen(!startMenuOpen)}
          className="font-display text-lg font-bold text-sand hover:opacity-80 transition-opacity"
        >
          SharonOS
        </button>
        <AnimatePresence>
          {startMenuOpen && (
            <StartMenu onClose={() => setStartMenuOpen(false)} />
          )}
        </AnimatePresence>
      </div>

      {/* Running Apps Dock */}
      <div className="flex items-center gap-2">
        {windows.length === 0 ? (
          <p className="text-stone text-xs font-mono">No windows open</p>
        ) : (
          windows.map((windowState) => (
            <TaskbarIcon
              key={windowState.id}
              window={windowState}
              isFocused={windowState.id === focusedWindow?.id}
              isMinimized={windowState.isMinimized}
              onClick={() => handleWindowClick(windowState.id, windowState.isMinimized)}
            />
          ))
        )}
      </div>

      {/* System Tray */}
      <div className="flex flex-col items-end justify-center font-mono text-sand">
        <p className="text-xs leading-none">{timeString}</p>
        <p className="text-xs text-stone leading-none">{dateString}</p>
      </div>
    </motion.div>
  )
}

