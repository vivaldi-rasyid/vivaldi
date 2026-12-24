import { clear, lanes, ring, spring, type Box, type Pose } from './orbit.ts'

const $ = <T extends HTMLElement = HTMLElement>(query: string, from: ParentNode = document) => from.querySelector<T>(query)!
const all = <T extends HTMLElement = HTMLElement>(query: string) => [...document.querySelectorAll<T>(query)]

const RATIO = 796 / 600
const root = document.documentElement
const hero = $('#atas'), stage = $('#stage'), copy = $('.copy'), title = $('h1'), chips = $('.chips')
const reader = $('#reader'), panel = $('.panel'), tip = $('#tip'), toast = $('#toast'), motion = $('#motion'), mini = $('#mini')
const calm = matchMedia('(prefers-reduced-motion: reduce)')

const rest = (): Pose => ({ x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, s: 1, o: 0, open: 0 })
const books = all<HTMLAnchorElement>('.book').map((el, i) => {
  const shade = document.createElement('span')
  shade.className = 'shade'
  el.prepend(shade)
  return {
    el, shade, solid: $('.solid', el), front: $('.front', el), sheen: $('.sheen', el), swung: -1, id: el.dataset.id!, tags: el.dataset.tags!.split(' '),
    tilt: Number(el.dataset.tilt), seed: Math.sin(i * 91.7) * 0.5 + 0.5, order: i,
    pose: rest(), speed: rest(), goal: rest(), on: true,
  }
})
type Book = (typeof books)[number]

let W = 0, H = 0, base = 0, size = 0, phone = false
let box: Box = { x: 0, y: 0, w: 0, h: 0 }
let shelf = { top: 0, bottom: 0 }
let path = ring(0, 0, 1, 1)
let clock = 0, turn = 0, push = 0, drift = 1, mx = 0.5, my = 0.5
let paused = calm.matches, tidy = false, filter = 'all'
let hover: Book | null = null, held: Book | null = null, read: Book | null = null, readAt = 0
let seen = true, frame = 0, last = 0
const born = calm.matches ? -10 : 0

const height = () => size * RATIO
const mid = (low: number, value: number, high: number) => Math.min(high, Math.max(low, value))

function measure() {
  W = hero.clientWidth; H = hero.clientHeight
  phone = W < 760
  base = Math.round(phone ? Math.min(W * 0.4, (H * 0.34) / RATIO) : Math.min((H * 0.64) / RATIO, W * 0.225))
  size = Math.min(phone ? Math.min(W * 0.34, 160) : mid(120, W * 0.158, 270), (H * 0.37) / RATIO)
  stage.style.setProperty('--w', `${base}px`)
  // The text block is centred on this point by the stylesheet.
  box = { x: W / 2, y: copy.offsetTop, w: copy.offsetWidth / 2, h: copy.offsetHeight / 2 }
  path = ring(W / 2, H * 0.52, W * 0.4, H * 0.42)
  // Tidy view: the headline shrinks to the top, the filters follow it, and the books get the rest.
  const top = phone ? 120 : 78, line = title.offsetHeight * 0.55 + 14
  copy.style.setProperty('--up', `${top - (box.y - box.h)}px`)
  copy.style.setProperty('--chips', `${line - chips.offsetTop}px`)
  shelf = { top: top + line + chips.offsetHeight + 18, bottom: H - 76 }
  reader.style.setProperty('--sheet', `${84 + base * RATIO + 18}px`)
  wake()
}

/** Picks the columns that let the books be as large as possible, and the fewest of those so the last row is full. */
function arrange(count: number) {
  const room = shelf.bottom - shelf.top
  const options = [1, 2, 3, 4, 5, 6].filter((c) => c <= Math.max(1, count)).map((columns) => {
    const rows = Math.max(1, Math.ceil(count / columns)), wide = Math.min((W - 28) / columns, 290)
    return { columns, rows, wide, fit: Math.min((wide * 0.84) / size, ((room / rows) * 0.86) / height(), 1.25) }
  })
  return options.reduce((best, option) => (option.fit > best.fit ? option : best))
}

function setGoals() {
  const list = books.filter((b) => b.on).sort((a, b) => a.order - b.order)
  const live = calm.matches ? 0 : 1
  const plan = arrange(list.length)
  books.forEach((book) => {
    const g = book.goal
    const k = list.indexOf(book)
    const dx = (mx - 0.5) * live, dy = (my - 0.5) * live
    Object.assign(g, { z: 0, rx: dy * -14, ry: dx * 20, rz: book.tilt, s: size / base, o: 1, open: 0 })

    if (clock < born + 0.2 + book.order * 0.08) {
      Object.assign(g, { x: W / 2, y: H / 2, s: (size / base) * 0.15, o: 0 })
      Object.assign(book.pose, g)
      return
    }
    if (!book.on) {
      Object.assign(g, { x: W * (0.12 + book.seed * 0.76), y: H + height() * 1.3, rz: book.tilt * 4, o: 0 })
      return
    }

    if (tidy) {
      const { columns, rows, wide, fit } = plan
      const tall = height() * fit * 1.14
      const inRow = Math.floor(k / columns) === rows - 1 ? list.length - columns * (rows - 1) : columns
      g.x = W / 2 + ((k % columns) - (inRow - 1) / 2) * wide + dx * -14
      g.y = (shelf.top + shelf.bottom) / 2 + (Math.floor(k / columns) - (rows - 1) / 2) * tall + dy * -10
      g.s *= fit
      g.rz = 0
    } else {
      const at = turn + k / list.length
      if (phone) [g.x, g.y] = lanes(at, W, size, box.y - box.h - height() * 0.56, box.y + box.h + height() * 0.56)
      else {
        const [x, y] = path.at(at)
        // A leaning book takes more room than an upright one, and it sways a little.
        const lean = (Math.abs(book.tilt) * Math.PI) / 180, cos = Math.cos(lean), sin = Math.sin(lean)
        ;[g.x, g.y] = clear(x, y, (size * cos + height() * sin) / 2 + 16, (height() * cos + size * sin) / 2 + 16, box)
      }
      const depth = 0.6 + book.seed * 0.8
      g.x += dx * -36 * depth
      g.y += dy * -24 * depth
      if (!paused) { g.y += Math.sin(clock * 0.7 + book.order * 1.7) * 5; g.rz += Math.sin(clock * 0.5 + book.order) * 1.6 }
      g.ry += ((W / 2 - g.x) / W) * 34
    }

    if (read) {
      if (book === read) {
        const wide = phone ? W / 2 : W * 0.285
        Object.assign(g, { x: wide + base / 2, y: phone ? 84 + (base * RATIO) / 2 : H / 2, z: 60, rx: dy * -6, ry: dx * 8, rz: 0, s: 1, open: clock - readAt > (calm.matches ? 0 : 0.42) ? 0.93 : 0 })
      } else {
        // The others rush past the reader, as if walking up to the shelf.
        const angle = Math.atan2(g.y - H / 2, g.x - W / 2)
        Object.assign(g, { x: W / 2 + Math.cos(angle) * W * 0.95, y: H / 2 + Math.sin(angle) * H * 1.1, s: g.s * 2, o: 0 })
      }
    } else if (book === held) {
      g.z = 140; g.s *= 1.08
      g.rz = book.tilt * 0.4 + mid(-24, book.speed.x * 0.02, 24)
      g.ry = mid(-40, book.speed.x * 0.03, 40); g.rx = mid(-40, book.speed.y * -0.03, 40)
    } else if (book === hover) {
      g.z = 90; g.s *= 1.1; g.rz *= 0.4; g.open = 0.09
      g.x = mid(size * 0.6, g.x, W - size * 0.6); g.y = mid(height() * 0.6, g.y, H - height() * 0.6)
    }
  })
}

function paint(book: Book) {
  const { x, y, z, rx, ry, rz, s, o, open } = book.pose
  const st = book.el.style
  st.transform = `translate(${x - base / 2}px, ${y - (base * RATIO) / 2}px) rotate(${rz}deg) scale(${Math.max(0.01, s * (1 + z / 1900))})`
  st.opacity = String(mid(0, o, 1))
  st.visibility = o < 0.02 ? 'hidden' : 'visible'
  st.zIndex = String(book === read ? 900 : 100 + Math.round(z))
  book.solid.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`
  // Set on the parts themselves: a custom property on the book would restyle everything inside it each frame.
  const swing = Math.round(Math.max(0, open) * 1000) / 1000
  if (swing !== book.swung) {
    book.swung = swing
    book.front.style.transform = `translateZ(calc(var(--d) / 2)) rotateY(${swing * -158}deg)`
    book.el.classList.toggle('ajar', swing > 0.004)
  }
  book.sheen.style.transform = `translateX(${mid(-60, ry * 2.4 - rx, 60)}%)`
  book.shade.style.transform = `translate(${4 + z * 0.12}px, ${14 + z * 0.3}px) scale(${1 - z * 0.0006})`
  book.shade.style.opacity = String(mid(0.12, 0.5 - z * 0.0018, 0.5))
}

// On a slow computer the drifting stops by itself. Books can still be thrown and opened.
let pace = 12, look = performance.now() + 1500
function watchPace(gap: number, now: number) {
  if (gap > 900 || now < look) return
  pace += (gap - pace) * 0.05
  if (pace < 30) return
  if (root.classList.contains('light')) setPaused(true)
  else { root.classList.add('light'); look = now + 700; pace = 12 }
}

function tick(now: number) {
  frame = 0
  if (!paused) watchPace(now - last, now)
  const seconds = Math.min(0.033, (now - last) / 1000 || 0.016)
  last = now
  clock += seconds
  const halt = held || hover || read || tidy
  drift += ((halt ? 0 : 1) - drift) * 0.08
  if (!paused) turn += seconds * 0.0075 * drift
  turn += push * seconds
  push *= 0.94
  setGoals()
  let moving = !paused || Math.abs(push) > 0.0005 || clock < born + 1.2 || (!!read && clock - readAt < 0.8)
  for (const book of books) {
    if (book === held) {
      const { x, y } = book.pose
      const kept = { x: book.speed.x, y: book.speed.y }
      spring(book.pose, book.speed, book.goal, seconds)
      Object.assign(book.pose, { x, y }); Object.assign(book.speed, kept)
      moving = true
    } else if (calm.matches) Object.assign(book.pose, book.goal), Object.assign(book.speed, { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, s: 0, o: 0, open: 0 })
    else if (!spring(book.pose, book.speed, book.goal, seconds)) moving = true
    paint(book)
  }
  if (moving) wake()
}
function wake() {
  if (!frame && seen && !document.hidden) frame = requestAnimationFrame(tick)
}

// The page text for a book is also what the open book shows, so it exists only once.
function fill(book: Book) {
  const detail = $(`#${book.id} .detail`).cloneNode(true) as HTMLElement
  const heading = document.createElement('h2')
  heading.textContent = $('h3', detail).textContent
  $('h3', detail).replaceWith(heading)
  panel.replaceChildren(detail)
  const trailer = document.querySelector<HTMLVideoElement>(`#video-${book.id} video`)
  if (trailer) {
    const button = document.createElement('button')
    button.type = 'button'
    button.className = $('.trail', detail).className
    button.innerHTML = $('.trail', detail).innerHTML
    button.onclick = () => {
      const video = trailer.cloneNode() as HTMLVideoElement
      video.controls = true
      button.remove()
      panel.prepend(video)
      panel.scrollTop = 0
      video.focus()
      video.play().catch(() => {})
    }
    $('.trail', detail).replaceWith(button)
  }
  panel.scrollTop = 0
  reader.setAttribute('aria-label', heading.textContent!)
  picture(book)
}
function picture(book: Book) {
  const img = $<HTMLImageElement>('.page img', book.el)
  if (!img.src) img.src = img.dataset.src!
}

const outside = () => [...document.body.children].flatMap((el) => (el.tagName === 'MAIN' ? [...el.children].flatMap((s) => (s === hero ? [...hero.children].filter((c) => c !== reader && c !== toast) : [s])) : [el])) as HTMLElement[]

function open(book: Book, step = false) {
  read = book; readAt = clock; hover = null
  hideTip()
  fill(book)
  if (step) history.replaceState({ book: book.id }, '', `#${book.id}`)
  else {
    history.pushState({ book: book.id }, '', `#${book.id}`)
    scrollTo({ top: 0, behavior: 'instant' })
    reader.hidden = false
    outside().forEach((el) => { el.inert = true })
    root.classList.add('reading')
    panel.focus({ preventScroll: true })
  }
  wake()
}
function shut() {
  const book = read
  if (!book) return
  read = null
  root.classList.remove('reading')
  reader.hidden = true
  outside().forEach((el) => { el.inert = false })
  book.el.focus({ preventScroll: true })
  hover = book.el.matches(':focus-visible') ? book : null
  wake()
}
const leave = () => { if (history.state?.book) history.back(); else shut() }
function step(by: number) {
  const list = books.filter((b) => b.on)
  open(list[(list.indexOf(read!) + by + list.length) % list.length], true)
}

let toastTimer = 0
function say(text: string) {
  toast.textContent = text
  toast.classList.add('show')
  clearTimeout(toastTimer)
  toastTimer = window.setTimeout(() => toast.classList.remove('show'), 1600)
}
function showTip(book: Book, x: number, y: number) {
  tip.textContent = $('h3', $(`#${book.id}`)).textContent
  tip.style.transform = `translate(${mid(60, x, W - 60)}px, ${mid(60, y, H - 30)}px) translate(-50%, 22px)`
  tip.classList.add('show')
}
const hideTip = () => tip.classList.remove('show')

// Picking up, throwing and opening
let from = { x: 0, y: 0, px: 0, py: 0, t: 0 }, dragged = false, spin: number | null = null
const point = (e: PointerEvent) => { const r = hero.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top } }
let pressed: Book | null = null

hero.addEventListener('pointerdown', (e) => {
  if (e.button || read) return
  const target = e.target as Element
  const p = point(e)
  dragged = false
  pressed = books.find((b) => b.el.contains(target)) ?? null
  if (pressed) from = { x: p.x, y: p.y, px: pressed.pose.x - p.x, py: pressed.pose.y - p.y, t: performance.now() }
  else if (!target.closest('a, button')) spin = p.x
})
addEventListener('pointermove', (e) => {
  if (!seen) return
  const p = point(e)
  if (e.pointerType === 'mouse') { mx = mid(0, p.x / W, 1); my = mid(0, p.y / H, 1); wake() }
  if (pressed) {
    if (!held && Math.hypot(e.clientX - hero.getBoundingClientRect().left - from.x, p.y - from.y) > 6) {
      held = pressed; dragged = true; hideTip()
      held.el.setPointerCapture(e.pointerId)
      root.classList.add('dragging')
    }
    if (held) {
      const now = performance.now(), gap = Math.max(8, now - from.t) / 1000
      const x = p.x + from.px, y = p.y + from.py
      held.speed.x = held.speed.x * 0.6 + ((x - held.pose.x) / gap) * 0.4
      held.speed.y = held.speed.y * 0.6 + ((y - held.pose.y) / gap) * 0.4
      held.pose.x = x; held.pose.y = y
      from.t = now
      wake()
    }
  } else if (spin !== null) {
    push = mid(-0.5, push + ((p.x - spin) / W) * 0.6, 0.5)
    spin = p.x
    wake()
  } else if (hover && e.pointerType === 'mouse' && !read) showTip(hover, p.x, p.y)
})
function release() {
  if (held) {
    if (performance.now() - from.t > 90) held.speed.x = held.speed.y = 0
    held.speed.x = mid(-4200, held.speed.x, 4200); held.speed.y = mid(-4200, held.speed.y, 4200)
    if (Math.hypot(held.speed.x, held.speed.y) > 900) { const lines = toast.dataset.thrown!.split('|'); say(lines[Math.floor(clock) % lines.length]) }
    root.classList.remove('dragging')
  }
  held = pressed = null; spin = null
  wake()
}
addEventListener('pointerup', release)
addEventListener('pointercancel', release)
hero.addEventListener('click', (e) => {
  const target = e.target as Element
  if (read) { if (!reader.contains(target)) leave(); return }
  const book = books.find((b) => b.el.contains(target))
  if (!book || e.ctrlKey || e.metaKey || e.shiftKey) return
  e.preventDefault()
  if (!dragged) open(book)
})

for (const book of books) {
  book.el.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' && !held && !read) { hover = book; picture(book); wake() } })
  book.el.addEventListener('pointerleave', () => { if (hover === book) { hover = null; hideTip(); wake() } })
  book.el.addEventListener('focus', () => {
    if (!book.el.matches(':focus-visible')) return
    hover = book; picture(book)
    if (scrollY > H * 0.4) scrollTo({ top: 0, behavior: 'instant' })
    wake()
  })
  book.el.addEventListener('blur', () => { if (hover === book) hover = null; wake() })
}

$('#close').onclick = leave
$('#prev').onclick = () => step(-1)
$('#next').onclick = () => step(1)
addEventListener('popstate', () => { if (read && !history.state?.book) shut() })
addEventListener('keydown', (e) => {
  if (!read) return
  if (e.key === 'Escape') leave()
  if ((e.target as Element).closest('video')) return
  if (e.key === 'ArrowRight') step(1)
  if (e.key === 'ArrowLeft') step(-1)
})

// Controls
const kick = (force: number) => books.forEach((b) => { b.speed.rz += (b.seed - 0.5) * force; b.speed.s += 0.8 })
for (const button of all<HTMLButtonElement>('[data-view]')) {
  button.onclick = () => {
    tidy = button.dataset.view === 'tidy'
    all('[data-view]').forEach((b) => b.setAttribute('aria-pressed', String(b === button)))
    root.classList.toggle('tidy', tidy)
    $('.cta').inert = tidy
    kick(500); wake()
  }
}
for (const button of all<HTMLButtonElement>('[data-filter]')) {
  button.onclick = () => {
    filter = button.dataset.filter!
    all('[data-filter]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === filter)))
    books.forEach((b) => { b.on = b.tags.includes(filter); b.el.inert = !b.on })
    kick(300); wake()
  }
}
function setPaused(value: boolean) {
  paused = value
  root.classList.toggle('still', value)
  motion.setAttribute('aria-label', value ? motion.dataset.go! : motion.dataset.stop!)
  $('path', motion).setAttribute('d', value ? 'M7 4.5l8 5.5-8 5.5z' : 'M7 5v10M13 5v10')
  wake()
}
motion.onclick = () => setPaused(!paused)

let shown = 0
function flip() {
  const img = $<HTMLImageElement>('img', mini)
  shown = (shown + 1) % books.length
  const src = `/covers/${books[shown].id}.webp`
  if (calm.matches) { img.src = src; return }
  img.animate([{ transform: 'rotateY(0)' }, { transform: 'rotateY(90deg)' }], { duration: 170, easing: 'ease-in' }).onfinish = () => {
    img.src = src
    img.animate([{ transform: 'rotateY(-90deg)' }, { transform: 'rotateY(0)' }], { duration: 260, easing: 'ease-out' })
  }
}
setInterval(() => { if (!paused && seen && !document.hidden && !read) flip() }, 2600)
mini.onclick = () => {
  // Every book must end up somewhere else, or it looks as if the button missed one.
  let order: number[]
  do order = books.map((b) => [Math.random(), b.order]).sort((a, b) => a[0] - b[0]).map(([, place]) => place)
  while (order.some((place, i) => place === books[i].order))
  books.forEach((b, i) => { b.order = order[i]; b.tilt = (b.seed > 0.5 ? 1 : -1) * (6 + Math.random() * 12); b.speed.z += 700 })
  kick(900); flip(); say(toast.dataset.shuffled!); wake()
}

for (const player of all('.player')) {
  const video = $<HTMLVideoElement>('video', player), button = $<HTMLButtonElement>('button', player)
  video.controls = false
  button.hidden = false
  button.onclick = () => {
    button.remove()
    video.controls = true
    video.focus({ preventScroll: true })
    video.play().catch(() => {})
  }
}

// The choice under the photo closes like a menu.
const profile = $<HTMLDetailsElement>('.name details')
addEventListener('pointerdown', (e) => { if (!profile.contains(e.target as Node)) profile.open = false })
profile.addEventListener('focusout', (e) => { if (e.relatedTarget && !profile.contains(e.relatedTarget as Node)) profile.open = false })
profile.addEventListener('keydown', (e) => { if (e.key === 'Escape' && profile.open) { profile.open = false; $('summary', profile).focus() } })
profile.addEventListener('click', (e) => { if ((e.target as Element).closest('a')) profile.open = false })

// One video at a time, so two soundtracks never run together.
document.addEventListener('play', (e) => all<HTMLVideoElement>('video').forEach((v) => { if (v !== e.target) v.pause() }), true)

// "Play the trailer" on an app panel: the link goes to the trailer, and this starts it.
for (const link of all<HTMLAnchorElement>('.app .trail')) link.addEventListener('click', () => {
  const player = $(link.hash), button = player.querySelector<HTMLButtonElement>('.player button')
  if (button) button.click()
  else $<HTMLVideoElement>('video', player).play().catch(() => {})
})

let lastScroll = scrollY
addEventListener('scroll', () => {
  if (seen && !calm.matches && !paused && !read) push = mid(-0.4, push + (scrollY - lastScroll) * 0.00035, 0.4)
  lastScroll = scrollY
  wake()
}, { passive: true })
new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; wake() }).observe(hero)
document.addEventListener('visibilitychange', () => { last = performance.now(); wake() })
calm.addEventListener('change', () => setPaused(calm.matches))
new ResizeObserver(measure).observe(hero)
document.fonts.ready.then(measure)

setPaused(paused)
measure()
root.classList.add('ready')
