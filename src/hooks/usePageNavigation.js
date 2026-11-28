import { useEffect } from 'react'
import { normalizePath, sectionRoutes } from '../content.js'

export default function usePageNavigation(path) {
  useEffect(() => {
    function restoreSection() {
      const legacySection = window.location.hash.slice(1)
      const route = normalizePath(window.location.pathname)
      const sectionId = legacySection || sectionRoutes[route]
      const section = document.getElementById(sectionId || 'home')
      if (!section) return
      if (legacySection) {
        const cleanRoute = Object.entries(sectionRoutes).find(
          ([, id]) => id === legacySection,
        )?.[0]
        window.history.replaceState(
          window.history.state,
          '',
          (cleanRoute ? cleanRoute.slice(0, -1) : window.location.pathname) +
            window.location.search,
        )
      }
      section.scrollIntoView({ behavior: 'instant' })
    }
    let frame = requestAnimationFrame(restoreSection)
    function onPopState() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(restoreSection)
    }
    window.addEventListener('popstate', onPopState)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('popstate', onPopState)
    }
  }, [path])
}
