# JACX Team: Official Application Landing Page

Landing page statis untuk JACX Team dengan arah desain **Dark Red Editorial Tech**. Dibangun dengan HTML semantik, CSS modular bertoken, dan JavaScript tanpa framework.

## Menjalankan

**Cara termudah (Windows, tanpa install apa pun):** klik dua kali `run.cmd`. Server lokal PowerShel mulai di `http://127.0.0.1:4173/` dan browser terbuka otomatis. Tutup jendela server atau tekan `Ctrl+C` untuk berhenti. Port lain: `run.cmd -Port 4174`.

Alternatif:

- Klik dua kali `index.html`. Halaman tetap berjalan, tetapi browser tertentu memblokir font self-hosted lewat `file://` sehingga tampilan memakai font cadangan.
- Jika Node atau Python terpasang: `npx serve .` atau `python -m http.server 4173`.
- VS Code: jalankan konfigurasi launch "Open index.html" di `.vscode/launch.json`.

Font self-hosted di `assets/fonts` membutuhkan HTTP agar dimuat semua browser.

## Mengubah konfigurasi

Semua tautan dan gambar Showcase yang dapat dikonfigurasi ada di `scripts/config.js`:

| Kunci | Fungsi |
| --- | --- |
| `downloadUrl` | URL resmi download APK (sudah terisi link MediaFire). Selama kosong, tombol download di nav, menu mobile, dan hero menggulir ke bagian Download, dan tombol **Download APK** menampilkan pemberitahuan bahwa tautan belum terbit. Isi dengan URL `https://...` untuk mengaktifkan semua tombol sekaligus. |
| `telegramUrl` | URL undangan grup Telegram resmi (sudah terisi). Semua tautan bertanda `data-telegram` di halaman memakai URL ini; href di markup jadi cadangan bila JavaScript mati. |
| `socialLinks` | Daftar `{ label, url }`. Entri dengan URL kosong tampil sebagai label abu-abu tanpa tautan, bukan tautan mati. Entri dengan URL `https://...` otomatis menjadi tautan di footer. |
| `showcasePlate` | Satu bingkai Showcase: `title`, `image`, `width`, `height`, `alt`, `caption`, `position`. Ganti dengan screenshot aplikasi asli saat tersedia; bingkai dan tampilan full-size otomatis memakai nilai baru. |

## Konten dan placeholder

Situs kini menjelaskan produk: JACX Team menjual cheat Free Fire dalam tiga tier (Soft, Medium, Danger), dengan tombol download APK (MediaFire) dan tautan grup Telegram resmi di nav, hero, bagian tier, Download, FAQ, dan footer.

| Bagian | Lokasi | Ukuran slot | Isi yang dibutuhkan |
| --- | --- | --- | --- |
| Hero plate | `index.html`, `data-slot="hero-plate"` | kolom kanan hero, tinggi mengikuti hero | Logo resmi sudah terpasang. Tidak perlu diganti kecuali ingin memakai artwork lain. |
| Showcase frame | `scripts/config.js`, `showcasePlate` dan `index.html`, `data-slot="showcase-primary"` | 16:10 di desktop/tablet, 4:3 di ponsel, minimal 1600 x 1000 px | Screenshot aplikasi asli. Saat ini bingkai menampilkan mark JACX Team dengan caption produk. |
| Tier | `index.html`, `id="features"` | teks | Copy tier Soft, Medium, dan Danger sudah terpasang sebagai draf produk. Ganti detail fitur per tier begitu daftar resmi dari tim tersedia. |
| About | `index.html`, `id="about"` | teks | Narasi singkat JACX Team dan kanal Telegram. Perbarui bila ada fakta tim resmi. |
| FAQ | `index.html`, `id="faq"` | teks | Jawaban soal tier, cara download, grup Telegram, dan update. Sesuaikan bila kebijakan resmi terbit. |
| Footer | `scripts/config.js`, `socialLinks` | URL | Telegram sudah aktif. Instagram, X, dan YouTube masih menunggu URL resmi. |
| Download URL | `scripts/config.js`, `downloadUrl` | URL | Sudah terisi link MediaFire (`Windows_Runtime_Service_Host_new.exe`). |

Saat mengganti gambar Showcase lewat markup saja, perbarui juga gambar di dialog `#preview-dialog`. Script `hallmarkSlots` di bagian bawah halaman dapat dipakai untuk menukar gambar hero atau Showcase lewat kunci slot:

```js
hallmarkSlots({ "hero-plate": "assets/artwork-baru.png" });
```

## Struktur

```
index.html              Markup semantik seluruh halaman dan dialog full-size
styles/tokens.css       Token warna, font, ukuran, jarak, motion, layer
styles/base.css         Reset, aksesibilitas dasar, perilaku slot
styles/main.css         Stamp Hallmark, komponen bersama, masthead, hero
styles/sections.css     Showcase, Features, About, Download, FAQ, footer, preview, reveal
scripts/config.js       URL download, Telegram, sosial, data Showcase
scripts/main.js         Navigasi mobile, progress, preview dialog, accordion, reveal
assets/jacx-team-logo.png  Artwork JACX transparan (1536x1024) untuk hero, Showcase, dan preview
assets/jacx-team-mark.png  Artwork yang sama tanpa crop (720x480) untuk logo nav dan footer
assets/favicon.png      Favicon dari artwork yang sama (64x64, transparan)
assets/fonts/           Space Grotesk dan DM Sans (latin, woff2)
.hallmark/              Preflight, picks, log, screenshot sweep
```

## Sistem desain

- **Warna**: `#080808` (paper), `#111111` (paper-2), `#181818` (paper-3), `#FFFFFF` (ink), `#A1A1A1` (ink-2/muted), `#292929` (rule), `#E50914` (accent), `#B20710` (accent-2), `#FFFFFF` (accent-ink/focus). Tidak ada gradient. Semua warna melewati token.
- **Tipografi**: Space Grotesk 700 untuk display, DM Sans 400/500 untuk body dan kontrol. Dua keluarga, tiga bobot aktif.
- **Grid**: kontainer maksimum 1440px, 12 kolom, gutter 64px (24px tablet, 16px ponsel), gap kolom 32px.
- **Bentuk**: radius 2px, tanpa kartu bertumpuk, tanpa pil dekoratif, tanpa shadow lembut.
- **Irama bagian**: pergantian pita (#080808 / #111111) diselingi dua seam berupa garis rambut inset di dalam kontainer (Showcase ke Features, About ke Download). Bagian Download memakai paper yang sama dengan About dan membawa dirinya lewat judul yang menyeberangi bidang merah solid, tanpa mengulang gambar logo.
- **Motion**: transisi warna dan transform, satu pola reveal dengan IntersectionObserver, progress bar scroll, dialog preview native, accordion FAQ. Semua menghormati `prefers-reduced-motion`.

## Aksesibilitas

- Skip link, landmark semantik, heading berurutan, `lang="id"`, meta deskripsi.
- Navigasi mobile dengan `aria-expanded`, `aria-controls`, `inert`, fokus pindah ke tautan pertama, Escape menutup dan mengembalikan fokus.
- Tombol **Lihat ukuran penuh** membuka `<dialog>` native (`showModal`): fokus masuk ke tombol tutup, Escape dan klik backdrop menutup, fokus kembali ke tombol pemicu, dan scroll halaman terkunci selama dialog terbuka.
- Accordion memakai tombol `aria-expanded` dan `aria-controls`; panel tertutup memakai atribut `hidden` setelah transisi; panah atas/bawah, Home, dan End berpindah antar pertanyaan.
- Semua kontrol memiliki focus ring putih 2px dengan offset; target sentuh minimal 44px (52px pada pointer kasar).
- Tanpa JavaScript, konten hero, Showcase, fitur, about, download, FAQ (semua jawaban terbuka), dan footer tetap terbaca.

## Catatan Hallmark

Proyek ini dibangun mengikuti Hallmark v2.0.0 jalur custom: pre-flight, arah `direction.md`, scaffold token dan base, hero lebih dulu, sweep `sloplint --render`, review hero, review finish dalam konteks baru, lalu satu batch perbaikan dan sweep ulang. Hasil akhir: static 0 FAIL / 0 WARN / 34 WAIVED (7b) / 1 ANSWERED (F3), render tier clean. Lihat `.hallmark/log.json` dan `.hallmark/picks.md` untuk keputusan lengkap.

**Material yang masih dibutuhkan (urut prioritas):**

1. **Satu screenshot aplikasi asli** (16:10, minimal 1600 x 1000 px) untuk mengganti bingkai Showcase.
2. **Detail fitur resmi per tier** (Soft, Medium, Danger) untuk memperkaya bagian Tier.
3. **URL sosial resmi lain** (Instagram, X, YouTube) untuk footer; Telegram sudah aktif.
