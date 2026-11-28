import assert from 'node:assert/strict'
import { readFile, access } from 'node:fs/promises'
import { join } from 'node:path'
import sharp from 'sharp'
import { pages, siteOrigin, sectionRoutes } from '../dist-ssr/entry-server.js'

const titles = new Set()
const descriptions = new Set()
let internalLinks = 0
for (const page of pages) {
  const html = await readFile(
    join('dist', page.path.slice(1), 'index.html'),
    'utf8',
  )
  assert.equal(
    (html.match(/<h1[\s>]/g) || []).length,
    1,
    `${page.path}: one H1`,
  )
  assert.equal(
    (html.match(/<title[\s>]/g) || []).length,
    1,
    `${page.path}: one title`,
  )
  const title = html.match(/<title[^>]*>(.*?)<\/title>/s)?.[1]
  const description = html.match(
    /<meta[^>]*name="description"[^>]*content="([^"]*)"/,
  )?.[1]
  assert.ok(
    title?.includes('Jaipur') && !titles.has(title),
    `${page.path}: unique Jaipur title`,
  )
  assert.ok(
    description?.includes('Jaipur') && !descriptions.has(description),
    `${page.path}: unique description`,
  )
  titles.add(title)
  descriptions.add(description)
  assert.ok(html.includes('index, follow, max-image-preview:large'))
  assert.ok(html.includes('lang="en-IN"'))
  assert.ok(
    !html.includes('<div id="root"></div>'),
    `${page.path}: pre-rendered content`,
  )
  const schema = JSON.parse(
    html.match(
      /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/,
    )?.[1] || 'null',
  )
  assert.equal(schema?.['@context'], 'https://schema.org')
  assert.ok(schema['@graph'].some((node) => node.name === 'Dhanlaxmi RO'))
  if (page.path !== '/' && page.path !== '/contact/' && page.path !== '/services/')
    assert.ok(schema['@graph'].some((node) => node['@type'] === 'Service'))
  if (page.path === '/services/')
    assert.ok(schema['@graph'].some((node) => node['@type'] === 'ItemList'))
  const origin = siteOrigin()
  if (origin)
    assert.ok(html.includes(`rel="canonical" href="${origin}${page.path}"`))
  else assert.ok(!html.includes('rel="canonical"'), 'Do not fabricate a domain')
  assert.ok(!html.includes('aggregateRating'), 'Do not invent ratings')
  assert.equal(
    (html.match(/rel="canonical"/g) || []).length,
    1,
    'One canonical per page',
  )
  assert.ok(
    !html.includes('The enquiry form stores a draft'),
    'Remove obsolete enquiry instructions',
  )
  assert.ok(
    html.includes('rel="preload"') && html.includes('as="font"'),
    'Preload self-hosted fonts',
  )
  const socialImage = html.match(/property="og:image" content="([^"]+)"/)?.[1]
  assert.ok(
    socialImage?.startsWith(origin + '/images/social/'),
    'Page-specific social image',
  )
  const image = await sharp(
    join('dist', new URL(socialImage).pathname),
  ).metadata()
  assert.equal(image.width, 1200)
  assert.equal(image.height, 630)
  const webpage = schema['@graph'].find(
    (node) => node['@id'] === `${origin}${page.path}#webpage`,
  )
  assert.ok(webpage.mainEntity, 'Connect main entity to page')
  if (page.path === '/contact/')
    assert.ok(webpage['@type'].includes('ContactPage'))
  if (page.path !== '/')
    assert.ok(
      schema['@graph'].some((node) => node['@type'] === 'BreadcrumbList'),
    )
  for (const match of html.matchAll(/href="(\/[^"?#]*)(#[^"]*)?"/g)) {
    const target = decodeURIComponent(match[1])
    const route =
      target === '/' ? '/' : `/${target.split('/').filter(Boolean).join('/')}/`
    if (/\.[a-z\d]+$/i.test(target)) {
      await access(join('dist', target.slice(1)))
      continue
    }
    assert.ok(
      pages.some((item) => item.path === route) || sectionRoutes[route],
      `${page.path}: broken link ${target}`,
    )
    if (match[2]) {
      const targetHtml = await readFile(
        join('dist', route.slice(1), 'index.html'),
        'utf8',
      )
      assert.ok(
        targetHtml.includes(`id="${match[2].slice(1)}"`),
        `Missing fragment ${match[2]}`,
      )
    }
    internalLinks++
  }
}
const notFound = await readFile('dist/404.html', 'utf8')
assert.ok(notFound.includes('noindex, follow'))
assert.ok(notFound.includes('Page not found'))
const robots = await readFile('dist/robots.txt', 'utf8')
assert.ok(robots.includes('Allow: /'))
assert.ok(robots.includes('Disallow: /api/'))
for (const route of Object.keys(sectionRoutes)) {
  const html = await readFile(
    join('dist', route.slice(1), 'index.html'),
    'utf8',
  )
  assert.ok(
    html.includes(`rel="canonical" href="${siteOrigin()}/"`),
    `${route}: home canonical for duplicate section routes`,
  )
}
if (siteOrigin()) {
  const sitemap = await readFile('dist/sitemap.xml', 'utf8')
  assert.equal((sitemap.match(/<loc>/g) || []).length, pages.length)
  for (const page of pages)
    assert.ok(sitemap.includes(siteOrigin() + page.path))
  assert.ok(robots.includes(`Sitemap: ${siteOrigin()}/sitemap.xml`))
  assert.ok(!sitemap.includes('/404/'))
}
console.log(
  `PASS: ${pages.length} pre-rendered pages, unique titles/descriptions, H1s, structured data, ${internalLinks} internal links, robots and 404 indexing rules${siteOrigin() ? ', canonical URLs and sitemap' : ' (domain-dependent checks pending configuration)'}.`,
)
