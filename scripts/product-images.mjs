import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'

await mkdir('public/images/products', { recursive: true })
for (const [name, background] of [
  ['domestic-ro', '#ede1d3'],
  ['premium-home-ro', '#101c31'],
  ['commercial-ro', '#e0e2e2'],
]) {
  for (const width of [400, 640]) {
    await sharp(`assets/product-sources/${name}-source.png`)
      .resize(width, Math.round(width * 0.875), { fit: 'contain', background })
      .webp({ quality: 85, effort: 5 })
      .toFile(`public/images/products/${name}-${width}.webp`)
  }
}
console.log(
  'Optimized three full-product catalogue images at two responsive sizes.',
)
