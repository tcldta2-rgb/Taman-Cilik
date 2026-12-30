import { Activity } from "@/types/curriculum";

export const SHAPES_COLORS_ACTIVITIES: Activity[] = [
  {
    id: "shapes-001",
    category: "shapes-colors",
    title: "Cari Bola Merah",
    level: 1,
    instruction: "Ayo temukan benda berwarna merah cerah!",
    thumbnail: "ball",
    gameType: "tap-answer",
    rounds: [
      {
        question: "Yang mana bola berwarna MERAH?",
        options: [
          { id: "red", label: "Merah", illustration: "ball", color: "#FF595E" },
          { id: "blue", label: "Biru", illustration: "ball", color: "#5AA9E6" },
          { id: "yellow", label: "Kuning", illustration: "ball", color: "#FFD166" },
        ],
        correctId: "red",
      },
      {
        question: "Sekarang mana mobil berwarna BIRU?",
        options: [
          { id: "green", label: "Hijau", illustration: "car", color: "#52B788" },
          { id: "blue", label: "Biru", illustration: "car", color: "#5AA9E6" },
          { id: "red", label: "Merah", illustration: "car", color: "#FF595E" },
        ],
        correctId: "blue",
      },
    ],
    feedbackCorrect: "Pintar! Kamu mengenal warna merah dan biru!",
    feedbackIncorrect: "Lihat warnanya pelan-pelan ya, warna merah seperti stroberi!",
  },
  {
    id: "shapes-002",
    category: "shapes-colors",
    title: "Kenali Warna Kuning & Hijau",
    level: 1,
    instruction: "Ayo pilih warna kuning cerah dan hijau segar!",
    thumbnail: "sun",
    gameType: "tap-answer",
    rounds: [
      {
        question: "Mana balon berwarna KUNING?",
        options: [
          { id: "purple", label: "Ungu", illustration: "balloon", color: "#9B72CF" },
          { id: "yellow", label: "Kuning", illustration: "balloon", color: "#FFD166" },
          { id: "pink", label: "Merah Muda", illustration: "balloon", color: "#FF85A1" },
        ],
        correctId: "yellow",
      },
      {
        question: "Mana apel berwarna HIJAU?",
        options: [
          { id: "green", label: "Hijau", illustration: "apple", color: "#52B788" },
          { id: "red", label: "Merah", illustration: "apple", color: "#FF595E" },
          { id: "orange", label: "Oranye", illustration: "apple", color: "#FF9F1C" },
        ],
        correctId: "green",
      },
    ],
    feedbackCorrect: "Hebat! Kuning seperti matahari dan hijau seperti daun!",
    feedbackIncorrect: "Coba perhatikan warna bunga dan daun di taman ya!",
  },
  {
    id: "shapes-003",
    category: "shapes-colors",
    title: "Cocokkan Lingkaran",
    level: 1,
    instruction: "Ketuk bentuk lingkaran yang bulat sempurna!",
    thumbnail: "shape-circle",
    gameType: "tap-answer",
    rounds: [
      {
        question: "Yang mana bentuk LINGKARAN bulat?",
        visual: { kind: "illustration", illustration: "shape-circle", color: "#FF7B6B" },
        options: [
          { id: "circle", label: "Lingkaran", illustration: "shape-circle", color: "#FF7B6B" },
          { id: "square", label: "Kotak", illustration: "shape-square", color: "#5AA9E6" },
          { id: "triangle", label: "Segitiga", illustration: "shape-triangle", color: "#FFD166" },
        ],
        correctId: "circle",
      },
      {
        question: "Sekarang mana bentuk SEGITIGA?",
        visual: { kind: "illustration", illustration: "shape-triangle", color: "#FFD166" },
        options: [
          { id: "square", label: "Kotak", illustration: "shape-square", color: "#5AA9E6" },
          { id: "triangle", label: "Segitiga", illustration: "shape-triangle", color: "#FFD166" },
          { id: "circle", label: "Lingkaran", illustration: "shape-circle", color: "#FF7B6B" },
        ],
        correctId: "triangle",
      },
    ],
    feedbackCorrect: "Betul sekali! Itu bentuk lingkaran dan segitiga!",
    feedbackIncorrect: "Lihat gambar contohnya di kotak atas ya!",
  },
  {
    id: "shapes-004",
    category: "shapes-colors",
    title: "Cari yang Besar!",
    level: 1,
    instruction: "Ayo bedakan ukuran benda yang besar dan yang kecil!",
    thumbnail: "elephant",
    gameType: "tap-answer",
    rounds: [
      {
        question: "Mana bola yang BESAR?",
        options: [
          { id: "small", label: "Bola Kecil", illustration: "ball", color: "#5AA9E6", scale: 0.58 },
          { id: "big", label: "Bola Besar", illustration: "ball", color: "#FF7B6B", scale: 1.25 },
        ],
        correctId: "big",
      },
      {
        question: "Mana bintang yang KECIL?",
        options: [
          { id: "big", label: "Bintang Besar", illustration: "shape-star", scale: 1.25 },
          { id: "small", label: "Bintang Kecil", illustration: "shape-star", scale: 0.55 },
        ],
        correctId: "small",
      },
    ],
    feedbackCorrect: "Pintar! Kamu tahu mana yang besar dan mana yang kecil!",
    feedbackIncorrect: "Bandingkan kedua gambarnya, lihat mana yang lebih lebar!",
  },
  {
    id: "shapes-005",
    category: "shapes-colors",
    title: "Pilah Mainan Sesuai Warna",
    level: 2,
    instruction: "Masukkan benda merah ke keranjang merah, dan benda biru ke keranjang biru!",
    thumbnail: "basket",
    gameType: "sorting-game",
    config: {
      question: "Pilah mainan warna Merah dan Biru!",
      bins: [
        { id: "red", label: "Warna Merah", color: "#FF595E", illustration: "basket" },
        { id: "blue", label: "Warna Biru", color: "#5AA9E6", illustration: "basket" },
      ],
      items: [
        { id: "i1", label: "Bola Merah", illustration: "ball", color: "#FF595E", correctBinId: "red" },
        { id: "i2", label: "Mobil Biru", illustration: "car", color: "#5AA9E6", correctBinId: "blue" },
        { id: "i3", label: "Sepatu Merah", illustration: "shoes", color: "#FF595E", correctBinId: "red" },
        { id: "i4", label: "Cangkir Biru", illustration: "cup", color: "#5AA9E6", correctBinId: "blue" },
      ],
    },
    feedbackCorrect: "Rapi sekali! Semua warna sudah di keranjang yang tepat!",
    feedbackIncorrect: "Perhatikan warna bendanya dengan warna keranjang ya!",
  },
  {
    id: "shapes-006",
    category: "shapes-colors",
    title: "Benda Berbentuk Lingkaran",
    level: 2,
    instruction: "Cari benda sehari-hari yang bentuknya bulat seperti lingkaran!",
    thumbnail: "clock",
    gameType: "tap-answer",
    rounds: [
      {
        question: "Mana benda yang berbentuk LINGKARAN?",
        visual: { kind: "illustration", illustration: "shape-circle", color: "#4ECDC4" },
        options: [
          { id: "clock", label: "Jam Dinding", illustration: "clock" },
          { id: "book", label: "Buku", illustration: "book" },
          { id: "cone", label: "Pensil", illustration: "pencil" },
        ],
        correctId: "clock",
      },
      {
        question: "Mana benda yang berbentuk KOTAK / PERSEGI PANJANG?",
        visual: { kind: "illustration", illustration: "shape-rectangle", color: "#5AA9E6" },
        options: [
          { id: "ball", label: "Bola", illustration: "ball" },
          { id: "bus", label: "Bus Sekolah", illustration: "bus" },
          { id: "orange", label: "Jeruk", illustration: "orange" },
        ],
        correctId: "bus",
      },
    ],
    feedbackCorrect: "Hebat! Jam dinding itu bulat dan bus berbentuk persegi panjang!",
    feedbackIncorrect: "Lihat garis tepi bentuknya ya!",
  },
  {
    id: "shapes-007",
    category: "shapes-colors",
    title: "Pilah Besar dan Kecil",
    level: 2,
    instruction: "Kelompokkan benda berukuran besar dan benda berukuran kecil!",
    thumbnail: "bobi-bear",
    gameType: "sorting-game",
    config: {
      question: "Masukkan ke kotak BESAR atau KECIL!",
      bins: [
        { id: "big", label: "Besar", color: "#FF7B6B" },
        { id: "small", label: "Kecil", color: "#4ECDC4" },
      ],
      items: [
        { id: "s1", label: "Apel Besar", illustration: "apple", scale: 1.25, correctBinId: "big" },
        { id: "s2", label: "Bola Kecil", illustration: "ball", scale: 0.6, correctBinId: "small" },
        { id: "s3", label: "Bintang Besar", illustration: "shape-star", scale: 1.25, correctBinId: "big" },
        { id: "s4", label: "Apel Kecil", illustration: "apple", scale: 0.6, correctBinId: "small" },
      ],
    },
    feedbackCorrect: "Bagus sekali! Kamu jago membedakan ukuran!",
    feedbackIncorrect: "Coba lihat lagi apakah gambarnya besar atau mungil!",
  },
  {
    id: "shapes-008",
    category: "shapes-colors",
    title: "Pasangkan Bentuk yang Sama",
    level: 2,
    instruction: "Cocokkan bentuk di sebelah kiri dengan bentuk kembarnya di kanan!",
    thumbnail: "shape-square",
    gameType: "picture-match",
    config: {
      question: "Pasangkan bentuk yang sama!",
      pairs: [
        {
          id: "circle",
          left: { id: "lc", label: "Lingkaran", illustration: "shape-circle", color: "#FF7B6B" },
          right: { id: "rc", label: "Lingkaran", illustration: "shape-circle", color: "#FF7B6B" },
        },
        {
          id: "square",
          left: { id: "ls", label: "Persegi", illustration: "shape-square", color: "#5AA9E6" },
          right: { id: "rs", label: "Persegi", illustration: "shape-square", color: "#5AA9E6" },
        },
        {
          id: "star",
          left: { id: "lt", label: "Bintang", illustration: "shape-star", color: "#FFD166" },
          right: { id: "rt", label: "Bintang", illustration: "shape-star", color: "#FFD166" },
        },
      ],
    },
    feedbackCorrect: "Tepat semua! Kamu sudah hafal nama-nama bentuk!",
    feedbackIncorrect: "Cari bentuk yang sisinya sama persis ya!",
  },
  {
    id: "shapes-009",
    category: "shapes-colors",
    title: "Mengenal Panjang & Pendek",
    level: 3,
    instruction: "Ayo bandingkan benda yang panjang dan benda yang pendek!",
    thumbnail: "train",
    gameType: "tap-answer",
    rounds: [
      {
        question: "Mana kendaraan yang lebih PANJANG?",
        options: [
          { id: "train", label: "Kereta Api Panjang", illustration: "train", scale: 1.25 },
          { id: "bike", label: "Sepeda Pendek", illustration: "bicycle", scale: 0.72 },
        ],
        correctId: "train",
      },
      {
        question: "Mana wortel yang lebih PENDEK?",
        options: [
          { id: "long", label: "Wortel Panjang", illustration: "carrot", scale: 1.25 },
          { id: "short", label: "Wortel Pendek", illustration: "carrot", scale: 0.6 },
        ],
        correctId: "short",
      },
    ],
    feedbackCorrect: "Hebat! Kamu mengerti panjang dan pendek!",
    feedbackIncorrect: "Perhatikan ukuran gambar dari ujung ke ujung ya!",
  },
  {
    id: "shapes-010",
    category: "shapes-colors",
    title: "Bentuk Persegi Panjang & Hati",
    level: 3,
    instruction: "Kenali bentuk persegi panjang dan bentuk hati!",
    thumbnail: "shape-heart",
    gameType: "listen-choose",
    rounds: [
      {
        question: "Dengarkan dan ketuk bentuk yang disebut!",
        spokenText: "Pilih bentuk Hati berwarna merah muda!",
        options: [
          { id: "heart", label: "Hati", illustration: "shape-heart", color: "#FF85A1" },
          { id: "rect", label: "Persegi Panjang", illustration: "shape-rectangle", color: "#52B788" },
          { id: "tri", label: "Segitiga", illustration: "shape-triangle", color: "#FFD166" },
        ],
        correctId: "heart",
      },
      {
        question: "Sekarang dengarkan lagi!",
        spokenText: "Pilih bentuk Persegi Panjang berwarna hijau!",
        options: [
          { id: "circle", label: "Lingkaran", illustration: "shape-circle", color: "#FF7B6B" },
          { id: "rect", label: "Persegi Panjang", illustration: "shape-rectangle", color: "#52B788" },
          { id: "star", label: "Bintang", illustration: "shape-star", color: "#FFD166" },
        ],
        correctId: "rect",
      },
    ],
    feedbackCorrect: "Sempurna! Kamu hebat mengenal semua bentuk!",
    feedbackIncorrect: "Ketuk tombol speaker untuk mendengarkan bentuknya lagi!",
  },
];
