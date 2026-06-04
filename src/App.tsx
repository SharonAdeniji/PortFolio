import { useAppStore } from '@/store/appStore'
import BootScreen from '@/components/BootScreen'
import Desktop from '@/components/desktop/Desktop'
import { ToastContainer } from '@/components/Toast'


function App() {
  const bootComplete = useAppStore((state) => state.bootComplete)

  if (!bootComplete) {
    return <BootScreen />
  }

  return (
    <>
      <Desktop />
      <ToastContainer />
    </>
  )
}

export default App
