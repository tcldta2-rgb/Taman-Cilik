import { Activity } from "@/types/curriculum";

export const EMOTIONS_ACTIVITIES: Activity[] = [
  {
    id: "emotions-001",
    category: "emotions",
    title: "Wajah Senang & Sedih",
    level: 1,
    instruction: "Ayo kenali ekspresi wajah ketika hati senang dan sedih!",
    thumbnail: "face-happy",
    gameType: "tap-answer",
    rounds: [
      {
        question: "Wajah mana yang terlihat SENANG dan tersenyum?",
        options: [
          { id: "happy", label: "Senang", illustration: "face-happy" },
          { id: "sad", label: "Sedih", illustration: "face-sad" },
          { id: "angry", label: "Marah", illustration: "face-angry" },
        ],
        correctId: "happy",
      },
      {
        question: "Wajah mana yang sedang SEDIH?",
        options: [
          { id: "happy", label: "Senang", illustration: "face-happy" },
          { id: "sad", label: "Sedih", illustration: "face-sad" },
          { id: "scared", label: "Takut", illustration: "face-scared" },
        ],
        correctId: "sad",
      },
    ],
    feedbackCorrect: "Pintar! Kamu bisa mengenali perasaan temanmu!",
    feedbackIncorrect: "Perhatikan senyuman dan air mata di wajahnya ya!",
  },
  {
    id: "emotions-002",
    category: "emotions",
    title: "Kenali Perasaan Marah & Takut",
    level: 1,
    instruction: "Tidak apa-apa merasa marah atau takut, ayo kenali wajahnya!",
    thumbnail: "face-scared",
    gameType: "tap-answer",
    rounds: [
      {
        question: "Wajah mana yang sedang MARAH?",
        options: [
          { id: "angry", label: "Marah", illustration: "face-angry" },
          { id: "happy", label: "Senang", illustration: "face-happy" },
          { id: "sad", label: "Sedih", illustration: "face-sad" },
        ],
        correctId: "angry",
      },
      {
        question: "Wajah mana yang terlihat kaget atau TAKUT?",
        options: [
          { id: "happy", label: "Senang", illustration: "face-happy" },
          { id: "scared", label: "Takut", illustration: "face-scared" },
          { id: "angry", label: "Marah", illustration: "face-angry" },
        ],
        correctId: "scared",
      },
    ],
    feedbackCorrect: "Hebat! Saat marah atau takut, kita bisa tarik napas pelan dan peluk Ibu/Ayah!",
    feedbackIncorrect: "Lihat bentuk alis dan mulutnya ya!",
  },
  {
    id: "emotions-003",
    category: "emotions",
    title: "Cocokkan Ekspresi Perasaan",
    level: 2,
    instruction: "Pasangkan wajah perasaan yang sama di kiri dan kanan!",
    thumbnail: "face-happy",
    gameType: "picture-match",
    config: {
      question: "Pasangkan ekspresi wajah yang sama!",
      pairs: [
        {
          id: "happy",
          left: { id: "lh", label: "Senang", illustration: "face-happy" },
          right: { id: "rh", label: "Senang", illustration: "face-happy" },
        },
        {
          id: "sad",
          left: { id: "ls", label: "Sedih", illustration: "face-sad" },
          right: { id: "rs", label: "Sedih", illustration: "face-sad" },
        },
        {
          id: "angry",
          left: { id: "la", label: "Marah", illustration: "face-angry" },
          right: { id: "ra", label: "Marah", illustration: "face-angry" },
        },
      ],
    },
    feedbackCorrect: "Hebat sekali! Semua perasaan cocok!",
    feedbackIncorrect: "Cari warna wajah dan senyum yang sama ya!",
  },
  {
    id: "emotions-004",
    category: "emotions",
    title: "Belajar Berbagi Mainan",
    level: 2,
    instruction: "Ayo dengar cerita Kiki dan Bobi yang bermain bersama!",
    thumbnail: "share-toys",
    gameType: "tap-answer",
    rounds: [
      {
        question: "Apa yang sebaiknya Kiki lakukan agar main bersama Bobi jadi seru?",
        visual: {
          kind: "story",
          illustration: "share-toys",
          storyText:
            "Kiki punya bola merah yang seru. Bobi si Beruang juga ingin ikut bermain bola bersama Kiki.",
        },
        options: [
          { id: "share", label: "Berbagi & Main Bersama", illustration: "share-toys" },
          { id: "angry", label: "Marah Sendirian", illustration: "face-angry" },
        ],
        correctId: "share",
      },
    ],
    feedbackCorrect: "Indah sekali! Berbagi mainan membuat hati senang!",
    feedbackIncorrect: "Bermain bersama teman jauh lebih menyenangkan lho!",
  },
  {
    id: "emotions-005",
    category: "emotions",
    title: "Antre & Bergiliran",
    level: 2,
    instruction: "Saat bermain perosotan di taman, kita belajar menunggu giliran!",
    thumbnail: "wait-turn",
    gameType: "tap-answer",
    rounds: [
      {
        question: "Di taman banyak teman mau main ayunan. Sikap yang baik adalah?",
        visual: {
          kind: "story",
          illustration: "wait-turn",
          storyText:
            "Sisi, Cici, dan Miko berdiri berbaris rapi menunggu giliran bermain di taman.",
        },
        options: [
          { id: "wait", label: "Antre Bergiliran", illustration: "wait-turn" },
          { id: "push", label: "Mendorong Teman", illustration: "face-angry" },
        ],
        correctId: "wait",
      },
    ],
    feedbackCorrect: "Hebat! Anak sabar mau bergiliran dengan teman!",
    feedbackIncorrect: "Agar semua aman dan senang, kita antre bergiliran ya!",
  },
  {
    id: "emotions-006",
    category: "emotions",
    title: "Kata Ajaib: Terima Kasih",
    level: 2,
    instruction: "Ayo belajar kata sopan ketika diberi hadiah atau dibantu!",
    thumbnail: "say-thanks",
    gameType: "listen-choose",
    rounds: [
      {
        question: "Ibu memberimu kue lezat. Apa yang kita ucapkan?",
        spokenText: "Ibu memberi kue! Kita ucapkan: Terima kasih, Ibu!",
        options: [
          { id: "thanks", label: "Terima Kasih", illustration: "say-thanks" },
          { id: "sad", label: "Menangis", illustration: "face-sad" },
        ],
        correctId: "thanks",
      },
    ],
    feedbackCorrect: "Sopan sekali! Mengucapkan terima kasih bikin semua tersenyum!",
    feedbackIncorrect: "Dengarkan suara Kiki lagi ya: Terima kasih!",
  },
  {
    id: "emotions-007",
    category: "emotions",
    title: "Kebiasaan Baik Setiap Hari",
    level: 2,
    instruction: "Pilih kebiasaan baik menjaga kebersihan dan kerapian!",
    thumbnail: "tidy-up",
    gameType: "tap-answer",
    rounds: [
      {
        question: "Setelah selesai bermain balok dan bola, sebaiknya kita?",
        visual: { kind: "illustration", illustration: "tidy-up", caption: "Selesai Bermain" },
        options: [
          { id: "tidy", label: "Merapikan Mainan", illustration: "tidy-up" },
          { id: "sleep", label: "Biarkan Berantakan", illustration: "face-sad" },
        ],
        correctId: "tidy",
      },
      {
        question: "Sebelum makan siang, kebiasaan baik apa yang kita lakukan?",
        visual: { kind: "illustration", illustration: "eat-meal", caption: "Waktunya Makan" },
        options: [
          { id: "wash", label: "Cuci Tangan dengan Sabun", illustration: "wash-hands" },
          { id: "shoes", label: "Pakai Sepatu", illustration: "shoes" },
        ],
        correctId: "wash",
      },
    ],
    feedbackCorrect: "Anak hebat! Rajin merapikan mainan dan cuci tangan!",
    feedbackIncorrect: "Pilih tindakan yang bikin rumah bersih dan tubuh sehat!",
  },
  {
    id: "emotions-008",
    category: "emotions",
    title: "Menolong Teman",
    level: 3,
    instruction: "Bagaimana cara kita bersikap ramah saat teman butuh bantuan?",
    thumbnail: "help-friend",
    gameType: "tap-answer",
    rounds: [
      {
        question: "Buku cerita temanmu terjatuh ke lantai. Apa yang kamu lakukan?",
        visual: {
          kind: "story",
          illustration: "help-friend",
          storyText: "Oh tidak, buku milik Cici terjatuh! Kiki melihatnya di dekat meja.",
        },
        options: [
          { id: "help", label: "Bantu Mengambilkan", illustration: "help-friend" },
          { id: "ignore", label: "Pergi Saja", illustration: "face-sad" },
        ],
        correctId: "help",
      },
    ],
    feedbackCorrect: "Baik hati sekali! Menolong teman membuat dunia penuh senyum!",
    feedbackIncorrect: "Bayangkan betapa senangnya temanmu kalau dibantu!",
  },
  {
    id: "emotions-009",
    category: "emotions",
    title: "Pilah Sikap Ramah",
    level: 3,
    instruction: "Kelompokkan mana sikap yang bikin teman senang!",
    thumbnail: "face-happy",
    gameType: "sorting-game",
    config: {
      question: "Masukkan ke kotak Bikin Senang atau Bikin Sedih!",
      bins: [
        { id: "good", label: "Bikin Hati Senang", color: "#4ECDC4", illustration: "face-happy" },
        { id: "sad", label: "Bikin Hati Sedih", color: "#FF8C42", illustration: "face-sad" },
      ],
      items: [
        { id: "s1", label: "Berbagi Mainan", illustration: "share-toys", correctBinId: "good" },
        { id: "s2", label: "Marah-marah", illustration: "face-angry", correctBinId: "sad" },
        { id: "s3", label: "Menolong Teman", illustration: "help-friend", correctBinId: "good" },
        { id: "s4", label: "Antre Bergiliran", illustration: "wait-turn", correctBinId: "good" },
      ],
    },
    feedbackCorrect: "Luar biasa! Kamu tahu cara menjadi teman yang baik!",
    feedbackIncorrect: "Pikirkan apakah sikap ini membuat teman tersenyum atau sedih?",
  },
  {
    id: "emotions-010",
    category: "emotions",
    title: "Kata Ajaib: Maaf & Tolong",
    level: 3,
    instruction: "Ayo dengarkan cerita singkat tentang kata sopan sehari-hari!",
    thumbnail: "kiki-bunny",
    gameType: "tap-answer",
    rounds: [
      {
        question: "Saat kita tidak sengaja menyenggol teman, kata ajaib apa yang diucapkan?",
        visual: {
          kind: "story",
          illustration: "kiki-bunny",
          storyText: "Kiki tidak sengaja menyenggol menara balok Bobi. Kiki langsung berkata dengan lembut!",
        },
        options: [
          { id: "sorry", label: "Maaf ya, Bobi!", illustration: "say-thanks" },
          { id: "angry", label: "Diam saja", illustration: "face-angry" },
        ],
        correctId: "sorry",
      },
    ],
    feedbackCorrect: "Pintar sekali! Mengucapkan maaf itu tanda anak yang berani dan baik!",
    feedbackIncorrect: "Kalau tidak sengaja berbuat salah, kita bilang maaf dengan lembut ya!",
  },
];
