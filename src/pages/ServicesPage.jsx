import ServicePlanCard from '../components/ServicePlanCard.jsx'
import ServiceContactActions from '../components/ServiceContactActions.jsx'
import { servicePlans } from '../data/servicePlans.js'
import '../components/service-plans.css'

export default function ServicesPage({ onEnquiry }) {
  return (
    <>
      <section className="services-page-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">Services</span></nav>
          <span className="eyebrow">WATER PURIFIER CARE IN JAIPUR</span>
          <h1>A little care.<br />Better everyday water.</h1>
          <p>From routine servicing to a new installation, find the right care for your RO. Choose a service and send your enquiry to our team.</p>
          <ServiceContactActions requirement="RO service booking" />
        </div>
      </section>
      <section className="section service-plans-section" aria-labelledby="service-plans-title">
        <div className="container">
          <div className="section-heading"><div><span className="eyebrow">OUR SERVICES</span><h2 id="service-plans-title">Choose the care you need.</h2></div><p className="service-plans-note">Visit pricing is shown below. Additional parts, fittings and repairs are quoted before work. AMC coverage depends on your selected plan.</p></div>
          <div className="service-plans-grid">{servicePlans.map(plan => <ServicePlanCard key={plan.id} plan={plan} onEnquiry={onEnquiry} showDetails />)}</div>
          <p className="service-pricing-note">Share your purifier model and complete address when booking. Our team will confirm coverage, availability and the total estimate before arranging a visit. TDS checks alone do not establish drinking-water safety.</p>
        </div>
      </section>
    </>
  )
}
