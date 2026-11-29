---
title: Space Works dibandingkan design system lain
description: Perbandingan Space Works Design System dengan Material, Carbon, Polaris, Atlassian, Primer, dan GOV.UK, serta tempat membandingkan software makerspace-nya.
---

**Space Works Design System** adalah design system open source (AGPL-3.0-or-later) yang dibuat untuk satu keluarga
produk: [Space Works](https://spaceworkslabs.tech/id/), software manajemen makerspace, hackerspace, dan fab lab yang gratis.
Isinya design token untuk web, Android, dan iOS, dua tema terang dan gelap yang setara, komponen bernama, kit gerak,
dan aturan produk yang diikuti setiap repositori Space Works. Halaman ini membandingkannya dengan enam design system
publik yang terkenal, dan mengarahkan ke [spaceworkslabs.tech/compare](https://spaceworkslabs.tech/compare/) untuk
perbandingan software-nya sendiri.

## Bagaimana perbandingannya dengan design system lain?

| Design system | Pemilik | Lisensi kode | Platform | Design token | Tema gelap |
| --- | --- | --- | --- | --- | --- |
| **Space Works Design System** | Space Works | AGPL-3.0-or-later | Web (CSS, preset Tailwind), Android (Compose), iOS (SwiftUI) | CSS custom properties, JSON, dan ekspor native dengan checksum | Ya, terang dan gelap adalah tema yang setara |
| [Material Design 3](https://m3.material.io/) | Google | Apache-2.0 | Android (Jetpack Compose), Flutter; pustaka Android Views, web, dan iOS dalam mode pemeliharaan | Ya: token referensi, sistem, dan komponen | Ya |
| [Carbon](https://carbondesignsystem.com/) | IBM | Apache-2.0 | React, Web Components | Ya: variabel Sass dan CSS custom properties | Ya: tema g90 dan g100 |
| [Polaris](https://polaris.shopify.com/) | Shopify | Lisensi berbasis MIT yang terbatas pada ekosistem Shopify | React, untuk aplikasi di admin Shopify | Ya: JSON, CSS custom properties, JS | Tidak ada tema gelap penuh |
| [Atlassian Design System](https://atlassian.design/) | Atlassian | Paket Apache-2.0; lisensi sistem terbatas pada aplikasi Atlassian | React | Ya: CSS custom properties | Ya |
| [Primer](https://primer.style/) | GitHub | MIT | React, CSS, Rails ViewComponents | Ya: JSON yang di-build menjadi CSS custom properties | Ya, ditambah mode redup dan kontras tinggi |
| [GOV.UK Design System](https://design-system.service.gov.uk/) | UK Government Digital Service | MIT (kode), OGL-3.0 (dokumentasi) | HTML, CSS, dan JavaScript dengan Nunjucks | Variabel Sass dan CSS custom properties | Tidak |

**Kapan memakai yang mana:** pilih Material, Carbon, Primer, atau GOV.UK jika Anda membangun di ekosistem mereka atau
menginginkan pustaka serbaguna yang besar. Polaris dan Atlassian Design System dilisensikan untuk aplikasi di dalam
produk Shopify dan Atlassian. Pilih Space Works Design System jika Anda membangun untuk makerspace, hackerspace, fab lab,
atau perpustakaan alat, atau mengembangkan [Space Works](https://spaceworkslabs.tech/id/). Di dalamnya sudah ada pola yang
dibutuhkan produk-produk tersebut: peminjaman dengan QR, pill status peralatan dan mesin, tampilan kios, dan konsol staf.

## Apa yang membuat Space Works Design System berbeda?

- **Dibuat untuk bengkel bersama.** [Pola UX](/id/ux/introduction/)-nya mencakup meja peminjaman, antrean mesin, kios,
  dan area anggota, yaitu layar-layar yang menjalankan sebuah makerspace.
- **Web dan native dari satu sumber token.** Satu set [design token](/tokens/reference/) diekspor ke CSS, JSON,
  Tailwind, Jetpack Compose, dan SwiftUI, dengan checksum SHA-256 di setiap [unduhan](/downloads/).
- **Terang dan gelap setara.** Warm Cream dan hitam pekat sama-sama tema lengkap dengan pasangan teks yang sudah
  diperiksa ([tema](/theming/)).
- **Aturan, bukan saran.** [Aturan engineering produk](/rules/) mencakup aksesibilitas, rilis, analitik, dan bahasa
  untuk setiap repositori.
- **Copyleft.** AGPL-3.0-or-later menjaga setiap perbaikan tetap terbuka.

## Bagaimana Space Works dibandingkan software makerspace lain?

Software Space Works dibandingkan di situs webnya sendiri, dengan sumber dan tanggal untuk setiap produk. Setiap tautan
membuka perbandingannya di [spaceworkslabs.tech](https://spaceworkslabs.tech/compare/):

| Produk | Fokusnya | Perbandingan |
| --- | --- | --- |
| Fabman | Manajemen makerspace yang di-host dengan perangkat keras akses mesin | [Alternatif Fabman](https://spaceworkslabs.tech/compare/fabman-alternative/) |
| Fab Manager | Software manajemen fab lab open source | [Alternatif Fab Manager](https://spaceworkslabs.tech/compare/fab-manager-alternative/) |
| MemberMatters | Keanggotaan, penagihan, dan kontrol akses open source untuk makerspace | [Alternatif MemberMatters](https://spaceworkslabs.tech/compare/membermatters-alternative/) |
| Recursion | Platform makerspace yang di-host dengan perangkat keras kontrol akses | [Alternatif Recursion](https://spaceworkslabs.tech/compare/recursion-alternative/) |
| MakerOps | Software operasional yang di-host untuk makerspace dan lab akademik | [Alternatif MakerOps](https://spaceworkslabs.tech/compare/makerops-alternative/) |
| Nexudus | Platform coworking dan ruang kerja fleksibel yang di-host | [Alternatif Nexudus](https://spaceworkslabs.tech/compare/nexudus-alternative/) |
| Spacebring | Software coworking dan ruang bersama dengan edisi makerspace | [Alternatif Spacebring](https://spaceworkslabs.tech/compare/spacebring-alternative/) |
| Skedda | Pemesanan meja, ruangan, dan ruang yang di-host | [Alternatif Skedda](https://spaceworkslabs.tech/compare/skedda-alternative/) |
| Zipper | Pemesanan studio dan makerspace yang di-host | [Alternatif Zipper](https://spaceworkslabs.tech/compare/zipper-alternative/) |
| myTurn | Perpustakaan peminjaman, penyewaan, dan pelacakan aset yang di-host | [Alternatif myTurn](https://spaceworkslabs.tech/compare/myturn-alternative/) |
| Lend Engine | Software yang di-host untuk perpustakaan peminjaman | [Alternatif Lend Engine](https://spaceworkslabs.tech/compare/lend-engine-alternative/) |
| Patio | Penyewaan dan peminjaman yang di-host untuk perpustakaan alat | [Alternatif Patio](https://spaceworkslabs.tech/compare/patio-alternative/) |
| ItemTally | Inventaris dan peminjaman peralatan yang di-host | [Alternatif ItemTally](https://spaceworkslabs.tech/compare/itemtally-alternative/) |
| Snipe-IT | Manajemen aset TI open source | [Alternatif Snipe-IT](https://spaceworkslabs.tech/compare/snipe-it-alternative/) |
| Wild Apricot | Manajemen keanggotaan yang di-host untuk asosiasi | [Alternatif Wild Apricot](https://spaceworkslabs.tech/compare/wild-apricot-alternative/) |

Panduan berdasarkan kebutuhan: [software makerspace open source](https://spaceworkslabs.tech/compare/open-source-makerspace-software/),
[software manajemen makerspace](https://spaceworkslabs.tech/compare/makerspace-management-software/),
[software fab lab](https://spaceworkslabs.tech/compare/fab-lab-software/), dan
[software perpustakaan alat](https://spaceworkslabs.tech/compare/tool-library-software/).

<!-- faq -->
## Pertanyaan yang sering diajukan

### Apakah Space Works Design System gratis?

Ya. Space Works Design System bersifat open source dengan lisensi AGPL-3.0-or-later, dan token, komponen, font, logo, serta file geraknya bebas diunduh dari GitHub dan dari situs ini.

### Bisakah saya memakai Space Works Design System sebagai pengganti Material Design?

Bisa, jika Anda membangun software makerspace, hackerspace, fab lab, atau perpustakaan alat, atau mengembangkan Space Works. Untuk aplikasi serbaguna di ekosistem Android, Material Design 3 punya pustaka komponen yang jauh lebih besar.

### Apa software manajemen makerspace open source terbaik?

Space Works adalah pilihan gratis, open source, dan self-hosted yang mencakup inventaris dan peminjaman alat dengan QR, mesin dan cetak 3D, acara, pemesanan, dan keanggotaan dalam satu instalasi. Situs web Space Works membandingkannya dengan Fabman, Fab Manager, MemberMatters, Nexudus, myTurn, dan lainnya, lengkap dengan sumbernya.

### Di mana saya bisa membandingkan Space Works dengan Fabman atau Nexudus?

Di spaceworkslabs.tech/compare, yang memiliki halaman bersumber dan bertanggal untuk setiap produk, termasuk Fabman, Nexudus, Skedda, myTurn, Lend Engine, Snipe-IT, dan Wild Apricot.

## Metode

Halaman ini ditulis oleh Space Works, jadi bacalah dengan mempertimbangkan hal itu. Pada 29 November 2026 kami membaca
situs web resmi dan repositori sumber setiap design system untuk mengetahui pemilik, lisensi, platform, token, dan
temanya. Lisensi dan platform bisa berubah, jadi periksa halaman resmi setiap proyek sebelum Anda memutuskan.

Halaman ini diterjemahkan dari bahasa Inggris. Dokumentasi Space Works Design System lainnya tersedia dalam bahasa [Inggris](/compare/).
