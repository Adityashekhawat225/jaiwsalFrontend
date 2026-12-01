import Icon from './Icon.jsx'
import { phoneHref, phoneLabel, whatsappHref } from '../business.js'
import { m, useReducedMotion } from 'framer-motion'
import './floating-contact.css'

export default function FloatingContactActions() {
  const reducedMotion = useReducedMotion()
  const interaction = {
    initial: false,
    whileHover: reducedMotion ? undefined : { y: -3, scale: 1.025 },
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
        aria-label="Chat with New Jaiswal Technology on WhatsApp"
      >
        <span className="contact-shortcut-icon">
          <Icon name="whatsapp" size={23} strokeWidth={1.9} />
        </span>
        <span>WhatsApp</span>
      </m.a>
      <m.a
        {...interaction}
        className="floating-action floating-call contact-shortcut contact-shortcut--call"
        href={phoneHref}
        aria-label={`Call New Jaiswal Technology at ${phoneLabel}`}
      >
        <span className="contact-shortcut-icon">
          <Icon name="phone-ringing" size={21} />
        </span>
        <span>Call Now</span>
      </m.a>
    </nav>
  )
}
