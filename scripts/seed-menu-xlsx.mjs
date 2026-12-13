// Seed data/menu.xlsx from the current menu defined in lib/content.ts.
// One-time (or re-seed) helper. Run:
//   node --experimental-strip-types scripts/seed-menu-xlsx.mjs
import ExcelJS from "exceljs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import fs from "node:fs";
import { menu } from "../lib/content.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "data");
fs.mkdirSync(outDir, { recursive: true });
const outFile = path.join(outDir, "menu.xlsx");

const wb = new ExcelJS.Workbook();
wb.creator = "Neighbour Juice";

// ── README sheet ────────────────────────────────────────────────
const readme = wb.addWorksheet("はじめにお読みください");
readme.columns = [{ width: 100 }];
const lines = [
  "Neighbour Juice メニュー編集ファイル",
  "",
  "【使い方】",
  "・「メニュー」シートを編集すると、サイトのメニューを更新できます。",
  "・行を追加/削除すれば、商品の追加/削除になります（上から順に表示されます）。",
  "・編集して保存したら、更新担当に渡してください（1コマンドでサイトに反映します）。",
  "",
  "【メニューシートの列】",
  "・ジャンル … シェイク / ジュース / スペシャルジュース / ジンジャーショット / コーヒー / ティー のいずれか（「ジャンル設定」シートにある名前と一致させる）",
  "・商品名(英) … 英語名（必須）",
  "・商品名(日) … 日本語名",
  "・素材 … 英語で「Strawberry / Banana / Apple」のように / で区切る（日本語表示は自動変換）",
  "・価格 … 単一価格の商品のみ（例 ¥880）。ジュースのようにサイズで価格が決まるものは空欄でOK（価格はジャンル設定の「サイズ・価格」に書く）",
  "・Hot / Ice … コーヒーなど Hot/Ice の2価格がある商品のみ。無い方は「—」。",
  "・補足(日) / 補足(英) … 「12ozのみ」などの小さな注記（任意）",
  "",
  "【フルーツ絞り込みについて】",
  "・サイトの『素材で選ぶ』フィルターは、素材欄の英語から自動で判定します（手入力不要）。",
  "・対象の素材: Strawberry, Banana, Apple, Orange, Pineapple, Blueberry, Carrot, Beetroot, Avocado, Spinach, Ginger, Mint",
  "",
  "【ジャンル設定シート（上級者向け）】",
  "・各ジャンルのサイズ・価格表記や注記、表示順を編集できます。",
  "・レイアウト / 色(accent) / キー は基本さわらないでください。",
];
lines.forEach((t) => readme.addRow([t]));

// ── Menu (items) sheet ──────────────────────────────────────────
const ws = wb.addWorksheet("メニュー");
ws.columns = [
  { header: "ジャンル", key: "genre", width: 18 },
  { header: "商品名(英)", key: "en", width: 26 },
  { header: "商品名(日)", key: "ja", width: 22 },
  { header: "素材", key: "desc", width: 44 },
  { header: "価格", key: "price", width: 10 },
  { header: "Hot", key: "hot", width: 8 },
  { header: "Ice", key: "ice", width: 8 },
  { header: "補足(日)", key: "tagJa", width: 12 },
  { header: "補足(英)", key: "tagEn", width: 12 },
];
ws.getRow(1).font = { bold: true };
ws.views = [{ state: "frozen", ySplit: 1 }];

for (const section of menu) {
  for (const it of section.items) {
    ws.addRow({
      genre: section.title.ja,
      en: it.name,
      ja: it.ja ?? "",
      desc: it.desc ?? "",
      price: it.price ?? "",
      hot: it.hot ?? "",
      ice: it.ice ?? "",
      tagJa: it.tag?.ja ?? "",
      tagEn: it.tag?.en ?? "",
    });
  }
}

// ── Genres (section settings) sheet ─────────────────────────────
const gs = wb.addWorksheet("ジャンル設定");
gs.columns = [
  { header: "キー", key: "key", width: 12 },
  { header: "ジャンル名(日)", key: "ja", width: 18 },
  { header: "ジャンル名(英)", key: "en", width: 18 },
  { header: "サイズ・価格(日)", key: "noteJa", width: 40 },
  { header: "サイズ・価格(英)", key: "noteEn", width: 40 },
  { header: "レイアウト", key: "layout", width: 10 },
  { header: "色(accent)", key: "accent", width: 12 },
  { header: "フルーツ絞込", key: "fruit", width: 12 },
  { header: "注記(日)", key: "footJa", width: 44 },
  { header: "注記(英)", key: "footEn", width: 44 },
];
gs.getRow(1).font = { bold: true };
for (const section of menu) {
  gs.addRow({
    key: section.key,
    ja: section.title.ja,
    en: section.title.en,
    noteJa: section.note?.ja ?? "",
    noteEn: section.note?.en ?? "",
    layout: section.layout,
    accent: section.accent,
    fruit: section.fruit ? "TRUE" : "FALSE",
    footJa: (section.footnotes ?? []).map((f) => f.ja).join("\n"),
    footEn: (section.footnotes ?? []).map((f) => f.en).join("\n"),
  });
}

await wb.xlsx.writeFile(outFile);
console.log("wrote", outFile);
