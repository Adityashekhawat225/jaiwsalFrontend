import { m } from 'framer-motion'
import Icon from './Icon.jsx'
import PointerGlow from '../motion/PointerGlow.jsx'
import usePointerGlow from '../motion/usePointerGlow.js'

export default function ServiceCard({ service, index, onEnquiry, href }) {
  const glow = usePointerGlow()
  return (
    <m.article
      className="service-card premium-service-card"
      onPointerMove={glow.onPointerMove}
      initial={false}
      whileInView={{ opacity: 1 }}
      whileHover={glow.reducedMotion ? undefined : { y: -6 }}
      transition={{ type: 'spring', stiffness: 240, damping: 25 }}
    >
      <PointerGlow background={glow.background} />
      <span className="service-card-index" aria-hidden="true">
        0{index + 1}
      </span>
      <span className="service-icon">
        <Icon name={service.icon} size={28} />
      </span>
      <h3>{service.title}</h3>
      <p>{service.text}</p>
      <button onClick={() => onEnquiry(service.title)}>
        {service.action}
        <Icon name="plus" size={17} />
      </button>
      <a className="service-detail-link" href={href} aria-label={`View ${service.title} service details`}>
        View service details <span aria-hidden="true">↗</span>
      </a>
    </m.article>
  )
}
