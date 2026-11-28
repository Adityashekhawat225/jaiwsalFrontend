import Icon from '../Icon.jsx'
import SectionLink from '../SectionLink.jsx'
import { phoneHref, phoneLabel } from '../../business.js'
import { useRef } from 'react'
import { m, useScroll, useTransform, useReducedMotion } from 'framer-motion'

export default function HeroSection({ onEnquiry }) {
  const heroRef = useRef(null)
  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 18])
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -12])
  return (
    <section ref={heroRef} id="home" className="hero">
      <div className="hero-atmosphere" aria-hidden="true">
        <span />
        <span />
      </div>
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">
            <span /> DHANLAXMI RO · JAIPUR, RAJASTHAN
          </span>
          <h1>
            RO Sales, Service
            <br />& Repair <span className="serif-word">in Jaipur.</span>
          </h1>
          <p>
            Water purifier sales, installation and ongoing care for Jaipur homes
            and businesses. Discuss a new RO system, routine servicing, filter
            replacement or a repair with Dhanlaxmi RO.
          </p>
          <div className="hero-actions">
            <SectionLink
              sectionId="purifiers"
              href="/purifiers"
              className="button button-dark"
            >
              Explore Water Purifiers
            </SectionLink>
            <button
              className="button button-outline"
              onClick={() => onEnquiry('RO service enquiry')}
            >
              <Icon name="tools" size={17} /> Book a Service
            </button>
          </div>
          <a className="hero-call-link" href={phoneHref}>
            <Icon name="phone" size={17} /> Prefer to talk? Call {phoneLabel}
          </a>
          <div className="hero-reassurance">
            <span>
              <Icon name="check" size={16} /> Personal guidance
            </span>
            <span>
              <Icon name="check" size={16} /> Complete RO care
            </span>
          </div>
        </div>
        <div className="hero-visual">
          <m.img
            className="hero-photo"
            src="/images/purifier-hero-960.webp"
            srcSet="/images/purifier-hero-640.webp 640w, /images/purifier-hero-960.webp 960w, /images/purifier-hero-1536.webp 1536w"
            sizes="(max-width: 640px) 640px, 960px"
            alt="Illustrative domestic RO water purifier for Dhanlaxmi RO sales and service in Jaipur"
            width="1536"
            height="1024"
            fetchPriority="high"
            decoding="async"
            style={reducedMotion ? undefined : { y: imageY }}
          />
          <div className="hero-image-label">
            <span className="little-line" /> EVERY DROP, A FRESH START.
          </div>
          <m.div
            className="purity-card"
            style={reducedMotion ? undefined : { y: cardY }}
          >
            <span className="purity-icon">
              <Icon name="shield" size={25} />
            </span>
            <span>
              Made for everyday.<strong>Cared for, always.</strong>
            </span>
            <span className="purity-card-line" />
          </m.div>
          <span className="visual-caption">
            Product visual for illustration
          </span>
        </div>
      </div>
    </section>
  )
}
