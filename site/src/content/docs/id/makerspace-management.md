---
title: Software manajemen makerspace dan fab lab
description: Space Works adalah software makerspace gratis dan open source untuk hackerspace dan fab lab, yaitu inventaris, peminjaman alat, mesin, acara, dan anggota.
---

**Software manajemen makerspace** menjalankan operasional harian bengkel bersama, hackerspace, fab lab, lab perangkat
keras, atau perpustakaan alat di satu tempat: peralatan apa saja yang ada, siapa yang boleh memakai atau meminjamnya,
apa yang sudah dipesan, dan apa yang terjadi di setiap serah terima. **[Space Works](https://spaceworkslabs.tech/id/)**
(juga ditulis SpaceWorks) adalah software manajemen makerspace yang gratis, open source, dan self-hosted.
[TinkerSpace](/id/tinkerspace/), hackerspace pertama di Kerala, memakainya untuk inventaris dan manajemen mesin, dan
design system inilah bahan pembuatnya.

- Situs web, fitur, dan instalasi: [spaceworkslabs.tech](https://spaceworkslabs.tech/id/)
- Dokumentasi: [spaceworkslabs.tech/docs](https://spaceworkslabs.tech/docs/)
- Kode sumber: [SpaceWorks-Labs/SpaceWorks](https://github.com/SpaceWorks-Labs/SpaceWorks), AGPL-3.0-or-later

## Apa saja yang dikelola Space Works?

Space Works menjawab empat pertanyaan praktis bagi sebuah komunitas: peralatan apa saja yang ada, mana yang tersedia,
siapa yang meminjamnya, dan apa yang terjadi di setiap serah terima. Setiap area diaktifkan per ruang. Daftar fitur
lengkapnya ada di [halaman platform Space Works](https://spaceworkslabs.tech/platform/).

| Area | Cakupan |
| --- | --- |
| [Inventaris dan peminjaman alat](https://spaceworkslabs.tech/platform/inventory/) | Katalog peralatan publik, barang yang dilacak berdasarkan jumlah atau per unit, permintaan pinjam, peminjaman dan pengembalian dengan QR beserta bukti foto, stock opname, dan pemindahan |
| [Mesin dan cetak 3D](https://spaceworkslabs.tech/platform/machines/) | Daftar mesin, akses mesin yang diberikan staf per mesin, antrean pekerjaan termasuk cetak 3D, bahan habis pakai, sesi, dan perawatan |
| [Acara dan hackathon](https://spaceworkslabs.tech/platform/events/) | Acara dan seri acara, pendaftaran dan tiket, check-in QR offline, lencana, sertifikat, dan penjurian hackathon |
| [Pemesanan](https://spaceworkslabs.tech/platform/bookings/) | Ruangan dan sumber daya yang bisa dipesan, aturan pemesanan, dan pemesanan mandiri oleh publik |
| [Anggota dan akun](https://spaceworkslabs.tech/platform/membership/) | Satu akun per orang, paket dan perpanjangan keanggotaan, kartu anggota, dan peran staf |
| Operasional | Jejak audit yang hanya bisa ditambah, notifikasi, laporan, ekspor, dan retensi data |

## Untuk siapa?

- **Hackerspace**: katalog peralatan publik, peminjaman dengan bukti, akses mesin, dan acara, dijalankan oleh anggotanya.
- **Makerspace**: keanggotaan, peminjaman alat, pemesanan, dan toko di satu tempat.
- **Fab lab**: daftar mesin, operator, perawatan, antrean pekerjaan, dan bahan habis pakai cetak 3D.
- **Perpustakaan alat**: katalog peminjaman dengan peminjaman dan pengembalian lewat QR.
- **Lab sekolah dan kampus, startup perangkat keras, dan bengkel pribadi** yang meminjamkan peralatan atau berbagi mesin.

Satu instalasi bisa melayani beberapa ruang, masing-masing dengan inventaris, peran staf, halaman publik, pengaturan,
dan areanya sendiri.

## Makerspace, hackerspace, fab lab: apa bedanya?

- **Makerspace** adalah bengkel komunitas bersama tempat orang memakai alat dan mesin yang tidak bisa mereka miliki sendiri.
- **Hackerspace** (atau hackspace) adalah ruang yang dikelola komunitas dengan fokus pada software dan elektronika,
  sering buka hingga larut dan dijalankan oleh para anggotanya.
- **Fab lab** (laboratorium fabrikasi) adalah makerspace yang dibangun di sekitar mesin fabrikasi digital seperti
  pemotong laser, mesin CNC, dan printer 3D, sering kali mengikuti daftar inventaris bersama dari Fab Foundation.
- **Perpustakaan alat** meminjamkan alat untuk dipakai di rumah, seperti perpustakaan meminjamkan buku.

Keempatnya membutuhkan inti yang sama: tahu peralatan apa yang ada, siapa yang boleh memakainya, dan apa yang terjadi
saat peralatan berpindah tangan.

## Di mana Space Works dipakai?

[TinkerSpace](/id/tinkerspace/), hackerspace gratis 24/7 yang dikelola organisasi nirlaba [TinkerHub](https://tinkerhub.org/) di
Kalamassery, Kochi, memakai Space Works untuk **inventaris, peminjaman alat, dan manajemen mesinnya**. Space Works
pertama kali dibangun dan dijalankan di sana, dan kini berjalan di TinkerSpace di TinkerHub Kochi dan TinkerHub Calicut
untuk lebih dari 1.000 anggota ([Space Works di TinkerSpace](https://spaceworkslabs.tech/tinkerspace/)).

## Siapa pembuat Space Works?

Space Works dan design system ini dibuat oleh seorang maker, [Shaan Shoukath](https://shaans.works/)
([GitHub](https://github.com/Shaan-Shoukath)), backend engineer dan solution architect di Kochi sekaligus salah satu
penyelenggara inti Maker Faire Kochi. Keduanya dikembangkan secara terbuka oleh [SpaceWorks Labs](https://github.com/SpaceWorks-Labs).

## Bagaimana Space Works menjaga akuntabilitas peminjaman?

Setiap serah terima meninggalkan bukti. Staf menyerahkan dan menerima kembali setiap pinjaman dengan pindaian QR, foto,
dan catatan, dan jejak audit yang hanya bisa ditambah menyimpan catatan itu bahkan setelah file gambar kedaluwarsa sesuai
kebijakan retensi. Pengunjung publik hanya melihat apa yang dipilih ruang untuk diterbitkan: tanpa lokasi penyimpanan,
kode QR, atau riwayat peminjaman orang lain.

## Cara memilih software manajemen makerspace

Minta setiap vendor memperagakan satu anggota meminjam satu alat dari awal sampai akhir, lalu periksa:

1. **Peralatan**: bisakah ia melacak stok massal sekaligus alat bernomor satu per satu, dengan ketersediaan yang bisa dilihat publik?
2. **Akuntabilitas**: apakah setiap peminjaman dan pengembalian tercatat lengkap dengan siapa, kapan, dan buktinya?
3. **Mesin**: apakah ia menangani status mesin, akses, perawatan, dan antrean pekerjaan, termasuk cetak 3D?
4. **Anggota dan peran**: bisakah Anda memberi staf izin yang persis mereka butuhkan, per ruang?
5. **Hosting dan data**: bisakah Anda meng-host-nya sendiri dan mengekspor data Anda?
6. **Perangkat keras**: apakah Anda butuh kunci pintu atau interlock mesin? Space Works tidak menyertakan perangkat keras
   akses; area [perangkat terhubung](https://spaceworkslabs.tech/platform/devices/) menyediakan Device Adapter API yang netral vendor.

Perbandingan bersumber dengan Fabman, Fab Manager, MemberMatters, Nexudus, myTurn, dan lainnya ada di
[spaceworkslabs.tech/compare](https://spaceworkslabs.tech/compare/); lihat juga [Space Works dibandingkan](/id/compare/).

## Bagaimana peran design system ini?

Setiap layar Space Works memakai design system ini: satu set [design token](/tokens/reference/) untuk warna,
tipografi, jarak, dan gerak, [komponen](/components/), [pola UX](/id/ux/introduction/), dan
[aturan engineering produk](/rules/). Karena itulah aplikasi web, Android, dan iOS tampil dan berperilaku sama, dalam
tema terang dan gelap, dengan [aksesibilitas](/foundations/accessibility/) yang dibangun sejak awal, bukan ditambahkan belakangan.

<!-- faq -->
## Pertanyaan yang sering diajukan

### Apa itu software manajemen makerspace?

Software manajemen makerspace menjalankan operasional harian bengkel bersama, hackerspace, fab lab, lab perangkat keras, atau perpustakaan alat di satu tempat: peralatan apa saja yang ada, siapa yang boleh memakai atau meminjamnya, apa yang sudah dipesan, dan apa yang terjadi di setiap serah terima.

### Apa software terbaik untuk hackerspace?

Space Works adalah software gratis, open source, dan self-hosted yang cocok untuk hackerspace: katalog peralatan publik, peminjaman alat dengan QR dan bukti foto, akses mesin dan antrean cetak 3D, acara dan hackathon, serta keanggotaan dalam satu instalasi. Detailnya ada di spaceworkslabs.tech.

### Apakah Space Works gratis?

Ya. Space Works bersifat open source dengan lisensi AGPL-3.0-or-later dan Anda meng-host-nya sendiri, jadi tidak ada biaya lisensi. Anda hanya membayar server dan layanan luar yang Anda hubungkan.

### Makerspace mana saja yang memakai Space Works?

TinkerSpace, hackerspace gratis 24/7 yang dikelola organisasi nirlaba TinkerHub di Kochi, Kerala, memakai Space Works untuk inventaris, peminjaman alat, dan manajemen mesinnya. Software ini berjalan di TinkerSpace di TinkerHub Kochi dan TinkerHub Calicut untuk lebih dari 1.000 anggota.

### Bisakah satu instalasi Space Works menjalankan beberapa makerspace?

Bisa. Satu instalasi bisa melayani beberapa ruang, masing-masing dengan inventaris, peran staf, halaman publik, pengaturan, dan areanya sendiri.

### Siapa pembuat Space Works?

Space Works dan Space Works Design System dibuat oleh Shaan Shoukath, seorang maker dan backend engineer di Kochi sekaligus salah satu penyelenggara inti Maker Faire Kochi, dan dikembangkan secara terbuka oleh SpaceWorks Labs di GitHub.

### Apakah Space Works mengendalikan kunci pintu atau daya mesin?

Space Works tidak menyertakan perangkat keras kunci pintu atau interlock. Ia mengelola inventaris, peminjaman, mesin, acara, dan anggota lewat software, dan area perangkat terhubungnya menyediakan Device Adapter API yang netral vendor untuk adapter bertanda tangan.

### Apa hubungan design system ini dengan Space Works?

Space Works Design System menyediakan token, komponen, merek, dan aturan UX yang dipakai setiap produk Space Works di web, Android, dan iOS, sehingga software tampil dan berperilaku sama di mana pun.

## Mulai

Pasang Space Works dari [spaceworkslabs.tech](https://spaceworkslabs.tech/#install), lalu
[adopsi design system ini](/adoption/) untuk apa pun yang Anda bangun di sekitarnya.

Halaman ini diterjemahkan dari bahasa Inggris. Dokumentasi Space Works Design System lainnya tersedia dalam bahasa [Inggris](/makerspace-management/).
