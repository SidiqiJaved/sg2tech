// Turns the originals in product-originals/ into responsive AVIF, WebP and PNG files in
// public/product/, plus a manifest. Run by hand (`npm run images`) and commit the output, so the
// Netlify build never needs sharp. Never upscales.
import { createHash } from 'node:crypto'
import { copyFile, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { basename, extname, join } from 'node:path'
import sharp from 'sharp'

const src = 'product-originals'
const out = 'public/product'
const manifestPath = 'src/content/productImages.json'
const WIDTHS = [480, 800, 1200, 1600, 2000, 2880]
/** Screenshots are captured at 1440 CSS px wide, so 2x is 2880 px. */
const RETINA_WIDTH = 2880

await mkdir(out, { recursive: true })
const files = (await readdir(src)).filter((f) => extname(f).toLowerCase() === '.png').sort()
const manifest = {}
const keep = new Set()

for (const file of files) {
  const key = basename(file, extname(file))
  const input = await readFile(join(src, file))
  const { width, height } = await sharp(input).metadata()
  const widths = [...new Set([...WIDTHS.filter((w) => w < width), width])]
  for (const w of widths) {
    const resized = () => sharp(input).resize({ width: w, withoutEnlargement: true })
    const base = `${key}-${w}`
    await resized()
      .avif({ quality: 62, effort: 5 })
      .toFile(join(out, `${base}.avif`))
    await resized()
      .webp({ quality: 80 })
      .toFile(join(out, `${base}.webp`))
    await resized()
      .png({ compressionLevel: 9, adaptiveFiltering: true })
      .toFile(join(out, `${base}.png`))
    keep.add(`${base}.avif`).add(`${base}.webp`).add(`${base}.png`)
  }
  // The full-resolution original, loaded only when a visitor zooms.
  await copyFile(join(src, file), join(out, `${key}-full.png`))
  keep.add(`${key}-full.png`)
  manifest[key] = {
    width,
    height,
    widths,
    hash: createHash('sha256').update(input).digest('hex').slice(0, 10),
  }
  const note =
    width < RETINA_WIDTH ? `  WARNING: below 2x (${RETINA_WIDTH}px wide). Recapture.` : ''
  console.log(`${key}: ${width}x${height}, sizes ${widths.join(', ')}${note}`)
}

for (const stale of await readdir(out)) if (!keep.has(stale)) await rm(join(out, stale))
await writeFile(manifestPath, JSON.stringify(manifest, null, 2) + '\n')
