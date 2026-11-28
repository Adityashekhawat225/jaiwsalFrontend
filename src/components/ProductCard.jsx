import Icon from './Icon.jsx'
import { m, useReducedMotion } from 'framer-motion'
import PointerGlow from '../motion/PointerGlow.jsx'
import usePointerGlow from '../motion/usePointerGlow.js'

export default function ProductCard({ product, onEnquiry }) {
  const reducedMotion = useReducedMotion()
  const glow = usePointerGlow()
  const enquire = () => onEnquiry(`${product.name} — product enquiry`)

  return (
    <m.article
      className={`catalogue-card catalogue-card--${product.tone}`}
      initial={false}
      layout={reducedMotion ? false : 'position'}
      onPointerMove={glow.onPointerMove}
      whileInView={{ opacity: 1 }}
      whileHover={reducedMotion ? undefined : { y: -7 }}
      whileTap={reducedMotion ? undefined : { scale: 0.995 }}
      transition={{ type: 'spring', stiffness: 260, damping: 26 }}
    >
      <PointerGlow background={glow.background} />
      <div className="catalogue-card-visual">
        <img
          src={`/images/products/${product.image}-640.webp`}
          srcSet={`/images/products/${product.image}-400.webp 400w, /images/products/${product.image}-640.webp 640w`}
          sizes="(max-width: 640px) calc(100vw - 40px), (max-width: 900px) 30vw, 400px"
          alt={product.alt}
          width="800"
          height="700"
          loading="lazy"
          decoding="async"
        />
        <span className="catalogue-card-tag">
          <span />
          {product.tag}
        </span>
        <span className="catalogue-card-number" aria-hidden="true">
          {product.number}
        </span>
        <span className="catalogue-card-caption">
          Illustrative product visual
        </span>
      </div>
      <div className="catalogue-card-content">
        <div className="catalogue-card-category">
          <span>{product.type}</span>
          <Icon name="drop" size={18} />
        </div>
        <h3><a className="catalogue-services-link" href="/services/" aria-label={`Explore our services for ${product.name}`}>{product.name}</a></h3>
        <p>{product.description}</p>
        <ul className="catalogue-card-features">
          {product.features.map((feature) => (
            <li key={feature}>
              <Icon name="check" size={14} />
              {feature}
            </li>
          ))}
        </ul>
        <div className="catalogue-card-footer">
          <span>
            Find your right fit<small>Models & pricing on enquiry</small>
          </span>
          <button
            onClick={enquire}
            aria-label={`Enquire about ${product.name}`}
            aria-haspopup="dialog"
          >
            <span>Enquire</span>
            <span aria-hidden="true">↗</span>
          </button>
        </div>
      </div>
    </m.article>
  )
}
