import sharp from 'sharp'
import { writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

// Use the supplied logo's water-drop and tap emblem for legibility at tab size.
const source = fileURLToPath(new URL('../src/assets/Dhanlaxmi Ro-logo.png', import.meta.url))
const emblem = await sharp(source)
  .extract({ left: 520, top: 0, width: 780, height: 580 })
  .png().toBuffer()

for (const size of [32, 192]) {
  await sharp(emblem)
    .resize(size, size, { fit: 'contain', background: '#ffffff00' })
    .png()
    .toFile(fileURLToPath(new URL(`../public/favicon-${size}.png`, import.meta.url)))
}

await sharp(emblem)
  .resize(156, 156, { fit: 'contain', background: '#ffffff' })
  .flatten({ background: '#ffffff' })
  .extend({ top: 12, bottom: 12, left: 12, right: 12, background: '#ffffff' })
  .png()
  .toFile(fileURLToPath(new URL('../public/brand/apple-touch-icon.png', import.meta.url)))

// A PNG-backed ICO also covers browsers requesting /favicon.ico directly.
const png = await sharp(emblem)
  .resize(32, 32, { fit: 'contain', background: '#ffffff00' })
  .png().toBuffer()
const header = Buffer.alloc(22)
header.writeUInt16LE(1, 2)
header.writeUInt16LE(1, 4)
header[6] = 32
header[7] = 32
header.writeUInt16LE(1, 10)
header.writeUInt16LE(32, 12)
header.writeUInt32LE(png.length, 14)
header.writeUInt32LE(22, 18)
await writeFile(new URL('../public/favicon.ico', import.meta.url), Buffer.concat([header, png]))
console.log('Generated tab and touch icons from the supplied website logo.')
