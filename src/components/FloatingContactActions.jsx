import Icon from './Icon.jsx'
import { phoneHref, phoneLabel, whatsappHref } from '../business.js'
import { m, useReducedMotion } from 'framer-motion'
import './floating-contact.css'

export default function FloatingContactActions() {
  const reducedMotion = useReducedMotion()
  const interaction = {
    initial: false,
    whileHover: reducedMotion ? undefined : { x: -4, scale: 1.015 },
    whileTap: reducedMotion ? undefined : { scale: 0.97 },
    transition: { type: 'spring', stiffness: 350, damping: 25 },
  }
  return (
    <nav className="floating-actions contact-dock" aria-label="Quick contact">
      <m.a
        {...interaction}
        className="floating-action floating-whatsapp contact-shortcut contact-shortcut--whatsapp"
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Dhanlaxmi RO on WhatsApp"
      >
        <span className="contact-shortcut-icon">
          <Icon name="whatsapp" size={23} />
        </span>
        <span className="contact-shortcut-copy">
          <small>LET’S TALK</small>
          <strong>WhatsApp</strong>
        </span>
        <span className="contact-shortcut-arrow" aria-hidden="true">
          ↗
        </span>
      </m.a>
      <m.a
        {...interaction}
        className="floating-action floating-call contact-shortcut contact-shortcut--call"
        href={phoneHref}
        aria-label={`Call Dhanlaxmi RO at ${phoneLabel}`}
      >
        <span className="contact-shortcut-icon">
          <Icon name="phone" size={21} />
        </span>
        <span className="contact-shortcut-copy">
          <small>PERSONAL ASSISTANCE</small>
          <strong>Call Now</strong>
        </span>
        <span className="contact-shortcut-arrow" aria-hidden="true">
          ↗
        </span>
      </m.a>
    </nav>
  )
}
