import { useEffect } from 'react'
import { animate, useReducedMotion } from 'framer-motion'

export default function useAnimatedDialog(ref, open, kind = 'enquiry') {
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    const panel = dialog.querySelector(
      kind === 'menu' ? '.mobile-menu-panel' : '.dialog-inner',
    )
    if (!panel) return
    let cancelled = false
    let animation
    const reset = () => {
      for (const property of ['opacity', 'transform'])
        panel.style.removeProperty(property)
    }
    const finishClose = () => {
      if (cancelled) return
      dialog.close()
      reset()
    }

    if (open) {
      const wasOpen = dialog.open
      if (!wasOpen) dialog.showModal()
      if (reducedMotion) reset()
      else {
        const offset =
          kind === 'menu'
            ? { x: wasOpen ? 0 : [28, 0] }
            : { y: wasOpen ? 0 : [18, 0], scale: wasOpen ? 1 : [0.985, 1] }
        animation = animate(
          panel,
          { opacity: wasOpen ? 1 : [0, 1], ...offset },
          { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
        )
      }
    } else if (dialog.open) {
      if (reducedMotion) finishClose()
      else {
        animation = animate(
          panel,
          {
            opacity: 0,
            ...(kind === 'menu' ? { x: 16 } : { y: 9, scale: 0.99 }),
          },
          { duration: 0.16, ease: [0.4, 0, 1, 1] },
        )
        animation.then(finishClose)
      }
    }

    return () => {
      cancelled = true
      animation?.stop()
    }
  }, [ref, open, kind, reducedMotion])
}
