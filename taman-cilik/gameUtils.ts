export const NUMBER_WORDS_ID: Record<number, string> = {
  0: "Nol",
  1: "Satu",
  2: "Dua",
  3: "Tiga",
  4: "Empat",
  5: "Lima",
  6: "Enam",
  7: "Tujuh",
  8: "Delapan",
  9: "Sembilan",
  10: "Sepuluh",
};

export function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/** Kalimat pujian umum yang bergilir agar anak tidak mendengar kalimat yang sama terus-menerus. */
export const PRAISE_VARIANTS: string[] = [
  "Hebat sekali!",
  "Pintar! Kamu berhasil!",
  "Wah, tepat sekali!",
  "Asyik! Jawabanmu benar!",
  "Kamu hebat, teruskan ya!",
  "Yeay! Betul sekali!",
  "Bagus! Kiki senang melihatnya!",
  "Mantap! Kamu pintar!",
];

/**
 * Langkah genap memakai kalimat khas aktivitas; langkah ganjil memakai pujian umum bergilir.
 * Dengan begitu tiap ronde yang benar terdengar sedikit berbeda.
 */
export function praiseFor(activityMessage: string, step: number): string {
  if (step % 2 === 0) return activityMessage;
  return PRAISE_VARIANTS[Math.floor(step / 2) % PRAISE_VARIANTS.length];
}
