import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'
import { pages } from '../src/content.js'

await mkdir('public/images/social', { recursive: true })
const photo = await sharp('public/images/purifier-hero.png')
  .resize(480, 630, { fit: 'cover', position: 'right' })
  .toBuffer()
const escapeXml = (value) =>
  value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&apos;',
      })[character],
  )
for (const page of pages) {
  const heading =
    page.path === '/' ? 'RO Sales, Service & Repair in Jaipur' : page.heading
  const lines = ['']
  for (const word of heading.split(' ')) {
    if ((lines.at(-1) + ' ' + word).trim().length > 25) lines.push(word)
    else lines[lines.length - 1] = (lines.at(-1) + ' ' + word).trim()
  }
  const overlay =
    Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <defs><linearGradient id="fade"><stop offset="0%" stop-color="#050505"/><stop offset="100%" stop-color="#050505" stop-opacity="0"/></linearGradient></defs>
    <rect width="720" height="630" fill="#050505"/><rect x="720" width="180" height="630" fill="url(#fade)"/>
    <rect x="56" y="57" width="5" height="33" rx="2" fill="#dedede"/>
    <text x="78" y="83" fill="#fff" font-family="Arial,sans-serif" font-size="27" font-weight="700" letter-spacing="3">NEW JAISWAL <tspan fill="#dedede">TECHNOLOGY</tspan></text>
    <text x="58" y="173" fill="#dedede" font-family="Arial,sans-serif" font-size="15" font-weight="700" letter-spacing="4">WATER PURIFIER CARE · JAIPUR</text>
    ${lines.map((line, index) => `<text x="56" y="${255 + index * 66}" fill="#fff" font-family="Arial,sans-serif" font-size="49" font-weight="700">${escapeXml(line)}</text>`).join('')}
    <rect x="56" y="493" width="64" height="3" fill="#dedede"/>
    <text x="56" y="540" fill="#c2cad6" font-family="Arial,sans-serif" font-size="21">Sales · Service · Repair · Installation</text>
    <text x="56" y="582" fill="#dedede" font-family="Arial,sans-serif" font-size="18">newjaiswalro.services</text>
    <text x="1180" y="610" text-anchor="end" fill="#050505" font-family="Arial,sans-serif" font-size="12">Illustrative product visual</text>
  </svg>`)
  const slug =
    page.path === '/' ? 'home' : page.path.split('/').filter(Boolean).join('-')
  await sharp({
    create: { width: 1200, height: 630, channels: 3, background: '#050505' },
  })
    .composite([{ input: photo, left: 720, top: 0 }, { input: overlay }])
    .jpeg({ quality: 85, mozjpeg: true })
    .toFile(`public/images/social/${slug}.jpg`)
}
console.log(`Generated ${pages.length} branded page-specific social images.`)
