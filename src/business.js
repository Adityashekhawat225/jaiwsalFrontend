// Public business details supplied by the owner; environment values may override them.
export const business = {
  name: 'Dhanlaxmi RO',
  city: 'Jaipur',
  region: 'Rajasthan',
  country: 'IN',
  siteUrl: import.meta.env.VITE_SITE_URL || 'https://dhanlaxmiro.services',
  phone: import.meta.env.VITE_BUSINESS_PHONE || '+917742612442',
  whatsapp: import.meta.env.VITE_BUSINESS_WHATSAPP || import.meta.env.VITE_BUSINESS_PHONE || '+917742612442',
  email: import.meta.env.VITE_BUSINESS_EMAIL || 'dhanlaxmiroo@gmail.com',
  streetAddress: import.meta.env.VITE_BUSINESS_ADDRESS || 'Gautam Nagar-8, Near Govind College, Khora Bisal',
  postalCode: import.meta.env.VITE_BUSINESS_POSTCODE || '',
  mapsUrl: import.meta.env.VITE_BUSINESS_MAPS_URL || '',
}

export const phoneHref = `tel:${business.phone.replace(/[^+\d]/g, '')}`
export const whatsappHref = `https://wa.me/${business.whatsapp.replace(/\D/g, '')}`
export const phoneLabel = business.phone.replace(/^\+91(\d{5})(\d{5})$/, '+91 $1 $2')
export const addressMapUrl = business.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${business.streetAddress}, ${business.city}, ${business.region}, India`)}`

export function enquiryEmailHref(enquiry) {
  const subject = `${business.name} enquiry: ${enquiry.subject}`
  const body = [
    'Hello Dhanlaxmi RO,', '', `Requirement: ${enquiry.subject}`,
    `Name: ${enquiry.name}`, `Mobile: ${enquiry.phone}`, `Complete address: ${enquiry.area}`,
    `Details: ${enquiry.message || 'Not provided'}`, '',
    'Please contact me to confirm availability, scope and charges.',
  ].join('\r\n')
  return `mailto:${business.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
