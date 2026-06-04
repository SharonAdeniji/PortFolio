import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { messagesAPI } from '@/services/api'

export default function AdminMessages() {
  const [messages, setMessages] = useState<any[]>([])
  const [selectedMessage, setSelectedMessage] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    loadMessages()
  }, [])

  const loadMessages = async () => {
    try {
      setIsLoading(true)
      const response = await messagesAPI.getAll()
      setMessages(response.data)
    } catch (error) {
      console.error('Failed to load messages:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleMarkAsRead = async (id: string) => {
    try {
      await messagesAPI.markAsRead(id)
      setMessages(
        messages.map((m) =>
          m._id === id ? { ...m, read: true } : m
        )
      )
      if (selectedMessage?._id === id) {
        setSelectedMessage({ ...selectedMessage, read: true })
      }
    } catch (error) {
      console.error('Failed to mark message as read:', error)
    }
  }

  if (isLoading) {
    return <div className="p-6">Loading messages...</div>
  }

  return (
    <div className="flex h-full">
      {/* Messages List */}
      <div className="w-96 border-r border-stone border-opacity-20 overflow-y-auto">
        {messages.map((message) => (
          <motion.button
            key={message._id}
            onClick={() => {
              setSelectedMessage(message)
              if (!message.read) {
                handleMarkAsRead(message._id)
              }
            }}
            className={`w-full text-left p-4 border-b border-stone border-opacity-10 transition-colors hover:bg-sand ${
              selectedMessage?._id === message._id ? 'bg-clay bg-opacity-20' : ''
            } ${!message.read ? 'border-l-4 border-l-moss' : ''}`}
            whileHover={{ x: 4 }}
          >
            <p className={`font-mono text-sm ${!message.read ? 'font-bold text-soil' : 'text-stone'}`}>
              {message.name}
            </p>
            <p className="font-mono text-xs text-stone mt-1 line-clamp-2">{message.subject || message.message}</p>
            <p className="font-mono text-xs text-stone mt-2 opacity-60">
              {new Date(message.createdAt).toLocaleDateString()}
            </p>
          </motion.button>
        ))}
      </div>

      {/* Message Detail */}
      {selectedMessage ? (
        <motion.div
          className="flex-1 p-6 overflow-y-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold text-soil mb-2">{selectedMessage.name}</h2>
            <p className="font-mono text-sm text-stone mb-4">{selectedMessage.email}</p>

            {selectedMessage.subject && (
              <div className="mb-6">
                <p className="font-mono text-xs text-stone uppercase mb-2">Subject</p>
                <p className="font-body text-soil">{selectedMessage.subject}</p>
              </div>
            )}

            <div className="mb-6">
              <p className="font-mono text-xs text-stone uppercase mb-2">Message</p>
              <p className="font-body text-soil whitespace-pre-wrap">{selectedMessage.message}</p>
            </div>

            <div className="flex gap-3 pt-6 border-t border-stone border-opacity-20">
              <motion.button
                onClick={() => {
                  const link = document.createElement('a')
                  link.href = `mailto:${selectedMessage.email}`
                  link.click()
                }}
                className="px-4 py-2 bg-clay text-cream font-mono text-sm rounded hover:bg-opacity-90"
                whileHover={{ scale: 1.05 }}
              >
                Reply
              </motion.button>
              <motion.button
                onClick={() => setSelectedMessage(null)}
                className="px-4 py-2 bg-stone bg-opacity-20 text-soil font-mono text-sm rounded hover:bg-opacity-30"
                whileHover={{ scale: 1.05 }}
              >
                Close
              </motion.button>
            </div>
          </div>
        </motion.div>
      ) : (
        <div className="flex-1 flex items-center justify-center text-stone font-mono text-sm">
          Select a message to view details
        </div>
      )}
    </div>
  )
}
