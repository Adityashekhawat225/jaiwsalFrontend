import { useEffect, useRef } from 'react'
import Icon from './Icon.jsx'
import { phoneHref, phoneLabel, whatsappHref } from '../business.js'
import BrandLogo from './BrandLogo.jsx'
import NavigationLinks from './NavigationLinks.jsx'
import { useReducedMotion, animate, stagger } from 'framer-motion'
import useAnimatedDialog from '../motion/useAnimatedDialog.js'

export default function MobileMenu({ open, onClose }) {
  const reducedMotion = useReducedMotion()
  const menuRef = useRef(null)
  useAnimatedDialog(menuRef, open, 'menu')
  useEffect(() => {
    if (!open || reducedMotion) return
    const links = menuRef.current?.querySelectorAll('.mobile-menu-links > a')
    if (!links?.length) return
    const sequence = animate(
      links,
      { opacity: [0.3, 1], x: [12, 0] },
      { duration: 0.32, delay: stagger(0.045), ease: [0.22, 1, 0.36, 1] },
    )
    return () => sequence.complete()
  }, [open, reducedMotion])
  return (
    <dialog
      ref={menuRef}
      id="mobile-navigation"
      className="mobile-menu-dialog"
      aria-label="Mobile navigation"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
    >
      <div className="mobile-menu-panel">
        <div className="mobile-menu-header">
          <BrandLogo />
          <button
            className="mobile-menu-close"
            onClick={onClose}
            aria-label="Close menu"
            autoFocus
          >
            <Icon name="close" size={25} />
          </button>
        </div>
        <div className="mobile-menu-content">
          <span className="eyebrow">EXPLORE DHANLAXMI RO</span>
          <nav
            className="mobile-menu-links"
            aria-label="Mobile main navigation"
          >
            <NavigationLinks onNavigate={onClose} />
          </nav>
        </div>
        <div className="mobile-menu-footer">
          <p>RO sales, service & repair in Jaipur</p>
          <div className="mobile-menu-contact">
            <a href={phoneHref} onClick={onClose}>
              <Icon name="phone" size={19} />
              <span>Call {phoneLabel}</span>
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
            >
              <Icon name="whatsapp" size={21} />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </dialog>
  )
}
