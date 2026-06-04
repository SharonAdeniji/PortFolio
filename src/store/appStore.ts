import { create } from 'zustand'

export type AppDefinition = {
  id: string
  label: string
  icon: string
  defaultSize: { width: number; height: number }
}

type AppStore = {
  currentWallpaper: string
  bootComplete: boolean
  apps: AppDefinition[]
  setWallpaper: (wallpaper: string) => void
  setBootComplete: (complete: boolean) => void
}

export const useAppStore = create<AppStore>((set) => ({
  currentWallpaper: '0',
  bootComplete: false,
  apps: [
    {
      id: 'about',
      label: 'About',
      icon: 'User',
      defaultSize: { width: 700, height: 500 },
    },
    {
      id: 'projects',
      label: 'Projects',
      icon: 'Folder',
      defaultSize: { width: 800, height: 600 },
    },
    {
      id: 'skills',
      label: 'Skills',
      icon: 'Code',
      defaultSize: { width: 700, height: 500 },
    },
    {
      id: 'contact',
      label: 'Contact',
      icon: 'Mail',
      defaultSize: { width: 600, height: 400 },
    },
    {
      id: 'terminal',
      label: 'Terminal',
      icon: 'Terminal',
      defaultSize: { width: 800, height: 600 },
    },
    {
      id: 'photos',
      label: 'Photos',
      icon: 'Image',
      defaultSize: { width: 800, height: 600 },
    },
  ],

  setWallpaper: (wallpaper) =>
    set(() => ({
      currentWallpaper: wallpaper,
    })),

  setBootComplete: (complete) =>
    set(() => ({
      bootComplete: complete,
    })),
}))
