import Icon from '../Icon.jsx'
import ServiceCard from '../ServiceCard.jsx'
import { services } from '../../data/catalogue.js'

export default function ServicesSection({ onEnquiry }) {
  return (
    <section id="services" className="section services-section">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">
              WATER PURIFIER MAINTENANCE IN JAIPUR
            </span>
            <h2>
              RO service and repair.
              <br />
              Care with a clear scope.
            </h2>
          </div>
          <div className="services-intro">
            <p>
              Discuss the issue, model compatibility and proposed work.
              <br />
              Visit charges and parts costs are confirmed before you decide.
            </p>
            <button
              className="text-button"
              onClick={() => onEnquiry('Help choosing an RO service')}
            >
              Let’s talk about your RO <Icon name="chat" size={18} />
            </button>
          </div>
        </div>
        <div className="service-grid">
          {services.map((service, index) => (
            <ServiceCard
              key={service.title}
              service={service}
              index={index}
              onEnquiry={onEnquiry}
              href={
                [
                  '/ro-repair-jaipur/',
                  '/ro-filter-replacement-jaipur/',
                  '/ro-installation-jaipur/',
                  '/ro-amc-jaipur/',
                ][index]
              }
            />
          ))}
        </div>
        <div className="service-footnote">
          <Icon name="clock" size={18} />
          <p>Tell us what you need. We’ll help you plan the next step.</p>
          <span>Service availability and charges confirmed on enquiry.</span>
        </div>
        <a className="button button-dark home-services-link" href="/services/">View all services &amp; pricing</a>
      </div>
    </section>
  )
}
