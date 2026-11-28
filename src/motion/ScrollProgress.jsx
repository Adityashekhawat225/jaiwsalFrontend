import { m, useScroll, useSpring } from 'framer-motion'

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 35,
    restDelta: 0.001,
  })
  return (
    <m.div
      className="motion-progress"
      style={{ scaleX: progress }}
      aria-hidden="true"
    />
  )
}
