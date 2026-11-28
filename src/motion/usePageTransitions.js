import { useEffect } from 'react'
import { animate, useReducedMotion } from 'framer-motion'
import { findPage } from '../content.js'

export default function usePageTransitions() {
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const main = document.getElementById('main-content')
    if (!main || reducedMotion) return
    let leaving = false
    let animation
    let fallback
    const prefetched = new Set()
    const hints = []

    function publicDestination(target) {
      const link = target instanceof Element ? target.closest('a[href]') : null
      if (
        !link ||
        link.hasAttribute('download') ||
        (link.target && link.target !== '_self')
      )
        return null
      const url = new URL(link.href, window.location.href)
      if (
        url.origin !== window.location.origin ||
        url.hash ||
        !findPage(url.pathname)
      )
        return null
      if (
        url.pathname === window.location.pathname &&
        url.search === window.location.search
      )
        return null
      return url
    }

    function reset() {
      window.clearTimeout(fallback)
      animation?.stop()
      leaving = false
      main.style.removeProperty('opacity')
      main.removeAttribute('aria-busy')
    }

    function follow(event) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return
      const destination = publicDestination(event.target)
      if (!destination) return
      event.preventDefault()
      if (leaving) return
      leaving = true
      main.setAttribute('aria-busy', 'true')
      let committed = false
      const navigate = () => {
        if (committed) return
        committed = true
        window.clearTimeout(fallback)
        window.location.assign(destination.href)
      }
      // Preserve real document navigation, URL metadata and browser history.
      // The fallback means an animation can never prevent the link from opening.
      fallback = window.setTimeout(navigate, 220)
      try {
        animation = animate(
          main,
          { opacity: 0.65 },
          { duration: 0.14, ease: 'easeOut' },
        )
        animation.then(navigate)
      } catch {
        navigate()
      }
    }

    function warmDestination(event) {
      const connection = navigator.connection
      if (
        connection?.saveData ||
        ['slow-2g', '2g'].includes(connection?.effectiveType)
      )
        return
      const destination = publicDestination(event.target)
      if (
        !destination ||
        destination.search ||
        prefetched.has(destination.href) ||
        prefetched.size >= 4
      )
        return
      prefetched.add(destination.href)
      const hint = document.createElement('link')
      hint.rel = 'prefetch'
      hint.href = destination.href
      document.head.append(hint)
      hints.push(hint)
    }

    document.addEventListener('click', follow)
    document.addEventListener('pointerover', warmDestination)
    document.addEventListener('focusin', warmDestination)
    window.addEventListener('pageshow', reset)
    window.addEventListener('pagehide', reset)
    return () => {
      reset()
      document.removeEventListener('click', follow)
      document.removeEventListener('pointerover', warmDestination)
      document.removeEventListener('focusin', warmDestination)
      window.removeEventListener('pageshow', reset)
      window.removeEventListener('pagehide', reset)
      hints.forEach((hint) => hint.remove())
    }
  }, [reducedMotion])
}
