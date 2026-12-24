import type { Lang, Text } from './projects.ts'

export interface Part {
  head: Text
  text: Text[]
  /** A small sheet with two columns: what it is, and what happens. */
  sheet?: { name: Text; rows: [Text, Text][] }
  /** A picture in public/stories, with its size. */
  picture?: { file: string; width: number; height: number; alt: Text }
}

export interface Story {
  /** The id of its project. */
  id: string
  lead: Text
  parts: Part[]
}

export const address = (lang: Lang, id: string) => (lang === 'id' ? `/cerita/${id}/` : `/en/story/${id}/`)

const same = (text: string): Text => ({ id: text, en: text })

/**
 * How the apps work inside. Every statement comes from the README, the code or the tests of that app.
 * A new story also needs cerita/<id>/index.html and en/story/<id>/index.html.
 */
export const stories: Story[] = [
  {
    id: 'sepuh',
    lead: {
      id: 'Di posyandu, kader menimbang dan menensi lansia sebulan sekali. Puskesmas butuh hasilnya, kelurahan cukup jumlahnya. Sepuh mencatat keduanya dan menunjukkan siapa yang sudah lama tidak datang.',
      en: 'At a posyandu, neighbourhood volunteers weigh older people and take their blood pressure once a month. The health centre needs the results, the village office only the totals. Sepuh keeps both, and shows who has not come for a long time.',
    },
    parts: [
      {
        head: { id: 'Berawal dari abdimas', en: 'It started with community service' },
        text: [
          {
            id: 'Aku ikut abdimas di Kelurahan Cipamokolan, Bandung. Di sana lansia mengisi datanya sendiri dan tim kami membantu mereka. Halaman khusus lansia di Sepuh datang dari situ: hurufnya besar, ada gambar yang menunjukkan angka mana di tensimeter masuk ke kotak mana, dan tidak ada isian yang wajib lengkap.',
            en: 'I was on a community service team in Cipamokolan, Bandung, where older people filled in their own data and we helped them. The page for residents in Sepuh comes from that: large letters, a picture that shows which number on the monitor goes in which box, and nothing that has to be complete.',
          },
          {
            id: 'Kode Sepuh kutulis dari nol. Ini bukan situs resmi, dan semua orang serta hasil periksa di dalamnya karangan.',
            en: 'I wrote Sepuh from scratch. It is not an official site, and every person and result in it is made up.',
          },
        ],
      },
      {
        head: { id: 'Database yang menentukan siapa melihat apa', en: 'The database decides who sees what' },
        text: [
          {
            id: 'Kalau aturan akses hanya ada di server, satu pengecekan yang terlupa sudah cukup untuk membocorkan catatan orang. Di Sepuh, setiap permintaan memakai hak orang yang meminta, dan PostgreSQL yang menyaring barisnya.',
            en: 'If the access rules only live in the server, one forgotten check is enough to leak a record. In Sepuh every request takes on the rights of the person asking, and PostgreSQL filters the rows.',
          },
          {
            id: 'Petugas tidak punya hak membaca alamat, hasil periksa, atau NIK langsung dari tabelnya. Jalannya hanya lewat fungsi di database yang sekaligus menulis siapa yang membuka. Kalau tulisan itu gagal disimpan, catatannya tidak terbuka.',
            en: 'Staff have no right to read addresses, results or identity numbers from the tables. The only way is a function in the database that also writes down who looked. If that line cannot be saved, the record does not open.',
          },
        ],
        sheet: {
          name: { id: 'Yang bisa dilihat tiap orang', en: 'What each person can see' },
          rows: [
            [{ id: 'Kader', en: 'Volunteer' }, { id: 'Lansia di wilayahnya sendiri', en: 'Older people in their own neighbourhood' }],
            [{ id: 'Lansia', en: 'Older resident' }, { id: 'Halamannya sendiri, dan siapa saja yang membukanya', en: 'Their own page, and who opened it' }],
            [{ id: 'Perawat puskesmas', en: 'Nurse' }, { id: 'Semua wilayah. NIK lengkap terbuka setelah menulis alasan', en: 'Every neighbourhood. A full identity number opens after writing down why' }],
            [{ id: 'Kelurahan', en: 'Village office' }, { id: 'Jumlahnya, tanpa nama', en: 'Totals, without names' }],
          ],
        },
      },
      {
        head: { id: 'Saat sinyalnya hilang', en: 'When the signal is gone' },
        text: [
          {
            id: 'Kader bisa menutup aplikasi, membukanya lagi, dan tetap mencatat. Pemeriksaannya menunggu di HP sampai ada sinyal.',
            en: 'A volunteer can close the app, open it again and keep recording. The checks wait on the phone until there is signal.',
          },
          {
            id: 'Dengan sinyal buruk, HP sering tidak tahu apakah kirimannya sudah sampai. Karena itu tiap pemeriksaan diberi nomor sejak di HP. Dikirim dua kali pun tetap tercatat satu.',
            en: 'With bad signal, a phone often does not know whether something arrived. So each check gets its number on the phone, and sending it twice still records it once.',
          },
        ],
      },
      {
        head: { id: 'Mencoba menembus aturannya', en: 'Trying to get around the rules' },
        text: [
          {
            id: 'Server Sepuh punya 82 tes. 31 di antaranya mencoba membaca atau mengubah data tanpa hak, langsung lewat SQL. Satu tes lain memainkan satu pagi di posyandu di browser, lalu memutus koneksinya di tengah jalan.',
            en: 'The server has 82 tests. In 31 of them I try to read or change something without the right to, directly in SQL. Another test plays a morning at the posyandu in a browser and cuts the connection halfway.',
          },
        ],
      },
      {
        head: { id: 'Yang belum ada', en: 'What is missing' },
        text: [
          {
            id: 'Isinya baru wilayah contoh. Untuk dipakai sungguhan, Sepuh butuh akun, cara masuk, dan kesepakatan soal data kesehatan sesuai UU 27/2022.',
            en: 'There are only demo villages. Real use would need accounts, a way to sign in, and an agreement about health data under Indonesian law (UU 27/2022).',
          },
        ],
      },
    ],
  },
  {
    id: 'ketuk',
    lead: {
      id: 'Ketuk mencari usaha lokal yang situsnya rusak, memberi bukti untuk membuka obrolan, lalu jadi tempat satu tim mengerjakan perbaikannya.',
      en: 'Ketuk finds local businesses whose website is broken, gives you proof to open the conversation with, and is where a team then does the repair.',
    },
    parts: [
      {
        head: { id: 'Yang kutambahkan', en: 'What I added' },
        text: [
          {
            id: 'Menjual data usaha yang situsnya rusak bukan ide baru. Cluefetch, misalnya, sudah melakukannya. Nama, desain, teks, dan kode Ketuk kubuat baru. Tambahanku adalah tim, token yang dipakai bersama, dan proyek yang bayarannya dibagi.',
            en: 'Selling leads for broken websites is not a new idea. Cluefetch, for example, already does it. The name, design, text and code of Ketuk are new. My additions are teams, shared tokens and projects with a fee split.',
          },
        ],
      },
      {
        head: { id: 'Token dicatat seperti buku kas', en: 'Tokens are kept like a cash book' },
        text: [
          {
            id: 'Saldo token tidak disimpan sebagai satu angka. Saldo adalah jumlah semua barisnya, jadi tiap token bisa dilacak.',
            en: 'The balance is not stored as one number. It is the sum of its rows, so every token can be traced.',
          },
          {
            id: 'Yang rawan adalah beberapa orang membuka data pada saat bersamaan. Pengecekan saldo dan penulisan barisnya terjadi dalam satu transaksi. Tesnya mengirim sepuluh permintaan ke lima token, dan harus tepat lima yang berhasil.',
            en: 'The risky moment is several people unlocking at once. Checking the balance and writing the rows happen in one transaction. The test sends ten unlocks at five tokens and expects exactly five to succeed.',
          },
        ],
        sheet: {
          name: { id: 'Contoh catatan token satu tim', en: 'Example of the tokens of one team' },
          rows: [
            [{ id: 'Token masuk', en: 'Tokens added' }, same('+5')],
            [{ id: 'Membuka data sebuah kafe', en: 'Unlocked a cafe' }, same('-1')],
            [{ id: 'Membuka data sebuah bengkel', en: 'Unlocked a garage' }, same('-1')],
            [{ id: 'Saldo, dari menjumlahkan barisnya', en: 'Balance, from adding up the rows' }, same('3')],
          ],
        },
      },
      {
        head: { id: 'Alamat dari orang asing', en: 'Addresses from strangers' },
        text: [
          {
            id: 'Pemeriksanya membuka alamat yang diketik siapa saja. Tanpa batas, orang bisa mengarahkannya ke jaringan pribadi. Jadi Ketuk hanya menerima nama domain di port biasa, dan mengecek alamatnya lagi saat menyambung dan di setiap pengalihan.',
            en: 'The checker opens addresses that anybody can type. Without limits, somebody could aim it at a private network. So Ketuk only accepts domain names on standard ports, and checks the address again when it connects and on every redirect.',
          },
          {
            id: 'Pemeriksaan yang terblokir atau terputus ditulis sebagai belum jelas, bukan sebagai situs rusak.',
            en: 'A check that is blocked or cut off is reported as unclear, not as a broken site.',
          },
        ],
      },
      {
        head: { id: 'Yang terkunci tidak dikirim', en: 'What is locked is not sent' },
        text: [
          {
            id: 'Nama, telepon, email, alamat, dan situs usaha yang masih terkunci tidak pernah sampai ke browser. Jadi tidak bisa diintip dari kode halamannya.',
            en: 'The name, phone, email, address and website of a locked business never reach the browser, so they cannot be read from the page source.',
          },
        ],
      },
      {
        head: { id: 'Yang belum ada', en: 'What is missing' },
        text: [
          {
            id: 'Pembelian tokennya masih demo. Ketuk juga belum bisa mengirim email, jadi belum ada konfirmasi alamat dan reset kata sandi.',
            en: 'Buying tokens is still a demo. Ketuk cannot send email yet either, so there is no address confirmation and no password reset.',
          },
        ],
      },
    ],
  },
  {
    id: 'talang',
    lead: {
      id: 'Talang adalah saluran air di tepi atap. Aplikasinya bekerja mirip: uang yang masuk langsung dialirkan ke tiga tangki, yaitu pajak, upah, dan yang boleh dipakai pemilik.',
      en: 'Talang is Indonesian for a roof gutter. The app works like one: money that comes in is led straight into three tanks, for tax, for wages, and for what the owner may spend.',
    },
    parts: [
      {
        head: { id: 'Debit dan kredit harus sama', en: 'Debit and credit have to match' },
        text: [
          {
            id: 'Setiap perpindahan uang dicatat dengan pembukuan berpasangan. Catatannya tidak pernah diedit. Membatalkan tagihan berarti menulis catatan kebalikannya.',
            en: 'Every movement of money is a double-entry record. Entries are never edited. Voiding an invoice writes the opposite entry.',
          },
          {
            id: 'Saldo disimpan di sampingnya supaya cepat dibaca. Halaman status menjumlahkan semua catatan dari awal dan membandingkannya dengan saldo itu.',
            en: 'Balances are stored next to it so they are quick to read. The status page adds up every entry from the beginning and compares the two.',
          },
        ],
        sheet: {
          name: { id: 'Contoh catatan untuk pembayaran 1.100', en: 'Example of the entry for a payment of 1,100' },
          rows: [
            [{ id: 'Tangki pajak', en: 'Tax tank' }, same('debit 100')],
            [{ id: 'Tangki upah', en: 'Wages tank' }, same('debit 400')],
            [{ id: 'Tangki pemilik', en: 'Owner tank' }, same('debit 600')],
            [{ id: 'Tagihan pelanggan', en: 'Owed by the customer' }, { id: 'kredit 1.100', en: 'credit 1,100' }],
          ],
        },
      },
      {
        head: { id: 'Kabar yang datang dua kali, atau tidak datang', en: 'Notices that arrive twice, or never' },
        text: [
          {
            id: 'Kabar pembayaran bisa terlambat, dobel, atau hilang. Untuk mengujinya aku membuat Kran, layanan pembayaran tiruan dengan database sendiri. Di halaman bayarnya kamu bisa menyuruh Kran mengirim kabar dua kali atau menghilangkannya.',
            en: 'A payment notice can be late, doubled or lost. To test that I built Kran, a pretend payment service with its own database. On its payment page you can tell Kran to send the notice twice, or to lose it.',
          },
          {
            id: 'Nomor pembayaran adalah kunci utama di database, jadi kabar kedua tidak bisa disimpan. Kalau kabarnya tidak datang, Talang yang bertanya ke Kran.',
            en: 'The number of the payment is the primary key in the database, so a second notice cannot be stored. If no notice comes, Talang asks Kran.',
          },
        ],
      },
      {
        head: { id: 'Selisih satu sen', en: 'One cent off' },
        text: [
          {
            id: 'Kalau pajak tiap cicilan dibulatkan sendiri-sendiri, jumlah akhirnya bisa meleset satu sen. Talang menghitung pajak dari total yang sudah dibayar, sebelum dan sesudah cicilan itu, lalu mengambil selisihnya. Hasil akhirnya selalu sama dengan pajak di tagihan. Satu tes mencoba ribuan pembagian acak.',
            en: 'If the tax on every part payment is rounded by itself, the total can be a cent off. Talang works out the tax on everything paid so far, before and after that payment, and takes the difference. It always ends at the tax on the invoice. One test tries thousands of random splits.',
          },
        ],
      },
      {
        head: { id: 'Tangki tidak bisa minus', en: 'A tank cannot go below zero' },
        text: [
          {
            id: 'Upah hanya bisa dibayar kalau isi tangkinya cukup. Pengecekannya ada di kode, dan aturan di MongoDB menolak lagi kalau kode itu salah.',
            en: 'Crew can only be paid when there is enough in the tank. The code checks it, and a rule in MongoDB refuses it again if that code is wrong.',
          },
        ],
      },
      {
        head: { id: 'Yang belum ada', en: 'What is missing' },
        text: [
          {
            id: 'Tidak ada uang sungguhan yang berpindah, dan pengembalian uang ke pelanggan belum dibuat. Akun juga belum ada, jadi satu-satunya jalan masuk adalah demo.',
            en: 'No real money moves, and refunds are not built. There are no accounts either, so the demo is the only way in.',
          },
        ],
      },
    ],
  },
  {
    id: 'rangkap',
    lead: {
      id: 'Nota rangkap adalah buku nota toko yang tulisannya tembus ke lembar di bawahnya. Di Rangkap, satu baris mengisi tiga lembar: pekerjaan, uang, dan patungan.',
      en: 'Shops in Indonesia use a carbon-copy pad called nota rangkap: what you write goes through to the sheets below. In Rangkap one line fills three sheets: jobs, money and shared costs.',
    },
    parts: [
      {
        head: { id: 'Satu centang, tiga lembar', en: 'One tick, three sheets' },
        text: [
          {
            id: 'Centang pekerjaannya, tulis harganya, dan bagian tiap orang langsung terisi. Utang juga jadi pekerjaan: kalau kamu berutang ke Sari, "Bayar utang ke Sari" muncul di daftarmu beserta jumlahnya.',
            en: 'Tick the job, type what it cost, and everybody\'s part is filled in. A debt is a job too: if you owe Sari, "Pay Sari back" is on your list with the amount.',
          },
        ],
        sheet: {
          name: { id: 'Contoh: rice cooker Rp286.000 untuk tiga orang', en: 'Example: a rice cooker of Rp286,000 for three people' },
          rows: [
            [{ id: 'Lembar putih, pekerjaan', en: 'White sheet, jobs' }, { id: 'Beli rice cooker, selesai', en: 'Buy a rice cooker, done' }],
            [{ id: 'Lembar merah muda, uang', en: 'Pink sheet, money' }, { id: 'Bagianmu Rp95.334', en: 'Your part Rp95,334' }],
            [{ id: 'Lembar kuning, patungan', en: 'Yellow sheet, split' }, { id: '95.334 + 95.333 + 95.333', en: '95,334 + 95,333 + 95,333' }],
          ],
        },
      },
      {
        head: { id: 'Sisa satu rupiah', en: 'The leftover rupiah' },
        text: [
          {
            id: 'Rp286.000 tidak habis dibagi tiga. Sisa rupiahnya diberikan ke orang yang berbeda di tiap baris, jadi yang menanggungnya bergantian. Database ikut menjumlahkan bagiannya dan menolak baris yang jumlahnya tidak sama dengan harganya.',
            en: 'Rp286,000 does not divide by three. The leftover rupiah goes to a different person on each line, so it is not always the same one who pays it. The database adds up the parts as well and refuses a line where they do not match the cost.',
          },
        ],
      },
      {
        head: { id: 'Saldo utang tidak disimpan', en: 'Balances are not stored' },
        text: [
          {
            id: 'Siapa berutang ke siapa dihitung dari baris-barisnya setiap kali dibuka. Kalau harga lama diperbaiki, semua saldo ikut benar.',
            en: 'Who owes whom is added up from the lines every time. Correct an old price, and every balance is right again.',
          },
          {
            id: 'Untuk melunasi seisi rumah, Rangkap mencari jumlah pembayaran paling sedikit. Pencarian itu cepat membesar kalau orangnya bertambah, jadi satu rumah maksimal sepuluh orang.',
            en: 'To settle the whole house, Rangkap looks for the fewest payments. That search grows quickly with the number of people, so a house has at most ten.',
          },
        ],
      },
      {
        head: { id: 'Uang pribadi tetap pribadi', en: 'Your own money stays yours' },
        text: [
          {
            id: 'Gaji dan belanja pribadi hanya ada di lembarmu. Data itu tidak pernah dikirim ke browser teman serumah.',
            en: 'Pay and private spending are only on your own sheet. They are never sent to the browser of a housemate.',
          },
        ],
      },
      {
        head: { id: 'Yang belum ada', en: 'What is missing' },
        text: [
          {
            id: 'Baru ada rumah contoh, belum ada akun dan undangan. Rangkap hanya mengenal rupiah, dan hanya mencatat, tidak memindahkan uang.',
            en: 'There are only demo houses, without accounts or invitations. Rangkap only knows rupiah, and it keeps notes without moving money.',
          },
        ],
      },
    ],
  },
  {
    id: 'takar',
    lead: {
      id: 'Barista menakar kopi, pemilik menakar uang. Ringkasan pemilik di Takar digambar sebagai segelas kopi susu: lapisan di bawah adalah uang yang keluar, susu di atasnya yang tersisa.',
      en: 'Takar is Indonesian for measuring out. A barista measures coffee, an owner measures money. The owner\'s summary is drawn as a glass: the layers below are what went out, the milk on top is what is left.',
    },
    parts: [
      {
        head: { id: 'Satu hari dalam satu gelas', en: 'One day in one glass' },
        text: [
          {
            id: 'Ini ringkasan yang dilihat pemilik. Kafe, orang, dan penjualannya karangan.',
            en: 'This is the summary the owner sees. The cafe, its people and its sales are made up.',
          },
        ],
        picture: { file: 'takar-summary', width: 1265, height: 800, alt: { id: 'Ringkasan harian Takar: segelas kopi susu dengan satu lapisan untuk tiap jenis pengeluaran', en: 'The daily summary of Takar: a glass with a layer for each kind of expense' } },
      },
      {
        head: { id: 'Kabar pembayaran belum jadi bukti', en: 'A payment notice is not proof yet' },
        text: [
          {
            id: 'Midtrans menandatangani kabar yang dikirimnya, dan Takar memeriksa tanda tangan itu. Tapi tanda tangannya tidak mencakup kolom yang menyatakan pembayaran berhasil atau tidak. Jadi Takar tetap bertanya balik ke Midtrans, dan hanya percaya jawaban itu.',
            en: 'Midtrans signs its notices, and Takar checks that signature. But it does not cover the field that says whether the payment succeeded. So Takar still asks Midtrans, and only believes that answer.',
          },
        ],
        sheet: {
          name: { id: 'Yang terjadi pada tiap kabar', en: 'What happens to each notice' },
          rows: [
            [{ id: 'Palsu', en: 'Forged' }, { id: 'Ditolak', en: 'Refused' }],
            [{ id: 'Asli, datang tiga kali', en: 'Real, arrives three times' }, { id: 'Dihitung sekali', en: 'Counted once' }],
            [{ id: 'Tidak pernah datang', en: 'Never arrives' }, { id: 'Takar bertanya sendiri, awalnya tiap sepuluh detik', en: 'Takar asks by itself, every ten seconds at first' }],
            [{ id: 'Dibayar tunai dan QRIS sekaligus', en: 'Paid in cash and by QRIS' }, { id: 'Dicatat, lalu ditandai untuk dikembalikan', en: 'Booked, then marked as money to give back' }],
          ],
        },
      },
      {
        head: { id: 'Buku yang hanya bisa bertambah', en: 'Books that can only grow' },
        text: [
          {
            id: 'Tiap catatan uang membawa kunci yang tidak boleh kembar. Kalau dua kabar yang sama tiba bersamaan, PostgreSQL menolak yang kedua.',
            en: 'Every booking carries a key that has to be unique. If the same notice arrives twice at the same moment, PostgreSQL refuses the second.',
          },
          {
            id: 'Catatan yang sudah ada tidak bisa diubah atau dihapus. Pengembalian uang dan salah catat dibetulkan dengan baris baru.',
            en: 'A line that is there cannot be changed or removed. Refunds and mistakes are put right with a new line.',
          },
        ],
      },
      {
        head: { id: 'Kasir menghitung dulu', en: 'The cashier counts first' },
        text: [
          {
            id: 'Saat laci ditutup, kasir memasukkan hasil hitungannya sebelum melihat jumlah yang seharusnya. Kalau angkanya tampil duluan, orang tinggal menyalinnya.',
            en: 'When the drawer is closed, the cashier enters the count before seeing the expected amount. If that number came first, people could just copy it.',
          },
        ],
      },
      {
        head: { id: 'Yang belum diuji', en: 'What is not tested yet' },
        text: [
          {
            id: 'Takar belum kucoba dengan akun sandbox Midtrans sungguhan, HP sungguhan, atau browser selain Chromium. Tiruan Midtrans-nya kubuat dari dokumentasi mereka, menurut pemahamanku.',
            en: 'I have not tried Takar with a real Midtrans sandbox account, on a real phone, or in browsers other than Chromium. My stand-in for Midtrans follows their documentation, as I read it.',
          },
        ],
      },
    ],
  },
]
