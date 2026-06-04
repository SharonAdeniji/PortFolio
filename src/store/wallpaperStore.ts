import { create } from 'zustand'

type Wallpaper = {
  id: string
  name: string
  type: 'gradient' | 'pattern' | 'image'
  value: string
}

export const WALLPAPERS: Wallpaper[] = [
  {
    id: 'gradient-1',
    name: 'Sand & Parchment',
    type: 'gradient',
    value: 'linear-gradient(135deg, #E8DCC8 0%, #DDD0BC 100%)',
  },
  {
    id: 'pattern-1',
    name: 'Geometric Earth',
    type: 'pattern',
    value: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3Cpattern id='geo' x='0' y='0' width='100' height='100' patternUnits='userSpaceOnUse'%3E%3Crect x='0' y='0' width='100' height='100' fill='%23E8DCC8'/%3E%3Cpath d='M0 0 L100 0 L50 100 Z' fill='%23DDD0BC' opacity='0.5'/%3E%3Cpath d='M100 0 L100 100 L0 100 Z' fill='%23C4956A' opacity='0.3'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='100' height='100' fill='url(%23geo)'/%3E%3C/svg%3E")`,
  },
  {
    id: 'gradient-2',
    name: 'Warm Sunset',
    type: 'gradient',
    value: 'linear-gradient(135deg, #E8DCC8 0%, #C4956A 50%, #B85C38 100%)',
  },
]

type WallpaperStore = {
  currentWallpaper: string
  setWallpaper: (id: string) => void
  getWallpaperValue: () => string
}

export const useWallpaperStore = create<WallpaperStore>((set, get) => ({
  currentWallpaper: localStorage.getItem('wallpaper') || 'gradient-1',

  setWallpaper: (id: string) => {
    set({ currentWallpaper: id })
    localStorage.setItem('wallpaper', id)
  },

  getWallpaperValue: () => {
    const store = get()
    const wallpaper = WALLPAPERS.find((w) => w.id === store.currentWallpaper)
    return wallpaper?.value || WALLPAPERS[0].value
  },
}))
