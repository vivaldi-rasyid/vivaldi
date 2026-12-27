import { certificates, month } from './certificates.ts'
import { adikara, films, filters, game, projects, tools, type Film, type Lang, type Project } from './projects.ts'
import { address, stories, type Part } from './stories.ts'

const words = {
  id: {
    title: 'vivaldi-rasyid portofolio',
    about: 'Porto Vivaldi Rasyid, mahasiswa S1 Informatika Telkom University. Tujuh aplikasi jadi tujuh buku yang bisa diambil, dilempar, dan dibuka.',
    skip: 'Lewati rak buku', profile: 'Foto Vivaldi: pilih LinkedIn, Instagram, atau email', nav: 'Isi halaman', links: ['Tentang<span> aku</span>', 'Aplikasi', 'Video<span> edit</span>', 'Animasi', 'Game'], language: 'Bahasa',
    head: ['Dari database', 'sampai tombolnya.'], sub: 'Aku membangun aplikasi web. Tiap buku di sini satu proyek: ambil, lempar, atau buka.',
    cta: 'Lihat semua aplikasi', filter: 'Saring buku', shuffle: 'Kocok rak', hints: 'Seret untuk melempar. Klik untuk membuka.',
    view: 'Susunan buku', float: 'Melayang', tidy: 'Rapi', stop: 'Hentikan gerakan', go: 'Jalankan gerakan',
    close: 'Tutup buku', prev: 'Buku sebelumnya', next: 'Buku berikutnya', open: 'Buka buku',
    bio: 'Aku Muhammad Vivaldi Rasyid. <em>Mahasiswa S1 Informatika di Telkom University.</em>',
    facts: [
      ['Kuliah', ['<b>Telkom University</b>, Bandung', 'S1 Informatika, 2024 sampai sekarang', 'IPK 3,87 dari 4,00']],
      ['Sekolah', ['<b>SMAN 25 Bandung</b>, MIPA, 2021 sampai 2024']],
      ['Mengajar', ['<b>Asisten praktikum lab</b> Struktur Data serta Algoritma dan Pemrograman, 2026 sampai sekarang', '<b>Asisten dosen</b> Kalkulus serta Algoritma dan Pemrograman, 2026 sampai sekarang']],
      ['Penghargaan', ['<a href="/certificates/best-capstone.webp" target="_blank" rel="noopener"><b>Best Capstone Project</b></a>, Asah oleh Dicoding bersama Accenture, 2026', '<a href="/certificates/caption.webp" target="_blank" rel="noopener"><b>Juara 2</b></a> lomba Kalkulus dan Fisika, CONTENT HMTI, 2024']],
      ['Pengalaman', [
        '<b>Unicost</b><br>Proyek capstone Asah oleh Dicoding bersama Accenture, <span class="year">2025-2026</span><br><i>Aplikasi perkiraan biaya pengadaan. Tim berlima, aku merancang database dan tampilan fitur produk.</i>',
        '<b>ScholarGo</b><br>Advance Software Engineering Laboratory, Telkom University, <span class="year">2025-2026</span><br><i>Pencari info beasiswa Telkom. Aku membangun back-end dengan Node.js.</i>',
        '<b>HydropoMe</b><br>Mobile Innovation Laboratory, Telkom University, <span class="year">2025-2026</span><br><i>Pemandu hidroponik untuk pemula. Aku membuat tampilannya dengan Flutter.</i>',
        '<b>LansiaTerpadu</b><br>Pengabdian masyarakat Telkom University di Cipamokolan, 2025<br><i>Pendataan lansia. Aku merancang alur aplikasi dan database PostgreSQL.</i>',
      ]],
    ],
    available: 'Terbuka untuk magang, <em>proyek, dan freelance.</em>', certificates: 'Sertifikat',
    share: 'vivaldi-rasyid portofolio. Karakter Vivaldi berhoodie hijau di antara buku-buku proyeknya',
    contents: 'Tujuh aplikasi. <em>Empat bisa langsung dicoba.</em>', visit: 'Buka', code: 'Kode',
    story: 'Cerita di baliknya', behind: 'Di balik', storyTitle: 'Cerita di balik', by: 'oleh Vivaldi Rasyid', nextStory: 'Cerita berikutnya', back: 'Semua aplikasi',
    play: 'Putar trailer', tools: 'Alat yang kupakai', github: 'GitHub Vivaldi Rasyid',
    videos: 'Video edit. <em>Trailer untuk aplikasiku.</em>', look: 'Lihat aplikasinya',
    event: 'Aku juga bisa bikin <em>trailer 3D, lho.</em>',
    films: 'Aku juga bikin <em>animasi 3D.</em>', filmsLead: 'Dua cuplikan dari cerita laron buatanku, dirender di Blender.', clip: 'Putar cuplikan', playGame: 'Mainkan', watch: 'Tonton di YouTube',
    colophon: 'Porto ini dibuat oleh', made: 'Bukunya digambar dengan CSS, sampulnya kugambar dari tampilan tiap proyek.', top: 'Kembali ke rak',
    thrown: ['Lemparan bagus.', 'Selalu pulang lagi.', 'Gravitasi tidak wajib.'], shuffled: 'Rak dikocok.',
  },
  en: {
    title: 'vivaldi-rasyid portfolio',
    about: 'The portfolio of Vivaldi Rasyid, Informatics student at Telkom University. Seven apps as seven books you can pick up, throw and open.',
    skip: 'Skip the books', profile: 'Photo of Vivaldi: choose LinkedIn, Instagram or email', nav: 'On this page', links: ['About<span> me</span>', 'Apps', 'Video<span> edits</span>', 'Animations', 'Game'], language: 'Language',
    head: ['From the database', 'up to the buttons.'], sub: 'I build web apps. Every book here is one project: pick it up, throw it, or open it.',
    cta: 'See all apps', filter: 'Filter the books', shuffle: 'Shuffle the shelf', hints: 'Drag to throw. Click to open.',
    view: 'Arrange the books', float: 'Floating', tidy: 'Tidy', stop: 'Stop the motion', go: 'Start the motion',
    close: 'Close the book', prev: 'Previous book', next: 'Next book', open: 'Open the book',
    bio: 'I am Muhammad Vivaldi Rasyid. <em>I study Informatics at Telkom University.</em>',
    facts: [
      ['University', ['<b>Telkom University</b>, Bandung', 'Bachelor of Informatics, 2024 to present', 'GPA 3.87 out of 4.00']],
      ['School', ['<b>SMAN 25 Bandung</b>, Mathematics and Natural Sciences, 2021 to 2024']],
      ['Teaching', ['<b>Lab practicum assistant</b> for Data Structures and for Algorithms and Programming, 2026 to present', '<b>Teaching assistant</b> for Calculus and for Algorithms and Programming, 2026 to present']],
      ['Awards', ['<a href="/certificates/best-capstone.webp" target="_blank" rel="noopener"><b>Best Capstone Project</b></a>, Asah led by Dicoding with Accenture, 2026', '<a href="/certificates/caption.webp" target="_blank" rel="noopener"><b>2nd place</b></a>, Calculus and Physics Competition, CONTENT HMTI, 2024']],
      ['Experience', [
        '<b>Unicost</b><br>Capstone project at Asah, led by Dicoding with Accenture, <span class="year">2025-2026</span><br><i>Estimates procurement costs. In a team of five, I designed the database and the interface of the product feature.</i>',
        '<b>ScholarGo</b><br>Advance Software Engineering Laboratory, Telkom University, <span class="year">2025-2026</span><br><i>Finds Telkom scholarships. I built the back-end with Node.js.</i>',
        '<b>HydropoMe</b><br>Mobile Innovation Laboratory, Telkom University, <span class="year">2025-2026</span><br><i>Guides beginners in hydroponics. I built the interface with Flutter.</i>',
        '<b>LansiaTerpadu</b><br>Community service of Telkom University in Cipamokolan, 2025<br><i>Keeps records of older residents. I designed the application flow and the PostgreSQL database.</i>',
      ]],
    ],
    available: 'Open to internships, <em>projects and freelance work.</em>', certificates: 'Certificates',
    share: 'vivaldi-rasyid portfolio. Vivaldi as a character in a green hoodie, among the project books',
    contents: 'Seven apps. <em>Four you can try right now.</em>', visit: 'Open', code: 'Code',
    story: 'The story behind it', behind: 'Behind', storyTitle: 'The story behind', by: 'by Vivaldi Rasyid', nextStory: 'Next story', back: 'All apps',
    play: 'Play the trailer', tools: 'Tools I use', github: 'GitHub of Vivaldi Rasyid',
    videos: 'Video edits. <em>Trailers for my apps.</em>', look: 'See the app',
    event: 'I can make <em>3D trailers too.</em>',
    films: 'I also make <em>3D animations.</em>', filmsLead: 'Two clips from my own story about termites, rendered in Blender.', clip: 'Play the clip', playGame: 'Play', watch: 'Watch on YouTube',
    colophon: 'This portfolio is made by', made: 'The books are drawn with CSS. I drew each cover from the project it belongs to.', top: 'Back to the shelf',
    thrown: ['Nice arm.', 'It always comes home.', 'Gravity is optional.'], shuffled: 'Shelf shuffled.',
  },
} satisfies Record<Lang, unknown>

export const site = 'https://vivaldirasyid.vercel.app'
const email = 'vivaldirasyid08@gmail.com'
const out = 'target="_blank" rel="noopener"'
const github = 'https://github.com/vivaldi-rasyid'
const social = [['LinkedIn', 'https://www.linkedin.com/in/mvivaldirasyid/'], ['Instagram', 'https://www.instagram.com/vivaldrasyd']]
const icon = (path: string) => `<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="${path}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square"/></svg>`
const colours = (p: Project) => `style="--cover:${p.cover};--spine:${p.spine};--end:${p.end}"`
const panel = (p: Project) => `style="--panel:${p.panel[0]};--text:${p.panel[1]};--second:${p.panel[2]};--round:${p.panel[3]}"`

/** Every page with its address in both languages. The sitemap is made from this. */
export const pages: Record<Lang, string>[] = [{ id: '/', en: '/en/' }, ...stories.map((s) => ({ id: address('id', s.id), en: address('en', s.id) }))]

/** What search engines and link previews read. The picture is public/share/<picture>-<lang>.jpg. */
const head = (lang: Lang, page: Record<Lang, string>, title: string, about: string, picture: string, alt: string) => `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${about}">
<meta name="theme-color" content="#f3f0e8">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${about}">
<meta property="og:type" content="website">
<meta property="og:url" content="${site}${page[lang]}">
<meta property="og:site_name" content="vivaldi-rasyid">
<meta property="og:locale" content="${lang === 'id' ? 'id_ID' : 'en_US'}">
<meta property="og:image" content="${site}/share/${picture}-${lang}.jpg">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${alt}">
<meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="${site}${page[lang]}">
<link rel="alternate" hreflang="id" href="${site}${page.id}">
<link rel="alternate" hreflang="en" href="${site}${page.en}">
<link rel="icon" href="/icon.svg" type="image/svg+xml">`

const languages = (lang: Lang, page: Record<Lang, string>) => `<div class="pill lang" role="group" aria-label="${words[lang].language}">${(['id', 'en'] as const).map((l) => l === lang ? `<b aria-current="true">${l === 'id' ? 'Indonesia' : 'English'}</b>` : `<a href="${page[l]}" lang="${l}" hreflang="${l}">${l === 'id' ? 'Indonesia' : 'English'}</a>`).join('')}</div>`

/** Closes the main part with how to reach me, then the credit. */
const ending = (lang: Lang, last: string) => `<section id="kontak" class="contact">
  <h2>${words[lang].available}</h2>
  <p><a class="mail" href="mailto:${email}">${email}</a></p>
  <p class="go">${[...social, ['GitHub', github]].map(([name, url]) => `<a href="${url}" ${out}>${name}</a>`).join('')}</p>
</section>
</main>
<footer>
  <p class="by">${words[lang].colophon} <a href="${social[0][1]}" ${out}>vivaldi-rasyid</a></p>
  ${last}
</footer>`

export function render(lang: Lang): string {
  const t = words[lang]
  const cover = (p: Project, extra = 'decoding="async"') => `<img src="/covers/${p.id}.webp" width="600" height="796" alt="" draggable="false" ${extra}>`

  // An app that cannot be tried online leads with its trailer instead.
  const watch = (p: Project, look = '') => `<a class="${look}trail" href="#video-${p.id}">${t.play}<span class="hide"> ${p.name}</span></a>`
  const detail = (p: Project) => `<div class="detail">
      <h3>${p.name}</h3>
      <p class="line">${p.line[lang]}</p>
      <p>${p.body[lang]}</p>${p.aside ? `\n      <p class="aside">${p.aside[lang]}</p>` : ''}
      <p class="tech">${p.tech.join(', ')}</p>
      <p class="go">${p.demo ? `<a class="main" href="${p.demo}" ${out}>${t.visit} ${p.name}</a>` : watch(p, 'main ')}<a href="${p.code}" ${out}>${t.code}<span class="hide"> ${p.name}</span></a>${stories.some((s) => s.id === p.id) ? `<a href="${address(lang, p.id)}">${t.story}<span class="hide">: ${p.name}</span></a>` : ''}${p.trailer && p.demo ? watch(p) : ''}</p>
    </div>`

  // The player's own buttons come back once the big one is pressed, so it also works without JavaScript.
  const player = (src: string, size: string, label: string, name: string, extra = '') => `<div class="player"><video controls ${extra}playsinline preload="none" poster="${src}.webp" ${size} src="${src}.mp4" aria-label="${label}: ${name}"></video><button type="button" hidden>${label}<span class="hide">: ${name}</span></button></div>`
  const trailer = (p: Project) => player(`/trailers/${p.id}`, 'width="1280" height="720"', t.play, p.name)
  const shot = (p: Project) => `<img class="shot" src="/shots/${p.id}.webp" width="960" height="600" alt="${p.shot[lang]}" loading="lazy">`

  const book = (p: Project) => `<a class="book" href="#${p.id}" data-id="${p.id}" data-tilt="${p.tilt}" data-tags="${filters.filter((f) => f.has(p)).map((f) => f.id).join(' ')}" draggable="false" ${colours(p)} aria-label="${t.open} ${p.name}. ${p.line[lang]}"><span class="solid">
      <span class="face spine"><b>${p.name}</b></span><span class="face fore"></span><span class="face head"></span><span class="face foot"></span>
      <span class="face page"><img data-src="/shots/${p.id}.webp" width="960" height="600" alt=""><b>${p.name}</b><i>${p.line[lang]}</i></span>
      <span class="face front"><span class="cv">${cover(p)}<span class="sheen"></span></span><span class="inside"></span></span>
    </span></a>`

  // Every app shows its screen with its own book lying on top. The trailers have their own section.
  const app = (p: Project) => `<article id="${p.id}" class="app panel-${p.id}" ${panel(p)}>
    ${detail(p)}
    <div class="media">${shot(p)}<span class="lying">${cover(p, 'loading="lazy"')}</span></div>
  </article>`

  const edit = (p: Project) => `<article id="video-${p.id}" class="edit">
    ${trailer(p)}
    <h3>${p.name}</h3>
    <p class="go"><a href="#${p.id}">${t.look}<span class="hide">: ${p.name}</span></a></p>
  </article>`

  const film = (f: Film) => `<article class="film">
    ${player(`/shorts/${f.id}`, 'width="480" height="854"', t.clip, f.name[lang])}
    <div><h3>${f.name[lang]}</h3>
    <p>${f.line[lang]}</p>${f.youtube ? `\n    <p class="go"><a href="${f.youtube}" ${out}>${t.watch}</a></p>` : ''}</div>
  </article>`

  const facts = (list: unknown[][]) => `<dl>${list.map(([name, lines]) => `<div><dt>${name}</dt>${(lines as string[]).map((l) => `<dd>${l}</dd>`).join('')}</div>`).join('')}</dl>`

  const line = (hidden: boolean) => `<ul${hidden ? ' aria-hidden="true"' : ''}>${tools.map((tool) => `<li>${tool}</li>`).join('')}</ul>`

  return `<head>
${head(lang, pages[0], t.title, t.about, 'home', t.share)}
<script>document.documentElement.classList.add('js')</script>
<script type="module" src="/src/main.ts"></script>
<link rel="stylesheet" href="/src/style.css">
</head>
<body>
<a class="skip" href="#tentang">${t.skip}</a>
<header>
  <div class="pill name">
    <details><summary aria-label="${t.profile}"><img src="/photo.webp" width="132" height="132" alt=""></summary><p>${social.map(([name, url]) => `<a href="${url}" ${out}>${name}</a>`).join('')}<a href="mailto:${email}">Email</a></p></details>
    <a href="#atas">Vivaldi Rasyid</a>
  </div>
  <nav class="pill" aria-label="${t.nav}">${['tentang', 'isi', 'video', 'animasi', 'game'].map((id, i) => `<a href="#${id}">${t.links[i]}</a>`).join('')}</nav>
  ${languages(lang, pages[0])}
</header>
<main>
<section id="atas" class="hero">
  <div class="copy">
    <h1><span>${t.head[0]} <button type="button" id="mini" aria-label="${t.shuffle}"><img src="/covers/${projects[0].id}.webp" width="600" height="796" alt=""></button></span> <span>${t.head[1]}</span></h1>
    <p class="sub">${t.sub}</p>
    <a class="cta" href="#isi">${t.cta}</a>
    <div class="chips" role="group" aria-label="${t.filter}">${filters.map((f) => `<button type="button" data-filter="${f.id}" aria-pressed="${f.id === 'all'}">${f.label[lang]} <span>${projects.filter(f.has).length}</span></button>`).join('')}</div>
  </div>
  <div id="stage">${projects.map(book).join('\n    ')}</div>
  <p class="hints pill">${t.hints}</p>
  <div class="controls">
    <button type="button" id="motion" class="pill" data-stop="${t.stop}" data-go="${t.go}" aria-label="${t.stop}">${icon('M7 5v10M13 5v10')}</button>
    <div class="pill switch" role="group" aria-label="${t.view}"><button type="button" data-view="float" aria-pressed="true">${t.float}</button><button type="button" data-view="tidy" aria-pressed="false">${t.tidy}</button></div>
  </div>
  <div id="tip" aria-hidden="true"></div>
  <p id="toast" role="status" data-thrown="${t.thrown.join('|')}" data-shuffled="${t.shuffled}"></p>
  <div id="reader" role="dialog" aria-modal="true" aria-label="${t.open}" hidden>
    <div class="panel" tabindex="-1"></div>
    <div class="turn"><button type="button" id="prev" aria-label="${t.prev}">${icon('M12.5 4l-6 6 6 6')}</button><button type="button" id="next" aria-label="${t.next}">${icon('M7.5 4l6 6-6 6')}</button></div>
    <button type="button" id="close" aria-label="${t.close}">${icon('M5 5l10 10M15 5L5 15')}</button>
  </div>
</section>

<section class="band" aria-label="${t.tools}"><div>${line(false)}${line(true)}</div></section>

<section id="tentang" class="about">
  <h2>${t.bio}</h2>
  <div class="study">
    ${facts(t.facts.slice(0, 2))}
    <a class="me" href="${github}" ${out} aria-label="${t.github}"><img src="/avatar.png" width="268" height="438" alt="" loading="lazy"><span>GitHub</span></a>
  </div>
  <div class="rest">
    ${facts(t.facts.slice(2))}
  </div>
  <div class="proof">
    <h3>${t.certificates}</h3>
    ${certificates.map(({ issuer, list }) => `<div><h4>${issuer}</h4><ul>${list.map((c) => `<li>${c.link ? `<a href="${c.link}" ${out}>${c.name[lang]}</a>` : `<span>${c.name[lang]}</span>`}<time datetime="${c.when}">${month(c.when, lang)}</time></li>`).join('')}</ul></div>`).join('\n    ')}
  </div>
</section>

<section id="isi" class="apps">
  <h2>${t.contents}</h2>
  ${projects.map(app).join('\n  ')}
</section>

<section id="video" class="edits">
  <h2>${t.videos}</h2>
  ${projects.filter((p) => p.trailer).map(edit).join('\n  ')}
  <article id="adikara" class="event">
    <div><h3>${t.event}</h3><p>${adikara.body[lang]}</p><p>${adikara.credit[lang]}</p><p class="tech">${adikara.tech.join(', ')}</p></div>
    ${player(`/trailers/${adikara.id}`, 'width="1280" height="720"', t.play, adikara.name)}
  </article>
</section>

<section id="animasi" class="films">
  <div class="lead"><h2>${t.films}</h2><p>${t.filmsLead}</p></div>
  ${films.map(film).join('\n  ')}
</section>

<section id="game" class="game">
  <div class="detail">
    <h2>${game.name}</h2>
    <p class="line">${game.line[lang]}</p>
    <p>${game.body[lang]}</p>
    <p class="tech">${game.tech.join(', ')}</p>
    <p class="go"><a class="main" href="${game.demo}" ${out}>${t.playGame} ${game.name}</a></p>
  </div>
  ${player(`/trailers/${game.id}`, 'width="1280" height="720"', t.play, game.name)}
</section>
${ending(lang, `<p>${t.made}</p>
  <p class="go"><a href="#atas">${t.top}</a></p>`)}
</body>`
}

/** The page about how one app works inside. Plain HTML, without a script. */
export function renderStory(lang: Lang, id: string): string {
  const t = words[lang]
  const at = stories.findIndex((s) => s.id === id)
  const story = stories[at], next = stories[(at + 1) % stories.length]
  const find = (id: string) => projects.find((p) => p.id === id)!
  const p = find(id), home = pages[0][lang]

  const sheet = ({ name, rows }: NonNullable<Part['sheet']>) => `<table><caption>${name[lang]}</caption><tbody>${rows.map(([a, b]) => `<tr><th scope="row">${a[lang]}</th><td>${b[lang]}</td></tr>`).join('')}</tbody></table>`
  const picture = ({ file, width, height, alt }: NonNullable<Part['picture']>) => `<img src="/stories/${file}.webp" width="${width}" height="${height}" alt="${alt[lang]}" loading="lazy">`
  const part = (one: Part) => `<section class="part">
    <h2>${one.head[lang]}</h2>
    <div>${one.text.map((line) => `<p>${line[lang]}</p>`).join('')}${one.sheet ? sheet(one.sheet) : ''}${one.picture ? picture(one.picture) : ''}</div>
  </section>`

  return `<head>
${head(lang, pages[at + 1], `${t.storyTitle} ${p.name}, ${t.by}`, story.lead[lang], id, `${t.storyTitle} ${p.name}, ${t.by}`)}
<link rel="stylesheet" href="/src/style.css">
</head>
<body class="story" ${panel(p)}>
<header>
  <div class="pill name"><a href="${home}">Vivaldi Rasyid</a></div>
  ${languages(lang, pages[at + 1])}
</header>
<main>
<div class="app opening">
  <div class="detail">
    <h1>${t.behind} <b>${p.name}</b></h1>
    <p class="line">${story.lead[lang]}</p>
    <p class="tech">${p.tech.join(', ')}</p>
  </div>
  <img src="/covers/${id}.webp" width="600" height="796" alt="" fetchpriority="high">
</div>
<article>
  ${story.parts.map(part).join('\n  ')}
  <p class="go">${p.demo ? `<a class="main" href="${p.demo}" ${out}>${t.visit} ${p.name}</a>` : ''}<a href="${p.code}" ${out}>${t.code}<span class="hide"> ${p.name}</span></a><a href="${address(lang, next.id)}">${t.nextStory}: ${find(next.id).name}</a><a href="${home}#isi">${t.back}</a></p>
</article>
${ending(lang, '')}
</body>`
}
