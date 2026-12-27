export type Lang = 'id' | 'en'
export type Text = Record<Lang, string>

export interface Project {
  id: string
  name: string
  /** Cover, spine and endpaper colours, taken from the project itself. */
  cover: string
  spine: string
  end: string
  /** Its panel further down the page: background, text, second heading colour, round shape. */
  panel: [string, string, string, string]
  /** How far the book leans while it floats, in degrees. */
  tilt: number
  line: Text
  body: Text
  aside?: Text
  tech: string[]
  demo?: string
  code: string
  /** Has public/trailers/<id>.mp4 and .webp. */
  trailer?: true
  shot: Text
}

const code = (repo: string) => `https://github.com/vivaldi-rasyid/${repo}`

/** Add a project here and it gets a book and a chapter. */
export const projects: Project[] = [
  {
    id: 'sepuh', name: 'Sepuh', cover: '#d3eae5', spine: '#00756a', end: '#9fd0c6', panel: ['#00685e', '#ffffff', '#b9ebe0', '#ffc72c'], tilt: -13,
    line: { id: 'Mencatat pemeriksaan bulanan lansia di satu lingkungan.', en: 'Keeps the monthly health checks of older people in one neighbourhood.' },
    body: {
      id: 'Kader bisa mencatat walau tidak ada sinyal, dan lansia bisa mengisi halamannya sendiri. Database yang menentukan siapa boleh melihat catatan siapa, dan setiap kali petugas membukanya, itu ikut tercatat.',
      en: 'Volunteers can write down a check without signal, and older people can fill in their own page. The database itself decides who may see whose record, and it writes down every time staff open one.',
    },
    aside: {
      id: 'Idenya dari abdimas di Cipamokolan, Bandung. Ini bukan situs resmi, dan semua orang di dalamnya karangan.',
      en: 'The idea comes from community service I did in Cipamokolan, Bandung. It is not an official site, and everybody in it is made up.',
    },
    tech: ['Vue', 'TypeScript', 'Python', 'FastAPI', 'PostgreSQL'],
    demo: 'https://sepuhporto.vercel.app', code: code('sepuh'),
    shot: { id: 'Tampilan Sepuh', en: 'Sepuh on screen' },
  },
  {
    id: 'ketuk', name: 'Ketuk', trailer: true, cover: '#ffc72c', spine: '#171f45', end: '#c4304a', panel: ['#171f45', '#ffffff', '#ffc72c', '#c4304a'], tilt: 11,
    line: { id: 'Memeriksa situs usaha lokal dan menunjukkan mana yang rusak, lengkap dengan buktinya.', en: 'Checks the websites of local businesses and shows which ones are broken, with proof.' },
    body: {
      id: 'Satu tim lalu bisa mengambil pekerjaannya dan menyelesaikan perbaikannya bersama. Membuka data satu usaha butuh satu token, dan tokennya dipakai bersama.',
      en: 'A team can then win the job and deliver the repair together. Opening the details of one business costs one token, and the team shares its tokens.',
    },
    tech: ['Next.js', 'TypeScript', 'libSQL'],
    demo: 'https://ketukporto.vercel.app', code: code('ketuk'),
    shot: { id: 'Tampilan Ketuk', en: 'Ketuk on screen' },
  },
  {
    id: 'talang', name: 'Talang', cover: '#e9eaef', spine: '#14161f', end: '#ffbf1f', panel: ['#ffbf1f', '#14161f', '#14161f', '#a58be0'], tilt: -9,
    line: { id: 'Mengurus tagihan dan gaji untuk usaha tukang, misalnya pipa air atau listrik.', en: 'Does invoices and wages for small trade businesses, like plumbers or electricians.' },
    body: {
      id: 'Setiap pembayaran pelanggan langsung dipisah: pajak, gaji tukang, dan sisanya untuk usaha. Pemilik usaha menentukan persennya. Semuanya dicatat dengan pembukuan berpasangan.',
      en: 'Every payment is split as it lands: tax, wages, and the rest for the business. The owner sets the percentages. All of it is kept on a double-entry ledger.',
    },
    tech: ['MongoDB', 'Express', 'React', 'Node.js', 'TypeScript', 'Docker'],
    demo: 'https://talangporto.vercel.app', code: code('talang'),
    shot: { id: 'Tampilan Talang', en: 'Talang on screen' },
  },
  {
    id: 'rangkap', name: 'Rangkap', cover: '#ffffff', spine: '#241d6b', end: '#f7bfd0', panel: ['#f7bfd0', '#241d6b', '#241d6b', '#f9e588'], tilt: 14,
    line: { id: 'Mengurus pekerjaan rumah, uang, dan tagihan bersama dalam satu buku nota.', en: 'Does the chores, the money and the shared bills of a home on one pad.' },
    body: {
      id: 'Tulis pekerjaannya sekali. Begitu selesai, biayanya dan siapa berutang ke siapa ikut terisi.',
      en: 'You write a job once. When it is done, what it cost and who owes whom are filled in too.',
    },
    tech: ['SvelteKit', 'TypeScript', 'PostgreSQL'],
    demo: 'https://rangkapporto.vercel.app', code: code('rangkap'),
    shot: { id: 'Tampilan Rangkap', en: 'Rangkap on screen' },
  },
  {
    id: 'takar', name: 'Takar', trailer: true, cover: '#2a1812', spine: '#b8430f', end: '#f0bf7d', panel: ['#f0bf7d', '#2a1812', '#8a300a', '#b8430f'], tilt: -10,
    line: { id: 'Kasir dan catatan uang untuk kafe, dengan pembayaran QRIS.', en: 'The till and the books of a cafe, with QRIS payments.' },
    body: {
      id: 'Kasir mengetuk menu, pelanggan membayar, dan pemilik melihat sisa uang hari itu. Kabar pembayaran yang palsu ditolak, yang datang berkali-kali dihitung sekali, dan yang tidak pernah datang dicek sendiri ke Midtrans.',
      en: 'The cashier taps the menu, the customer pays, and the owner sees what is left of the day. A forged payment notice is refused, one that arrives several times counts once, and one that never arrives is looked up at Midtrans.',
    },
    aside: {
      id: 'Takar aplikasi lokal, jadi tidak ada versi online-nya. Pembayarannya uji coba dengan tiruan Midtrans buatanku, dan kafenya karangan.',
      en: 'Takar is a local app, so there is no online version. Its payments are a test with my own stand-in for Midtrans, and the cafe is made up.',
    },
    tech: ['Go', 'htmx', 'PostgreSQL', 'Docker'],
    code: code('takar'),
    shot: { id: 'Tampilan kasir Takar', en: 'The till of Takar' },
  },
  {
    id: 'myruang', name: 'MyRuang', trailer: true, cover: '#cdd9ec', spine: '#2b3145', end: '#b3262c', panel: ['#cdd9ec', '#2b3145', '#2b3145', '#b3262c'], tilt: -15,
    line: { id: 'Mencari dan memesan ruang kosong di kampus.', en: 'Finds and books free rooms on campus.' },
    body: {
      id: 'Proyek tim untuk tugas kuliah. Mahasiswa memesan ruang Telkom University lewat aplikasi HP, dan admin mengatur ruangnya dari dasbor web.',
      en: 'A team project for a university course. Students book rooms at Telkom University in a phone app, and admins manage the rooms in a web dashboard.',
    },
    tech: ['Flutter', 'Dart', 'Fastify', 'TypeScript', 'PostgreSQL', 'React'],
    code: code('myruang'),
    shot: { id: 'Tampilan MyRuang', en: 'MyRuang on screen' },
  },
  {
    id: 'samurai', name: 'Samurai', trailer: true, cover: '#d9402f', spine: '#111111', end: '#f3e4c9', panel: ['#c23526', '#ffffff', '#ffffff', '#f3e4c9'], tilt: 8,
    line: { id: 'Memotong video panjang jadi klip pendek yang sudah berteks.', en: 'Turns long videos into short clips with captions.' },
    body: {
      id: 'Berdasarkan <a href="https://github.com/galihjuansaputra/cheat-clip-pro">Cheat Clip PRO</a> karya Johansa Juansaputra. Bagianku adalah tampilan barunya dan pilihan menambah video penutup.',
      en: 'Based on <a href="https://github.com/galihjuansaputra/cheat-clip-pro">Cheat Clip PRO</a> by Johansa Juansaputra. My part is the redesigned interface and the option to add an outro video.',
    },
    aside: {
      id: 'Samurai aplikasi lokal: dipasang dan dijalankan di komputer sendiri, jadi tidak ada versi online-nya.',
      en: 'Samurai is a local app: you install it and run it on your own computer, so there is no online version.',
    },
    tech: ['TypeScript'],
    code: code('Samurai'),
    shot: { id: 'Tampilan Samurai', en: 'Samurai on screen' },
  },
]

/** Ways to filter the shelf. The counts come from the list above. */
export const filters: { id: string; label: Text; has: (project: Project) => boolean }[] = [
  { id: 'online', label: { id: 'Bisa dicoba', en: 'Live demo' }, has: (p) => !!p.demo },
  { id: 'all', label: { id: 'Semua', en: 'All' }, has: () => true },
]

export interface Film {
  /** Also the name of its files in public/shorts. */
  id: string
  name: Text
  line: Text
  /** The whole film, once it is public. */
  youtube?: string
}

/** Clips of my own animations. */
export const films: Film[] = [
  {
    id: 'laron-1',
    name: { id: 'Mati lampu, satu orang hilang', en: 'The lights went out and somebody is missing' },
    line: { id: 'Bagian 1. Tiap mati lampu, satu orang di kampungku hilang.', en: 'Part 1. Every time the power goes out, somebody in my village goes missing.' },
    youtube: 'https://www.youtube.com/shorts/1RKHPdbtMbU',
  },
  {
    id: 'laron-2',
    name: { id: 'Baskom sebesar kolam renang', en: 'A basin the size of a swimming pool' },
    line: { id: 'Bagian 2. Laron segede rumah ngejar aku, dan Emak cuma bawa baskom.', en: 'Part 2. A termite as big as a house is after me, and all Mum has is a washing basin.' },
  },
]

/** A 3D trailer for somebody else's event, so it stands apart from my apps and my own films. Files: public/trailers/adikara. */
export const adikara = {
  id: 'adikara', name: 'Adikara',
  body: {
    id: 'Contohnya trailer kompetisi Adikara di Fakultas Informatika Telkom University. Satu menit, dan dunia 3D-nya dibuat di Blender lewat skrip Python.',
    en: 'This one is for Adikara, a competition at the School of Computing of Telkom University. It lasts a minute, and its 3D world is built in Blender with Python scripts.',
  },
  credit: {
    id: 'Terinspirasi dari intro CyberAcme di game Marathon.',
    en: 'Inspired by the CyberAcme intro from the game Marathon.',
  },
  tech: ['Blender', 'Python', 'FFmpeg'],
}

/** My game. It is not one of the books, so it has its own panel at the end. Files: public/trailers/finalground. */
export const game = {
  id: 'finalground', name: 'Final Ground', demo: 'https://finalground.vercel.app',
  line: { id: 'Game duel pedang 3D, satu lawan satu, langsung di browser.', en: 'A 3D sword duel, one on one, right in the browser.' },
  body: {
    id: 'Lawannya bot dengan tiga tingkat kesulitan. Ada 30 karakter, 18 arena, dan mode cerita lima chapter. Bisa dimainkan di laptop dan HP.',
    en: 'You fight a bot with three levels of difficulty. There are 30 characters, 18 arenas and a story mode of five chapters. It runs on laptops and phones.',
  },
  tech: ['Three.js', 'TypeScript', 'ElevenLabs'],
}

/** The moving line of tools. */
export const tools = ['Next.js', 'React', 'Vue', 'SvelteKit', 'Flutter', 'TypeScript', 'Python', 'Go', 'C++', 'Node.js', 'Express', 'FastAPI', 'PostgreSQL', 'MySQL', 'MongoDB', 'Docker', 'Figma', 'Blender', 'CapCut']
