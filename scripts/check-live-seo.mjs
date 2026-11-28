import assert from 'node:assert/strict'
import { pages } from '../src/content.js'

const origin = new URL(process.argv[2] || 'https://dhanlaxmiro.services').origin
async function get(path, options = {}) {
  return fetch(origin + path, {
    signal: AbortSignal.timeout(20000),
    ...options,
  })
}
try {
  for (const page of pages) {
    const response = await get(page.path)
    assert.equal(response.status, 200, page.path)
    const html = await response.text()
    assert.ok(html.includes('<h1'), `${page.path}: website content missing (check hosting/DNS; a parked domain may return HTTP 200)`)
    assert.ok(
      html.includes(`rel="canonical" href="${origin}${page.path}"`),
      `${page.path}: canonical`,
    )
    assert.ok(html.includes('index, follow'), `${page.path}: indexing`)
    assert.equal((html.match(/<h1[\s>]/g) || []).length, 1, `${page.path}: H1`)
    assert.doesNotMatch(response.headers.get('x-robots-tag') || '', /noindex/)
    const image = html.match(/property="og:image" content="([^"]+)"/)?.[1]
    assert.ok(image?.startsWith(origin + '/'), `${page.path}: social image`)
    const imageResponse = await fetch(image, {
      method: 'HEAD',
      signal: AbortSignal.timeout(20000),
    })
    assert.equal(imageResponse.status, 200, image)
    console.log(`PASS ${page.path}`)
  }
  assert.match(
    await (await get('/robots.txt')).text(),
    new RegExp(
      `Sitemap: ${origin.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}/sitemap.xml`,
    ),
  )
  const sitemap = await (await get('/sitemap.xml')).text()
  assert.equal((sitemap.match(/<loc>/g) || []).length, pages.length)
  assert.equal((await get('/seo-missing-page-check/')).status, 404)
  for (const route of [
    '/index.html',
    '/ro-service-jaipur/index.html',
    '/ro-service-jaipur',
  ]) {
    const response = await get(route, { redirect: 'manual' })
    assert.ok(
      [301, 308].includes(response.status),
      `${route}: permanent redirect`,
    )
  }
  console.log(
    'PASS: deployed HTML, canonicals, social images, sitemap, robots, permanent redirects and real 404.',
  )
} catch (error) {
  console.error('Live SEO verification failed:', error.message)
  process.exitCode = 1
}
