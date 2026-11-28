import { m } from 'framer-motion'

export default function PointerGlow({ background }) {
  return (
    <m.span
      className="pointer-glow"
      style={{ background }}
      aria-hidden="true"
    />
  )
}
