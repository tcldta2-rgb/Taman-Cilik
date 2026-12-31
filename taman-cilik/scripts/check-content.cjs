/* Validasi konten Taman Cilik. Jalankan: npm run validate:content
   - Aturan struktur berlaku untuk SEMUA aktivitas.
   - Aturan kualitas (batas kata, pilihan, tag, dsb.) berlaku untuk ID BARU (yang tidak ada di scripts/id-manifest.json).
   Gagal (exit 1) bila ada galat; peringatan hanya dilaporkan. */
const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");
const { root, load } = require("./lib/load-data.cjs");

const { ALL_ACTIVITIES, CATEGORIES } = load();
const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, "id-manifest.json"), "utf8"));
const legacy = new Map(manifest.map((m) => [m.id, m]));

const TARGET_NEW = { numbers: 70, literacy: 70, "shapes-colors": 60, logic: 60, patterns: 50, "fine-motor": 40, "my-world": 90, emotions: 60 };
const LEVEL_SHARE = { 1: 0.4, 2: 0.35, 3: 0.25 };
const NEGATIVE = /\b(salah|gagal|jelek|bodoh|buruk|nakal|payah|dilarang)\b/i;
const MAX_WORDS = 8;

const errors = [];
const warnings = [];
const err = (a, m) => errors.push(`[${a.id}] ${m}`);
const warn = (a, m) => warnings.push(`[${a.id}] ${m}`);
const wc = (s) => String(s).trim().split(/\s+/).filter(Boolean).length;
const has = (list, id) => list.some((o) => o.id === id);

// ---------- 1. ID lama harus tetap ada ----------
const byId = new Map(ALL_ACTIVITIES.map((a) => [a.id, a]));
for (const m of manifest) {
  const a = byId.get(m.id);
  if (!a) errors.push(`[${m.id}] ID lama hilang (progres pengguna akan rusak)`);
  else if (a.category !== m.category || a.gameType !== m.gameType) errors.push(`[${m.id}] kategori atau gameType ID lama berubah`);
}

// ---------- 2. Struktur (semua aktivitas) ----------
const ids = new Set();
for (const a of ALL_ACTIVITIES) {
  if (ids.has(a.id)) err(a, "ID ganda");
  ids.add(a.id);
  if (!CATEGORIES.some((c) => c.id === a.category)) err(a, "kategori tidak dikenal");
  if (![1, 2, 3].includes(a.level)) err(a, "level tidak valid");
  for (const k of ["title", "instruction", "thumbnail", "feedbackCorrect", "feedbackIncorrect"]) {
    if (!a[k] || !String(a[k]).trim()) err(a, `field kosong: ${k}`);
  }
  switch (a.gameType) {
    case "tap-answer":
    case "listen-choose":
      if (!a.rounds.length) err(a, "tanpa ronde");
      a.rounds.forEach((r, i) => {
        if (r.options.length < 2) err(a, `ronde ${i + 1}: pilihan < 2`);
        if (!has(r.options, r.correctId)) err(a, `ronde ${i + 1}: correctId tidak ada di pilihan`);
        if (new Set(r.options.map((o) => o.id)).size !== r.options.length) err(a, `ronde ${i + 1}: id pilihan ganda`);
        if (new Set(r.options.map((o) => o.label)).size !== r.options.length) err(a, `ronde ${i + 1}: label pilihan ganda`);
        if (a.gameType === "listen-choose" && !String(r.spokenText || "").trim()) err(a, `ronde ${i + 1}: spokenText kosong`);
      });
      break;
    case "odd-one-out":
    case "shadow-match":
      a.rounds.forEach((r, i) => {
        const list = r.items || r.options;
        if (list.length < 2) err(a, `ronde ${i + 1}: pilihan < 2`);
        if (!has(list, r.correctId)) err(a, `ronde ${i + 1}: correctId tidak ada`);
        if (new Set(list.map((o) => o.id)).size !== list.length) err(a, `ronde ${i + 1}: id pilihan ganda`);
      });
      break;
    case "count-objects":
      a.rounds.forEach((r, i) => {
        if (!r.options.includes(r.count)) err(a, `ronde ${i + 1}: jumlah ${r.count} tidak ada di pilihan`);
        if (new Set(r.options).size !== r.options.length) err(a, `ronde ${i + 1}: pilihan angka ganda`);
      });
      break;
    case "complete-pattern":
      a.rounds.forEach((r, i) => {
        if (r.sequence.filter((s) => s === null).length !== 1) err(a, `ronde ${i + 1}: harus tepat satu slot kosong`);
        if (!has(r.options, r.correctId)) err(a, `ronde ${i + 1}: correctId tidak ada`);
        if (new Set(r.options.map((o) => o.id)).size !== r.options.length) err(a, `ronde ${i + 1}: id pilihan ganda`);
      });
      break;
    case "drag-drop":
      if (a.config.items.filter((x) => x.isCorrect).length < a.config.requiredCount) err(a, "item benar < requiredCount");
      break;
    case "sorting-game":
      if (a.config.bins.length < 2) err(a, "keranjang < 2");
      a.config.items.forEach((it) => { if (!has(a.config.bins, it.correctBinId)) err(a, `item ${it.id}: correctBinId tidak ada`); });
      break;
    case "picture-match":
      if (a.config.pairs.length < 2) err(a, "pasangan < 2");
      break;
    case "arrange-sequence":
      if (a.config.correctOrder.length < 3) err(a, "urutan < 3 item");
      break;
  }
}

// ---------- 3. Kontinuitas penomoran ID per awalan ----------
const byPrefix = {};
for (const a of ALL_ACTIVITIES) {
  const m = /^([a-z]+)-(\d{3})$/.exec(a.id);
  if (!m) { err(a, "format ID harus awalan-nnn"); continue; }
  (byPrefix[m[1]] ||= []).push(Number(m[2]));
}
for (const [p, nums] of Object.entries(byPrefix)) {
  nums.sort((x, y) => x - y);
  nums.forEach((n, i) => { if (n !== i + 1) { if (!errors.some((e) => e.includes(`penomoran ${p}`))) errors.push(`penomoran ${p}: ada celah atau lompatan di sekitar ${p}-${String(n).padStart(3, "0")}`); } });
}

// ---------- 4. Kualitas (hanya ID baru) ----------
const NEW = ALL_ACTIVITIES.filter((a) => !legacy.has(a.id));
const questionsOf = (a) => {
  const q = [];
  if (a.rounds) a.rounds.forEach((r, i) => q.push([`ronde ${i + 1}`, r.question]));
  if (a.config && a.config.question) q.push(["pertanyaan", a.config.question]);
  return q;
};
const optionsRange = (level) => (level === 1 ? [2, 3] : [3, 4]);
const posCount = {};
const seen = new Map();
for (const a of ALL_ACTIVITIES) {
  const isNew = !legacy.has(a.id);
  if (a.rounds) a.rounds.forEach((r) => {
    const correct = (r.options || r.items || []).find((o) => o.id === r.correctId);
    const key = `${a.gameType}|${r.question}|${correct ? correct.label : r.count}`;
    if (seen.has(key)) {
      if (isNew || !legacy.has(seen.get(key))) errors.push(`[${a.id}] soal identik dengan ${seen.get(key)}: "${r.question}"`);
    } else seen.set(key, a.id);
  });
}
for (const a of NEW) {
  if (wc(a.instruction) > MAX_WORDS) err(a, `instruksi ${wc(a.instruction)} kata (maks ${MAX_WORDS}): "${a.instruction}"`);
  questionsOf(a).forEach(([where, q]) => { if (wc(q) > MAX_WORDS) err(a, `${where}: ${wc(q)} kata (maks ${MAX_WORDS}): "${q}"`); });
  if (!a.learningObjective || !a.learningObjective.trim()) err(a, "learningObjective kosong");
  if (!Array.isArray(a.tags) || a.tags.length === 0) err(a, "tags kosong");
  const texts = [a.title, a.instruction, a.feedbackCorrect, a.feedbackIncorrect, a.hintText || "", ...questionsOf(a).map((x) => x[1])];
  if (a.rounds) a.rounds.forEach((r) => texts.push(r.explanation || ""));
  texts.forEach((t) => { if (NEGATIVE.test(t)) err(a, `kata negatif terdeteksi: "${t}"`); });
  const [min, max] = optionsRange(a.level);
  if (["tap-answer", "listen-choose", "shadow-match", "odd-one-out", "complete-pattern"].includes(a.gameType)) {
    a.rounds.forEach((r, i) => {
      const list = r.options || r.items;
      const exempt = r.visual && (r.visual.kind === "comparison" || r.visual.kind === "child-name");
      if (!exempt && (list.length < min || list.length > max)) err(a, `ronde ${i + 1}: ${list.length} pilihan (L${a.level} butuh ${min}-${max})`);
      if (list.length >= 3 && a.gameType !== "complete-pattern" && a.gameType !== "odd-one-out") {
        const idx = list.findIndex((o) => o.id === r.correctId);
        posCount[idx + 1] = (posCount[idx + 1] || 0) + 1;
      }
    });
  }
}
const posTotal = Object.values(posCount).reduce((x, y) => x + y, 0);
if (posTotal >= 20) {
  for (const [p, c] of Object.entries(posCount)) {
    const share = c / posTotal;
    if (share > 0.5) errors.push(`posisi jawaban benar ${p} terlalu sering (${Math.round(share * 100)}% dari ${posTotal} ronde baru)`);
    else if (share > 0.42) warnings.push(`posisi jawaban benar ${p} agak sering (${Math.round(share * 100)}%)`);
  }
}

// ---------- 5. Distribusi ----------
const rows = [];
for (const c of CATEGORIES) {
  const all = ALL_ACTIVITIES.filter((a) => a.category === c.id);
  const nw = NEW.filter((a) => a.category === c.id);
  const lv = [1, 2, 3].map((l) => nw.filter((a) => a.level === l).length);
  const target = TARGET_NEW[c.id];
  if (nw.length > target) errors.push(`kategori ${c.id}: ${nw.length} aktivitas baru melebihi target ${target}`);
  if (nw.length >= 20) [1, 2, 3].forEach((l) => {
    const share = lv[l - 1] / nw.length;
    if (Math.abs(share - LEVEL_SHARE[l]) > 0.12) warnings.push(`kategori ${c.id}: level ${l} = ${Math.round(share * 100)}% (target ${LEVEL_SHARE[l] * 100}%)`);
  });
  rows.push(`${c.id.padEnd(14)} total ${String(all.length).padStart(3)} | baru ${String(nw.length).padStart(3)}/${String(target).padEnd(3)} | baru L1/L2/L3: ${lv.join("/")}`);
}
const gt = {};
ALL_ACTIVITIES.forEach((a) => { gt[a.gameType] = (gt[a.gameType] || 0) + 1; });

// ---------- 6. Katalog ringan harus mutakhir ----------
// Katalog usang bukan kesalahan konten: diperbarui otomatis (build juga membuatnya ulang lewat "prebuild").
const catScript = path.join(__dirname, "generate-catalog.cjs");
const cat = spawnSync(process.execPath, [catScript, "--check"], { encoding: "utf8" });
if (cat.status !== 0) {
  const regen = spawnSync(process.execPath, [catScript], { encoding: "utf8" });
  if (regen.status === 0) warnings.push("katalog ringan usang, sudah dibuat ulang otomatis. Simpan versi barunya (src/data/catalog.generated.ts) ke repo.");
  else errors.push("katalog ringan usang dan gagal dibuat ulang: " + (regen.stderr || regen.stdout));
}

console.log(rows.join("\n"));
console.log(`TOTAL ${ALL_ACTIVITIES.length} aktivitas (lama ${legacy.size}, baru ${NEW.length}/500)`);
console.log("gameType:", Object.entries(gt).sort((x, y) => y[1] - x[1]).map(([k, v]) => `${k} ${v}`).join(", "));
if (posTotal) console.log("posisi jawaban benar (ronde baru, >=3 pilihan):", Object.entries(posCount).map(([p, c]) => `#${p}: ${c}`).join(", "));
if (warnings.length) console.log("\nPERINGATAN (" + warnings.length + "):\n" + warnings.join("\n"));
if (errors.length) { console.error("\nGAGAL (" + errors.length + "):\n" + errors.join("\n")); process.exit(1); }
console.log("\nValidasi konten OK");
