import { LazyMotion, MotionConfig } from 'framer-motion'
import './motion.css'

const loadFeatures = () =>
  import('./features.js').then((module) => module.default)

export default function MotionProvider({ children }) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <LazyMotion features={loadFeatures} strict>
        {children}
      </LazyMotion>
    </MotionConfig>
  )
}
