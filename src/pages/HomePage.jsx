import HeroSection from '../components/home/HeroSection.jsx'
import BenefitsStrip from '../components/home/BenefitsStrip.jsx'
import ProductsSection from '../components/home/ProductsSection.jsx'
import ServicesSection from '../components/home/ServicesSection.jsx'
import AboutSection from '../components/home/AboutSection.jsx'
import LocalServicesSection from '../components/home/LocalServicesSection.jsx'
import FaqSection from '../components/home/FaqSection.jsx'
import ContactSection from '../components/home/ContactSection.jsx'

export default function HomePage({ onEnquiry }) {
  return (
    <>
      <HeroSection onEnquiry={onEnquiry} />
      <BenefitsStrip />
      <ProductsSection onEnquiry={onEnquiry} />
      <ServicesSection onEnquiry={onEnquiry} />
      <AboutSection onEnquiry={onEnquiry} />
      <LocalServicesSection />
      <FaqSection onEnquiry={onEnquiry} />
      <ContactSection onEnquiry={onEnquiry} />
    </>
  )
}
