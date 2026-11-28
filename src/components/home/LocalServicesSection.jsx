import Icon from '../Icon.jsx'
import { servicePages } from '../../content.js'
import { business } from '../../business.js'

export default function LocalServicesSection() {
  return (
    <section className="section local-section">
      <div className="container local-grid">
        <div>
          <span className="eyebrow">JAIPUR, RAJASTHAN</span>
          <h2>
            RO help near you.
            <br />
            Here in Jaipur.
          </h2>
          <p>
            Find {business.name} at {business.streetAddress}, {business.city}.{' '}
            For home or workplace water purifier requirements in Jaipur, share
            your locality and PIN code. Coverage and appointment availability
            are confirmed for your address before a visit is arranged.
          </p>
        </div>
        <div className="local-links">
          {servicePages.map((item) => (
            <a key={item.path} href={item.path}>
              <Icon name={item.icon} size={20} />
              <span>{item.label} in Jaipur</span>
              <Icon name="plus" size={16} />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
