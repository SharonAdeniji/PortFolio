import { AnimatePresence } from 'framer-motion'
import { useWindowStore } from '@/store/windowStore'
import Window from './Window'
import AboutApp from '@/apps/AboutApp/AboutApp'
import ProjectsApp from '@/apps/ProjectsApp/ProjectsApp'
import SkillsApp from '@/apps/SkillsApp/SkillsApp'
import ContactApp from '@/apps/ContactApp/ContactApp'
import TerminalApp from '@/apps/TerminalApp/TerminalApp'
import PhotosApp from '@/apps/PhotosApp/PhotosApp'
import AdminApp from '@/apps/AdminApp/AdminApp'

const APP_COMPONENTS: Record<string, () => JSX.Element> = {
  about: AboutApp,
  projects: ProjectsApp,
  skills: SkillsApp,
  contact: ContactApp,
  terminal: TerminalApp,
  photography: PhotosApp,
  admin: AdminApp,
}

export default function WindowManager() {
  const windows = useWindowStore((state) => state.windows)

  return (
    <div className="fixed inset-0 pointer-events-none">
      <AnimatePresence mode="popLayout">
        {windows
          .filter((w) => !w.isMinimized)
          .map((windowState) => {
            const AppComponent = APP_COMPONENTS[windowState.appId]

            return (
              <div key={windowState.id} className="pointer-events-auto">
                <Window windowState={windowState}>
                  {AppComponent ? (
                    <AppComponent />
                  ) : (
                    <div className="flex items-center justify-center h-full bg-cream">
                      <p className="text-soil">App not found: {windowState.appId}</p>
                    </div>
                  )}
                </Window>
              </div>
            )
          })}
      </AnimatePresence>
    </div>
  )
}
