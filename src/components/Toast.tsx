import { create } from 'zustand'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

export type Toast = {
  id: string
  message: string
  type: 'success' | 'error' | 'info'
}

type ToastStore = {
  toasts: Toast[]
  addToast: (message: string, type?: 'success' | 'error' | 'info') => void
  removeToast: (id: string) => void
}

export const useToastStore = create<ToastStore>((set) => ({
  toasts: [],

  addToast: (message, type = 'success') => {
    const id = Math.random().toString(36).substr(2, 9)
    set((state) => ({
      toasts: [...state.toasts, { id, message, type }],
    }))

    // Auto-dismiss after 4 seconds
    setTimeout(() => {
      set((state) => ({
        toasts: state.toasts.filter((t) => t.id !== id),
      }))
    }, 4000)
  },

  removeToast: (id) =>
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id),
    })),
}))

export function ToastContainer() {
  const toasts = useToastStore((state) => state.toasts)
  const removeToast = useToastStore((state) => state.removeToast)

  return (
    <div className="fixed bottom-6 right-6 z-50 space-y-3 pointer-events-none">
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            className="pointer-events-auto w-80 px-4 py-3 bg-soil text-sand rounded-lg shadow-lg flex items-center justify-between font-mono text-sm"
            initial={{ opacity: 0, x: 400, y: 0 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: 400, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <span>
              {toast.type === 'success' && '✓ '}
              {toast.type === 'error' && '✗ '}
              {toast.type === 'info' && 'ℹ '}
              {toast.message}
            </span>
            <motion.button
              onClick={() => removeToast(toast.id)}
              className="ml-4 text-cream hover:text-terracotta transition-colors"
              whileHover={{ scale: 1.1 }}
            >
              <X size={16} />
            </motion.button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
