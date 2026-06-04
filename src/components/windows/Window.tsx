import { ReactNode, useRef, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useWindowStore, WindowState } from '@/store/windowStore'

type WindowProps = {
  windowState: WindowState
  children: ReactNode
}

const isMobile = () => typeof window !== 'undefined' && window.innerWidth < 768

export default function Window({ windowState, children }: WindowProps) {
  const { closeWindow, focusWindow, minimizeWindow, maximizeWindow, dragWindow, resizeWindow } =
    useWindowStore()

  const windowRef = useRef<HTMLDivElement>(null)
  const titleBarRef = useRef<HTMLDivElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [isResizing, setIsResizing] = useState(false)
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
  const [mobile, setMobile] = useState(isMobile())

  useEffect(() => {
    const handleResize = () => setMobile(isMobile())
    globalThis.window.addEventListener('resize', handleResize)
    return () => globalThis.window.removeEventListener('resize', handleResize)
  }, [])

  // Handle title bar drag (desktop only)
  useEffect(() => {
    if (mobile || !isDragging || !titleBarRef.current) return

    const handleMouseMove = (e: MouseEvent) => {
      const newX = e.clientX - dragOffset.x
      const newY = e.clientY - dragOffset.y
      dragWindow(windowState.id, newX, newY)
    }

    const handleMouseUp = () => setIsDragging(false)

    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseup', handleMouseUp)

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleMouseUp)
    }
  }, [isDragging, dragOffset, dragWindow, windowState.id, mobile])

  const handleTitleBarMouseDown = (e: React.MouseEvent) => {
    if (mobile) return
    focusWindow(windowState.id)
    if ((e.target as HTMLElement).closest('button')) return

    const rect = windowRef.current?.getBoundingClientRect()
    if (rect) {
      setDragOffset({ x: e.clientX - rect.left, y: e.clientY - rect.top })
      setIsDragging(true)
    }
  }

  // Handle resize (desktop only)
  useEffect(() => {
    if (mobile || !isResizing || !windowRef.current) return

    const startX = windowRef.current.getBoundingClientRect().right
    const startY = windowRef.current.getBoundingClientRect().bottom
    const startWidth = windowState.width
    const startHeight = windowState.height

    const handleMouseMove = (e: MouseEvent) => {
      const newWidth = Math.max(300, startWidth + (e.clientX - startX))
      const newHeight = Math.max(200, startHeight + (e.clientY - startY))
      resizeWindow(windowState.id, newWidth, newHeight)
    }

    const handleMouseUp = () => setIsResizing(false)

    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseup', handleMouseUp)

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleMouseUp)
    }
  }, [isResizing, windowState.id, windowState.width, windowState.height, resizeWindow, mobile])

  const handleResizeMouseDown = (e: React.MouseEvent) => {
    if (mobile) return
    e.preventDefault()
    focusWindow(windowState.id)
    setIsResizing(true)
  }

  if (mobile) {
    return (
      <motion.div
        ref={windowRef}
        className="fixed inset-0 flex flex-col bg-cream z-40"
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        drag="x"
        dragElastic={0.2}
        dragConstraints={{ right: 0, left: -100 }}
        onDragEnd={(_, info) => {
          if (info.offset.x > 100) {
            closeWindow(windowState.id)
          }
        }}
      >
        {/* Title Bar */}
        <div className="flex items-center justify-between h-12 bg-bark px-4">
          <h2 className="font-display text-lg font-bold text-sand">{windowState.title}</h2>
          <button
            onClick={() => closeWindow(windowState.id)}
            className="text-cream hover:text-terracotta transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">{children}</div>
      </motion.div>
    )
  }

  // Desktop view (unchanged)
  return (
    <motion.div
      ref={windowRef}
      className="absolute flex flex-col rounded-lg overflow-hidden"
      style={{
        left: windowState.x,
        top: windowState.y,
        width: windowState.width,
        height: windowState.height,
        zIndex: windowState.zIndex,
        boxShadow: windowState.isFocused
          ? '0 20px 60px rgba(74, 55, 40, 0.35)'
          : '0 8px 24px rgba(74, 55, 40, 0.15)',
      }}
      initial={{ opacity: 0, scale: 0.92, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.88, y: 6 }}
      transition={{ duration: 0.18, ease: [0.25, 0.46, 0.45, 0.94] }}
      onMouseDown={() => focusWindow(windowState.id)}
    >
      {/* Title Bar */}
      <motion.div
        ref={titleBarRef}
        className="flex items-center justify-between h-9 bg-bark cursor-move select-none px-2 gap-2"
        style={{
          opacity: windowState.isFocused ? 1 : 0.8,
        }}
        onMouseDown={handleTitleBarMouseDown}
      >
        {/* Control Buttons */}
        <div className="flex gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation()
              closeWindow(windowState.id)
            }}
            className="w-3 h-3 rounded-full bg-terracotta hover:bg-opacity-80 transition-all"
            title="Close"
          />
          <button
            onClick={(e) => {
              e.stopPropagation()
              minimizeWindow(windowState.id)
            }}
            className="w-3 h-3 rounded-full bg-clay hover:bg-opacity-80 transition-all"
            title="Minimize"
          />
          <button
            onClick={(e) => {
              e.stopPropagation()
              maximizeWindow(windowState.id)
            }}
            className="w-3 h-3 rounded-full bg-moss hover:bg-opacity-80 transition-all"
            title="Maximize"
          />
        </div>

        {/* Title */}
        <p className="flex-1 text-center text-sand text-xs font-mono truncate pointer-events-none">
          {windowState.title}
        </p>

        {/* Spacer */}
        <div className="w-16" />
      </motion.div>

      {/* Window Body */}
      <div className="flex-1 bg-cream overflow-y-auto w-full">{children}</div>

      {/* Resize Handle */}
      <div
        className="absolute bottom-0 right-0 w-4 h-4 cursor-se-resize"
        onMouseDown={handleResizeMouseDown}
        style={{
          background: 'linear-gradient(135deg, transparent 50%, #7A5C3E 50%)',
        }}
      />
    </motion.div>
  )
}
