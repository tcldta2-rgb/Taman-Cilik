import {
  Activity,
  ActivityPayload,
  CategoryId,
  IllustrationId,
  LearningLevel,
  PatternTile,
  VisualOption,
} from "@/types/curriculum";

/**
 * Pembantu penulisan konten. Hanya membentuk objek data biasa (tanpa logika permainan).
 * Penomoran ID: awalan kategori + nomor tiga digit, mis. numbers-021, motor-021.
 */
const PREFIX: Record<CategoryId, string> = {
  numbers: "numbers",
  literacy: "literacy",
  "shapes-colors": "shapes",
  logic: "logic",
  patterns: "patterns",
  "fine-motor": "motor",
  "my-world": "world",
  emotions: "emotions",
};

/** Kalimat pujian dan ajakan mencoba lagi bawaan (positif, bergilir menurut nomor aktivitas). */
const OK: Record<CategoryId, string[]> = {
  numbers: ["Hebat! Kamu pintar berhitung!", "Wah, jumlahnya tepat!", "Betul sekali! Ayo hitung lagi!", "Keren! Kamu teliti sekali!", "Asyik! Jawabanmu pas!"],
  literacy: ["Hebat! Telingamu tajam sekali!", "Betul! Kamu pandai mengenal huruf!", "Wah, tepat sekali!", "Keren! Kosakatamu bertambah!", "Asyik! Kamu pintar menyimak!"],
  "shapes-colors": ["Hebat! Matamu jeli sekali!", "Betul! Kamu kenal warna dan bentuk!", "Wah, cocok sekali!", "Keren! Kamu pandai memilih!", "Asyik! Jawabanmu tepat!"],
  logic: ["Pintar! Kamu berpikir dengan baik!", "Betul sekali! Kamu teliti!", "Wah, jawabanmu tepat!", "Keren! Otakmu bekerja hebat!", "Asyik! Kamu menemukan jawabannya!"],
  patterns: ["Hebat! Polanya sudah benar!", "Betul! Kamu mengenali pola!", "Wah, urutannya tepat!", "Keren! Kamu pandai menyusun!", "Asyik! Kamu menemukan polanya!"],
  "fine-motor": ["Hebat! Gerakan jarimu bagus!", "Bagus sekali! Kamu sabar dan teliti!", "Wah, rapi sekali!", "Keren! Tanganmu lincah!", "Asyik! Kamu berhasil!"],
  "my-world": ["Hebat! Kamu tahu banyak hal!", "Betul! Dunia ini menarik ya!", "Wah, tepat sekali!", "Keren! Kamu pandai mengenal sekitar!", "Asyik! Jawabanmu benar!"],
  emotions: ["Hebat! Kamu anak yang baik hati!", "Betul! Semua perasaan boleh dirasakan.", "Wah, kamu peduli pada teman!", "Keren! Kamu tahu cara yang baik!", "Asyik! Teman-teman jadi senang!"],
};

const RETRY: Record<CategoryId, string[]> = {
  numbers: ["Ayo hitung pelan-pelan lagi!", "Hampir! Coba hitung sekali lagi.", "Tidak apa-apa, ayo coba lagi!", "Yuk, hitung bersama Kiki!", "Coba lagi ya, kamu pasti bisa!"],
  literacy: ["Ayo dengarkan sekali lagi!", "Hampir! Coba dengar pelan-pelan.", "Tidak apa-apa, ayo coba lagi!", "Yuk, ucapkan bersama Kiki!", "Coba lagi ya, kamu pasti bisa!"],
  "shapes-colors": ["Ayo lihat sekali lagi!", "Hampir! Perhatikan baik-baik.", "Tidak apa-apa, ayo coba lagi!", "Yuk, lihat bersama Kiki!", "Coba lagi ya, kamu pasti bisa!"],
  logic: ["Ayo pikirkan sekali lagi!", "Hampir! Coba perhatikan lagi.", "Tidak apa-apa, ayo coba lagi!", "Yuk, pikirkan bersama Kiki!", "Coba lagi ya, kamu pasti bisa!"],
  patterns: ["Ayo ucapkan polanya dari awal!", "Hampir! Coba lihat polanya lagi.", "Tidak apa-apa, ayo coba lagi!", "Yuk, ulangi bersama Kiki!", "Coba lagi ya, kamu pasti bisa!"],
  "fine-motor": ["Ayo coba pelan-pelan lagi!", "Hampir! Geser jarimu sekali lagi.", "Tidak apa-apa, ayo coba lagi!", "Yuk, coba bersama Kiki!", "Coba lagi ya, kamu pasti bisa!"],
  "my-world": ["Ayo pikirkan sekali lagi!", "Hampir! Coba lihat lagi.", "Tidak apa-apa, ayo coba lagi!", "Yuk, cari tahu bersama Kiki!", "Coba lagi ya, kamu pasti bisa!"],
  emotions: ["Ayo pikirkan sekali lagi!", "Hampir! Coba bayangkan perasaan teman.", "Tidak apa-apa, ayo coba lagi!", "Yuk, pikirkan bersama Kiki!", "Coba lagi ya, kamu pasti bisa!"],
};

export interface ActivityMeta {
  /** Kategori */
  cat: CategoryId;
  /** Nomor urut dalam kategori (21 => numbers-021) */
  n: number;
  level: LearningLevel;
  title: string;
  /** Instruksi yang dibacakan (maks. 8 kata) */
  say: string;
  /** Gambar kartu aktivitas */
  thumb: IllustrationId;
  /** Tujuan belajar */
  goal: string;
  tags: string[];
  hint?: string;
  /** Mengganti kalimat pujian bawaan */
  ok?: string;
  /** Mengganti kalimat ajakan mencoba lagi bawaan */
  retry?: string;
}

export function act(meta: ActivityMeta, payload: ActivityPayload): Activity {
  const id = `${PREFIX[meta.cat]}-${String(meta.n).padStart(3, "0")}`;
  return {
    id,
    category: meta.cat,
    title: meta.title,
    level: meta.level,
    instruction: meta.say,
    thumbnail: meta.thumb,
    learningObjective: meta.goal,
    tags: meta.tags,
    feedbackCorrect: meta.ok ?? OK[meta.cat][meta.n % 5],
    feedbackIncorrect: meta.retry ?? RETRY[meta.cat][meta.n % 5],
    ...(meta.hint ? { hintText: meta.hint } : {}),
    ...payload,
  } as Activity;
}

/** Pilihan jawaban: o("id", "Label", "ilustrasi", { color, scale, number, letter, shape }) */
export function o(
  id: string,
  label: string,
  illustration?: IllustrationId,
  extra: Partial<VisualOption> = {}
): VisualOption {
  return { id, label, ...(illustration ? { illustration } : {}), ...extra };
}

/** Kotak pola atau pilihan bayangan (selalu memakai gambar): p("id", "Label", "ilustrasi", { color }) */
export function p(
  id: string,
  label: string,
  illustration: IllustrationId,
  extra: Partial<PatternTile> = {}
): PatternTile & { illustration: IllustrationId } {
  return { id, label, illustration, ...extra };
}
