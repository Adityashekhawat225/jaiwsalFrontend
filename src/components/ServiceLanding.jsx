import Icon from './Icon.jsx'
import ContactDetails from './ContactDetails.jsx'
import { servicePages } from '../content.js'
import ServiceContactActions from './ServiceContactActions.jsx'
import EnquirySteps from './EnquirySteps.jsx'
import ServicePlanCard from './ServicePlanCard.jsx'
import { servicePlans, serviceEnquirySubject } from '../data/servicePlans.js'
import './service-plans.css'

export default function ServiceLanding({ page, onEnquiry }) {
  const plan = servicePlans.find(item => item.path === page.path)
  const subject = plan ? serviceEnquirySubject(plan) : page.heading
  return (
    <>
      {plan ? (
        <section className="service-detail-hero">
          <div className="container">
            <a className="service-detail-back" href="/services/">All services</a>
            <div className="service-detail-grid">
              <div className="service-detail-visual">
                <img src="/images/new-jaiswal/hero-640.webp" alt="RO water purifier service in Jaipur" width="640" height="427" />
                <span>{plan.tag}</span>
              </div>
              <div className="service-detail-copy">
                <span className="eyebrow">JAIPUR RO SERVICE AT HOME</span>
                <h1>{plan.title}</h1>
                <p>{plan.description}</p>
                <ServicePlanCard plan={plan} onEnquiry={onEnquiry} />
                <p className="service-pricing-note">Additional parts, fittings and repairs are quoted separately. Confirm the estimate and applicable plan terms before work begins.</p>
              </div>
            </div>
          </div>
        </section>
      ) : (
      <section className="detail-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{page.label}</span>
          </nav>
          <span className="eyebrow">{page.kicker}</span>
          <h1>{page.heading}</h1>
          <p>{page.intro}</p>
          <button
            className="button button-dark"
            onClick={() => onEnquiry(subject)}
          >
            {page.action}
          </button>
          <ServiceContactActions requirement={page.heading} />
        </div>
      </section>
      )}
      <section className="section">
        <div className="container detail-grid">
          <div className="detail-content">
            {page.sections.map(([heading, text]) => (
              <section key={heading}>
                <h2>{heading}</h2>
                <p>{text}</p>
              </section>
            ))}
            {page.path === '/contact/' && <BusinessContact />}
            <EnquirySteps />
            <section className="detail-faq">
              <h2>Frequently asked questions</h2>
              {page.faqs.map(([question, answer]) => (
                <details key={question}>
                  <summary>{question}</summary>
                  <p>{answer}</p>
                </details>
              ))}
            </section>
          </div>
          <aside className="detail-sidebar">
            <span className="eyebrow">REQUEST A CALLBACK</span>
            <h2>Helpful details to share</h2>
            <ul>
              {page.checks.map((check) => (
                <li key={check}>
                  <Icon name="check" size={17} />
                  <span>{check}</span>
                </li>
              ))}
            </ul>
            <button
              className="button button-dark"
              onClick={() => onEnquiry(subject)}
            >
              Request a callback
            </button>
            <ServiceContactActions requirement={page.heading} />
            <p className="sidebar-note">
              Availability, compatibility, scope and charges are confirmed
              individually. Submit an enquiry online, or call us directly.
            </p>
            <h3>Related services in Jaipur</h3>
            <nav aria-label="Related services">
              {servicePages
                .filter((item) => item.path !== page.path)
                .map((item) => (
                  <a key={item.path} href={item.path}>
                    {item.label}
                  </a>
                ))}
            </nav>
            <a className="detail-contact" href="/contact/">
              Contact New Jaiswal Technology
            </a>
          </aside>
        </div>
      </section>
    </>
  )
}

function BusinessContact() {
  return (
    <section className="business-contact">
      <h2>New Jaiswal Technology · Jaipur</h2>
      <ContactDetails />
    </section>
  )
}
