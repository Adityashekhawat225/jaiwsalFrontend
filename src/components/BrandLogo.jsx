import logo from '../assets/Dhanlaxmi Ro-logo.png'

export default function BrandLogo() {
  return (
    <a className="brand brand-identity" href="/" aria-label="Dhanlaxmi RO home">
      <img
        className="brand-logo"
        src={logo}
        alt="Dhanlaxmi RO Sale & Service"
        width="1698"
        height="926"
        decoding="async"
      />
    </a>
  )
}
