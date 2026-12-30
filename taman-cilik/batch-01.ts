import { Activity } from "@/types/curriculum";
import { act, o, p } from "@/data/builders";

/**
 * Batch 01 — 50 aktivitas baru (numbers 021-027, literacy 021-027, shapes 021-026, logic 021-026,
 * patterns 021-025, motor 021-024, world 021-029, emotions 021-026).
 * Semua teks ditulis orisinal. Jangan mengubah ID yang sudah ada.
 */

const RED = "#FF595E";
const BLUE = "#5AA9E6";
const YEL = "#FFD166";
const GRN = "#52B788";
const PUR = "#9B5DE5";
const ORG = "#FF9F1C";
const PINK = "#FF85A1";

const num = (n: number, word: string, color: string) => o(`n${n}`, word, undefined, { number: n, color });
const ltr = (l: string, color: string) => o(`l-${l.toLowerCase()}`, l, undefined, { letter: l, color });
const swatch = (id: string, label: string, color: string) => o(id, label, undefined, { color });

export const BATCH_01_ACTIVITIES: Activity[] = [
  /* ===================== ANGKA & BERHITUNG ===================== */
  act(
    { cat: "numbers", n: 21, level: 1, title: "Hitung Rambutan", say: "Ayo hitung rambutannya!", thumb: "rambutan", goal: "Berhitung 1–3 dengan benda konkret", tags: ["buah-lokal", "berhitung"] },
    {
      gameType: "count-objects",
      rounds: [
        { question: "Ada berapa rambutan?", illustration: "rambutan", count: 2, options: [1, 2, 3] },
        { question: "Sekarang ada berapa rambutan?", illustration: "rambutan", count: 3, options: [2, 3, 4] },
      ],
    }
  ),
  act(
    { cat: "numbers", n: 22, level: 1, title: "Hitung Ayam di Kandang", say: "Hitung ayam di kandang!", thumb: "chicken", goal: "Berhitung 1–3 dan mengenal hewan ternak", tags: ["hewan-ternak", "berhitung"], hint: "Ketuk tiap ayam sambil menyebut angkanya." },
    {
      gameType: "count-objects",
      rounds: [
        { question: "Ada berapa ayam di kandang?", illustration: "chicken", count: 1, options: [1, 2, 3] },
        { question: "Sekarang ada berapa ayam?", illustration: "chicken", count: 2, options: [1, 2, 3] },
        { question: "Terakhir, ada berapa ayam?", illustration: "chicken", count: 3, options: [2, 3, 4] },
      ],
    }
  ),
  act(
    { cat: "numbers", n: 23, level: 1, title: "Beri Cici Dua Ikan", say: "Beri Cici dua ikan!", thumb: "fish", goal: "Mengambil sejumlah benda (dua) sesuai perintah", tags: ["hewan", "ambil-benda"] },
    {
      gameType: "drag-drop",
      config: {
        mode: "feed-count",
        question: "Beri Cici 2 ikan!",
        targetLabel: "Cici si Kucing",
        targetIllustration: "cici-cat",
        requiredCount: 2,
        items: [
          { id: "i1", label: "Ikan", illustration: "fish", isCorrect: true },
          { id: "b1", label: "Bola", illustration: "ball", isCorrect: false },
          { id: "i2", label: "Ikan", illustration: "fish", isCorrect: true },
          { id: "s1", label: "Sepatu", illustration: "shoes", isCorrect: false },
        ],
      },
    }
  ),
  act(
    { cat: "numbers", n: 24, level: 2, title: "Hitung Bintang di Langit", say: "Ayo hitung bintang di langit!", thumb: "star", goal: "Berhitung sampai 5 dengan benda tersebar", tags: ["bintang", "berhitung"] },
    {
      gameType: "count-objects",
      rounds: [
        { question: "Ada berapa bintang?", illustration: "star", count: 4, layout: "scatter", options: [3, 4, 5] },
        { question: "Sekarang ada berapa bintang?", illustration: "star", count: 5, layout: "scatter", options: [4, 5, 6] },
      ],
    }
  ),
  act(
    { cat: "numbers", n: 25, level: 2, title: "Pilih Angka yang Tepat", say: "Hitung gambar, lalu pilih angkanya!", thumb: "mango", goal: "Mencocokkan jumlah benda dengan lambang angka 3–5", tags: ["buah-lokal", "angka"] },
    {
      gameType: "tap-answer",
      rounds: [
        { question: "Ada berapa mangga?", visual: { kind: "group", illustration: "mango", count: 4 }, options: [num(3, "Tiga", BLUE), num(4, "Empat", GRN), num(5, "Lima", ORG)], correctId: "n4" },
        { question: "Ada berapa nanas?", visual: { kind: "group", illustration: "pineapple", count: 3 }, options: [num(3, "Tiga", BLUE), num(4, "Empat", GRN), num(2, "Dua", ORG)], correctId: "n3" },
        { question: "Ada berapa kelapa?", visual: { kind: "group", illustration: "coconut", count: 5 }, options: [num(3, "Tiga", BLUE), num(4, "Empat", GRN), num(5, "Lima", ORG)], correctId: "n5" },
      ],
    }
  ),
  act(
    { cat: "numbers", n: 26, level: 3, title: "Ambil Enam Bola", say: "Ambil enam bola untuk keranjang!", thumb: "ball", goal: "Mengambil sejumlah benda (enam) dengan satu-satu", tags: ["mainan", "ambil-benda"], hint: "Pilih bola sampai angkanya enam." },
    {
      gameType: "drag-drop",
      config: {
        mode: "feed-count",
        question: "Masukkan 6 bola ke keranjang!",
        targetLabel: "Keranjang Besar",
        targetIllustration: "basket",
        requiredCount: 6,
        items: [
          { id: "b1", label: "Bola", illustration: "ball", color: RED, isCorrect: true },
          { id: "t1", label: "Boneka Beruang", illustration: "teddy", isCorrect: false },
          { id: "b2", label: "Bola", illustration: "ball", color: BLUE, isCorrect: true },
          { id: "b3", label: "Bola", illustration: "ball", color: YEL, isCorrect: true },
          { id: "s1", label: "Sepatu", illustration: "shoes", isCorrect: false },
          { id: "b4", label: "Bola", illustration: "ball", color: GRN, isCorrect: true },
          { id: "b5", label: "Bola", illustration: "ball", color: PUR, isCorrect: true },
          { id: "b6", label: "Bola", illustration: "ball", color: ORG, isCorrect: true },
        ],
      },
    }
  ),
  act(
    { cat: "numbers", n: 27, level: 3, title: "Urutkan Angka 6 sampai 10", say: "Susun angka dari enam sampai sepuluh!", thumb: "bus", goal: "Mengurutkan angka 6–10", tags: ["urutan-angka"] },
    {
      gameType: "arrange-sequence",
      config: {
        question: "Susun angka dari 6 sampai 10!",
        correctOrder: [
          { id: "o6", label: "Enam", number: 6, color: RED },
          { id: "o7", label: "Tujuh", number: 7, color: ORG },
          { id: "o8", label: "Delapan", number: 8, color: GRN },
          { id: "o9", label: "Sembilan", number: 9, color: BLUE },
          { id: "o10", label: "Sepuluh", number: 10, color: PUR },
        ],
      },
    }
  ),

  /* ===================== HURUF & LITERASI DINI ===================== */
  act(
    { cat: "literacy", n: 21, level: 1, title: "Huruf Awal Benda", say: "Dengarkan, lalu pilih huruf awalnya!", thumb: "ball", goal: "Mengenal bunyi dan huruf awal kata", tags: ["huruf-awal"] },
    {
      gameType: "tap-answer",
      rounds: [
        { question: "Bola diawali huruf apa?", visual: { kind: "illustration", illustration: "ball", caption: "Bola" }, options: [ltr("K", PINK), ltr("B", YEL), ltr("M", BLUE)], correctId: "l-b" },
        { question: "Kucing diawali huruf apa?", visual: { kind: "illustration", illustration: "cici-cat", caption: "Kucing" }, options: [ltr("K", PINK), ltr("S", GRN), ltr("B", YEL)], correctId: "l-k" },
        { question: "Mobil diawali huruf apa?", visual: { kind: "illustration", illustration: "car", caption: "Mobil" }, options: [ltr("B", YEL), ltr("K", PINK), ltr("M", BLUE)], correctId: "l-m" },
      ],
    }
  ),
  act(
    { cat: "literacy", n: 22, level: 1, title: "Dengar Nama Hewan Ternak", say: "Dengarkan nama hewannya!", thumb: "goat", goal: "Menyimak dan menambah kosakata hewan ternak", tags: ["hewan-ternak", "menyimak"] },
    {
      gameType: "listen-choose",
      rounds: [
        { question: "Dengarkan, lalu ketuk gambarnya!", spokenText: "Ini adalah Kambing", options: [o("ayam", "Ayam", "chicken"), o("kambing", "Kambing", "goat"), o("sapi", "Sapi", "cow")], correctId: "kambing" },
        { question: "Dengarkan kata berikutnya!", spokenText: "Ini adalah Ayam", options: [o("ayam", "Ayam", "chicken"), o("sapi", "Sapi", "cow"), o("kambing", "Kambing", "goat")], correctId: "ayam" },
        { question: "Satu lagi, dengarkan baik-baik!", spokenText: "Ini adalah Sapi", options: [o("kambing", "Kambing", "goat"), o("ayam", "Ayam", "chicken"), o("sapi", "Sapi", "cow")], correctId: "sapi" },
      ],
    }
  ),
  act(
    { cat: "literacy", n: 23, level: 1, title: "Ketuk Huruf yang Disebut", say: "Ketuk huruf yang Kiki sebutkan!", thumb: "book", goal: "Mengenal bentuk huruf A, B, D, dan K", tags: ["huruf-besar"] },
    {
      gameType: "tap-answer",
      rounds: [
        { question: "Ketuk huruf A!", options: [ltr("B", YEL), ltr("A", RED), ltr("D", BLUE)], correctId: "l-a" },
        { question: "Sekarang ketuk huruf D!", options: [ltr("D", BLUE), ltr("A", RED), ltr("K", GRN)], correctId: "l-d" },
        { question: "Terakhir, ketuk huruf K!", options: [ltr("A", RED), ltr("D", BLUE), ltr("K", GRN)], correctId: "l-k" },
      ],
    }
  ),
  act(
    { cat: "literacy", n: 24, level: 2, title: "Pasangkan Huruf Besar dan Kecil", say: "Pasangkan huruf besar dan kecil!", thumb: "book", goal: "Mencocokkan huruf kapital dengan huruf kecil", tags: ["huruf-besar-kecil"] },
    {
      gameType: "picture-match",
      config: {
        question: "Pasangkan huruf besar dan kecil!",
        pairs: [
          { id: "p1", left: o("L1", "A", undefined, { letter: "A", color: RED }), right: o("R1", "a", undefined, { letter: "a", color: RED }) },
          { id: "p2", left: o("L2", "B", undefined, { letter: "B", color: BLUE }), right: o("R2", "b", undefined, { letter: "b", color: BLUE }) },
          { id: "p3", left: o("L3", "D", undefined, { letter: "D", color: GRN }), right: o("R3", "d", undefined, { letter: "d", color: GRN }) },
          { id: "p4", left: o("L4", "K", undefined, { letter: "K", color: ORG }), right: o("R4", "k", undefined, { letter: "k", color: ORG }) },
        ],
      },
    }
  ),
  act(
    { cat: "literacy", n: 25, level: 2, title: "Bunyi Awal Buah Lokal", say: "Pilih buah dengan bunyi awal yang sama!", thumb: "mango", goal: "Mengenal bunyi awal kata pada nama buah", tags: ["buah-lokal", "huruf-awal"] },
    {
      gameType: "tap-answer",
      rounds: [
        { question: "Mana yang diawali bunyi M?", visual: { kind: "letter", letter: "M", color: BLUE }, options: [o("apel", "Apel", "apple"), o("mangga", "Mangga", "mango"), o("pisang", "Pisang", "banana")], correctId: "mangga" },
        { question: "Mana yang diawali bunyi R?", visual: { kind: "letter", letter: "R", color: RED }, options: [o("rambutan", "Rambutan", "rambutan"), o("salak", "Salak", "salak"), o("pisang", "Pisang", "banana")], correctId: "rambutan" },
        { question: "Mana yang diawali bunyi S?", visual: { kind: "letter", letter: "S", color: GRN }, options: [o("jeruk", "Jeruk", "orange"), o("anggur", "Anggur", "grapes"), o("salak", "Salak", "salak")], correctId: "salak" },
      ],
    }
  ),
  act(
    { cat: "literacy", n: 26, level: 3, title: "Cerita Pergi ke Pasar", say: "Susun gambar cerita pergi ke pasar!", thumb: "becak", goal: "Menyusun gambar menjadi cerita yang berurutan", tags: ["cerita-bergambar", "urutan"] },
    {
      gameType: "arrange-sequence",
      config: {
        question: "Urutkan cerita pergi ke pasar!",
        correctOrder: [
          { id: "wake", label: "Bangun Pagi", illustration: "wake-up" },
          { id: "becak", label: "Naik Becak", illustration: "becak" },
          { id: "buy", label: "Membeli Rambutan", illustration: "rambutan" },
          { id: "home", label: "Pulang ke Rumah", illustration: "house" },
        ],
      },
    }
  ),
  act(
    { cat: "literacy", n: 27, level: 3, title: "Huruf Pertama Benda Rumah", say: "Pilih huruf pertama nama benda!", thumb: "chair", goal: "Menentukan huruf awal dari nama benda sehari-hari", tags: ["benda-rumah", "huruf-awal"] },
    {
      gameType: "tap-answer",
      rounds: [
        { question: "Kursi diawali huruf apa?", visual: { kind: "illustration", illustration: "chair", caption: "Kursi" }, options: [ltr("P", PINK), ltr("K", GRN), ltr("S", BLUE), ltr("M", YEL)], correctId: "l-k" },
        { question: "Piring diawali huruf apa?", visual: { kind: "illustration", illustration: "plate", caption: "Piring" }, options: [ltr("S", BLUE), ltr("T", RED), ltr("P", PINK)], correctId: "l-p" },
        { question: "Sendok diawali huruf apa?", visual: { kind: "illustration", illustration: "spoon", caption: "Sendok" }, options: [ltr("S", BLUE), ltr("D", GRN), ltr("K", ORG), ltr("B", YEL)], correctId: "l-s" },
      ],
    }
  ),

  /* ===================== BENTUK & WARNA ===================== */
  act(
    { cat: "shapes-colors", n: 21, level: 1, title: "Cari Buah Berwarna", say: "Cari buah sesuai warnanya!", thumb: "banana", goal: "Mengenal warna kuning, merah, dan hijau", tags: ["warna", "buah"] },
    {
      gameType: "tap-answer",
      rounds: [
        { question: "Mana yang berwarna kuning?", options: [o("stroberi", "Stroberi", "strawberry"), o("pisang", "Pisang", "banana"), o("brokoli", "Brokoli", "broccoli")], correctId: "pisang" },
        { question: "Mana yang berwarna merah?", options: [o("tomat", "Tomat", "tomato"), o("brokoli", "Brokoli", "broccoli"), o("pisang", "Pisang", "banana")], correctId: "tomat" },
        { question: "Mana yang berwarna hijau?", options: [o("pisang", "Pisang", "banana"), o("stroberi", "Stroberi", "strawberry"), o("brokoli", "Brokoli", "broccoli")], correctId: "brokoli" },
      ],
    }
  ),
  act(
    { cat: "shapes-colors", n: 22, level: 1, title: "Warna Langit dan Daun", say: "Pilih warna yang tepat!", thumb: "sky", goal: "Menghubungkan warna dengan benda di alam", tags: ["warna", "alam"] },
    {
      gameType: "tap-answer",
      rounds: [
        { question: "Langit berwarna apa?", visual: { kind: "illustration", illustration: "sky", caption: "Langit" }, options: [swatch("biru", "Biru", BLUE), swatch("hijau", "Hijau", GRN), swatch("merah", "Merah", RED)], correctId: "biru" },
        { question: "Daun berwarna apa?", visual: { kind: "illustration", illustration: "leaf", caption: "Daun" }, options: [swatch("merah", "Merah", RED), swatch("kuning", "Kuning", YEL), swatch("hijau", "Hijau", GRN)], correctId: "hijau" },
        { question: "Matahari berwarna apa?", visual: { kind: "illustration", illustration: "sun", caption: "Matahari" }, options: [swatch("biru", "Biru", BLUE), swatch("kuning", "Kuning", YEL), swatch("hijau", "Hijau", GRN)], correctId: "kuning" },
      ],
    }
  ),
  act(
    { cat: "shapes-colors", n: 23, level: 2, title: "Pilah Buah Menurut Warna", say: "Pilah buah menurut warnanya!", thumb: "strawberry", goal: "Mengelompokkan benda berdasarkan warna", tags: ["warna", "buah", "mengelompokkan"] },
    {
      gameType: "sorting-game",
      config: {
        question: "Taruh buah di keranjang warna yang sama!",
        bins: [
          { id: "red", label: "Merah", color: RED, illustration: "basket" },
          { id: "yellow", label: "Kuning", color: YEL, illustration: "basket" },
        ],
        items: [
          { id: "i1", label: "Stroberi", illustration: "strawberry", correctBinId: "red" },
          { id: "i2", label: "Pisang", illustration: "banana", correctBinId: "yellow" },
          { id: "i3", label: "Tomat", illustration: "tomato", correctBinId: "red" },
          { id: "i4", label: "Jagung", illustration: "corn", correctBinId: "yellow" },
          { id: "i5", label: "Ceri", illustration: "cherry", correctBinId: "red" },
          { id: "i6", label: "Lemon", illustration: "lemon", correctBinId: "yellow" },
        ],
      },
    }
  ),
  act(
    { cat: "shapes-colors", n: 24, level: 2, title: "Bentuk di Sekitar Rumah", say: "Cari benda dengan bentuk yang sama!", thumb: "door", goal: "Mengenali bentuk dasar pada benda di rumah", tags: ["bentuk", "benda-rumah"] },
    {
      gameType: "tap-answer",
      rounds: [
        { question: "Mana yang berbentuk persegi panjang?", visual: { kind: "illustration", illustration: "shape-rectangle", color: BLUE }, options: [o("bola", "Bola", "ball"), o("pintu", "Pintu", "door"), o("jeruk", "Jeruk", "orange")], correctId: "pintu" },
        { question: "Mana yang berbentuk lingkaran?", visual: { kind: "illustration", illustration: "shape-circle", color: RED }, options: [o("jam", "Jam Dinding", "clock"), o("pintu", "Pintu", "door"), o("buku", "Buku", "book")], correctId: "jam" },
        { question: "Mana yang berbentuk hati?", visual: { kind: "illustration", illustration: "shape-heart", color: PINK }, options: [o("buku", "Buku", "book"), o("bola", "Bola", "ball"), o("hati", "Hati", "heart")], correctId: "hati" },
      ],
    }
  ),
  act(
    { cat: "shapes-colors", n: 25, level: 3, title: "Pasangkan Benda dan Bentuknya", say: "Pasangkan bentuk dengan bendanya!", thumb: "shape-square", goal: "Menghubungkan bentuk dasar dengan benda nyata", tags: ["bentuk", "mencocokkan"] },
    {
      gameType: "picture-match",
      config: {
        question: "Pasangkan bentuk dengan bendanya!",
        pairs: [
          { id: "p1", left: o("l1", "Lingkaran", "shape-circle", { color: RED }), right: o("r1", "Jam Dinding", "clock") },
          { id: "p2", left: o("l2", "Persegi Panjang", "shape-rectangle", { color: BLUE }), right: o("r2", "Pintu", "door") },
          { id: "p3", left: o("l3", "Persegi", "shape-square", { color: GRN }), right: o("r3", "Kotak Kado", "gift") },
        ],
      },
    }
  ),
  act(
    { cat: "shapes-colors", n: 26, level: 3, title: "Campur Warna", say: "Campur dua warna, jadi apa?", thumb: "balloon", goal: "Mengenal warna sekunder dari campuran warna primer", tags: ["warna-sekunder"] },
    {
      gameType: "tap-answer",
      rounds: [
        { question: "Biru dan kuning jadi warna apa?", options: [swatch("oranye", "Oranye", ORG), swatch("hijau", "Hijau", GRN), swatch("ungu", "Ungu", PUR)], correctId: "hijau" },
        { question: "Merah dan kuning jadi warna apa?", options: [swatch("oranye", "Oranye", ORG), swatch("ungu", "Ungu", PUR), swatch("hijau", "Hijau", GRN)], correctId: "oranye" },
        { question: "Merah dan biru jadi warna apa?", options: [swatch("hijau", "Hijau", GRN), swatch("oranye", "Oranye", ORG), swatch("ungu", "Ungu", PUR)], correctId: "ungu" },
      ],
    }
  ),

  /* ===================== LOGIKA & PEMECAHAN MASALAH ===================== */
  act(
    { cat: "logic", n: 21, level: 1, title: "Cari yang Berbeda", say: "Cari gambar yang berbeda!", thumb: "banana", goal: "Membandingkan gambar dan menemukan yang berbeda", tags: ["berbeda", "klasifikasi"] },
    {
      gameType: "odd-one-out",
      rounds: [
        { question: "Mana buah yang berbeda?", items: [o("a1", "Apel", "apple"), o("a2", "Apel", "apple"), o("p1", "Pisang", "banana")], correctId: "p1", explanation: "Betul! Yang ini pisang, yang lain apel." },
        { question: "Mana hewan yang berbeda?", items: [o("s1", "Sapi", "cow"), o("y1", "Ayam", "chicken"), o("s2", "Sapi", "cow")], correctId: "y1", explanation: "Tepat! Yang ini ayam, yang lain sapi." },
        { question: "Mana kendaraan yang berbeda?", items: [o("b1", "Bus", "bus"), o("m1", "Mobil", "car"), o("m2", "Mobil", "car")], correctId: "b1", explanation: "Benar! Yang ini bus, yang lain mobil." },
      ],
    }
  ),
  act(
    { cat: "logic", n: 22, level: 1, title: "Bayangan Buah", say: "Cari bayangan buah yang sama!", thumb: "mango", goal: "Mencocokkan benda dengan bayangannya", tags: ["bayangan", "buah"] },
    {
      gameType: "shadow-match",
      rounds: [
        { question: "Mana bayangan mangga?", targetIllustration: "mango", targetLabel: "Mangga", options: [p("apel", "Apel", "apple"), p("mangga", "Mangga", "mango"), p("pisang", "Pisang", "banana")], correctId: "mangga" },
        { question: "Mana bayangan pisang?", targetIllustration: "banana", targetLabel: "Pisang", options: [p("pisang", "Pisang", "banana"), p("jeruk", "Jeruk", "orange"), p("anggur", "Anggur", "grapes")], correctId: "pisang" },
        { question: "Mana bayangan nanas?", targetIllustration: "pineapple", targetLabel: "Nanas", options: [p("apel", "Apel", "apple"), p("jeruk", "Jeruk", "orange"), p("nanas", "Nanas", "pineapple")], correctId: "nanas" },
      ],
    }
  ),
  act(
    { cat: "logic", n: 23, level: 2, title: "Benda Ini di Mana?", say: "Taruh benda di tempatnya!", thumb: "bed", goal: "Mengelompokkan benda menurut tempat penggunaannya", tags: ["benda-rumah", "mengelompokkan"] },
    {
      gameType: "sorting-game",
      config: {
        question: "Benda ini ada di dapur atau kamar?",
        bins: [
          { id: "kitchen", label: "Dapur", color: ORG, illustration: "plate" },
          { id: "bedroom", label: "Kamar Tidur", color: PUR, illustration: "bed" },
        ],
        items: [
          { id: "i1", label: "Sendok", illustration: "spoon", correctBinId: "kitchen" },
          { id: "i2", label: "Kasur", illustration: "bed", correctBinId: "bedroom" },
          { id: "i3", label: "Mangkuk", illustration: "bowl", correctBinId: "kitchen" },
          { id: "i4", label: "Boneka Beruang", illustration: "teddy", correctBinId: "bedroom" },
          { id: "i5", label: "Garpu", illustration: "fork", correctBinId: "kitchen" },
          { id: "i6", label: "Lampu Tidur", illustration: "lamp", correctBinId: "bedroom" },
        ],
      },
    }
  ),
  act(
    { cat: "logic", n: 24, level: 2, title: "Siapa Induknya? Hewan Ternak", say: "Pasangkan induk dan anaknya!", thumb: "chicken", goal: "Mencocokkan induk dengan anak hewan", tags: ["hewan-ternak", "induk-anak"] },
    {
      gameType: "picture-match",
      config: {
        question: "Pasangkan induk dengan anaknya!",
        pairs: [
          { id: "p1", left: o("l1", "Induk Ayam", "chicken"), right: o("r1", "Anak Ayam", "chicken", { scale: 0.6 }) },
          { id: "p2", left: o("l2", "Induk Kambing", "goat"), right: o("r2", "Anak Kambing", "goat", { scale: 0.6 }) },
          { id: "p3", left: o("l3", "Induk Domba", "sheep"), right: o("r3", "Anak Domba", "sheep", { scale: 0.6 }) },
        ],
      },
    }
  ),
  act(
    { cat: "logic", n: 25, level: 3, title: "Puzzle Becak", say: "Susun potongan gambar becak!", thumb: "becak", goal: "Menyusun potongan gambar menjadi utuh", tags: ["puzzle", "kendaraan"] },
    { gameType: "simple-puzzle", config: { question: "Pasang potongan puzzle becak!", illustration: "becak", gridType: "2x2" } }
  ),
  act(
    { cat: "logic", n: 26, level: 3, title: "Mana yang Tidak Bisa Dimakan?", say: "Cari benda yang tidak bisa dimakan!", thumb: "shoes", goal: "Mengklasifikasikan benda makanan dan bukan makanan", tags: ["klasifikasi", "makanan"] },
    {
      gameType: "odd-one-out",
      rounds: [
        { question: "Mana yang tidak bisa dimakan?", items: [o("apel", "Apel", "apple"), o("pisang", "Pisang", "banana"), o("sepatu", "Sepatu", "shoes"), o("anggur", "Anggur", "grapes")], correctId: "sepatu", explanation: "Tepat! Sepatu dipakai di kaki, bukan dimakan." },
        { question: "Mana yang tidak bisa dimakan?", items: [o("roti", "Roti", "bread"), o("telur", "Telur", "egg"), o("bola", "Bola", "ball"), o("susu", "Susu", "milk")], correctId: "bola", explanation: "Betul! Bola dipakai bermain, bukan dimakan." },
        { question: "Mana yang tidak bisa dimakan?", items: [o("kunci", "Kunci", "key"), o("nasi", "Nasi", "rice-bowl"), o("mi", "Mi", "noodles"), o("kue", "Kue", "cupcake")], correctId: "kunci", explanation: "Benar! Kunci dipakai membuka pintu." },
      ],
    }
  ),

  /* ===================== POLA & URUTAN ===================== */
  act(
    { cat: "patterns", n: 21, level: 1, title: "Pola Daun dan Bunga", say: "Lanjutkan pola daun dan bunga!", thumb: "flower", goal: "Melanjutkan pola AB dengan gambar alam", tags: ["pola-ab", "alam"] },
    {
      gameType: "complete-pattern",
      rounds: [
        { question: "Daun, bunga, daun, bunga... lalu apa?", sequence: [p("s1", "Daun", "leaf"), p("s2", "Bunga", "flower"), p("s3", "Daun", "leaf"), p("s4", "Bunga", "flower"), null], options: [p("flower", "Bunga", "flower"), p("leaf", "Daun", "leaf")], correctId: "leaf" },
        { question: "Bunga, daun, bunga... lalu apa?", sequence: [p("s1", "Bunga", "flower"), p("s2", "Daun", "leaf"), p("s3", "Bunga", "flower"), null], options: [p("flower", "Bunga", "flower"), p("leaf", "Daun", "leaf")], correctId: "leaf" },
      ],
    }
  ),
  act(
    { cat: "patterns", n: 22, level: 1, title: "Pola Ayam dan Bebek", say: "Lanjutkan pola ayam dan bebek!", thumb: "chicken", goal: "Melanjutkan pola AB dengan hewan", tags: ["pola-ab", "hewan"] },
    {
      gameType: "complete-pattern",
      rounds: [
        { question: "Ayam, bebek, ayam, bebek... lalu apa?", sequence: [p("s1", "Ayam", "chicken"), p("s2", "Bebek", "sisi-duck"), p("s3", "Ayam", "chicken"), p("s4", "Bebek", "sisi-duck"), null], options: [p("duck", "Bebek", "sisi-duck"), p("chicken", "Ayam", "chicken")], correctId: "chicken" },
        { question: "Ayam, bebek, ayam... lalu apa?", sequence: [p("s1", "Ayam", "chicken"), p("s2", "Bebek", "sisi-duck"), p("s3", "Ayam", "chicken"), null], options: [p("chicken", "Ayam", "chicken"), p("duck", "Bebek", "sisi-duck"), p("cow", "Sapi", "cow")], correctId: "duck" },
      ],
    }
  ),
  act(
    { cat: "patterns", n: 23, level: 2, title: "Pola Matahari dan Bulan", say: "Lanjutkan pola dua sama, satu beda!", thumb: "sun", goal: "Melanjutkan pola AAB", tags: ["pola-aab", "langit"] },
    {
      gameType: "complete-pattern",
      rounds: [
        { question: "Matahari, matahari, bulan... lalu apa?", sequence: [p("s1", "Matahari", "sun"), p("s2", "Matahari", "sun"), p("s3", "Bulan", "moon"), p("s4", "Matahari", "sun"), p("s5", "Matahari", "sun"), null], options: [p("moon", "Bulan", "moon"), p("sun", "Matahari", "sun"), p("star", "Bintang", "star")], correctId: "moon" },
        { question: "Bulan, bulan, bintang... lalu apa?", sequence: [p("s1", "Bulan", "moon"), p("s2", "Bulan", "moon"), p("s3", "Bintang", "star"), p("s4", "Bulan", "moon"), p("s5", "Bulan", "moon"), null], options: [p("sun", "Matahari", "sun"), p("moon", "Bulan", "moon"), p("star", "Bintang", "star")], correctId: "star" },
      ],
    }
  ),
  act(
    { cat: "patterns", n: 24, level: 2, title: "Pola Hewan Laut", say: "Lanjutkan pola hewan laut!", thumb: "crab", goal: "Melanjutkan pola ABB", tags: ["pola-abb", "hewan-laut"] },
    {
      gameType: "complete-pattern",
      rounds: [
        { question: "Ikan, kepiting, kepiting, ikan, kepiting... lalu?", sequence: [p("s1", "Ikan", "tropical-fish"), p("s2", "Kepiting", "crab"), p("s3", "Kepiting", "crab"), p("s4", "Ikan", "tropical-fish"), p("s5", "Kepiting", "crab"), null], options: [p("fish", "Ikan", "tropical-fish"), p("dolphin", "Lumba-lumba", "dolphin"), p("crab", "Kepiting", "crab")], correctId: "crab" },
        { question: "Gurita, ikan, ikan, gurita, ikan... lalu?", sequence: [p("s1", "Gurita", "octopus"), p("s2", "Ikan", "tropical-fish"), p("s3", "Ikan", "tropical-fish"), p("s4", "Gurita", "octopus"), p("s5", "Ikan", "tropical-fish"), null], options: [p("octopus", "Gurita", "octopus"), p("fish", "Ikan", "tropical-fish"), p("turtle", "Kura-kura", "turtle")], correctId: "fish" },
      ],
    }
  ),
  act(
    { cat: "patterns", n: 25, level: 3, title: "Urutan Berangkat Sekolah", say: "Susun kegiatan sebelum berangkat sekolah!", thumb: "backpack", goal: "Memahami urutan kegiatan harian", tags: ["rutinitas", "urutan"] },
    {
      gameType: "arrange-sequence",
      config: {
        question: "Urutkan kegiatan sebelum berangkat sekolah!",
        correctOrder: [
          { id: "wake", label: "Bangun Tidur", illustration: "wake-up" },
          { id: "bath", label: "Mandi", illustration: "shower" },
          { id: "dress", label: "Pakai Baju", illustration: "shirt" },
          { id: "eat", label: "Sarapan", illustration: "eat-meal" },
        ],
      },
    }
  ),

  /* ===================== MOTORIK HALUS ===================== */
  act(
    { cat: "fine-motor", n: 21, level: 1, title: "Tebalkan Garis Miring", say: "Tarik garis miring ke layang-layang!", thumb: "kite", goal: "Menarik garis miring dengan jari", tags: ["garis-miring", "tebalkan"] },
    { gameType: "trace-shape", config: { question: "Geser jari dari Kiki naik ke layang-layang!", pathType: "line-diagonal-up", startIllustration: "kiki-bunny", endIllustration: "kite", color: ORG } }
  ),
  act(
    { cat: "fine-motor", n: 22, level: 1, title: "Pindahkan Dua Apel", say: "Pindahkan dua apel ke keranjang!", thumb: "apple", goal: "Memindahkan benda dengan ketukan atau seretan", tags: ["pindahkan", "buah"] },
    {
      gameType: "drag-drop",
      config: {
        mode: "feed-count",
        question: "Pindahkan 2 apel ke keranjang!",
        targetLabel: "Keranjang Apel",
        targetIllustration: "basket",
        requiredCount: 2,
        items: [
          { id: "a1", label: "Apel", illustration: "apple", isCorrect: true },
          { id: "c1", label: "Mobil", illustration: "car", isCorrect: false },
          { id: "a2", label: "Apel", illustration: "apple", isCorrect: true },
          { id: "s1", label: "Sepatu", illustration: "shoes", isCorrect: false },
        ],
      },
    }
  ),
  act(
    { cat: "fine-motor", n: 23, level: 2, title: "Tebalkan Lengkungan", say: "Bantu bebek melompat ke kolam!", thumb: "sisi-duck", goal: "Menarik garis lengkung dengan jari", tags: ["garis-lengkung", "tebalkan"] },
    { gameType: "trace-shape", config: { question: "Ikuti garis lengkung dari bebek ke kolam!", pathType: "arch", startIllustration: "sisi-duck", endIllustration: "pond", color: BLUE } }
  ),
  act(
    { cat: "fine-motor", n: 24, level: 3, title: "Jalan Labirin Sederhana", say: "Antar becak lewat jalan berkelok!", thumb: "becak", goal: "Mengikuti jalur berbelok seperti labirin sederhana", tags: ["labirin", "tebalkan"] },
    { gameType: "trace-shape", config: { question: "Ikuti jalan berkelok sampai ke rumah!", pathType: "maze-s", startIllustration: "becak", endIllustration: "house", color: GRN } }
  ),

  /* ===================== DUNIAKU ===================== */
  act(
    { cat: "my-world", n: 21, level: 1, title: "Kenali Buah Lokal", say: "Cari buah yang Kiki sebutkan!", thumb: "rambutan", goal: "Mengenal buah-buahan khas Indonesia", tags: ["buah-lokal"] },
    {
      gameType: "tap-answer",
      rounds: [
        { question: "Mana yang rambutan?", options: [o("apel", "Apel", "apple"), o("rambutan", "Rambutan", "rambutan"), o("jeruk", "Jeruk", "orange")], correctId: "rambutan" },
        { question: "Mana yang salak?", options: [o("pisang", "Pisang", "banana"), o("anggur", "Anggur", "grapes"), o("salak", "Salak", "salak")], correctId: "salak" },
        { question: "Mana yang mangga?", options: [o("mangga", "Mangga", "mango"), o("stroberi", "Stroberi", "strawberry"), o("tomat", "Tomat", "tomato")], correctId: "mangga" },
      ],
    }
  ),
  act(
    { cat: "my-world", n: 22, level: 1, title: "Hewan Ternak", say: "Kenali hewan ternak di kandang!", thumb: "goat", goal: "Mengenal ciri dan manfaat hewan ternak", tags: ["hewan-ternak"] },
    {
      gameType: "tap-answer",
      rounds: [
        { question: "Hewan mana yang bertelur?", options: [o("sapi", "Sapi", "cow"), o("ayam", "Ayam", "chicken"), o("kambing", "Kambing", "goat")], correctId: "ayam" },
        { question: "Siapa yang bersuara embeek?", options: [o("kambing", "Kambing", "goat"), o("ayam", "Ayam", "chicken"), o("sapi", "Sapi", "cow")], correctId: "kambing" },
        { question: "Hewan mana yang memberi susu?", options: [o("ayam", "Ayam", "chicken"), o("kuda", "Kuda", "horse"), o("sapi", "Sapi", "cow")], correctId: "sapi" },
      ],
    }
  ),
  act(
    { cat: "my-world", n: 23, level: 1, title: "Kendaraan Khas Indonesia", say: "Cari kendaraan yang Kiki sebutkan!", thumb: "bajaj", goal: "Mengenal kendaraan di sekitar kita", tags: ["kendaraan", "bajaj", "becak"] },
    {
      gameType: "tap-answer",
      rounds: [
        { question: "Mana yang bajaj?", options: [o("becak", "Becak", "becak"), o("bajaj", "Bajaj", "bajaj"), o("mobil", "Mobil", "car")], correctId: "bajaj" },
        { question: "Mana yang becak?", options: [o("bajaj", "Bajaj", "bajaj"), o("sepeda", "Sepeda", "bicycle"), o("becak", "Becak", "becak")], correctId: "becak" },
        { question: "Mana yang sepeda motor?", options: [o("motor", "Sepeda Motor", "motorcycle"), o("bus", "Bus", "bus"), o("kereta", "Kereta", "train")], correctId: "motor" },
      ],
    }
  ),
  act(
    { cat: "my-world", n: 24, level: 1, title: "Fungsi Mulut dan Gigi", say: "Ayo kenali tugas tubuhmu!", thumb: "tooth", goal: "Mengenal fungsi gigi, lidah, dan mata", tags: ["anggota-tubuh"] },
    {
      gameType: "tap-answer",
      rounds: [
        { question: "Kita mengunyah dengan apa?", options: [o("mata", "Mata", "eyes"), o("gigi", "Gigi", "tooth"), o("telinga", "Telinga", "ears")], correctId: "gigi" },
        { question: "Kita merasakan rasa dengan apa?", options: [o("lidah", "Lidah", "tongue"), o("hidung", "Hidung", "nose"), o("tangan", "Tangan", "hand")], correctId: "lidah" },
        { question: "Kita melihat dengan apa?", options: [o("telinga", "Telinga", "ears"), o("kaki", "Kaki", "foot"), o("mata", "Mata", "eyes")], correctId: "mata" },
      ],
    }
  ),
  act(
    { cat: "my-world", n: 25, level: 2, title: "Hewan Darat atau Laut", say: "Pilah hewan darat dan hewan laut!", thumb: "crab", goal: "Mengelompokkan hewan menurut tempat hidupnya", tags: ["habitat", "hewan"] },
    {
      gameType: "sorting-game",
      config: {
        question: "Hewan ini hidup di darat atau di laut?",
        bins: [
          { id: "land", label: "Darat", color: GRN, illustration: "forest" },
          { id: "sea", label: "Laut", color: BLUE, illustration: "sea-wave" },
        ],
        items: [
          { id: "i1", label: "Sapi", illustration: "cow", correctBinId: "land" },
          { id: "i2", label: "Ikan", illustration: "tropical-fish", correctBinId: "sea" },
          { id: "i3", label: "Harimau", illustration: "tiger", correctBinId: "land" },
          { id: "i4", label: "Kepiting", illustration: "crab", correctBinId: "sea" },
          { id: "i5", label: "Kambing", illustration: "goat", correctBinId: "land" },
          { id: "i6", label: "Gurita", illustration: "octopus", correctBinId: "sea" },
        ],
      },
    }
  ),
  act(
    { cat: "my-world", n: 26, level: 2, title: "Buah atau Sayur Lokal", say: "Pilah buah dan sayur!", thumb: "basket", goal: "Membedakan buah dan sayur", tags: ["buah-lokal", "sayur", "mengelompokkan"] },
    {
      gameType: "sorting-game",
      config: {
        question: "Ini buah atau sayur?",
        bins: [
          { id: "fruit", label: "Buah", color: RED, illustration: "basket" },
          { id: "veg", label: "Sayur", color: GRN, illustration: "basket" },
        ],
        items: [
          { id: "i1", label: "Mangga", illustration: "mango", correctBinId: "fruit" },
          { id: "i2", label: "Wortel", illustration: "carrot", correctBinId: "veg" },
          { id: "i3", label: "Rambutan", illustration: "rambutan", correctBinId: "fruit" },
          { id: "i4", label: "Timun", illustration: "cucumber", correctBinId: "veg" },
          { id: "i5", label: "Pisang", illustration: "banana", correctBinId: "fruit" },
          { id: "i6", label: "Sawi", illustration: "leafy-greens", correctBinId: "veg" },
        ],
      },
    }
  ),
  act(
    { cat: "my-world", n: 27, level: 2, title: "Hewan dan Makanannya", say: "Pasangkan hewan dengan makanannya!", thumb: "carrot", goal: "Menghubungkan hewan dengan makanan kesukaannya", tags: ["hewan", "makanan"] },
    {
      gameType: "picture-match",
      config: {
        question: "Pasangkan hewan dengan makanannya!",
        pairs: [
          { id: "p1", left: o("l1", "Kelinci", "kiki-bunny"), right: o("r1", "Wortel", "carrot") },
          { id: "p2", left: o("l2", "Monyet", "miko-monkey"), right: o("r2", "Pisang", "banana") },
          { id: "p3", left: o("l3", "Ayam", "chicken"), right: o("r3", "Jagung", "corn") },
          { id: "p4", left: o("l4", "Lebah", "bee"), right: o("r4", "Bunga", "flower") },
        ],
      },
    }
  ),
  act(
    { cat: "my-world", n: 28, level: 3, title: "Dari Padi Menjadi Nasi", say: "Susun perjalanan padi menjadi nasi!", thumb: "rice-plant", goal: "Memahami asal makanan pokok", tags: ["padi", "urutan", "makanan"] },
    {
      gameType: "arrange-sequence",
      config: {
        question: "Urutkan dari padi muda sampai nasi!",
        correctOrder: [
          { id: "s1", label: "Padi Muda", illustration: "seedling" },
          { id: "s2", label: "Padi Menguning", illustration: "rice-plant" },
          { id: "s3", label: "Nasi Siap Dimakan", illustration: "rice-bowl" },
        ],
      },
    }
  ),
  act(
    { cat: "my-world", n: 29, level: 3, title: "Kendaraan dan Tugasnya", say: "Pasangkan kendaraan dengan tugasnya!", thumb: "ambulance", goal: "Mengenal kendaraan penolong dan tugasnya", tags: ["kendaraan", "profesi"] },
    {
      gameType: "picture-match",
      config: {
        question: "Pasangkan kendaraan dengan temannya!",
        pairs: [
          { id: "p1", left: o("l1", "Ambulans", "ambulance"), right: o("r1", "Dokter", "doctor") },
          { id: "p2", left: o("l2", "Mobil Pemadam", "fire-truck"), right: o("r2", "Air", "droplet") },
          { id: "p3", left: o("l3", "Mobil Polisi", "police-car"), right: o("r3", "Polisi", "police") },
        ],
      },
    }
  ),

  /* ===================== EMOSI & SOSIAL ===================== */
  act(
    { cat: "emotions", n: 21, level: 1, title: "Wajah Kaget", say: "Tebak perasaan Kiki!", thumb: "face-surprised", goal: "Mengenali perasaan kaget dari cerita pendek", tags: ["perasaan", "kaget"] },
    {
      gameType: "tap-answer",
      rounds: [
        { question: "Bagaimana perasaan Kiki?", visual: { kind: "story", illustration: "gift", storyText: "Kiki membuka kotak kado. Wah, ada kejutan di dalamnya!" }, options: [o("sedih", "Sedih", "face-sad"), o("kaget", "Kaget", "face-surprised"), o("marah", "Marah", "face-angry")], correctId: "kaget" },
        { question: "Bagaimana perasaan Kiki sekarang?", visual: { kind: "story", illustration: "cici-cat", storyText: "Tiba-tiba kucing melompat di depan Kiki." }, options: [o("kaget", "Kaget", "face-surprised"), o("senang", "Senang", "face-happy"), o("sedih", "Sedih", "face-sad")], correctId: "kaget" },
      ],
    }
  ),
  act(
    { cat: "emotions", n: 22, level: 1, title: "Perasaan Saat Mengantuk", say: "Tebak apa yang Kiki rasakan!", thumb: "face-sleepy", goal: "Mengenali tanda tubuh saat mengantuk", tags: ["perasaan", "tubuh"] },
    {
      gameType: "tap-answer",
      rounds: [
        { question: "Bagaimana perasaan Kiki?", visual: { kind: "story", illustration: "kiki-bunny", storyText: "Kiki menguap lebar. Matanya terasa berat." }, options: [o("mengantuk", "Mengantuk", "face-sleepy"), o("takut", "Takut", "face-scared"), o("senang", "Senang", "face-happy")], correctId: "mengantuk" },
        { question: "Bagaimana perasaan Bobi?", visual: { kind: "story", illustration: "bobi-bear", storyText: "Bobi menguap dan mengucek matanya." }, options: [o("marah", "Marah", "face-angry"), o("senang", "Senang", "face-happy"), o("mengantuk", "Mengantuk", "face-sleepy")], correctId: "mengantuk" },
      ],
    }
  ),
  act(
    { cat: "emotions", n: 23, level: 2, title: "Meminta Tolong", say: "Apa yang bisa kita lakukan?", thumb: "help-friend", goal: "Belajar meminta tolong kepada orang dewasa", tags: ["meminta-tolong", "aturan-aman"] },
    {
      gameType: "tap-answer",
      rounds: [
        { question: "Apa yang Kiki lakukan?", visual: { kind: "story", illustration: "teddy", storyText: "Mainan Kiki ada di rak yang tinggi." }, options: [o("manjat", "Memanjat Rak", "chair"), o("tolong", "Minta Tolong Ayah", "dad"), o("lupa", "Melupakan Mainan", "teddy")], correctId: "tolong" },
        { question: "Apa yang Cici lakukan?", visual: { kind: "story", illustration: "cici-cat", storyText: "Tutup toples Cici sangat keras." }, options: [o("tolong", "Minta Tolong Ibu", "mom"), o("lempar", "Melempar Toples", "ball"), o("pergi", "Pergi Begitu Saja", "foot")], correctId: "tolong" },
      ],
    }
  ),
  act(
    { cat: "emotions", n: 24, level: 2, title: "Berbagi Camilan", say: "Bagaimana cara berbagi camilan?", thumb: "share-toys", goal: "Berlatih berbagi makanan dengan teman", tags: ["berbagi", "makanan"] },
    {
      gameType: "tap-answer",
      rounds: [
        { question: "Apa yang Kiki lakukan?", visual: { kind: "story", illustration: "bread", storyText: "Kiki punya dua roti. Bobi tidak punya roti." }, options: [o("kasih", "Memberi Bobi Satu Roti", "share-toys"), o("sembunyi", "Menyembunyikan Roti", "bread"), o("makan", "Makan Semuanya", "eat-meal")], correctId: "kasih" },
        { question: "Apa yang Cici lakukan?", visual: { kind: "story", illustration: "cupcake", storyText: "Cici punya sebungkus kue. Miko ingin kue juga." }, options: [o("makan", "Makan Sendiri", "eat-meal"), o("bagi", "Membagi Kue dengan Miko", "cupcake"), o("simpan", "Menyimpan di Tas", "backpack")], correctId: "bagi" },
      ],
    }
  ),
  act(
    { cat: "emotions", n: 25, level: 3, title: "Urutan Kata Ajaib", say: "Susun cerita minta tolong dan terima kasih!", thumb: "say-thanks", goal: "Memahami urutan meminta tolong dan berterima kasih", tags: ["kata-ajaib", "urutan"] },
    {
      gameType: "arrange-sequence",
      config: {
        question: "Urutkan: minta tolong, dibantu, terima kasih!",
        correctOrder: [
          { id: "ask", label: "Kiki Minta Tolong", illustration: "kiki-bunny" },
          { id: "help", label: "Bobi Membantu", illustration: "help-friend" },
          { id: "thanks", label: "Kiki Berterima Kasih", illustration: "say-thanks" },
        ],
      },
    }
  ),
  act(
    { cat: "emotions", n: 26, level: 3, title: "Menjaga Kebersihan Diri", say: "Pilih kebiasaan bersih yang tepat!", thumb: "shower", goal: "Mengenal kebiasaan menjaga kebersihan diri", tags: ["kebersihan", "kebiasaan-sehat"] },
    {
      gameType: "tap-answer",
      rounds: [
        { question: "Badan berkeringat setelah main. Lalu apa?", options: [o("tidur", "Langsung Tidur", "sleep"), o("mandi", "Mandi", "shower"), o("main", "Main Lagi", "ball")], correctId: "mandi" },
        { question: "Setelah makan malam, kita perlu apa?", options: [o("sikat", "Menyikat Gigi", "toothbrush"), o("lari", "Berlari Keliling", "foot"), o("tv", "Menonton Televisi", "television")], correctId: "sikat" },
        { question: "Sebelum makan, kita perlu apa?", options: [o("tidur", "Tidur", "sleep"), o("main", "Main Pasir", "play-park"), o("sabun", "Cuci Tangan", "wash-hands")], correctId: "sabun" },
      ],
    }
  ),
];
