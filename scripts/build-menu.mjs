// Build lib/menu.generated.json from data/menu.xlsx (the editable master).
// Run with:  npm run menu
import ExcelJS from "exceljs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import fs from "node:fs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const srcFile = path.join(root, "data", "menu.xlsx");
const outFile = path.join(root, "lib", "menu.generated.json");

// Fruit tokens used by the "素材で選ぶ" filter (English label === key, lowercased).
const FRUIT_KEYS = new Set([
  "strawberry", "banana", "apple", "orange", "pineapple", "blueberry",
  "carrot", "beetroot", "avocado", "spinach", "ginger", "mint",
]);

const S = (v) => {
  if (v == null) return "";
  if (typeof v === "object") {
    // exceljs rich text / hyperlink / formula result objects
    if (v.richText) return v.richText.map((t) => t.text).join("");
    if (v.text) return String(v.text);
    if (v.result != null) return String(v.result);
  }
  return String(v).trim();
};

function deriveIng(desc) {
  return desc
    .split("/")
    .map((t) => t.trim().toLowerCase())
    .filter((t) => FRUIT_KEYS.has(t));
}

const wb = new ExcelJS.Workbook();
await wb.xlsx.readFile(srcFile);

// ── Section settings ────────────────────────────────────────────
const gs = wb.getWorksheet("ジャンル設定");
if (!gs) throw new Error('シート「ジャンル設定」が見つかりません');
const sections = [];
const byGenre = new Map();
gs.eachRow((row, i) => {
  if (i === 1) return;
  const ja = S(row.getCell(2).value);
  if (!ja) return;
  const footJa = S(row.getCell(9).value).split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
  const footEn = S(row.getCell(10).value).split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
  const section = {
    key: S(row.getCell(1).value),
    title: { ja, en: S(row.getCell(3).value) },
    layout: S(row.getCell(6).value) || "list",
    accent: S(row.getCell(7).value),
    items: [],
  };
  const noteJa = S(row.getCell(4).value);
  const noteEn = S(row.getCell(5).value);
  if (noteJa || noteEn) section.note = { ja: noteJa, en: noteEn };
  if (S(row.getCell(8).value).toUpperCase() === "TRUE") section.fruit = true;
  if (footJa.length || footEn.length) {
    section.footnotes = footJa.map((f, idx) => ({ ja: f, en: footEn[idx] ?? f }));
  }
  sections.push(section);
  byGenre.set(ja, section);
});

// ── Items ───────────────────────────────────────────────────────
const ws = wb.getWorksheet("メニュー");
if (!ws) throw new Error('シート「メニュー」が見つかりません');
let count = 0;
ws.eachRow((row, i) => {
  if (i === 1) return;
  const genre = S(row.getCell(1).value);
  const name = S(row.getCell(2).value);
  if (!genre || !name) return;
  const section = byGenre.get(genre);
  if (!section) throw new Error(`不明なジャンル「${genre}」(商品: ${name})。「ジャンル設定」シートに追加してください。`);

  const ja = S(row.getCell(3).value);
  const desc = S(row.getCell(4).value);
  const price = S(row.getCell(5).value);
  const hot = S(row.getCell(6).value);
  const ice = S(row.getCell(7).value);
  const tagJa = S(row.getCell(8).value);
  const tagEn = S(row.getCell(9).value);

  const item = { name };
  if (ja) item.ja = ja;
  if (desc) item.desc = desc;
  if (price) item.price = price;
  if (section.layout === "hotice") {
    item.hot = hot;
    item.ice = ice;
  }
  if (section.fruit) item.ing = desc ? deriveIng(desc) : [];
  if (tagJa || tagEn) item.tag = { ja: tagJa, en: tagEn };

  section.items.push(item);
  count++;
});

fs.writeFileSync(outFile, JSON.stringify(sections, null, 2) + "\n", "utf8");
console.log(`✓ ${outFile} を生成 (${sections.length} ジャンル / ${count} 商品)`);
