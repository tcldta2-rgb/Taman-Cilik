/* Membuat daftar contoh aktivitas BARU secara acak agar dapat ditinjau manusia sebelum rilis.
   Jalankan: node scripts/sample-review.cjs [jumlah=30] [seed=1] > docs/REVIEW_SAMPLE.md */
const fs = require("fs");
const path = require("path");
const { load } = require("./lib/load-data.cjs");

const { ALL_ACTIVITIES } = load();
const legacy = new Set(JSON.parse(fs.readFileSync(path.join(__dirname, "id-manifest.json"), "utf8")).map((m) => m.id));
const pool = ALL_ACTIVITIES.filter((a) => !legacy.has(a.id));
const count = Number(process.argv[2] || 30);
let seed = Number(process.argv[3] || 1);
const rnd = () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const picked = [...pool].sort(() => rnd() - 0.5).slice(0, Math.min(count, pool.length)).sort((a, b) => a.id.localeCompare(b.id));

const lab = (o) => o.label;
const out = [`# Contoh aktivitas baru untuk ditinjau (${picked.length} dari ${pool.length})`, "", "Tanda ✔ = jawaban benar. Mohon periksa kebenaran isi, kewajaran bahasa, dan kesesuaian untuk anak 3 tahun ke atas.", ""];
for (const a of picked) {
  out.push(`## ${a.id} — ${a.title} (Level ${a.level}, ${a.gameType})`);
  out.push(`- Instruksi: ${a.instruction}`);
  out.push(`- Tujuan: ${a.learningObjective}`);
  out.push(`- Tag: ${(a.tags || []).join(", ")}`);
  out.push(`- Pujian: ${a.feedbackCorrect} | Coba lagi: ${a.feedbackIncorrect}`);
  if (a.rounds) a.rounds.forEach((r, i) => {
    const list = r.options || r.items || [];
    const opts = list.map((o) => (o.id === r.correctId ? `✔ ${lab(o)}` : lab(o))).join(" / ");
    const cnt = r.count !== undefined ? ` [jumlah benar: ${r.count}; pilihan: ${r.options.join(", ")}]` : "";
    const seq = r.sequence ? ` Urutan: ${r.sequence.map((s) => (s ? s.label : "___")).join(", ")}.` : "";
    const story = r.visual && r.visual.storyText ? ` Cerita: "${r.visual.storyText}"` : "";
    const say = r.spokenText ? ` Diucapkan: "${r.spokenText}"` : "";
    out.push(`  - Ronde ${i + 1}: ${r.question}${story}${say}${seq}${cnt}${count && r.count === undefined ? " → " + opts : ""}`);
  });
  const c = a.config;
  if (c) {
    out.push(`  - ${c.question || ""}`);
    if (c.pairs) out.push(`  - Pasangan: ${c.pairs.map((p) => `${lab(p.left)} ↔ ${lab(p.right)}`).join("; ")}`);
    if (c.correctOrder) out.push(`  - Urutan benar: ${c.correctOrder.map(lab).join(" → ")}`);
    if (c.bins) out.push(`  - Keranjang: ${c.bins.map(lab).join(" | ")}; ${c.items.map((i) => `${lab(i)}→${c.bins.find((b) => b.id === i.correctBinId).label}`).join(", ")}`);
    if (c.items && c.mode) out.push(`  - Beri ${c.requiredCount} ke ${c.targetLabel}; benar: ${c.items.filter((i) => i.isCorrect).map(lab).join(", ")}; pengecoh: ${c.items.filter((i) => !i.isCorrect).map(lab).join(", ")}`);
    if (c.pathType) out.push(`  - Jalur: ${c.pathType}`);
    if (c.gridType) out.push(`  - Puzzle ${c.gridType} (${c.illustration})`);
  }
  out.push("");
}
console.log(out.join("\n"));
