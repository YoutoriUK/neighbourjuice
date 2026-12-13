// Build lib/menu.generated.json from data/menu.xlsx (single "メニュー" sheet).
// Columns: ジャンル | 商品名(英) | 商品名(日) | 素材 | 価格 | Hot | Ice | サイズ・価格
// Run with:  npm run menu
import ExcelJS from "exceljs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import fs from "node:fs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const srcFile = path.join(root, "data", "menu.xlsx");
const outFile = path.join(root, "lib", "menu.generated.json");

// Per-genre settings (keyed by the Japanese genre name in the sheet).
const SECTIONS = {
  "シェイク": { key: "shakes", en: "Shakes", layout: "list", accent: "#c85a7c", fruit: true,
    footnotes: [{ ja: "※ プロテイン追加 +¥200", en: "※ Extra Protein +¥200" }] },
  "ジュース": { key: "juices", en: "Juices", layout: "list", accent: "#4f9d82", fruit: true,
    footnotes: [{ ja: "※ 追加トッピング +¥100 each", en: "※ Extra Ingredients +¥100 each" }] },
  "スペシャルジュース": { key: "special", en: "Special Juices", layout: "list", accent: "#f2a33c", fruit: true },
  "ジンジャーショット": { key: "shots", en: "Ginger Shots", layout: "names", accent: "#e0612f" },
  "コーヒー": { key: "coffee", en: "Coffee", layout: "hotice", accent: "#7a5a3c",
    footnotes: [
      { ja: "※ ミルク変更（オーツ / アーモンド / 豆乳 / ココナッツ 他）+¥100", en: "※ Alternative Milk (Oat, Almond, Soy, Coconut…) +¥100" },
      { ja: "※ エスプレッソ追加 +¥100 ／ デカフェに変更 +¥50", en: "※ Extra Shot +¥100 / Decaf +¥50" },
    ] },
  "ティー": { key: "tea", en: "Tea", layout: "names", accent: "#6f8f5a" },
};

const FRUIT_KEYS = new Set([
  "strawberry", "banana", "apple", "orange", "pineapple", "blueberry",
  "carrot", "beetroot", "avocado", "spinach", "ginger", "mint",
]);

const S = (v) => {
  if (v == null) return "";
  if (typeof v === "object") {
    if (v.richText) return v.richText.map((t) => t.text).join("");
    if (v.text) return String(v.text);
    if (v.result != null) return String(v.result);
  }
  return String(v).trim();
};
const deriveIng = (desc) =>
  desc.split("/").map((t) => t.trim().toLowerCase()).filter((t) => FRUIT_KEYS.has(t));
const allSame = (a) => a.length > 0 && a.every((x) => x === a[0]);
const mostCommon = (a) => {
  const m = new Map();
  for (const x of a) m.set(x, (m.get(x) || 0) + 1);
  let best = "", n = -1;
  for (const [k, c] of m) if (c > n) { best = k; n = c; }
  return best;
};

// ── read rows ───────────────────────────────────────────────────
const wb = new ExcelJS.Workbook();
await wb.xlsx.readFile(srcFile);
const ws = wb.getWorksheet("メニュー");
if (!ws) throw new Error('シート「メニュー」が見つかりません');

const rowsByGenre = new Map();
let count = 0;
ws.eachRow((row, i) => {
  if (i === 1) return;
  const genre = S(row.getCell(1).value);
  const name = S(row.getCell(2).value);
  if (!genre || !name) return;
  if (!SECTIONS[genre]) throw new Error(`不明なジャンル「${genre}」(商品: ${name})。scripts/build-menu.mjs の SECTIONS に追加してください。`);
  if (!rowsByGenre.has(genre)) rowsByGenre.set(genre, []);
  rowsByGenre.get(genre).push({
    name,
    ja: S(row.getCell(3).value),
    desc: S(row.getCell(4).value),
    price: S(row.getCell(5).value),
    hot: S(row.getCell(6).value),
    ice: S(row.getCell(7).value),
    sizep: S(row.getCell(8).value),
  });
  count++;
});

// ── build sections ──────────────────────────────────────────────
function buildSection(genre, cfg, rows) {
  const section = { key: cfg.key, title: { ja: genre, en: cfg.en }, layout: cfg.layout, accent: cfg.accent };
  if (cfg.fruit) section.fruit = true;
  if (cfg.footnotes) section.footnotes = cfg.footnotes;

  if (cfg.layout === "hotice") {
    section.items = rows.map((r) => {
      const it = { name: r.name };
      if (r.ja) it.ja = r.ja;
      if (r.desc) it.desc = r.desc;
      it.hot = r.hot;
      it.ice = r.ice;
      if (cfg.fruit) it.ing = r.desc ? deriveIng(r.desc) : [];
      return it;
    });
  } else if (cfg.layout === "names") {
    const hots = rows.map((r) => r.hot).filter(Boolean);
    const ices = rows.map((r) => r.ice).filter(Boolean);
    const prices = rows.map((r) => r.price).filter(Boolean);
    let keepPrice = false;
    if (hots.length === rows.length && ices.length === rows.length && allSame(hots) && allSame(ices)) {
      const note = `Hot ${hots[0]} / Ice ${ices[0]}`;
      section.note = { ja: note, en: note };
    } else if (prices.length === rows.length && allSame(prices)) {
      section.note = { ja: prices[0], en: prices[0] };
      keepPrice = true;
    } else {
      keepPrice = true;
    }
    section.items = rows.map((r) => {
      const it = { name: r.name };
      if (r.ja) it.ja = r.ja;
      if (r.desc) it.desc = r.desc;
      if (keepPrice && r.price) it.price = r.price;
      return it;
    });
  } else {
    // list
    const sizeps = rows.map((r) => r.sizep).filter(Boolean);
    const note = sizeps.length ? mostCommon(sizeps) : "";
    if (note) section.note = { ja: note, en: note };
    section.items = rows.map((r) => {
      const it = { name: r.name };
      if (r.ja) it.ja = r.ja;
      if (r.desc) it.desc = r.desc;
      if (r.price) it.price = r.price;
      else if (r.sizep && r.sizep !== note) it.price = r.sizep;
      if (cfg.fruit) it.ing = r.desc ? deriveIng(r.desc) : [];
      return it;
    });
  }
  return section;
}

const ordered = Object.entries(SECTIONS)
  .filter(([genre]) => rowsByGenre.has(genre))
  .map(([genre, cfg]) => buildSection(genre, cfg, rowsByGenre.get(genre)));

fs.writeFileSync(outFile, JSON.stringify(ordered, null, 2) + "\n", "utf8");
console.log(`✓ ${outFile} を生成 (${ordered.length} ジャンル / ${count} 商品)`);
