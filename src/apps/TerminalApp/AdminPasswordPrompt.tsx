import { useState } from 'react'
import { motion } from 'framer-motion'

type Props = {
  onSuccess: () => void
  onCancel: () => void
}

export default function AdminPasswordPrompt({ onSuccess, onCancel }: Props) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simple password check (in production, use actual backend auth)
    if (password === 'admin' || password === import.meta.env.VITE_ADMIN_PASSWORD) {
      onSuccess()
    } else {
      setError('Invalid password')
      setPassword('')
    }
  }

  return (
    <motion.div
      className="fixed inset-0 bg-soil bg-opacity-80 flex items-center justify-center z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.form
        onSubmit={handleSubmit}
        className="bg-cream rounded-lg p-8 max-w-sm w-full mx-4"
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
      >
        <h2 className="font-display text-2xl font-bold text-soil mb-2">Admin Access</h2>
        <p className="font-body text-sm text-stone mb-6">Enter your admin password to continue</p>

        <div className="mb-4">
          <input
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value)
              setError('')
            }}
            placeholder="Password"
            className="w-full px-4 py-3 bg-sand border border-bark rounded-lg font-mono text-soil focus:outline-none focus:border-clay"
            autoFocus
          />
        </div>

        {error && <p className="text-terracotta font-mono text-xs mb-4">{error}</p>}

        <div className="flex gap-3">
          <motion.button
            type="submit"
            className="flex-1 px-4 py-3 bg-clay text-cream font-mono rounded-lg hover:bg-opacity-90 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Access
          </motion.button>
          <motion.button
            type="button"
            onClick={onCancel}
            className="flex-1 px-4 py-3 bg-stone bg-opacity-20 text-soil font-mono rounded-lg hover:bg-opacity-30"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Cancel
          </motion.button>
        </div>
      </motion.form>
    </motion.div>
  )
}
