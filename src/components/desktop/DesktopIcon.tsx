import { ReactNode, useState } from 'react'
import { motion } from 'framer-motion'

type DesktopIconProps = {
  icon: ReactNode
  label: string
  onOpen: () => void
}

export default function DesktopIcon({ icon, label, onOpen }: DesktopIconProps) {
  const [isSelected, setIsSelected] = useState(false)

  const handleClick = () => {
    setIsSelected(true)
    onOpen()
  }

  return (
    <motion.div
      className="flex flex-col items-center gap-1.5 p-2.5 cursor-pointer select-none"
      style={{ width: 80 }}
      whileHover={{ scale: 1.05 }}
    >
      {/* Icon Container - Clickable */}
      <div
        onClick={handleClick}
        onDoubleClick={handleClick}
        className={`flex items-center justify-center rounded-lg p-2 transition-colors ${
          isSelected ? 'border border-clay bg-cream bg-opacity-60' : 'hover:bg-cream hover:bg-opacity-40'
        }`}
      >
        {icon}
      </div>

      {/* Label */}
      <p className="text-xs font-mono text-soil text-center leading-tight" style={{ width: 70 }}>
        {label}
      </p>
    </motion.div>
  )
}
