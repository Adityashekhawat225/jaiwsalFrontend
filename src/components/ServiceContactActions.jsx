import Icon from './Icon.jsx'
import { business, phoneHref, phoneLabel } from '../business.js'

export default function ServiceContactActions({ requirement }) {
  const whatsapp = `https://wa.me/${business.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(`Hello New Jaiswal Technology, I would like to enquire about ${requirement}. My address in Jaipur is: `)}`

  return (
    <div className="service-contact-actions">
      <a href={phoneHref}>
        <Icon name="phone" size={18} /> Call {phoneLabel}
      </a>
      <a href={whatsapp} target="_blank" rel="noopener noreferrer">
        <Icon name="whatsapp" size={19} /> Enquire on WhatsApp
      </a>
    </div>
  )
}
