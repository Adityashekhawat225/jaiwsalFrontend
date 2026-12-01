import sharp from 'sharp'
import './social-images.mjs'
import './product-images.mjs'
import { stat } from 'node:fs/promises'
const source = 'public/images/purifier-hero.png'
for (const width of [640, 960, 1536]) {
  await sharp(source).resize({ width, withoutEnlargement: true }).webp({ quality: 80, effort: 5 }).toFile(`public/images/purifier-hero-${width}.webp`)
}
await sharp(source).resize(1200, 630, { fit: 'cover', position: 'right' }).jpeg({ quality: 83, mozjpeg: true }).toFile('public/images/dhanlaxmi-ro-jaipur-social.jpg')
const newJaiswalHero = 'assets/new-jaiswal/hero.png'
for (const width of [640, 960, 1536]) {
  await sharp(newJaiswalHero).resize({ width, withoutEnlargement: true }).webp({ quality: 80, effort: 5 }).toFile(`public/images/new-jaiswal/hero-${width}.webp`)
}
await sharp(newJaiswalHero).resize(1200, 630, { fit: 'cover', position: 'right' }).jpeg({ quality: 83, mozjpeg: true }).toFile('public/images/new-jaiswal/social.jpg')
const original = (await stat(source)).size
const optimized = (await stat('public/images/purifier-hero-960.webp')).size
console.log(`Hero image: ${Math.round(original / 1024)} KB original; ${Math.round(optimized / 1024)} KB responsive WebP.`)
