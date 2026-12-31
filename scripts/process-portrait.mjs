/**
 * Portrait pipeline
 * ----------------
 * Takes the original dark-mode portrait (assets/portrait-source.png, 1728x2304 = 3:4)
 * and produces:
 *
 *   1. public/images/portrait.jpg   — clean 4:5 crop (1320x1650), colour-graded for OG/fallback
 *   2. public/images/portrait.webp  — same crop with a baked, feathered alpha channel so the
 *                                     studio backdrop dissolves seamlessly into #0A0A0A
 *                                     (and any glow/grid behind it shows through)
 *
 * The crop is centred on the subject, zooms in for more presence, and cuts the bottom
 * watermark out of frame. Edge blending is baked into alpha so there is never a visible
 * rectangular backdrop, even before CSS loads.
 *
 * Run with: npm run images
 */
import sharp from 'sharp'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import fs from 'node:fs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const source = path.join(root, 'assets', 'portrait-source.png')
const targetJpg = path.join(root, 'public', 'images', 'portrait.jpg')
const targetWebp = path.join(root, 'public', 'images', 'portrait.webp')

// 4:5 crop (0.8 ratio) — centered on the face, watermark out of frame.
const CROP = { left: 204, top: 100, width: 1320, height: 1650 }

if (!fs.existsSync(source)) {
  console.error(`Source portrait not found: ${source}`)
  process.exit(1)
}

const meta = await sharp(source).metadata()
console.log(`Source: ${meta.width}x${meta.height}`)

// Crop + gentle grade: deepen the dark studio backdrop while keeping skin tones natural.
const graded = await sharp(source)
  .extract(CROP)
  .modulate({ brightness: 0.94, saturation: 0.88 })
  .linear(1.04, -7)
  .gamma(1.04)
  .toColourspace('srgb')
  .removeAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true })

const { width, height, channels } = graded.info
console.log(`Crop: ${width}x${height} (${channels} channels)`)

/* ------------------------------------------------------------------ */
/*  Feathered alpha mask                                               */
/*  - linear fades on every edge so nothing is ever clipped hard       */
/*  - elliptical falloff to soften corners                             */
/* ------------------------------------------------------------------ */
const smoothstep = (edge0, edge1, value) => {
  const t = Math.min(1, Math.max(0, (value - edge0) / (edge1 - edge0)))
  return t * t * (3 - 2 * t)
}

const rgba = Buffer.alloc(width * height * 4)
for (let y = 0; y < height; y += 1) {
  const ny = y / (height - 1)
  // Hair starts at ~7.9% height, so the top feather stays tight to keep it crisp.
  const topFade = smoothstep(0, 0.075, ny)
  const bottomFade = smoothstep(0, 0.26, 1 - ny)
  for (let x = 0; x < width; x += 1) {
    const nx = x / (width - 1)
    const leftFade = smoothstep(0, 0.2, nx)
    const rightFade = smoothstep(0, 0.2, 1 - nx)

    // Wide elliptical falloff dissolves the backdrop corners completely.
    const d = Math.hypot((nx - 0.5) / 0.56, (ny - 0.44) / 0.66)
    const ellipse = 1 - smoothstep(0.58, 0.98, d)

    const alpha = topFade * bottomFade * leftFade * rightFade * ellipse

    const src = (y * width + x) * channels
    const dst = (y * width + x) * 4
    rgba[dst] = graded.data[src]
    rgba[dst + 1] = graded.data[src + 1]
    rgba[dst + 2] = graded.data[src + 2]
    rgba[dst + 3] = Math.round(alpha * 255)
  }
}

const cutout = sharp(rgba, { raw: { width, height, channels: 4 } })

await cutout
  .clone()
  .webp({ quality: 90, alphaQuality: 96, effort: 6, smartSubsample: true })
  .toFile(targetWebp)

await cutout
  .clone()
  .removeAlpha()
  .jpeg({ quality: 90, mozjpeg: true, chromaSubsampling: '4:4:4' })
  .toFile(targetJpg)

for (const file of [targetWebp, targetJpg]) {
  const out = await sharp(file).metadata()
  const size = fs.statSync(file).size
  console.log(
    `Wrote ${path.relative(root, file)} — ${out.width}x${out.height}${out.hasAlpha ? ' with alpha' : ''}, ${(size / 1024).toFixed(0)} KB`,
  )
}
