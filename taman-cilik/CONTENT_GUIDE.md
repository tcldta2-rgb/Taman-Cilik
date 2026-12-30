# Panduan Pengelolaan Konten Belajar (Content Management Guide)

Seluruh materi belajar di aplikasi **Taman Cilik** dipisahkan dari komponen UI dan disimpan di dalam folder `src/data/`.
Anda dapat menambah, mengubah, atau menghapus aktivitas belajar tanpa mengubah komponen React atau logika game.

## Lokasi File Konten

- `src/types/curriculum.ts` — Definisi tipe data TypeScript untuk 8 kategori dan 12 mekanik permainan.
- `src/data/categories.ts` — Informasi 8 kategori belajar dan 3 tingkat belajar.
- `src/data/activities/numbers.ts` — Modul 1: Angka & Berhitung.
- `src/data/activities/literacy.ts` — Modul 2: Huruf & Literasi Dini.
- `src/data/activities/shapes-colors.ts` — Modul 3: Bentuk & Warna.
- `src/data/activities/logic.ts` — Modul 4: Logika & Pemecahan Masalah.
- `src/data/activities/patterns.ts` — Modul 5: Pola & Urutan.
- `src/data/activities/fine-motor.ts` — Modul 6: Motorik Halus.
- `src/data/activities/my-world.ts` — Modul 7: Duniaku.
- `src/data/activities/emotions.ts` — Modul 8: Emosi & Sosial.
- `src/data/index.ts` — Penggabungan seluruh aktivitas (`ALL_ACTIVITIES`).

---


Setiap kategori kini punya dua file: file dasar (10 aktivitas awal) dan file perluasan dengan akhiran `-plus`
(`numbers-plus.ts`, `literacy-plus.ts`, `shapes-colors-plus.ts`, `logic-plus.ts`, `patterns-plus.ts`,
`fine-motor-plus.ts`, `my-world-plus.ts`, `emotions-plus.ts`). Keduanya digabung di `src/data/index.ts`,
sehingga aktivitas baru boleh ditambahkan ke file mana pun tanpa mengubah game engine atau routing.
Halaman `/kategori/[id]` dan `/bermain/[id]` dibuat otomatis (static export) dari daftar tersebut.

Panduan orang tua (tujuan belajar dan kegiatan di luar layar) ada di `src/data/parent-guide.ts`.

### Pemeriksaan otomatis konten

Jalankan `npm run check:content` (juga dijalankan oleh `npm run typecheck`). Skrip `scripts/check-content.cjs`
memeriksa ID unik, jawaban benar yang ada di pilihan, jumlah benda pada soal hitung, tepat satu slot kosong pada pola,
dan jumlah aktivitas per kategori. Jika gagal, deploy GitHub Pages ikut berhenti sehingga data rusak tidak tayang.


## Perluasan bertahap (batch) dan alat bantu

- **Batch:** aktivitas baru ditulis per batch di `src/data/activities/batches/batch-NN.ts` (campuran kategori),
  memakai pembantu di `src/data/builders.ts`: `act({ meta }, { payload })` membuat ID otomatis
  (`numbers-021`, `motor-021`, ...), mengisi tujuan belajar, tag, dan kalimat pujian bergilir;
  `o(...)` membuat pilihan gambar, `p(...)` membuat kotak pola atau pilihan bayangan.
- **Kolom tambahan (opsional):** `learningObjective` dan `tags`. Wajib untuk aktivitas baru, opsional untuk yang lama.
- **Ilustrasi:** selain SVG buatan sendiri, ada ilustrasi emoji Unicode (versi 11 ke bawah) di
  `EMOJI_ILLUSTRATIONS` pada `src/types/curriculum.ts`. Entri baru cukup ditambahkan di sana.
- **Jalur tebalan baru:** `line-diagonal-up`, `line-diagonal-down`, `arch`, `letter-v`, `letter-z`, `letter-l`, `maze-s`.
- **Katalog ringan:** `src/data/catalog.generated.ts` dibuat otomatis oleh `npm run generate:catalog`
  (juga dijalankan sebelum `npm run build`). Beranda, halaman kategori, dan dasbor memakainya agar tidak memuat seluruh data permainan.
- **ID lama dilindungi:** `scripts/id-manifest.json` berisi 160 ID awal. Validator gagal bila ada yang hilang atau berubah kategori/gameType.
- **Validasi:** `npm run validate:content`. Untuk aktivitas baru: instruksi dan pertanyaan maks. 8 kata, jumlah pilihan sesuai level,
  tanpa kata negatif, tag dan tujuan terisi, tanpa soal identik, posisi jawaban benar seimbang.
- **Contoh untuk ditinjau manusia:** `node scripts/sample-review.cjs 30 7 > docs/REVIEW_SAMPLE.md`.

## 1. Cara Menambah Aktivitas Baru

1. Buka file kategori yang sesuai di `src/data/activities/` (misalnya `src/data/activities/numbers.ts`).
2. Tambahkan objek aktivitas baru ke dalam array dengan `id` yang unik (misalnya `"numbers-011"`).
3. Pilih salah satu dari 12 `gameType` yang tersedia:
   - `"tap-answer"`
   - `"count-objects"`
   - `"drag-drop"`
   - `"picture-match"`
   - `"shadow-match"`
   - `"odd-one-out"`
   - `"complete-pattern"`
   - `"arrange-sequence"`
   - `"trace-shape"`
   - `"listen-choose"`
   - `"simple-puzzle"`
   - `"sorting-game"`
4. Simpan file. Aktivitas akan otomatis muncul di halaman kategori, pencarian urutan berikutnya, dan dasbor orang tua.

### Contoh Penambahan Aktivitas (`tap-answer`)

```ts
{
  id: "numbers-011",
  category: "numbers",
  title: "Hitung Bintang Kuning",
  level: 1,
  instruction: "Ayo cari angka yang cocok dengan jumlah bintang!",
  thumbnail: "star",
  gameType: "tap-answer",
  rounds: [
    {
      question: "Ada berapa bintang kuning?",
      visual: { kind: "group", illustration: "star", count: 4 },
      options: [
        { id: "3", label: "Tiga", number: 3, color: "#5AA9E6" },
        { id: "4", label: "Empat", number: 4, color: "#FF7B6B" },
        { id: "5", label: "Lima", number: 5, color: "#4ECDC4" },
      ],
      correctId: "4",
    },
  ],
  feedbackCorrect: "Hebat! Ada empat bintang kuning!",
  feedbackIncorrect: "Ayo hitung bintangnya sekali lagi ya!",
  hintText: "Ketuk sambil berhitung satu, dua, tiga, empat.",
}
```

### Contoh Penambahan Aktivitas (`count-objects`)

```ts
{
  id: "numbers-012",
  category: "numbers",
  title: "Hitung Tomat Merah",
  level: 2,
  instruction: "Ketuk setiap tomat merah untuk menghitung!",
  thumbnail: "tomato",
  gameType: "count-objects",
  rounds: [
    {
      question: "Ada berapa tomat merah?",
      illustration: "tomato",
      count: 5,
      options: [4, 5, 6],
    },
  ],
  feedbackCorrect: "Pintar! Ada lima tomat merah!",
  feedbackIncorrect: "Yuk ketuk gambar tomatnya satu per satu!",
}
```

---

## 2. Cara Mengedit Aktivitas

1. Cari aktivitas berdasarkan `id` atau `title` di file kategori terkait dalam `src/data/activities/`.
2. Ubah teks `title`, `instruction`, `question`, `options`, `correctId`, `feedbackCorrect`, `feedbackIncorrect`, atau `level` (`1`, `2`, atau `3`).
3. Jalankan `npm run typecheck` untuk memastikan struktur data tetap valid sebelum build atau deploy.

---

## 3. Cara Menghapus Aktivitas

1. Buka file kategori terkait di `src/data/activities/`.
2. Hapus blok objek aktivitas tersebut dari array.
3. Simpan file dan jalankan `npm run build` untuk memverifikasi tidak ada error.
   *(Catatan: Jika pengguna pernah menyimpan `id` yang dihapus di `localStorage`, halaman kategori & dasbor tetap aman dan mengabaikan ID yang tidak ditemukan.)*

---

## Daftar Ilustrasi yang Tersedia (`IllustrationId`)

Semua ilustrasi sudah tersedia dalam bentuk SVG vektor original di `src/components/illustrations/Illustration.tsx`, antara lain:
- **Karakter & Hewan**: `kiki-bunny`, `bobi-bear`, `sisi-duck`, `cici-cat`, `miko-monkey`, `lala-butterfly`, `dog`, `cow`, `bird`, `fish`, `frog`, `elephant`, `lion`
- **Buah & Sayur**: `apple`, `banana`, `orange`, `strawberry`, `watermelon`, `grapes`, `carrot`, `broccoli`, `tomato`, `corn`
- **Benda & Kendaraan**: `ball`, `teddy`, `car`, `bus`, `train`, `airplane`, `boat`, `bicycle`, `house`, `tree`, `flower`, `sun`, `cloud`, `rain`, `rainbow`, `star`, `moon`, `cup`, `spoon`, `plate`, `chair`, `bed`, `book`, `pencil`, `umbrella`, `shoes`, `shirt`, `toothbrush`, `soap`, `ice-cream`, `cake`, `balloon`, `drum`, `clock`, `basket`, `pond`, `forest`, `sky`
- **Tubuh, Keluarga, Emosi & Kebiasaan**: `eyes`, `nose`, `ears`, `hand`, `foot`, `mom`, `dad`, `grandma`, `baby`, `face-happy`, `face-sad`, `face-angry`, `face-scared`, `share-toys`, `wait-turn`, `say-thanks`, `wash-hands`, `help-friend`, `tidy-up`, `wake-up`, `sleep`, `eat-meal`, `play-park`
- **Bentuk**: `shape-circle`, `shape-square`, `shape-triangle`, `shape-rectangle`, `shape-star`, `shape-heart`
