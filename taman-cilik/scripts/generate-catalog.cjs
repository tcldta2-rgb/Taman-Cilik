/* Membuat src/data/catalog.generated.ts: ringkasan ringan semua aktivitas
   (dipakai beranda, halaman kategori, dan dasbor agar tidak memuat seluruh data permainan).
   Jalankan: npm run generate:catalog   |   Cek saja: node scripts/generate-catalog.cjs --check */
const fs = require("fs");
const path = require("path");
const { root, load } = require("./lib/load-data.cjs");

const { ALL_ACTIVITIES } = load();
const lines = ALL_ACTIVITIES.map((a) =>
  "  " + JSON.stringify({ id: a.id, category: a.category, title: a.title, level: a.level, instruction: a.instruction, thumbnail: a.thumbnail }) + ","
);
const out =
  "// FILE INI DIHASILKAN OTOMATIS oleh scripts/generate-catalog.cjs. Jangan diedit manual.\n" +
  "// Perbarui dengan: npm run generate:catalog\n" +
  'import { ActivitySummary } from "@/types/curriculum";\n\n' +
  "export const CATALOG: ActivitySummary[] = [\n" + lines.join("\n") + "\n];\n";

const target = path.join(root, "src/data/catalog.generated.ts");
if (process.argv.includes("--check")) {
  const current = fs.existsSync(target) ? fs.readFileSync(target, "utf8") : "";
  if (current !== out) { console.error("catalog.generated.ts usang. Jalankan: npm run generate:catalog"); process.exit(1); }
  console.log("catalog.generated.ts mutakhir (" + ALL_ACTIVITIES.length + " aktivitas)");
} else {
  fs.writeFileSync(target, out);
  console.log("catalog.generated.ts ditulis: " + ALL_ACTIVITIES.length + " aktivitas");
}
