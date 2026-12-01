import SectionLink from './SectionLink.jsx'

export default function NavigationLinks({ onNavigate }) {
  return (
    <>
      <a href="/" onClick={onNavigate}>
        Home
      </a>
      <a href="/services/" onClick={onNavigate}>Our Services</a>
      {[
        ['Water Purifiers', 'purifiers', '/purifiers'],
        ['Why New Jaiswal Technology', 'about', '/about'],
      ].map(([label, id, href]) => (
        <SectionLink
          key={id}
          sectionId={id}
          href={href}
          onNavigate={onNavigate}
        >
          {label}
        </SectionLink>
      ))}
    </>
  )
}
