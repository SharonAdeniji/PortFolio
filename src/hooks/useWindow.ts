// useWindow hook
import { useWindowStore } from '@/store/windowStore'

export const useWindow = (windowId: string) => {
  const window = useWindowStore((state) =>
    state.windows.find((w) => w.id === windowId)
  )
  const updateWindow = useWindowStore((state) => state.updateWindow)

  return { window, updateWindow }
}
