import Icon from './Icon.jsx'
import { serviceEnquirySubject } from '../data/servicePlans.js'

export default function ServicePlanCard({ plan, onEnquiry, showDetails = false }) {
  return (
    <article className={`service-plan-card${plan.id === 'amc-plan' ? ' service-plan-card-annual' : ''}`}>
      <div className="service-plan-top">
        <span className="service-plan-icon"><Icon name={plan.icon} size={24} /></span>
        <div><span className="service-plan-kicker">{plan.tag}</span><h2>{plan.title}</h2></div>
      </div>
      <div className="service-plan-body">
        <div className="service-plan-rate">
          <span className="service-plan-rate-label">{plan.unit === 'year' ? 'ANNUAL PLAN' : 'SERVICE CHARGE'}</span>
          <p className="service-plan-price">{plan.price}<span> / {plan.unit}</span></p>
        </div>
        <p className="service-plan-summary">{plan.summary}</p>
        <h3>What's included</h3>
        <ul>{plan.includes.map(item => <li key={item}><Icon name="check" size={17} /><span>{item}</span></li>)}</ul>
        <div className="service-plan-actions">
          <button className="button button-dark" onClick={() => onEnquiry(serviceEnquirySubject(plan))} aria-label={`Book ${plan.title}`}>Book now <Icon name="plus" size={18} /></button>
          {showDetails && <a className="service-plan-page-link" href={plan.path} aria-label={`View ${plan.title} service details`}>View service details</a>}
        </div>
      </div>
    </article>
  )
}
