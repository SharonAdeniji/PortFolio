import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { useAppStore } from '@/store/appStore'

const BOOT_MESSAGES = [
  { text: 'Initializing SharonOS...', delay: 0.3 },
  { text: 'Loading portfolio modules...', delay: 0.8 },
  { text: 'Mounting filesystem...', delay: 1.3 },
  { text: 'Welcome, Sharon.', delay: 1.8 },
]

export default function BootScreen() {
  const setBootComplete = useAppStore((state) => state.setBootComplete)

  useEffect(() => {
    const timer = setTimeout(() => {
      setBootComplete(true)
    }, 3000)

    return () => clearTimeout(timer)
  }, [setBootComplete])

  return (
    <motion.div
      className="fixed inset-0 flex flex-col items-center justify-center bg-soil"
      initial={{ opacity: 1, y: 0 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: '-100%' }}
      transition={{ delay: 3, duration: 0.8 }}
    >
      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="mb-4"
      >
        <h1 className="font-display text-6xl font-bold text-sand">SharonOS</h1>
      </motion.div>

      {/* Tagline */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="text-cream text-lg mb-12 font-body"
      >
        Creative Developer & Photographer
      </motion.p>

      {/* Progress Bar Container */}
      <div className="w-72 mb-8">
        <div className="h-1 bg-parchment rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-clay"
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 2.5, ease: 'easeInOut' }}
          />
        </div>
      </div>

      {/* Boot Messages */}
      <div className="space-y-2 text-sm font-mono text-cream">
        {BOOT_MESSAGES.map((msg, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: msg.delay, duration: 0.3 }}
          >
            {msg.text}
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
