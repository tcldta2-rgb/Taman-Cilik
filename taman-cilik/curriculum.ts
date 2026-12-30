export type CategoryId =
  | "numbers"
  | "literacy"
  | "shapes-colors"
  | "logic"
  | "patterns"
  | "fine-motor"
  | "my-world"
  | "emotions";

export type LearningLevel = 1 | 2 | 3;

export type GameType =
  | "tap-answer"
  | "drag-drop"
  | "picture-match"
  | "shadow-match"
  | "count-objects"
  | "odd-one-out"
  | "complete-pattern"
  | "arrange-sequence"
  | "trace-shape"
  | "listen-choose"
  | "simple-puzzle"
  | "sorting-game";

/**
 * Ilustrasi emoji Unicode (versi <= 11, aman di tablet Android lama).
 * Dirender oleh <Illustration /> sebagai teks di dalam SVG. Tambahkan entri baru di sini.
 */
export const EMOJI_ILLUSTRATIONS = {
  // buah & sayur
  pineapple: "🍍", mango: "🥭", coconut: "🥥", lemon: "🍋", pear: "🍐", peach: "🍑", cherry: "🍒", melon: "🍈",
  kiwi: "🥝", cucumber: "🥒", potato: "🥔", onion: "🧅", "leafy-greens": "🥬", chili: "🌶️", peanut: "🥜",
  // makanan & minuman
  "rice-bowl": "🍚", noodles: "🍜", bread: "🍞", egg: "🥚", milk: "🥛", cookie: "🍪", cupcake: "🧁", drink: "🥤", "fried-egg": "🍳",
  // hewan
  goat: "🐐", chicken: "🐔", rooster: "🐓", sheep: "🐑", horse: "🐎", turtle: "🐢", giraffe: "🦒", tiger: "🐅",
  "tropical-fish": "🐠", octopus: "🐙", crab: "🦀", dolphin: "🐬", whale: "🐋", bee: "🐝", ant: "🐜", caterpillar: "🐛",
  snail: "🐌", ladybug: "🐞", mouse: "🐭", owl: "🦉", parrot: "🦜", buffalo: "🐃", crocodile: "🐊", deer: "🦌",
  squirrel: "🐿️", swan: "🦢", peacock: "🦚", lizard: "🦎",
  // kendaraan
  motorcycle: "🏍️", scooter: "🛵", tractor: "🚜", ambulance: "🚑", "fire-truck": "🚒", "police-car": "🚓", taxi: "🚕",
  helicopter: "🚁", rocket: "🚀", sailboat: "⛵", ship: "🚢", truck: "🚚", "traffic-light": "🚦",
  // orang & tubuh
  police: "👮", builder: "👷", tongue: "👅", tooth: "🦷", leg: "🦵",
  // pakaian
  pants: "👖", cap: "🧢", socks: "🧦", gloves: "🧤", backpack: "🎒", glasses: "👓", coat: "🧥",
  // rumah
  door: "🚪", key: "🔑", lamp: "💡", television: "📺", broom: "🧹", shower: "🚿", bathtub: "🛁", bell: "🔔",
  fork: "🍴", bowl: "🥣", scissors: "✂️", crayon: "🖍️", "laundry-basket": "🧺", sofa: "🛋️",
  // alam
  "palm-tree": "🌴", sunflower: "🌻", rose: "🌹", leaf: "🍃", mountain: "⛰️", "sea-wave": "🌊", beach: "🏖️",
  volcano: "🌋", lightning: "⚡", droplet: "💧", "rice-plant": "🌾", seedling: "🌱", herb: "🌿",
  // mainan & musik
  trumpet: "🎺", guitar: "🎸", piano: "🎹", "puzzle-piece": "🧩", bricks: "🧱", gift: "🎁",
  // wajah & isyarat
  "face-surprised": "😲", "face-sleepy": "😴", "face-cry": "😢", "face-smile": "🙂", "face-love": "🥰", "face-calm": "😌",
  "thumbs-up": "👍", "wave-hand": "👋", "clap-hands": "👏", hug: "🤗", heart: "❤️",
  // lain-lain
  wind: "💨", thermometer: "🌡️", "stop-sign": "🛑",
} as const;

export type EmojiIllustrationId = keyof typeof EMOJI_ILLUSTRATIONS;

export type IllustrationId =
  | "kiki-bunny"
  | "bobi-bear"
  | "sisi-duck"
  | "cici-cat"
  | "miko-monkey"
  | "lala-butterfly"
  | "dog"
  | "cow"
  | "bird"
  | "fish"
  | "frog"
  | "elephant"
  | "lion"
  | "apple"
  | "banana"
  | "orange"
  | "strawberry"
  | "watermelon"
  | "grapes"
  | "carrot"
  | "broccoli"
  | "tomato"
  | "corn"
  | "ball"
  | "teddy"
  | "car"
  | "bus"
  | "train"
  | "airplane"
  | "boat"
  | "bicycle"
  | "house"
  | "tree"
  | "flower"
  | "sun"
  | "cloud"
  | "rain"
  | "rainbow"
  | "star"
  | "moon"
  | "cup"
  | "spoon"
  | "plate"
  | "chair"
  | "bed"
  | "book"
  | "pencil"
  | "umbrella"
  | "shoes"
  | "shirt"
  | "toothbrush"
  | "soap"
  | "ice-cream"
  | "cake"
  | "balloon"
  | "drum"
  | "clock"
  | "eyes"
  | "nose"
  | "ears"
  | "hand"
  | "foot"
  | "mom"
  | "dad"
  | "grandma"
  | "baby"
  | "face-happy"
  | "face-sad"
  | "face-angry"
  | "face-scared"
  | "share-toys"
  | "wait-turn"
  | "say-thanks"
  | "wash-hands"
  | "help-friend"
  | "tidy-up"
  | "basket"
  | "pond"
  | "forest"
  | "sky"
  | "shape-circle"
  | "shape-square"
  | "shape-triangle"
  | "shape-rectangle"
  | "shape-star"
  | "shape-heart"
  | "wake-up"
  | "sleep"
  | "eat-meal"
  | "play-park"
  | "mouth"
  | "doctor"
  | "teacher"
  | "farmer"
  | "seed"
  | "sprout"
  | "trash-bin"
  | "rambutan"
  | "salak"
  | "manggis"
  | "becak"
  | "bajaj"
  | "kite"
  | EmojiIllustrationId;

export type AnimalSoundId =
  | "cat"
  | "duck"
  | "dog"
  | "cow"
  | "bird"
  | "frog"
  | "lion"
  | "monkey";

export interface VisualOption {
  id: string;
  label: string;
  illustration?: IllustrationId;
  color?: string;
  scale?: number; // e.g. 0.65 for small, 1 for normal, 1.35 for big
  letter?: string;
  number?: number;
  shape?: "circle" | "square" | "triangle" | "rectangle" | "star" | "heart";
}

export interface TapRound {
  question: string;
  visual?:
    | { kind: "illustration"; illustration: IllustrationId; color?: string; scale?: number; caption?: string }
    | { kind: "group"; illustration: IllustrationId; count: number; color?: string }
    | { kind: "comparison"; leftLabel: string; leftIllustration: IllustrationId; leftCount: number; rightLabel: string; rightIllustration: IllustrationId; rightCount: number }
    | { kind: "letter"; letter: string; color?: string }
    | { kind: "number"; number: number; color?: string }
    | { kind: "story"; illustration: IllustrationId; storyText: string }
    | { kind: "child-name" };
  options: VisualOption[];
  correctId: string;
  usesChildName?: boolean;
}

export interface CountRound {
  question: string;
  illustration: IllustrationId;
  count: number;
  color?: string;
  options: number[];
  layout?: "row" | "scatter" | "pond";
}

export interface DragDropConfig {
  mode: "feed-count" | "match-target";
  question: string;
  targetLabel: string;
  targetIllustration: IllustrationId;
  requiredCount: number;
  items: {
    id: string;
    label: string;
    illustration: IllustrationId;
    color?: string;
    isCorrect: boolean;
  }[];
}

export interface PictureMatchConfig {
  question: string;
  pairs: {
    id: string;
    left: VisualOption;
    right: VisualOption;
  }[];
}

export interface ShadowRound {
  question: string;
  targetIllustration: IllustrationId;
  targetLabel: string;
  options: {
    id: string;
    label: string;
    illustration: IllustrationId;
  }[];
  correctId: string;
}

export interface OddOneOutRound {
  question: string;
  items: VisualOption[];
  correctId: string;
  explanation: string;
}

export interface PatternTile {
  id: string;
  label: string;
  color?: string;
  illustration?: IllustrationId;
  shape?: "circle" | "square" | "triangle" | "rectangle" | "star" | "heart";
}

export interface PatternRound {
  question: string;
  sequence: (PatternTile | null)[];
  options: PatternTile[];
  correctId: string;
}

export interface SequenceConfig {
  question: string;
  /** Items listed in their TRUE correct order (shuffled automatically when played) */
  correctOrder: VisualOption[];
}

export interface TraceConfig {
  question: string;
  pathType:
    | "line-horizontal"
    | "line-vertical"
    | "zigzag"
    | "wave"
    | "circle"
    | "square"
    | "triangle"
    | "number-1"
    | "number-2"
    | "number-3"
    | "connect-dots"
    | "line-diagonal-up"
    | "line-diagonal-down"
    | "arch"
    | "letter-v"
    | "letter-z"
    | "letter-l"
    | "maze-s";
  startIllustration?: IllustrationId;
  endIllustration?: IllustrationId;
  color?: string;
}

export interface ListenRound {
  question: string;
  spokenText: string;
  soundEffect?: AnimalSoundId;
  displayLetter?: string;
  options: VisualOption[];
  correctId: string;
}

export interface SimplePuzzleConfig {
  question: string;
  illustration: IllustrationId;
  gridType: "2x2" | "3x1";
}

export interface SortingConfig {
  question: string;
  bins: {
    id: string;
    label: string;
    color: string;
    illustration?: IllustrationId;
  }[];
  items: {
    id: string;
    label: string;
    illustration: IllustrationId;
    color?: string;
    scale?: number;
    correctBinId: string;
  }[];
}

export type ActivityPayload =
  | { gameType: "tap-answer"; rounds: TapRound[] }
  | { gameType: "count-objects"; rounds: CountRound[] }
  | { gameType: "drag-drop"; config: DragDropConfig }
  | { gameType: "picture-match"; config: PictureMatchConfig }
  | { gameType: "shadow-match"; rounds: ShadowRound[] }
  | { gameType: "odd-one-out"; rounds: OddOneOutRound[] }
  | { gameType: "complete-pattern"; rounds: PatternRound[] }
  | { gameType: "arrange-sequence"; config: SequenceConfig }
  | { gameType: "trace-shape"; config: TraceConfig }
  | { gameType: "listen-choose"; rounds: ListenRound[] }
  | { gameType: "simple-puzzle"; config: SimplePuzzleConfig }
  | { gameType: "sorting-game"; config: SortingConfig };

export interface BaseActivity {
  id: string;
  category: CategoryId;
  title: string;
  level: LearningLevel;
  instruction: string;
  thumbnail: IllustrationId;
  feedbackCorrect: string;
  feedbackIncorrect: string;
  hintText?: string;
  /** Tujuan belajar singkat (untuk orang tua). Opsional pada konten lama. */
  learningObjective?: string;
  /** Label tema, mis. "buah-lokal". Opsional pada konten lama. */
  tags?: string[];
}

export type Activity = BaseActivity & ActivityPayload;

/** Ringkasan ringan untuk beranda, halaman kategori, dan dasbor (tanpa data permainan). */
export type ActivitySummary = Pick<
  BaseActivity,
  "id" | "category" | "title" | "level" | "instruction" | "thumbnail"
>;

export interface CategoryInfo {
  id: CategoryId;
  code: string;
  title: string;
  shortTitle: string;
  description: string;
  mascot: IllustrationId;
  accentColor: string;
  bgGradient: string;
  borderColor: string;
  badgeColor: string;
}
