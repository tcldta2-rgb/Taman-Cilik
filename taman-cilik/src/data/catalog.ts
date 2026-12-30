import { ActivitySummary, CategoryId } from "@/types/curriculum";
import { CATALOG } from "@/data/catalog.generated";

/**
 * Katalog ringan: hanya metadata aktivitas (tanpa data permainan).
 * Dipakai beranda, halaman kategori, dan dasbor orang tua.
 * Data permainan lengkap ada di "@/data" dan hanya dimuat di halaman /bermain/[id].
 */
export const ALL_ACTIVITIES: ActivitySummary[] = CATALOG;

export function getActivityById(id: string): ActivitySummary | undefined {
  return ALL_ACTIVITIES.find((a) => a.id === id);
}

/** Aktivitas satu kategori, diurutkan menurut level (urutan dalam level mengikuti data). */
export function getActivitiesByCategory(categoryId: CategoryId): ActivitySummary[] {
  return ALL_ACTIVITIES.filter((a) => a.category === categoryId).sort((a, b) => a.level - b.level);
}

/** Memilih 3 aktivitas bervariasi untuk "Belajar Hari Ini", tetap per tanggal. */
export function getDailyActivities(completedIds: string[] = []): ActivitySummary[] {
  const uncompleted = ALL_ACTIVITIES.filter((a) => !completedIds.includes(a.id));
  const pool = uncompleted.length >= 3 ? uncompleted : ALL_ACTIVITIES;

  const today = new Date();
  const daySeed = today.getFullYear() * 1000 + (today.getMonth() + 1) * 32 + today.getDate();

  const picked: ActivitySummary[] = [];
  const usedCategories = new Set<CategoryId>();

  for (let i = 0; i < pool.length && picked.length < 3; i++) {
    const candidate = pool[(daySeed + i * 7) % pool.length];
    if (!usedCategories.has(candidate.category) || pool.length <= 3) {
      picked.push(candidate);
      usedCategories.add(candidate.category);
    }
  }

  return picked;
}
