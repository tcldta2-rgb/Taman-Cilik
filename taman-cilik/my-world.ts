import { Activity } from "@/types/curriculum";

export const MY_WORLD_ACTIVITIES: Activity[] = [
  {
    id: "world-001",
    category: "my-world",
    title: "Mengenal Suara Hewan",
    level: 1,
    instruction: "Dengarkan suara hewan lalu pilih hewan yang bersuara itu!",
    thumbnail: "cow",
    gameType: "listen-choose",
    rounds: [
      {
        question: "Hewan mana yang bersuara 'Meong, meong'?",
        spokenText: "Meong, meong!",
        soundEffect: "cat",
        options: [
          { id: "cat", label: "Kucing", illustration: "cici-cat" },
          { id: "cow", label: "Sapi", illustration: "cow" },
          { id: "duck", label: "Bebek", illustration: "sisi-duck" },
        ],
        correctId: "cat",
      },
      {
        question: "Hewan mana yang bersuara 'Mooo'?",
        spokenText: "Mooo!",
        soundEffect: "cow",
        options: [
          { id: "frog", label: "Katak", illustration: "frog" },
          { id: "cow", label: "Sapi", illustration: "cow" },
          { id: "bird", label: "Burung", illustration: "bird" },
        ],
        correctId: "cow",
      },
    ],
    feedbackCorrect: "Pintar! Kamu hapal suara kucing dan sapi!",
    feedbackIncorrect: "Ketuk tombol speaker biru untuk mendengar suara hewannya lagi!",
  },
  {
    id: "world-002",
    category: "my-world",
    title: "Buah-buahan Segar",
    level: 1,
    instruction: "Ayo kenali buah-buahan manis yang menyehatkan tubuh!",
    thumbnail: "watermelon",
    gameType: "tap-answer",
    rounds: [
      {
        question: "Yang mana buah SEMANGKA merah?",
        options: [
          { id: "watermelon", label: "Semangka", illustration: "watermelon" },
          { id: "corn", label: "Jagung", illustration: "corn" },
          { id: "carrot", label: "Wortel", illustration: "carrot" },
        ],
        correctId: "watermelon",
      },
      {
        question: "Mana buah ANGGUR ungu?",
        options: [
          { id: "orange", label: "Jeruk", illustration: "orange" },
          { id: "grapes", label: "Anggur", illustration: "grapes" },
          { id: "apple", label: "Apel", illustration: "apple" },
        ],
        correctId: "grapes",
      },
    ],
    feedbackCorrect: "Hebat! Makan buah bikin badan sehat dan kuat!",
    feedbackIncorrect: "Lihat bentuk dan warnanya pelan-pelan ya!",
  },
  {
    id: "world-003",
    category: "my-world",
    title: "Sayuran Bergizi",
    level: 1,
    instruction: "Kenali sayur-sayuran segar di dapur Ibu!",
    thumbnail: "broccoli",
    gameType: "tap-answer",
    rounds: [
      {
        question: "Sayur apa yang berwarna hijau mirip pohon kecil?",
        options: [
          { id: "broccoli", label: "Brokoli", illustration: "broccoli" },
          { id: "banana", label: "Pisang", illustration: "banana" },
          { id: "ice", label: "Es Krim", illustration: "ice-cream" },
        ],
        correctId: "broccoli",
      },
      {
        question: "Mana sayur JAGUNG berwarna kuning?",
        options: [
          { id: "tomato", label: "Tomat", illustration: "tomato" },
          { id: "corn", label: "Jagung", illustration: "corn" },
          { id: "carrot", label: "Wortel", illustration: "carrot" },
        ],
        correctId: "corn",
      },
    ],
    feedbackCorrect: "Pintar! Itu brokoli dan jagung yang bergizi!",
    feedbackIncorrect: "Ayo perhatikan warna dan bentuk sayurannya!",
  },
  {
    id: "world-004",
    category: "my-world",
    title: "Bagian Tubuhku",
    level: 1,
    instruction: "Ayo kenali bagian tubuh kita dan gunanya!",
    thumbnail: "eyes",
    gameType: "tap-answer",
    rounds: [
      {
        question: "Kita melihat pemandangan indah memakai apa?",
        options: [
          { id: "eyes", label: "Mata", illustration: "eyes" },
          { id: "ears", label: "Telinga", illustration: "ears" },
          { id: "foot", label: "Kaki", illustration: "foot" },
        ],
        correctId: "eyes",
      },
      {
        question: "Untuk melambai dan memegang mainan, kita memakai apa?",
        options: [
          { id: "nose", label: "Hidung", illustration: "nose" },
          { id: "hand", label: "Tangan", illustration: "hand" },
          { id: "ears", label: "Telinga", illustration: "ears" },
        ],
        correctId: "hand",
      },
    ],
    feedbackCorrect: "Hebat! Mata untuk melihat dan tangan untuk memegang!",
    feedbackIncorrect: "Sentuh bagian tubuhmu sendiri sambil menebak ya!",
  },
  {
    id: "world-005",
    category: "my-world",
    title: "Anggota Keluargaku",
    level: 2,
    instruction: "Kenali wajah anggota keluarga yang menyayangi kita!",
    thumbnail: "mom",
    gameType: "picture-match",
    config: {
      question: "Pasangkan anggota keluarga yang sama!",
      pairs: [
        {
          id: "mom",
          left: { id: "lm", label: "Ibu", illustration: "mom" },
          right: { id: "rm", label: "Ibu", illustration: "mom" },
        },
        {
          id: "dad",
          left: { id: "ld", label: "Ayah", illustration: "dad" },
          right: { id: "rd", label: "Ayah", illustration: "dad" },
        },
        {
          id: "grandma",
          left: { id: "lg", label: "Nenek", illustration: "grandma" },
          right: { id: "rg", label: "Nenek", illustration: "grandma" },
        },
      ],
    },
    feedbackCorrect: "Sayang Ibu, Ayah, dan Nenek! Semuanya cocok!",
    feedbackIncorrect: "Cocokkan wajah yang sama di sisi kanan ya!",
  },
  {
    id: "world-006",
    category: "my-world",
    title: "Alat Transportasi",
    level: 2,
    instruction: "Ayo kenali kendaraan di darat, laut, dan udara!",
    thumbnail: "airplane",
    gameType: "tap-answer",
    rounds: [
      {
        question: "Kendaraan mana yang terbang tinggi di langit?",
        options: [
          { id: "plane", label: "Pesawat", illustration: "airplane" },
          { id: "boat", label: "Perahu", illustration: "boat" },
          { id: "car", label: "Mobil", illustration: "car" },
        ],
        correctId: "plane",
      },
      {
        question: "Kendaraan mana yang berlayar di air laut?",
        options: [
          { id: "bus", label: "Bus", illustration: "bus" },
          { id: "boat", label: "Perahu", illustration: "boat" },
          { id: "bike", label: "Sepeda", illustration: "bicycle" },
        ],
        correctId: "boat",
      },
    ],
    feedbackCorrect: "Wusss! Pesawat di udara dan perahu di air!",
    feedbackIncorrect: "Lihat gambar yang punya sayap atau layar di air!",
  },
  {
    id: "world-007",
    category: "my-world",
    title: "Benda-benda di Rumah",
    level: 2,
    instruction: "Kenali benda yang ada di kamar dan ruang makan kita!",
    thumbnail: "chair",
    gameType: "listen-choose",
    rounds: [
      {
        question: "Dengarkan dan pilih bendanya!",
        spokenText: "Tempat kita tidur nyenyak di malam hari adalah Kasur!",
        options: [
          { id: "bed", label: "Kasur", illustration: "bed" },
          { id: "chair", label: "Kursi", illustration: "chair" },
          { id: "cup", label: "Cangkir", illustration: "cup" },
        ],
        correctId: "bed",
      },
      {
        question: "Dengarkan sekali lagi!",
        spokenText: "Untuk minum air putih, kita memakai Cangkir!",
        options: [
          { id: "shoes", label: "Sepatu", illustration: "shoes" },
          { id: "cup", label: "Cangkir", illustration: "cup" },
          { id: "shirt", label: "Baju", illustration: "shirt" },
        ],
        correctId: "cup",
      },
    ],
    feedbackCorrect: "Tepat sekali! Kasur untuk tidur dan cangkir untuk minum!",
    feedbackIncorrect: "Ketuk speaker biru untuk mendengar petunjuknya!",
  },
  {
    id: "world-008",
    category: "my-world",
    title: "Mengenal Cuaca Hari Ini",
    level: 2,
    instruction: "Lihat langit! Apakah hari ini cerah, mendung, atau hujan?",
    thumbnail: "rainbow",
    gameType: "tap-answer",
    rounds: [
      {
        question: "Gambar mana yang menunjukkan cuaca HUJAN?",
        options: [
          { id: "sun", label: "Cerah", illustration: "sun" },
          { id: "rain", label: "Hujan", illustration: "rain" },
          { id: "moon", label: "Malam", illustration: "moon" },
        ],
        correctId: "rain",
      },
      {
        question: "Gambar mana yang menunjukkan hari CERAH berawan?",
        options: [
          { id: "sky", label: "Cerah Berawan", illustration: "sky" },
          { id: "rain", label: "Hujan", illustration: "rain" },
          { id: "sleep", label: "Malam", illustration: "sleep" },
        ],
        correctId: "sky",
      },
    ],
    feedbackCorrect: "Pintar! Kamu bisa melihat cuaca di langit!",
    feedbackIncorrect: "Cari gambar awan yang ada tetesan air hujan ya!",
  },
  {
    id: "world-009",
    category: "my-world",
    title: "Buah atau Sayur?",
    level: 3,
    instruction: "Pilah mana yang termasuk buah manis dan mana yang sayuran!",
    thumbnail: "tomato",
    gameType: "sorting-game",
    config: {
      question: "Kelompokkan Buah dan Sayur!",
      bins: [
        { id: "fruit", label: "Buah-buahan", color: "#FF7B6B", illustration: "apple" },
        { id: "veg", label: "Sayuran", color: "#52B788", illustration: "broccoli" },
      ],
      items: [
        { id: "banana", label: "Pisang", illustration: "banana", correctBinId: "fruit" },
        { id: "carrot", label: "Wortel", illustration: "carrot", correctBinId: "veg" },
        { id: "strawberry", label: "Stroberi", illustration: "strawberry", correctBinId: "fruit" },
        { id: "broccoli", label: "Brokoli", illustration: "broccoli", correctBinId: "veg" },
      ],
    },
    feedbackCorrect: "Hebat! Buah dan sayur sudah terpisah rapi!",
    feedbackIncorrect: "Ingat, wortel dan brokoli itu sayuran segar!",
  },
  {
    id: "world-010",
    category: "my-world",
    title: "Alam Indah di Sekitarku",
    level: 3,
    instruction: "Kenali pohon, bunga, dan alam ciptaan yang indah!",
    thumbnail: "tree",
    gameType: "tap-answer",
    rounds: [
      {
        question: "Di taman banyak tanaman warna-warni yang wangi. Apa namanya?",
        options: [
          { id: "flower", label: "Bunga", illustration: "flower" },
          { id: "train", label: "Kereta", illustration: "train" },
          { id: "drum", label: "Drum", illustration: "drum" },
        ],
        correctId: "flower",
      },
      {
        question: "Yang mana gambar POHON besar yang rindang?",
        options: [
          { id: "soap", label: "Sabun", illustration: "soap" },
          { id: "tree", label: "Pohon", illustration: "tree" },
          { id: "shoe", label: "Sepatu", illustration: "shoes" },
        ],
        correctId: "tree",
      },
    ],
    feedbackCorrect: "Indah sekali! Ayo selalu jaga tanaman dan alam kita!",
    feedbackIncorrect: "Cari gambar tanaman hijau dan kelopak bunga cantik!",
  },
];
