import Icon from '../Icon.jsx'
import { business, phoneHref, phoneLabel } from '../../business.js'

export default function ContactSection({ onEnquiry }) {
  return (
    <section className="contact-section" id="contact">
      <div className="container contact-inner">
        <div>
          <span className="eyebrow">RO SALES, SERVICE AND REPAIR · JAIPUR</span>
          <h2>
            Discuss your water purifier
            <br />
            requirements in Jaipur.
          </h2>
          <p>
            Share your locality, purifier model and requirements. Availability,
            scope and charges are confirmed on enquiry.
          </p>
          <div className="contact-direct">
            <a href={phoneHref}>
              <Icon name="phone" size={18} />
              {phoneLabel}
            </a>
            <a href={`mailto:${business.email}`}>
              <Icon name="email" size={18} />
              Email our team
            </a>
            <a href="/contact/">Address & contact details</a>
          </div>
        </div>
        <button
          className="button button-white"
          onClick={() => onEnquiry('General enquiry')}
        >
          Make an Enquiry <Icon name="chat" size={19} />
        </button>
        <div className="contact-watermark">
          <Icon name="drop" size={290} />
        </div>
      </div>
    </section>
  )
}
