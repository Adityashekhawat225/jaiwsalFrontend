// Public API origin, shared by every enquiry form on the website.
// Local development goes through Vite's same-origin proxy to the same live API.
// Production browsers call the API directly and require its CORS configuration.
const apiOrigin = import.meta.env.DEV
  ? ''
  : (import.meta.env.VITE_API_URL || 'https://api.newjaiswalro.services').replace(/\/+$/, '')

export const enquiryUrl = `${apiOrigin}/api/enquiries`
