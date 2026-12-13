// Seed data/menu.xlsx (single editing sheet) from the current menu in lib/content.ts.
// Run:  npm run menu:seed
import ExcelJS from "exceljs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import fs from "node:fs";
import menu from "../lib/menu.generated.json" with { type: "json" };

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "data");
fs.mkdirSync(outDir, { recursive: true });
const outFile = path.join(outDir, "menu.xlsx");

const wb = new ExcelJS.Workbook();
wb.creator = "Neighbour Juice";

// ── README sheet ────────────────────────────────────────────────
const readme = wb.addWorksheet("お読みください");
readme.columns = [{ width: 100 }];
[
  "Neighbour Juice メニュー編集ファイル",
  "",
  "編集は「メニュー」シート1枚だけ。ここを直せばサイトのメニューが更新できます。",
  "行を追加/削除すれば、商品の追加/削除になります（上から順に表示）。",
  "",
  "【列の説明】",
  "・ジャンル … シェイク / ジュース / スペシャルジュース / ジンジャーショット / コーヒー / ティー",
  "・商品名(英) … 英語名（必須）",
  "・商品名(日) … 日本語名",
  "・素材 … 英語で「Strawberry / Banana / Apple」のように / 区切り（日本語表示は自動変換）",
  "・価格 … 1つの価格の商品だけ（例 ¥880）。サイズで決まるもの（ジュース等）は空欄",
  "・Hot / Ice … コーヒーなど Hot/Ice 2価格の商品だけ。無い方は「—」",
  "・サイズ・価格 … ジュース/ティー等のサイズ別価格。各ジャンルの“一番上の行”にだけ書く（例 12oz (350ml) ¥880 / 16oz (475ml) ¥1,080）",
  "・補足(日) / 補足(英) … 「12ozのみ」などの小さな注記（任意）",
  "",
  "【フルーツ絞り込み】 素材欄の英語から自動判定（手入力不要）。",
  "対象: Strawberry, Banana, Apple, Orange, Pineapple, Blueberry, Carrot, Beetroot, Avocado, Spinach, Ginger, Mint",
  "",
  "保存後、更新担当が `npm run menu` → `git push` でサイトに反映します。",
].forEach((t) => readme.addRow([t]));

// ── Single Menu sheet ───────────────────────────────────────────
const ws = wb.addWorksheet("メニュー");
ws.columns = [
  { header: "ジャンル", key: "genre", width: 18 },
  { header: "商品名(英)", key: "en", width: 26 },
  { header: "商品名(日)", key: "ja", width: 22 },
  { header: "素材", key: "desc", width: 44 },
  { header: "価格", key: "price", width: 10 },
  { header: "Hot", key: "hot", width: 8 },
  { header: "Ice", key: "ice", width: 8 },
  { header: "サイズ・価格", key: "note", width: 40 },
  { header: "補足(日)", key: "tagJa", width: 12 },
  { header: "補足(英)", key: "tagEn", width: 12 },
];
ws.getRow(1).font = { bold: true };
ws.views = [{ state: "frozen", ySplit: 1 }];

for (const section of menu) {
  section.items.forEach((it, j) => {
    ws.addRow({
      genre: section.title.ja,
      en: it.name,
      ja: it.ja ?? "",
      desc: it.desc ?? "",
      price: it.price ?? "",
      hot: it.hot ?? "",
      ice: it.ice ?? "",
      note: j === 0 ? section.note?.ja ?? "" : "", // size/price on the first row of each genre
      tagJa: it.tag?.ja ?? "",
      tagEn: it.tag?.en ?? "",
    });
  });
}

await wb.xlsx.writeFile(outFile);
console.log("wrote", outFile);
