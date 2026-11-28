import { useState } from 'react'
import Icon from '../Icon.jsx'
import { homeFaqs as faqs } from '../../content.js'
import { m, useReducedMotion } from 'framer-motion'

export default function FaqSection({ onEnquiry }) {
  const [openFaq, setOpenFaq] = useState(0)
  const reducedMotion = useReducedMotion()
  return (
    <section className="section faq-section">
      <div className="container faq-grid">
        <div>
          <span className="eyebrow">LET’S MAKE IT SIMPLE</span>
          <h2>
            RO sales and service
            <br />
            questions, answered.
          </h2>
          <p>
            Practical answers about choosing, maintaining
            <br />
            and repairing a water purifier in Jaipur.
          </p>
          <button
            className="text-button"
            onClick={() => onEnquiry('I have a question about RO')}
          >
            Start a conversation <Icon name="chat" size={18} />
          </button>
        </div>
        <div className="faq-list">
          {faqs.map(([question, answer], index) => (
            <div
              className={`faq-item ${openFaq === index ? 'expanded' : ''}`}
              key={question}
            >
              <h3>
                <button
                  aria-expanded={openFaq === index}
                  aria-controls={`faq-${index}`}
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                >
                  {question}
                  <Icon name={openFaq === index ? 'close' : 'plus'} size={19} />
                </button>
              </h3>
              <m.div
                id={`faq-${index}`}
                className="motion-faq-answer"
                aria-hidden={openFaq !== index}
                inert={openFaq !== index}
                initial={false}
                animate={{
                  height: openFaq === index ? 'auto' : 0,
                  opacity: openFaq === index ? 1 : 0,
                }}
                transition={{ duration: reducedMotion ? 0 : 0.28 }}
              >
                <p>{answer}</p>
              </m.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
