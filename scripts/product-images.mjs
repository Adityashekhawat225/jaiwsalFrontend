import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'

await mkdir('public/images/products', { recursive: true })
for (const [name, background] of [
  ['domestic-ro', '#f5f5f5'],
  ['premium-home-ro', '#101827'],
  ['commercial-ro', '#e0e2e2'],
]) {
  for (const width of [400, 640]) {
    await sharp(`assets/product-sources/${name}-source.png`)
      .resize(width, Math.round(width * 0.875), { fit: 'contain', background })
      .webp({ quality: 85, effort: 5 })
      .toFile(`public/images/products/${name}-${width}.webp`)
  }
}
await mkdir('public/images/new-jaiswal', { recursive: true })
for (const [name, fit] of [
  ['purifier-1', 'cover'],
  ['purifier-2', 'cover'],
  ['purifier-3', 'cover'],
]) {
  for (const width of [400, 640]) {
    await sharp(`assets/new-jaiswal/${name}.png`)
      .resize(width, width, { fit, position: 'centre' })
      .webp({ quality: 82, effort: 5 })
      .toFile(`public/images/new-jaiswal/${name}-${width}.webp`)
  }
}
console.log(
  'Optimized three full-product catalogue images at two responsive sizes.',
)
