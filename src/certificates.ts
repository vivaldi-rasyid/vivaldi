import type { Lang, Text } from './projects.ts'

export interface Certificate {
  name: Text
  /** Year and month, as on the certificate. */
  when: string
  /** Its public page, or a picture of it where there is none. */
  link?: string
}

const same = (name: string): Text => ({ id: name, en: name })
const dicoding = (name: string, when: string, number: string): Certificate => ({ name: same(name), when, link: `https://www.dicoding.com/certificates/${number}` })

/** The list from LinkedIn plus EPrT, newest first within each issuer. */
export const certificates: { issuer: string; list: Certificate[] }[] = [
  { issuer: 'HackerRank', list: [{ name: same('Problem Solving (Basic)'), when: '2026-12', link: 'https://www.hackerrank.com/certificates/bd03cc2933d8' }] },
  { issuer: 'EF SET', list: [{ name: { id: 'Bahasa Inggris, 66 dari 100 (C1 Advanced)', en: 'English, 66 out of 100 (C1 Advanced)' }, when: '2026-02', link: 'https://cert.efset.org/CL6aj9' }] },
  { issuer: 'Telkom University', list: [{ name: { id: 'Pengabdian masyarakat LansiaTerpadu, panitia', en: 'LansiaTerpadu community service, committee member' }, when: '2025-11', link: '/certificates/lansiaterpadu.webp' }, { name: { id: 'Tes bahasa Inggris EPrT, skor 523', en: 'EPrT English Proficiency Test, score 523' }, when: '2024-10', link: '/certificates/eprt.webp' }] },
  {
    issuer: 'Dicoding Indonesia',
    list: [
      dicoding('Belajar Back-End Pemula dengan JavaScript', '2025-12', 'GRX5J16DKX0M'),
      dicoding('Belajar Pengembangan Web Intermediate', '2025-12', '2VX353993PYQ'),
      dicoding('Belajar Dasar Cloud dan Gen AI di AWS', '2025-11', 'MEPJ2WQOLP3V'),
      dicoding('Belajar Dasar AI', '2025-11', 'MEPJ2M7LLP3V'),
      dicoding('Belajar Fundamental Front-End Web Development', '2025-10', 'JMZVVEM03ZN9'),
      dicoding('Belajar Membuat Front-End Web untuk Pemula', '2025-09', 'MRZM6LGDRPYQ'),
      dicoding('Belajar Dasar Pemrograman JavaScript', '2025-09', '4EXG39MDQZRL'),
      dicoding('Belajar Dasar Pemrograman Web', '2025-09', '2VX35Y00JPYQ'),
    ],
  },
]

const months: Record<Lang, string[]> = {
  id: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
}
export const month = (when: string, lang: Lang) => `${months[lang][Number(when.slice(5)) - 1]} ${when.slice(0, 4)}`
