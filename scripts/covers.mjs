// Draws the book covers and shrinks the screenshots. Needs Chrome; run again only when the art changes.
import { chromium } from 'playwright-core'
import fs from 'node:fs'

const root = new URL('..', import.meta.url)
const b64 = (path) => fs.readFileSync(new URL(path, root)).toString('base64')
const font = (name, file, extra = '') => `@font-face{font-family:${name};src:url(data:font/${file.endsWith('ttf') ? 'ttf' : 'woff2'};base64,${b64('art/fonts/' + file)});${extra}}`

const chair = (x, y, dashed) => `<path d="M${x} ${y}v104M${x} ${y + 52}h52v52" fill="none" stroke="${dashed ? '#5b807b' : '#00756a'}" stroke-width="${dashed ? 11 : 22}" stroke-linecap="round" stroke-linejoin="round" ${dashed ? 'stroke-dasharray="1 21"' : ''}/>`
const chairs = Array.from({ length: 12 }, (_, i) => chair(82 + (i % 4) * 130, 318 + Math.floor(i / 4) * 152, i === 6)).join('')

const door = (x, y, colour, open) => open
  ? `<rect x="${x}" y="${y}" width="88" height="118" fill="#12321f"/><path d="M${x} ${y}l58 16v118l-58-16z" fill="#1fae55"/><rect x="${x + 42}" y="${y + 66}" width="7" height="20" fill="#fff"/>`
  : `<rect x="${x}" y="${y}" width="88" height="118" fill="${colour}"/><rect x="${x + 68}" y="${y + 54}" width="8" height="22" fill="#fff"/>`
const doorColours = ['#b3262c', '#5c6688', '#c67c0e', '#b3262c', '#5c6688', '#c67c0e', '#b3262c']
const doors = Array.from({ length: 12 }, (_, i) => door(78 + (i % 4) * 118, 318 + Math.floor(i / 4) * 152, doorColours[(i * 3) % 7], i === 7)).join('')

const frame = (x) => `<g transform="translate(${x} 0)"><rect width="300" height="300" fill="#111"/><rect y="42" width="300" height="216" fill="#f3e4c9"/>${Array.from({ length: 6 }, (_, i) => `<rect x="${12 + i * 50}" y="11" width="28" height="19" rx="3" fill="#d9402f"/><rect x="${12 + i * 50}" y="270" width="28" height="19" rx="3" fill="#d9402f"/>`).join('')}<path d="M112 96v108l94-54z" fill="#d9402f"/></g>`

const covers = {
  sepuh: `<body style="background:#d3eae5"><svg viewBox="0 0 600 796">
    <text x="58" y="190" font-family="Segoe UI" font-weight="600" font-size="172" letter-spacing="-6" fill="#12312f">Sepu</text>
    <path d="M462 64v126M462 128h62v62" fill="none" stroke="#00756a" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/>${chairs}</svg>`,
  ketuk: `<style>${font('O', 'overpass.woff2', 'font-weight:100 900')}</style><body style="background:#ffc72c"><svg viewBox="0 0 600 796" font-family="O" font-weight="800">
    <text x="50" y="186" font-size="186" letter-spacing="-5" fill="#171f45">Ketuk</text>
    <path d="M56 262h488v534H56z" fill="#f4a3b5"/><path d="M36 238h528v32H36z" fill="#171f45"/>
    <path d="M92 306h416v78H92z" fill="#171f45"/><text x="300" y="362" font-size="50" fill="#fff" text-anchor="middle">Cafe</text>
    ${Array.from({ length: 8 }, (_, i) => `<path d="M${92 + i * 52} 384h52v48a26 26 0 0 1-52 0z" fill="${i % 2 ? '#fff' : '#c4304a'}"/>`).join('')}
    <path d="M92 492h222v196H92z" fill="#e6f4fa" stroke="#171f45" stroke-width="12"/>
    <g font-size="34"><g transform="rotate(-7 180 548)"><path d="M108 524h150v48H108z" fill="#ffc72c"/><text x="118" y="560" fill="#171f45">SLOT 777</text></g><g transform="rotate(8 230 610)"><path d="M160 588h144v48H160z" fill="#c4304a"/><text x="170" y="624" fill="#fff">BONUS!</text></g><path d="M106 636h92v44h-92z" fill="#1f7a55"/><text x="114" y="669" fill="#fff" font-size="30">JP 88</text></g>
    <path d="M392 478h116v318H392z" fill="#0f1430"/><path d="M392 478l-46 26v292h46z" fill="#c4304a"/><path d="M360 530l20-10v88l-20 8z" fill="#f6d5dc"/><path d="M432 640h36l34 156h-104z" fill="#ffc72c"/><path d="M0 782h600v14H0z" fill="#171f45"/></svg>`,
  talang: `<style>${font('F', 'funnel.woff2', 'font-weight:300 800')}</style><body style="background:#e9eaef"><svg viewBox="0 0 600 796" font-family="F" font-weight="700" fill="#14161f">
    <path d="M0 0h600v64H0z"/><path d="M52 0h92v650a0 0 0 0 0 0 0v0h-4A88 88 0 0 1 52 562z"/>
    <text x="180" y="196" font-size="128" letter-spacing="-5">Talang</text>
    <g stroke="#14161f" stroke-width="8"><path d="M144 262h104v104H144z" fill="#a58be0"/><path d="M144 404h258v104H144z" fill="#ffbf1f"/><path d="M144 546h400v104H144z" fill="#1f7ae0"/></g></svg>`,
  rangkap: `<style>${font('A', 'archivo.woff2', 'font-weight:100 900;font-stretch:62% 125%')}</style><body style="background:#fff"><svg viewBox="0 0 600 796" font-family="A" font-weight="800">
    <path d="M0 290h600v253H0z" fill="#f7bfd0"/><path d="M0 543h600v253H0z" fill="#f9e58c"/><path d="M0 0h600v56H0z" fill="#241d6b"/>
    <path d="M0 290h600M0 543h600" stroke="#241d6b" stroke-width="5" stroke-dasharray="20 14"/>
    ${[[200, '#241d6b'], [446, '#b8708c'], [699, '#b79a37']].map(([y, c]) => `<text x="40" y="${y}" font-size="126" letter-spacing="-5" textLength="430" lengthAdjust="spacingAndGlyphs" fill="${c}">Rangkap</text><path d="M500 ${y - 34}l24 26 42-68" fill="none" stroke="${c}" stroke-width="17"/>`).join('')}</svg>`,
  takar: `<style>${font('J', 'PlusJakartaSans.ttf', 'font-weight:200 800')}</style><body style="background:#2a1812"><svg viewBox="0 0 600 796" font-family="J" font-weight="800">
    <text x="46" y="176" font-size="172" letter-spacing="-9" fill="#fff">Takar</text>
    <clipPath id="g"><path d="M84 262H516L462 740H138z"/></clipPath><g clip-path="url(#g)"><path d="M0 330H600V470H0z" fill="#ecd9c2"/><path d="M0 478H600V500H0z" fill="#9a8a80"/><path d="M0 508H600V540H0z" fill="#8a9a2b"/><path d="M0 548H600V612H0z" fill="#d98a2b"/><path d="M0 620H600V740H0z" fill="#b8430f"/></g>
    <path d="M78 262L132 744H468L522 262" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  myruang: `<style>${font('J', 'PlusJakartaSans.ttf', 'font-weight:200 800')}</style><body style="background:#cdd9ec"><svg viewBox="0 0 600 796" font-family="J" font-weight="800">
    <text x="50" y="130" font-size="128" letter-spacing="-6" fill="#2b3145">My</text><text x="50" y="246" font-size="128" letter-spacing="-6" fill="#b3262c">Ruang</text>
    <path d="M44 284h512v512H44z" fill="#2b3145"/>${[302, 454, 606].map((y) => `<path d="M62 ${y}h476v134H62z" fill="#fff"/>`).join('')}${doors}<path d="M0 772h600v24H0z" fill="#2b3145"/></svg>`,
  samurai: `<style>${font('U', 'Outfit.ttf', 'font-weight:100 900')}</style><body style="background:#d9402f"><svg viewBox="0 0 600 796" font-family="U" font-weight="800">
    <text x="42" y="164" font-size="140" letter-spacing="-6" fill="#111">Samurai</text>
    <defs><clipPath id="a"><path d="M-60 0H430L230 1100H-60z"/></clipPath><clipPath id="b"><path d="M452 0H900V1100H252z"/></clipPath></defs>
    <g clip-path="url(#a)"><g transform="translate(-70 420) rotate(-14)">${[0, 300, 600].map(frame).join('')}</g></g>
    <g clip-path="url(#b)" transform="translate(22 62)"><g transform="translate(-70 420) rotate(-14)">${[0, 300, 600].map(frame).join('')}</g></g>
    <path d="M472 214L330 796h14L486 214z" fill="#fff"/></svg>`,
}

const browser = await chromium.launch({ channel: 'chrome' })
const webp = async (page, png, width, height, quality) => {
  const data = await page.evaluate(async ([src, w, h, q]) => {
    const image = new Image(); image.src = src; await image.decode()
    const canvas = document.createElement('canvas'); canvas.width = w; canvas.height = h
    const context = canvas.getContext('2d'); context.imageSmoothingQuality = 'high'; context.drawImage(image, 0, 0, w, h)
    return canvas.toDataURL('image/webp', q)
  }, [png, width, height, quality])
  return Buffer.from(data.split(',')[1], 'base64')
}
await Promise.all(Object.entries(covers).map(async ([id, html]) => {
  const page = await browser.newPage({ viewport: { width: 600, height: 796 } })
  await page.setContent(html.replace('<body style="', '<body style="margin:0;overflow:hidden;'))
  await page.evaluate(() => document.fonts.ready)
  const shot = 'data:image/png;base64,' + (await page.screenshot()).toString('base64')
  const cover = await webp(page, shot, 600, 796, 0.86)
  const screen = await webp(page, 'data:image/jpeg;base64,' + b64(`art/shots/${id}.jpg`), 960, 600, 0.78)
  fs.writeFileSync(new URL(`public/covers/${id}.webp`, root), cover)
  fs.writeFileSync(new URL(`public/shots/${id}.webp`, root), screen)
  console.log(id, cover.length, screen.length)
}))
const face = await browser.newPage()
const portrait = 'data:image/png;base64,' + b64('art/avatar.png')
const size = await face.evaluate(async (src) => { const image = new Image(); image.src = src; await image.decode(); return image.naturalWidth }, portrait)
fs.writeFileSync(new URL('public/avatar.webp', root), await webp(face, portrait, size, size, 0.88))
console.log('avatar', size)
const sheet = process.argv[2]
if (sheet) {
  const page = await browser.newPage({ viewport: { width: 1230, height: 1080 } })
  await page.setContent(`<body style="margin:0;display:flex;flex-wrap:wrap;gap:10px;background:#fff">${Object.keys(covers).map((id) => `<img width="400" src="data:image/webp;base64,${b64(`public/covers/${id}.webp`)}">`).join('')}`)
  await page.screenshot({ path: sheet })
}
await browser.close()
