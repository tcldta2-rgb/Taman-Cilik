# Taman Cilik — Belajar & Bermain Bersama Kiki

Aplikasi edukasi web interaktif berbahasa Indonesia untuk anak usia ~3 tahun bersama maskot kelinci original **Kiki si Kelinci**. Dirancang untuk digunakan secara privat oleh keluarga dengan pendekatan bermain yang ramah, visual, tanpa iklan, tanpa pelacak, tanpa timer stres, dan dapat di-deploy sebagai situs statis (GitHub Pages) tanpa database eksternal.

## Fitur Utama

- **8 Kategori Belajar (160 Aktivitas, masing-masing 20 per kategori)**:
  - A. Angka & Berhitung (`numbers`, 20 aktivitas)
  - B. Huruf & Literasi Dini (`literacy`, 20 aktivitas)
  - C. Bentuk & Warna (`shapes-colors`, 20 aktivitas)
  - D. Logika & Pemecahan Masalah (`logic`, 20 aktivitas)
  - E. Pola & Urutan (`patterns`, 20 aktivitas)
  - F. Motorik Halus (`fine-motor`, 20 aktivitas)
  - G. Duniaku (`my-world`, 20 aktivitas)
  - H. Emosi & Sosial (`emotions`, 20 aktivitas)
- **12 Mekanik Permainan Interaktif**:
  1. `tap-answer` (Ketuk Jawaban Tepat)
  2. `count-objects` (Ketuk & Hitung Benda)
  3. `drag-drop` (Seret atau Ketuk ke Target)
  4. `picture-match` (Pasangkan Gambar)
  5. `shadow-match` (Cocokkan Bayangan)
  6. `odd-one-out` (Cari yang Berbeda)
  7. `complete-pattern` (Lengkapi Pola)
  8. `arrange-sequence` (Urutkan Langkah / Angka / Ukuran)
  9. `trace-shape` (Tebalkan Garis, Bentuk, & Hubungkan Titik)
  10. `listen-choose` (Dengarkan Suara & Pilih Gambar)
  11. `simple-puzzle` (Puzzle 2x2 & 3x1)
  12. `sorting-game` (Pilah Benda ke Keranjang)
- **Audio & Suara Bahasa Indonesia**:
  - Web Speech API (`id-ID`) untuk instruksi lisan, pelafalan angka/huruf, dan pujian positif.
  - Web Audio API untuk efek suara lembut dan musik latar opsional (berjalan 100% offline).
- **Dasbor Orang Tua dengan Parental Gate**:
  - Ringkasan progres positif, progres per kategori, topik favorit, saran eksplorasi ulang, kontrol audio, kustomisasi nama panggilan anak (opsional & lokal), dan reset progres.
- **Penyimpanan Lokal**: Menggunakan `localStorage` tanpa backend atau registrasi akun.

## Struktur Folder

```text
taman-cilik/
├── docs/
│   └── CONTENT_GUIDE.md
├── public/
│   └── manifest.webmanifest
├── src/
│   ├── app/
│   │   ├── bermain/[id]/page.tsx
│   │   ├── kategori/[id]/page.tsx
│   │   ├── orang-tua/page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── games/
│   │   ├── illustrations/
│   │   ├── mascot/
│   │   ├── parent/
│   │   └── ui/
│   ├── context/
│   │   ├── AudioContext.tsx
│   │   └── ProgressContext.tsx
│   ├── data/
│   │   ├── activities/
│   │   ├── categories.ts
│   │   └── index.ts
│   └── types/
│       └── curriculum.ts
├── next.config.ts
├── package.json
└── tsconfig.json
```

## Menjalankan Secara Lokal

```bash
cd taman-cilik
npm install
npm run dev
```

Buka `http://localhost:3000` di browser tablet, desktop, atau ponsel.

Untuk build produksi:

```bash
npm run typecheck
npm run build
```

## Panduan Mengelola Konten

Lihat [docs/CONTENT_GUIDE.md](./docs/CONTENT_GUIDE.md) untuk panduan lengkap cara menambah, mengedit, dan menghapus aktivitas.

## Deployment ke GitHub Pages

Aplikasi dibuild sebagai situs statis (`output: "export"`), sehingga hasilnya ada di folder `out/` dan tidak memerlukan server.

1. Pastikan isi folder `taman-cilik` (yang berisi `package.json`) menjadi **root** repositori GitHub. Repositori gratis harus berstatus **publik** agar bisa memakai GitHub Pages.
2. Push ke branch `main`.
3. Di repositori: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Workflow `.github/workflows/deploy.yml` akan berjalan otomatis (cek tab **Actions**). Setelah hijau, situs tersedia di `https://USERNAME.github.io/NAMA-REPO/`.
5. Setiap push berikutnya ke `main` men-deploy ulang secara otomatis.

Base path (`/NAMA-REPO`) ditentukan otomatis oleh workflow dari nama repositori. Jika repositori bernama `USERNAME.github.io`, base path dikosongkan. Saat `npm run dev` lokal, base path kosong sehingga tidak perlu pengaturan tambahan.

Catatan: karena situs statis, `npm start` tidak dipakai. Untuk mencoba hasil build secara lokal (tanpa base path), jalankan `npm run build` lalu `npx serve out`.

Progres belajar disimpan di `localStorage`, sehingga bersifat khusus untuk satu browser dan satu perangkat (dan satu alamat situs).

### Alternatif: Vercel

Kode tetap kompatibel dengan Vercel: impor repositori, pilih Framework Preset **Next.js**, tanpa environment variable. Jangan atur `NEXT_PUBLIC_BASE_PATH` di Vercel.
