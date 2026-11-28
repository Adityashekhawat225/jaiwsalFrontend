import Icon from './Icon.jsx'
import SectionLink from './SectionLink.jsx'
import BrandLogo from './BrandLogo.jsx'
import NavigationLinks from './NavigationLinks.jsx'
import { phoneHref, phoneLabel } from '../business.js'
import { useState } from 'react'
import { useMotionValueEvent, useScroll } from 'framer-motion'

export default function SiteHeader({
  menuOpen,
  setMenuOpen,
  onEnquiry,
  path = '/',
}) {
  const [elevated, setElevated] = useState(false)
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', (value) => setElevated(value > 32))
  return (
    <>
      <div className="announcement">
        <span>Water purifier solutions in Jaipur</span>
        <a className="announcement-right" href={phoneHref}>
          <Icon name="phone" size={14} /> Call {phoneLabel}
        </a>
      </div>
      <SectionLink className="skip-link" sectionId="main-content" href={path}>
        Skip to main content
      </SectionLink>
      <header className="site-header" data-elevated={elevated}>
        <div className="container header-inner">
          <BrandLogo />
          <nav className="nav-links" aria-label="Main navigation">
            <NavigationLinks onNavigate={() => setMenuOpen(false)} />
          </nav>
          <button
            className="button button-dark header-cta"
            onClick={() => onEnquiry('RO service enquiry')}
          >
            <Icon name="tools" size={17} /> Book a Service
          </button>
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-haspopup="dialog"
          >
            <Icon name={menuOpen ? 'close' : 'menu'} />
          </button>
        </div>
      </header>
    </>
  )
}
