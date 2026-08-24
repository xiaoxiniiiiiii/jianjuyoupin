import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'
const groups = [
  ['furniture', ['sofa','bed','wardrobe','dining-table','coffee-table','tv-cabinet','dresser','sideboard','bookcase','desk','lounge-chair','dining-chair']],
  ['soft', ['curtain','rug','throw-pillow','wall-art','plant','sheer-curtain','tapestry','cushion','floor-cushion','artificial-flower','screen','wallpaper']],
  ['essentials', ['bedding','storage-box','floor-mat','duvet','pillow','fitted-sheet','bath-towel','bathrobe','laundry-basket','storage-basket','hanger','tissue-box']],
  ['accessories', ['scented-candle','table-lamp','towel-rack','kitchen-rack']]
]
await mkdir('public/images', { recursive: true })
for (const [sheet, names] of groups) {
  const meta = await sharp(`public/source-sheets/${sheet}.png`).metadata()
  const cols = names.length === 4 ? 2 : 4
  const rows = Math.ceil(names.length / cols)
  const w = Math.floor(meta.width / cols), h = Math.floor(meta.height / rows)
  for (let i = 0; i < names.length; i++) {
    await sharp(`public/source-sheets/${sheet}.png`).extract({ left: (i % cols) * w, top: Math.floor(i / cols) * h, width: w, height: h }).resize(720, 720, { fit: 'cover' }).webp({ quality: 84 }).toFile(`public/images/${names[i]}.webp`)
  }
}
console.log('Created 40 unique local WebP product assets.')
