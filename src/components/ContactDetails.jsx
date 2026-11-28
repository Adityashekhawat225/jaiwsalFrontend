import { business, phoneHref, phoneLabel, addressMapUrl } from '../business.js'

export default function ContactDetails() {
  return (
    <address className="contact-details">
      <a href={phoneHref}>{phoneLabel}</a>
      <a href={`mailto:${business.email}`}>{business.email}</a>
      <p>
        {business.streetAddress}
        <br />
        Jaipur, Rajasthan{business.postalCode ? ' ' + business.postalCode : ''},
        India
      </p>
      <a href={addressMapUrl} target="_blank" rel="noopener noreferrer">
        View address on map
      </a>
      {business.whatsapp && (
        <a href={'https://wa.me/' + business.whatsapp.replace(/\D/g, '')}>
          Enquire on WhatsApp
        </a>
      )}
    </address>
  )
}
