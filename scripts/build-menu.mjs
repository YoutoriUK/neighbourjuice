// Build lib/menu.generated.json from data/menu.xlsx (single "メニュー" sheet).
// Run with:  npm run menu
import ExcelJS from "exceljs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import fs from "node:fs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const srcFile = path.join(root, "data", "menu.xlsx");
const outFile = path.join(root, "lib", "menu.generated.json");

// Per-genre settings (keyed by the Japanese genre name used in the sheet).
// Technical fields live here so the Excel stays a single simple sheet.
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

// Fruit tokens used by the "素材で選ぶ" filter (English label === key, lowercased).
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

const wb = new ExcelJS.Workbook();
await wb.xlsx.readFile(srcFile);
const ws = wb.getWorksheet("メニュー");
if (!ws) throw new Error('シート「メニュー」が見つかりません');

const order = [];
const byGenre = new Map();
let count = 0;

ws.eachRow((row, i) => {
  if (i === 1) return; // header
  const genre = S(row.getCell(1).value);
  const name = S(row.getCell(2).value);
  if (!genre || !name) return;

  const cfg = SECTIONS[genre];
  if (!cfg) throw new Error(`不明なジャンル「${genre}」(商品: ${name})。scripts/build-menu.mjs の SECTIONS に追加してください。`);

  let section = byGenre.get(genre);
  if (!section) {
    section = {
      key: cfg.key,
      title: { ja: genre, en: cfg.en },
      layout: cfg.layout,
      accent: cfg.accent,
      items: [],
    };
    if (cfg.fruit) section.fruit = true;
    if (cfg.footnotes) section.footnotes = cfg.footnotes;
    section._noteSeen = false;
    byGenre.set(genre, section);
    order.push(section);
  }

  const noteCell = S(row.getCell(8).value);
  if (noteCell && !section._noteSeen) {
    section.note = { ja: noteCell, en: noteCell };
    section._noteSeen = true;
  }

  const ja = S(row.getCell(3).value);
  const desc = S(row.getCell(4).value);
  const price = S(row.getCell(5).value);
  const hot = S(row.getCell(6).value);
  const ice = S(row.getCell(7).value);
  const tagJa = S(row.getCell(9).value);
  const tagEn = S(row.getCell(10).value);

  const item = { name };
  if (ja) item.ja = ja;
  if (desc) item.desc = desc;
  if (price) item.price = price;
  if (cfg.layout === "hotice") { item.hot = hot; item.ice = ice; }
  if (cfg.fruit) item.ing = desc ? deriveIng(desc) : [];
  if (tagJa || tagEn) item.tag = { ja: tagJa, en: tagEn };

  section.items.push(item);
  count++;
});

// Order sections as defined in SECTIONS, keeping only those present.
const ordered = Object.values(SECTIONS)
  .map((c) => order.find((s) => s.key === c.key))
  .filter(Boolean)
  .map(({ _noteSeen, ...s }) => s);

fs.writeFileSync(outFile, JSON.stringify(ordered, null, 2) + "\n", "utf8");
console.log(`✓ ${outFile} を生成 (${ordered.length} ジャンル / ${count} 商品)`);
