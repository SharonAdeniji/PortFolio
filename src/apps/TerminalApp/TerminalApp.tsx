import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useWindowStore } from '@/store/windowStore'
import { executeCommand, TerminalOutput, COMMANDS } from './terminalCommands'
import AdminPasswordPrompt from './AdminPasswordPrompt'

const WELCOME_BANNER = `
╔════════════════════════════════════╗
║         SHARONOS v1.0.0            ║
║  Creative Developer & Photographer ║
╚════════════════════════════════════╝`

export default function TerminalApp() {
  const openWindow = useWindowStore((state) => state.openWindow)
  const [inputValue, setInputValue] = useState('')
  const [history, setHistory] = useState<TerminalOutput[]>([
    { type: 'output', text: WELCOME_BANNER },
    { type: 'output', text: 'Type "help" for available commands.' },
  ])
  const [commandHistory, setCommandHistory] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const [showAdminPrompt, setShowAdminPrompt] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  useEffect(() => {
    containerRef.current?.scrollTo(0, containerRef.current.scrollHeight)
  }, [history])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!inputValue.trim()) return

    const parts = inputValue.trim().split(/\s+/)
    const command = parts[0]
    const args = parts.slice(1)

    setHistory((prev) => [...prev, { type: 'input', text: `sharon@portfolio:~$ ${inputValue}` }])

    if (command.toLowerCase() === 'clear') {
      setHistory([])
    } else {
      const output = executeCommand(
        command,
        args,
        (appId, title) => openWindow(appId, title),
        () => setShowAdminPrompt(true)
      )
      setHistory((prev) => [...prev, ...output])
    }

    setCommandHistory((prev) => [...prev, inputValue])
    setHistoryIndex(-1)
    setInputValue('')
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      const newIndex = Math.min(historyIndex + 1, commandHistory.length - 1)
      if (newIndex >= 0) {
        setHistoryIndex(newIndex)
        setInputValue(commandHistory[commandHistory.length - 1 - newIndex])
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      const newIndex = historyIndex - 1
      if (newIndex >= 0) {
        setHistoryIndex(newIndex)
        setInputValue(commandHistory[commandHistory.length - 1 - newIndex])
      } else if (newIndex < 0) {
        setHistoryIndex(-1)
        setInputValue('')
      }
    } else if (e.key === 'Tab') {
      e.preventDefault()
      const firstMatch = Object.keys(COMMANDS).find((cmd) =>
        cmd.startsWith(inputValue.toLowerCase())
      )
      if (firstMatch) {
        setInputValue(firstMatch + ' ')
      }
    }
  }

  return (
    <>
      <div className="w-full h-full bg-soil p-4 font-mono text-sand text-sm overflow-hidden flex flex-col">
        {/* Terminal Output */}
        <div ref={containerRef} className="flex-1 overflow-y-auto mb-2 space-y-1 pr-2">
          {history.map((entry, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.15 }}
              className={`${
                entry.type === 'error'
                  ? 'text-terracotta'
                  : entry.type === 'input'
                    ? 'text-clay'
                    : 'text-sand'
              }`}
            >
              {entry.text}
            </motion.div>
          ))}
        </div>

        {/* Input Line */}
        <form onSubmit={handleSubmit} className="flex items-center gap-0 bg-soil">
          <span className="text-clay">sharon@portfolio:~$ </span>
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-soil text-sand focus:outline-none font-mono text-sm"
            autoComplete="off"
            spellCheck="false"
          />
          {/* Blinking cursor */}
          <motion.span
            className="w-2 h-4 bg-clay ml-1"
            animate={{ opacity: [1, 1, 0, 0] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
        </form>
      </div>

      {/* Admin Password Prompt */}
      <AnimatePresence>
        {showAdminPrompt && (
          <AdminPasswordPrompt
            onSuccess={() => {
              setShowAdminPrompt(false)
              openWindow('admin', 'Admin Panel')
            }}
            onCancel={() => setShowAdminPrompt(false)}
          />
        )}
      </AnimatePresence>
    </>
  )
}

