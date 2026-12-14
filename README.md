# Kegiatan Magang Yudistira Valentino — Arsip LawGates 2026

Blog dokumentasi magang di **Interlace Studies Bali** (3 Agustus – 9 Desember 2026) dalam pengembangan platform regulasi & putusan hukum **LawGates**, dibangun ulang dengan gaya **Editorial Penerbitan & Rak Buku 3D Interaktif** (terinspirasi dari *Stripe Press*, *Swiss Editorial Typography*, dan *3D Book Mechanics*):

- **3 Rak Arsitektural (Milestone I–III, `6 – 7 – 6`)** dengan **19 Jilid Buku 3D** (`W01`–`W19`) yang memiliki ketebalan fisik sesuai kepadatan commit minggu itu, tepi blok kertas 3D, serta **desain sampul geometris unik** tiap minggu.
- **Interaksi Tarik & Putar 3D + Ambient Color Shift:** saat disentuh/di-hover, buku meluncur keluar dan berputar 3D memperlihatkan sampul depannya sembari warna latar galeri ikut bergeser halus.
- **Buka Buku 2 Halaman (*Two-Page Spread*) + Animasi Balik Halaman (*Page Flip*):** setiap buku terbuka menjadi bentangan 2 halaman fisik dengan pita pembatas buku, lipatan tengah (*gutter*), dan 3 lembar halaman (`01–02 Esai & Refleksi`, `03–04 Jurnal Harian`, `05–06 Arsip Git & Tim`).
- **Galeri Siang ↔ Lampu Meja Malam** (*Daylight / Study Lamp*) + **Suara Kertas Taktil** sintetis via Web Audio API (bisa di-mute kapan saja).
- **Indeks Katalog Swiss-Style & Kolofon Transparansi:** pencarian lintas 93 entri harian & git history, grafik ritme mingguan, serta pemisahan transparan antara **202 commit pribadi** (`yudis` / `YudistiraValentino`), **1.117 commit rekan tim** di `lawgates-project`, dan **25 commit** di `law-gates-scraping-ocr`.

## Menjalankan Lokal & Deploy

```bash
pnpm install
pnpm run dev
```

Build statis untuk **Vercel / GitHub Pages**:

```bash
pnpm run build
pnpm run preview
```

## Mengubah Konten & Identitas

- Identitas blog & disclaimer: `src/data/siteConfig.ts`
- Metadata Milestone I–III: `src/data/milestones.ts`
- Isi mingguan (`W01`–`W19`): `src/data/weeksPart1.ts`, `src/data/weeksPart2.ts`, `src/data/weeksPart3.ts`
- Desain sampul geometris 19 buku: `src/components/BookCoverArt.tsx`
