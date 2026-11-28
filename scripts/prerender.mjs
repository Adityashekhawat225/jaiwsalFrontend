import { readFile, writeFile, mkdir, readdir, rm } from 'node:fs/promises'
import { resolve, join } from 'node:path'
import {
  render,
  getHead,
  pages,
  siteOrigin,
  sectionRoutes,
  allowIndexing,
} from '../dist-ssr/entry-server.js'

const dist = resolve('dist')
const template = await readFile(join(dist, 'index.html'), 'utf8')
const assets = await readdir(join(dist, 'assets'))
const fontPreloads = assets
  .filter((file) =>
    /^(manrope|dm-sans)-latin-wght-normal-.*\.woff2$/.test(file),
  )
  .map(
    (file) =>
      `<link rel="preload" href="/assets/${file}" as="font" type="font/woff2" crossorigin />`,
  )
  .join('\n    ')
if (!template.includes('<div id="root"></div>'))
  throw new Error('Missing HTML root placeholder')
for (const page of [
  ...pages,
  ...Object.keys(sectionRoutes).map((path) => ({ path })),
  { path: '/404/' },
]) {
  const html = template
    .replace(
      /<!--seo-head-start-->[\s\S]*?<!--seo-head-end-->/,
      getHead(page.path) + '\n    ' + fontPreloads,
    )
    .replace(
      '<div id="root"></div>',
      `<div id="root">${render(page.path)}</div>`,
    )
  if (page.path === '/404/') await writeFile(join(dist, '404.html'), html)
  else {
    const directory = join(dist, page.path.slice(1))
    await mkdir(directory, { recursive: true })
    await writeFile(join(directory, 'index.html'), html)
  }
}
const origin = siteOrigin()
const escapeXml = (value) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')
await writeFile(
  join(dist, 'robots.txt'),
  allowIndexing
    ? `User-agent: *\nAllow: /\nDisallow: /api/\n${origin ? `\nSitemap: ${origin}/sitemap.xml\n` : ''}`
    : 'User-agent: *\nDisallow: /\n',
)
await writeFile(
  join(dist, '.site-meta.json'),
  JSON.stringify({
    origin,
    allowIndexing,
    pages: pages.map((page) => page.path),
    sectionRoutes,
  }),
)
if (origin && allowIndexing) {
  await writeFile(
    join(dist, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((page) => `  <url><loc>${escapeXml(origin + page.path)}</loc></url>`).join('\n')}\n</urlset>\n`,
  )
} else {
  await rm(join(dist, 'sitemap.xml'), { force: true })
  console.warn(
    'SEO launch setup: sitemap omitted because the domain is unset or indexing is disabled.',
  )
}
console.log(
  `Pre-rendered ${pages.length} indexable pages and 404.html. robots.txt generated.`,
)
