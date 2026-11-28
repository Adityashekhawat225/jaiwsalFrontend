import { business } from './business.js'
import { findPage, normalizePath, pages, servicePages } from './content.js'

export function siteOrigin() {
  if (!business.siteUrl) return ''
  const url = new URL(business.siteUrl)
  if (
    url.protocol !== 'https:' ||
    url.username ||
    url.password ||
    url.search ||
    url.hash ||
    url.pathname !== '/'
  ) {
    throw new Error(
      'VITE_SITE_URL must be the HTTPS origin of the real website, without a path, query or credentials.',
    )
  }
  return url.origin
}
const escapeHtml = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (c) =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[
        c
      ],
  )
export const allowIndexing = import.meta.env.VITE_ALLOW_INDEXING !== 'false'
export const socialImagePath = (page) =>
  `/images/social/${page.path === '/' || page.path === '/services/' || page.path === '/ro-uninstallation-jaipur/' ? 'home' : page.path.split('/').filter(Boolean).join('-')}.jpg`
export function getSchema(path) {
  const page = findPage(path)
  if (!page) return null
  const origin = siteOrigin()
  const base = origin || ''
  const businessId = `${base}/#business`
  const hasAddress = Boolean(business.streetAddress && business.phone)
  const entity = {
    '@type': hasAddress ? 'LocalBusiness' : 'Organization',
    '@id': businessId,
    name: business.name,
    description:
      'Water purifier sales, RO service, repair, installation, filter replacement and annual maintenance enquiries in Jaipur, Rajasthan.',
    areaServed: {
      '@type': 'City',
      name: 'Jaipur',
      containedInPlace: {
        '@type': 'AdministrativeArea',
        name: 'Rajasthan, India',
      },
    },
    ...(origin && {
      url: origin + '/',
      logo: origin + '/brand/dhanlaxmi-ro-symbol.png',
      image: origin + '/images/purifier-hero-1536.webp',
    }),
    ...(business.phone && { telephone: business.phone }),
    ...(business.email && { email: business.email }),
    ...(business.mapsUrl && {
      sameAs: [business.mapsUrl],
      hasMap: business.mapsUrl,
    }),
    ...(business.phone && {
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: business.phone,
        contactType: 'customer service',
        areaServed: 'Jaipur, Rajasthan, India',
      },
    }),
    ...(hasAddress && {
      address: {
        '@type': 'PostalAddress',
        streetAddress: business.streetAddress,
        addressLocality: 'Jaipur',
        addressRegion: 'Rajasthan',
        ...(business.postalCode && { postalCode: business.postalCode }),
        addressCountry: 'IN',
      },
    }),
  }
  const graph = [
    entity,
    {
      '@type': 'WebSite',
      '@id': `${base}/#website`,
      name: business.name,
      inLanguage: 'en-IN',
      ...(origin && { url: origin + '/' }),
      publisher: { '@id': businessId },
    },
    {
      '@type':
        page.path === '/contact/' ? ['WebPage', 'ContactPage'] : page.path === '/services/' ? ['WebPage', 'CollectionPage'] : 'WebPage',
      '@id': `${base}${page.path}#webpage`,
      name: page.title,
      description: page.description,
      inLanguage: 'en-IN',
      ...(origin && {
        url: origin + page.path,
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: origin + socialImagePath(page),
          width: 1200,
          height: 630,
        },
      }),
      isPartOf: { '@id': `${base}/#website` },
      about: { '@id': businessId },
    },
  ]
  const service = servicePages.find((item) => item.path === page.path)
  if (service) {
    graph[2].mainEntity = { '@id': `${base}${page.path}#service` }
    graph.push({
      '@type': 'Service',
      '@id': `${base}${page.path}#service`,
      name: service.heading,
      serviceType: service.label,
      description: service.intro,
      provider: { '@id': businessId },
      mainEntityOfPage: { '@id': `${base}${page.path}#webpage` },
      areaServed: { '@type': 'City', name: 'Jaipur' },
      ...(origin && { url: origin + page.path }),
    })
  }
  if (origin && (page.path === '/' || page.path === '/services/')) {
    const listId = `${base}${page.path}#services`
    graph[2].mainEntity = { '@id': listId }
    graph.push({
      '@type': 'ItemList',
      '@id': listId,
      name: 'Water purifier sales and services in Jaipur',
      itemListElement: servicePages.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.heading,
        url: origin + item.path,
      })),
    })
  }
  if (page.path === '/contact/') graph[2].mainEntity = { '@id': businessId }
  if (origin && page.path !== '/')
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: origin + '/' },
        {
          '@type': 'ListItem',
          position: 2,
          name: page.label,
          item: origin + page.path,
        },
      ],
    })
  return { '@context': 'https://schema.org', '@graph': graph }
}
export function getSeoMetadata(path = '/') {
  const page = findPage(path)
  const origin = siteOrigin()
  const title = page?.title || 'Page Not Found | Dhanlaxmi RO Jaipur'
  const description = page?.description || 'Explore Dhanlaxmi RO water purifier sales, service and repair enquiries in Jaipur.'
  const metadata = { title, meta: [], link: [], script: [] }
  const meta = (name, content, property = false) => metadata.meta.push({ [property ? 'property' : 'name']: name, content })
  meta('description', description)
  meta('robots', page && allowIndexing ? 'index, follow, max-image-preview:large' : 'noindex, follow')
  for (const [name, content] of [
    ['og:type', 'website'], ['og:locale', 'en_IN'], ['og:site_name', business.name],
    ['og:title', title], ['og:description', description],
  ]) meta(name, content, true)
  meta('twitter:card', 'summary_large_image')
  meta('twitter:title', title)
  meta('twitter:description', description)
  if (origin && page) {
    metadata.link.push({ rel: 'canonical', href: origin + page.path })
    const image = origin + socialImagePath(page)
    const imageAlt = `${page.heading || 'RO Sales, Service & Repair in Jaipur'} — Dhanlaxmi RO`
    for (const [name, content] of [
      ['og:url', origin + page.path], ['og:image', image], ['og:image:type', 'image/jpeg'],
      ['og:image:width', '1200'], ['og:image:height', '630'], ['og:image:alt', imageAlt],
    ]) meta(name, content, true)
    meta('twitter:image', image)
    meta('twitter:image:alt', imageAlt)
  }
  if (import.meta.env.VITE_SEARCH_CONSOLE_VERIFICATION)
    meta('google-site-verification', import.meta.env.VITE_SEARCH_CONSOLE_VERIFICATION)
  const schema = getSchema(path)
  if (schema) metadata.script.push({ type: 'application/ld+json', innerHTML: JSON.stringify(schema).replace(/</g, '\\u003c') })
  return metadata
}

// Static HTML uses the same metadata as Helmet, before JavaScript loads.
export function getHead(path = '/') {
  const metadata = getSeoMetadata(path)
  const attributes = props => Object.entries(props).map(([key, value]) => `${key}="${escapeHtml(value)}"`).join(' ')
  return [
    `<title data-seo>${escapeHtml(metadata.title)}</title>`,
    ...metadata.meta.map(props => `<meta data-seo ${attributes(props)} />`),
    ...metadata.link.map(props => `<link data-seo ${attributes(props)} />`),
    ...metadata.script.map(({ innerHTML, ...props }) => `<script data-seo ${attributes(props)}>${innerHTML}</script>`),
  ].join('\n    ')
}
export { normalizePath, pages }
export { sectionRoutes } from './content.js'