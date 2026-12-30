import { Activity, CategoryId } from "@/types/curriculum";
import { NUMBERS_ACTIVITIES } from "@/data/activities/numbers";
import { NUMBERS_PLUS_ACTIVITIES } from "@/data/activities/numbers-plus";
import { LITERACY_ACTIVITIES } from "@/data/activities/literacy";
import { LITERACY_PLUS_ACTIVITIES } from "@/data/activities/literacy-plus";
import { SHAPES_COLORS_ACTIVITIES } from "@/data/activities/shapes-colors";
import { SHAPES_COLORS_PLUS_ACTIVITIES } from "@/data/activities/shapes-colors-plus";
import { LOGIC_ACTIVITIES } from "@/data/activities/logic";
import { LOGIC_PLUS_ACTIVITIES } from "@/data/activities/logic-plus";
import { PATTERNS_ACTIVITIES } from "@/data/activities/patterns";
import { PATTERNS_PLUS_ACTIVITIES } from "@/data/activities/patterns-plus";
import { FINE_MOTOR_ACTIVITIES } from "@/data/activities/fine-motor";
import { FINE_MOTOR_PLUS_ACTIVITIES } from "@/data/activities/fine-motor-plus";
import { MY_WORLD_ACTIVITIES } from "@/data/activities/my-world";
import { MY_WORLD_PLUS_ACTIVITIES } from "@/data/activities/my-world-plus";
import { EMOTIONS_ACTIVITIES } from "@/data/activities/emotions";
import { EMOTIONS_PLUS_ACTIVITIES } from "@/data/activities/emotions-plus";
import { BATCH_01_ACTIVITIES } from "@/data/activities/batches/batch-01";

export const ALL_ACTIVITIES: Activity[] = [
  ...NUMBERS_ACTIVITIES,
  ...NUMBERS_PLUS_ACTIVITIES,
  ...LITERACY_ACTIVITIES,
  ...LITERACY_PLUS_ACTIVITIES,
  ...SHAPES_COLORS_ACTIVITIES,
  ...SHAPES_COLORS_PLUS_ACTIVITIES,
  ...LOGIC_ACTIVITIES,
  ...LOGIC_PLUS_ACTIVITIES,
  ...PATTERNS_ACTIVITIES,
  ...PATTERNS_PLUS_ACTIVITIES,
  ...FINE_MOTOR_ACTIVITIES,
  ...FINE_MOTOR_PLUS_ACTIVITIES,
  ...MY_WORLD_ACTIVITIES,
  ...MY_WORLD_PLUS_ACTIVITIES,
  ...EMOTIONS_ACTIVITIES,
  ...EMOTIONS_PLUS_ACTIVITIES,
  // Perluasan bertahap (lihat docs/CONTENT_GUIDE.md)
  ...BATCH_01_ACTIVITIES,
];

export function getActivityById(id: string): Activity | undefined {
  return ALL_ACTIVITIES.find((a) => a.id === id);
}

export function getActivitiesByCategory(categoryId: CategoryId): Activity[] {
  return ALL_ACTIVITIES.filter((a) => a.category === categoryId).sort((a, b) => a.level - b.level);
}

export function getNextActivityInCategory(currentId: string): Activity | undefined {
  const current = getActivityById(currentId);
  if (!current) return undefined;
  const list = getActivitiesByCategory(current.category);
  const idx = list.findIndex((a) => a.id === currentId);
  if (idx === -1 || idx + 1 >= list.length) return undefined;
  return list[idx + 1];
}

/**
 * Picks 3 varied activities for "Belajar Hari Ini" (Daily Learning)
 * deterministically per calendar date, preferring uncompleted activities if provided.
 */
export function getDailyActivities(completedIds: string[] = []): Activity[] {
  const uncompleted = ALL_ACTIVITIES.filter((a) => !completedIds.includes(a.id));
  const pool = uncompleted.length >= 3 ? uncompleted : ALL_ACTIVITIES;

  const today = new Date();
  const daySeed =
    today.getFullYear() * 1000 + (today.getMonth() + 1) * 32 + today.getDate();

  const picked: Activity[] = [];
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
