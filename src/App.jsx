import { findPage } from './content.js'
import { HelmetProvider } from 'react-helmet-async'
import SeoHead from './components/SeoHead.jsx'
import SiteHeader from './components/SiteHeader.jsx'
import SiteFooter from './components/SiteFooter.jsx'
import MobileMenu from './components/MobileMenu.jsx'
import FloatingContactActions from './components/FloatingContactActions.jsx'
import EnquiryDialog from './components/EnquiryDialog.jsx'
import ServiceLanding from './components/ServiceLanding.jsx'
import HomePage from './pages/HomePage.jsx'
import ServicesPage from './pages/ServicesPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import useEnquiry from './hooks/useEnquiry.js'
import usePageNavigation from './hooks/usePageNavigation.js'
import useSiteMenu from './hooks/useSiteMenu.js'
import MotionProvider from './motion/MotionProvider.jsx'
import ScrollProgress from './motion/ScrollProgress.jsx'
import useSiteMotion from './motion/useSiteMotion.js'
import usePageTransitions from './motion/usePageTransitions.js'

export default function App({ path = '/' }) {
  const page = findPage(path)
  const enquiry = useEnquiry()
  const { menuOpen, setMenuOpen } = useSiteMenu(Boolean(enquiry.subject))
  usePageNavigation(path)
  useSiteMotion(path)
  usePageTransitions()

  function openEnquiry(subject) {
    enquiry.open(subject)
    setMenuOpen(false)
  }

  return (
    <HelmetProvider>
      <SeoHead path={path} />
    <MotionProvider>
      <ScrollProgress />
      <SiteHeader
        path={page?.path || '/'}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        onEnquiry={openEnquiry}
      />
      <main id="main-content" tabIndex={-1}>
        {page?.path === '/' ? (
          <HomePage onEnquiry={openEnquiry} />
        ) : page?.path === '/services/' ? (
          <ServicesPage onEnquiry={openEnquiry} />
        ) : page ? (
          <ServiceLanding page={page} onEnquiry={openEnquiry} />
        ) : (
          <NotFoundPage />
        )}
      </main>
      <SiteFooter onEnquiry={openEnquiry} />
      <FloatingContactActions />
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
      <EnquiryDialog enquiry={enquiry} />
    </MotionProvider>
    </HelmetProvider>
  )
}
