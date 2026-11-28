import { useEffect } from 'react'
import { animate, inView, stagger, useReducedMotion } from 'framer-motion'

export default function useSiteMotion(path) {
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion) return
    const controls = new Set()
    const stops = []
    let disposed = false
    function reveal(elements, distance = 20, startDelay = 0) {
      const targets = Array.from(elements)
      if (!targets.length) return
      const animation = animate(
        targets,
        { opacity: [0.2, 1], y: [distance, 0] },
        {
          duration: 0.65,
          delay: stagger(0.075, { startDelay }),
          ease: [0.22, 1, 0.36, 1],
        },
      )
      controls.add(animation)
      animation.then(() => {
        controls.delete(animation)
        if (disposed) return
        targets.forEach((element) => {
          element.style.removeProperty('opacity')
          element.style.removeProperty('transform')
        })
      })
    }
    const selectors = [
      '.section-heading > *',
      '.about-grid > *',
      '.local-grid > *',
      '.faq-grid > *',
      '.contact-inner > div:first-child',
      '.detail-hero .container > *',
      '.detail-content > section',
      '.detail-sidebar',
    ]
    // Group siblings so the sequence has a real stagger rather than simultaneous reveals.
    for (const selector of [
      '.hero-copy',
      '.benefits-strip .container',
      '.service-grid',
      '.footer-main',
    ]) {
      const group = document.querySelector(selector)
      if (group)
        stops.push(
          inView(
            group,
            () => {
              reveal(group.children, selector === '.hero-copy' ? 16 : 20)
            },
            { amount: 0.12 },
          ),
        )
    }
    for (const selector of selectors) {
      const elements = document.querySelectorAll(selector)
      for (const [index, element] of Array.from(elements).entries()) {
        stops.push(
          inView(
            element,
            () => {
              reveal([element], 20, Math.min(index, 3) * 0.055)
            },
            { amount: 0.12, margin: '0px 0px -24px 0px' },
          ),
        )
      }
    }
    return () => {
      disposed = true
      stops.forEach((stop) => stop())
      controls.forEach((control) => control.complete())
    }
  }, [path, reducedMotion])
}
