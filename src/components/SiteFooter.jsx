import BrandLogo from './BrandLogo.jsx'
import ContactDetails from './ContactDetails.jsx'

const copyrightYear = new Date().getFullYear()

export default function SiteFooter({ onEnquiry }) {
  return (
    <footer>
      <div className="container">
        <div className="footer-main">
          <div>
            <BrandLogo />
            <p>
              Water purifier sales, service and repair.
              <br />
              Jaipur, Rajasthan.
            </p>
          </div>
          <div className="footer-links">
            <h3>Explore</h3>
            <a href="/services/">All services &amp; pricing</a>
            <a href="/ro-sales-jaipur/">RO sales in Jaipur</a>
            <a href="/ro-service-jaipur/">RO service in Jaipur</a>
            <a href="/ro-repair-jaipur/">RO repair in Jaipur</a>
            <a href="/contact/">Contact New Jaiswal Technology</a>
          </div>
          <div className="footer-links">
            <h3>Installation & maintenance</h3>
            <a href="/ro-installation-jaipur/">RO installation</a>
            <a href="/ro-uninstallation-jaipur/">RO uninstallation</a>
            <a href="/ro-filter-replacement-jaipur/">Filter replacement</a>
            <a href="/ro-amc-jaipur/">RO AMC in Jaipur</a>
            <button onClick={() => onEnquiry('RO service enquiry')}>
              Book a service
            </button>
            <button onClick={() => onEnquiry('Annual maintenance enquiry')}>
              Maintenance plans
            </button>
            <button onClick={() => onEnquiry('General enquiry')}>
              Get in touch
            </button>
          </div>
          <div className="footer-links footer-contact">
            <h3>Contact New Jaiswal Technology</h3>
            <ContactDetails />
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {copyrightYear} New Jaiswal Technology. All rights reserved.</span>
          <span>Serving water purifier enquiries in Jaipur, Rajasthan.</span>
        </div>
      </div>
    </footer>
  )
}
