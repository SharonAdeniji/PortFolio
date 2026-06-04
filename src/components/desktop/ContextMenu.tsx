import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

type ContextMenuProps = {
  x: number
  y: number
  isOpen: boolean
  onClose: () => void
  onChangeWallpaper: () => void
  onOpenTerminal: () => void
  onRefresh: () => void
}

export default function ContextMenu({
  x,
  y,
  isOpen,
  onClose,
  onChangeWallpaper,
  onOpenTerminal,
  onRefresh,
}: ContextMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isOpen) return

    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        onClose()
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isOpen, onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={menuRef}
          className="fixed bg-soil text-cream rounded-lg shadow-lg py-2 z-50 font-mono text-xs"
          style={{ left: x, top: y }}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.15 }}
        >
          <button
            onClick={() => {
              onChangeWallpaper()
              onClose()
            }}
            className="block w-full px-4 py-2 hover:bg-bark hover:bg-opacity-50 text-left transition-colors"
          >
            Change Wallpaper
          </button>
          <button
            onClick={() => {
              onOpenTerminal()
              onClose()
            }}
            className="block w-full px-4 py-2 hover:bg-bark hover:bg-opacity-50 text-left transition-colors"
          >
            Open Terminal
          </button>
          <button
            onClick={() => {
              onRefresh()
              onClose()
            }}
            className="block w-full px-4 py-2 hover:bg-bark hover:bg-opacity-50 text-left transition-colors"
          >
            Refresh
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
