import { business } from '../business.js'

export default function BrandLogo() {
  return (
    <a className="brand brand-identity" href="/" aria-label={`${business.name} home`}>
      <img
        className="brand-logo"
        src="/brand/new-jaiswal-technology.svg"
        alt="New Jaiswal Technology"
        width="690"
        height="160"
        decoding="async"
      />
    </a>
  )
}
