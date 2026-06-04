// Type definitions

export interface Position {
  x: number
  y: number
}

export interface Size {
  width: number
  height: number
}

export interface Rect extends Position, Size {}

export type AppId = 'about' | 'projects' | 'skills' | 'contact' | 'terminal' | 'photos'
