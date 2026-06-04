import { create } from 'zustand'

export type WindowState = {
  id: string
  appId: string
  title: string
  x: number
  y: number
  width: number
  height: number
  isMinimized: boolean
  isMaximized: boolean
  isFocused: boolean
  zIndex: number
}

type WindowStore = {
  windows: WindowState[]
  openWindow: (appId: string, title: string) => void
  closeWindow: (id: string) => void
  minimizeWindow: (id: string) => void
  maximizeWindow: (id: string) => void
  focusWindow: (id: string) => void
  dragWindow: (id: string, x: number, y: number) => void
  resizeWindow: (id: string, width: number, height: number) => void
  updateWindow: (id: string, updates: Partial<WindowState>) => void
}

const WINDOW_WIDTH = 700
const WINDOW_HEIGHT = 500
const CASCADE_OFFSET = 30

const getCenterPosition = () => {
  const screenWidth = window.innerWidth
  const screenHeight = window.innerHeight
  return {
    x: Math.max(0, (screenWidth - WINDOW_WIDTH) / 2),
    y: Math.max(0, (screenHeight - WINDOW_HEIGHT) / 2),
  }
}

const generateId = () => Math.random().toString(36).substr(2, 9)

export const useWindowStore = create<WindowStore>((set) => ({
  windows: [],

  openWindow: (appId, title) => {
    set((state) => {
      const existingWindow = state.windows.find((w) => w.appId === appId)
      if (existingWindow) {
        return {
          windows: state.windows.map((w) =>
            w.id === existingWindow.id
              ? { ...w, isFocused: true, isMinimized: false, zIndex: Math.max(...state.windows.map((x) => x.zIndex), 0) + 1 }
              : { ...w, isFocused: false }
          ),
        }
      }

      const { x: centerX, y: centerY } = getCenterPosition()
      const lastWindow = state.windows[state.windows.length - 1]
      const newX = lastWindow ? lastWindow.x + CASCADE_OFFSET : centerX
      const newY = lastWindow ? lastWindow.y + CASCADE_OFFSET : centerY
      const maxZ = Math.max(...state.windows.map((w) => w.zIndex), 0)

      const newWindow: WindowState = {
        id: generateId(),
        appId,
        title,
        x: newX,
        y: newY,
        width: WINDOW_WIDTH,
        height: WINDOW_HEIGHT,
        isMinimized: false,
        isMaximized: false,
        isFocused: true,
        zIndex: maxZ + 1,
      }

      return {
        windows: state.windows.map((w) => ({ ...w, isFocused: false })).concat(newWindow),
      }
    })
  },

  closeWindow: (id) =>
    set((state) => ({
      windows: state.windows.filter((w) => w.id !== id),
    })),

  minimizeWindow: (id) =>
    set((state) => ({
      windows: state.windows.map((w) =>
        w.id === id ? { ...w, isMinimized: true, isFocused: false } : w
      ),
    })),

  maximizeWindow: (id) =>
    set((state) => {
      const windowState = state.windows.find((w) => w.id === id)
      if (!windowState) return { windows: state.windows }

      const isCurrentlyMaximized = windowState.isMaximized
      const screenWidth = typeof window !== 'undefined' ? window.innerWidth : WINDOW_WIDTH
      const screenHeight = typeof window !== 'undefined' ? window.innerHeight : WINDOW_HEIGHT

      return {
        windows: state.windows.map((w) =>
          w.id === id
            ? {
                ...w,
                isMaximized: !isCurrentlyMaximized,
                x: isCurrentlyMaximized ? getCenterPosition().x : 0,
                y: isCurrentlyMaximized ? getCenterPosition().y : 0,
                width: isCurrentlyMaximized ? WINDOW_WIDTH : screenWidth,
                height: isCurrentlyMaximized ? WINDOW_HEIGHT : screenHeight,
              }
            : w
        ),
      }
    }),

  focusWindow: (id) =>
    set((state) => {
      const maxZ = Math.max(...state.windows.map((w) => w.zIndex), 0)
      return {
        windows: state.windows.map((w) => ({
          ...w,
          isFocused: w.id === id,
          zIndex: w.id === id ? maxZ + 1 : w.zIndex,
        })),
      }
    }),

  dragWindow: (id, x, y) =>
    set((state) => ({
      windows: state.windows.map((w) =>
        w.id === id ? { ...w, x, y } : w
      ),
    })),

  resizeWindow: (id, width, height) =>
    set((state) => ({
      windows: state.windows.map((w) =>
        w.id === id ? { ...w, width, height } : w
      ),
    })),

  updateWindow: (id, updates) =>
    set((state) => ({
      windows: state.windows.map((w) =>
        w.id === id ? { ...w, ...updates } : w
      ),
    })),
}))
