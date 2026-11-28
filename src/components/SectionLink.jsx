export default function SectionLink({
  sectionId,
  href = '/',
  onNavigate,
  children,
  ...props
}) {
  function navigate(event) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return
    onNavigate?.()
    const section = document.getElementById(sectionId)
    if (section) {
      event.preventDefault()
      const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches
      if (sectionId !== 'main-content' && window.location.pathname !== href) {
        window.history.pushState(null, '', href)
      } else if (window.location.hash) {
        window.history.replaceState(
          window.history.state,
          '',
          window.location.pathname + window.location.search,
        )
      }
      section.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth' })
      if (sectionId === 'main-content') section.focus({ preventScroll: true })
    }
  }
  return (
    <a href={href} onClick={navigate} {...props}>
      {children}
    </a>
  )
}
