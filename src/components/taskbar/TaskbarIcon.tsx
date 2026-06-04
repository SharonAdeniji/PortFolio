import { WindowState } from '@/store/windowStore'

type TaskbarIconProps = {
  window: WindowState
  isFocused: boolean
  isMinimized: boolean
  onClick: () => void
}

export default function TaskbarIcon({
  window,
  isFocused,
  isMinimized,
  onClick,
}: TaskbarIconProps) {
  return (
    <button
      onClick={onClick}
      className={`flex items-end gap-1 px-3 py-1.5 rounded-full transition-all relative group ${
        isFocused && !isMinimized
          ? 'bg-cream text-soil'
          : 'text-stone hover:text-sand'
      }`}
    >
      <span className="text-xs font-mono truncate max-w-[100px]">{window.title}</span>

      {isMinimized && (
        <div className="w-1.5 h-1.5 rounded-full bg-stone absolute -bottom-1 left-1/2 transform -translate-x-1/2" />
      )}
    </button>
  )
}
