import { useState } from 'react'
import ProductCard from '../ProductCard.jsx'
import './products.css'
import { products } from '../../data/catalogue.js'
import { m, useReducedMotion } from 'framer-motion'

export default function ProductsSection({ onEnquiry }) {
  const [category, setCategory] = useState('All purifiers')
  const reducedMotion = useReducedMotion()
  return (
    <section id="purifiers" className="section product-section">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">WATER PURIFIER SALES IN JAIPUR</span>
            <h2>
              Water purifiers for
              <br className="desktop-break" /> homes and businesses.
            </h2>
          </div>
          <p>
            Compare your water source, usage and space requirements.
            <br className="desktop-break" /> Confirm the right model, price and
            installation scope before buying.
          </p>
        </div>
        <div className="product-toolbar">
          <div
            className="filter-tabs"
            role="group"
            aria-label="Filter purifiers"
          >
            {['All purifiers', 'Home purifiers', 'Commercial RO'].map(
              (item) => (
                <button
                  key={item}
                  className={category === item ? 'active' : ''}
                  aria-pressed={category === item}
                  onClick={() => setCategory(item)}
                >
                  {category === item && (
                    <m.span
                      className="filter-active-surface"
                      layoutId="purifier-active-tab"
                      initial={false}
                      transition={
                        reducedMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 380, damping: 32 }
                      }
                      aria-hidden="true"
                    />
                  )}
                  {item}
                </button>
              ),
            )}
          </div>
          <span className="range-note">A range for every space</span>
        </div>
        <m.div
          className="product-grid"
          initial={false}
          animate={
            reducedMotion ? { opacity: 1 } : { opacity: [0.6, 1], y: [8, 0] }
          }
          transition={{ duration: reducedMotion ? 0 : 0.35 }}
        >
          {products
            .filter(
              (product) =>
                category === 'All purifiers' || product.category === category,
            )
            .map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onEnquiry={onEnquiry}
              />
            ))}
        </m.div>
        <p className="catalogue-note">
          An illustrative range to help you explore. Available brands,
          specifications and prices are confirmed on enquiry.
        </p>
      </div>
    </section>
  )
}
