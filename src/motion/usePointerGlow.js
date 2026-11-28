import { useMotionTemplate, useMotionValue, useReducedMotion } from 'framer-motion'

export default function usePointerGlow() {
  const x = useMotionValue(160)
  const y = useMotionValue(120)
  const reducedMotion = useReducedMotion()
  const background = useMotionTemplate`radial-gradient(320px circle at ${x}px ${y}px, rgba(216,183,121,0.16), transparent 75%)`

  function onPointerMove(event) {
    if (reducedMotion || event.pointerType !== 'mouse') return
    const bounds = event.currentTarget.getBoundingClientRect()
    x.set(event.clientX - bounds.left)
    y.set(event.clientY - bounds.top)
  }

  return { background, onPointerMove, reducedMotion }
}

