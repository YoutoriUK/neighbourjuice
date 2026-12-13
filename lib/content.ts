import type { Lang } from "./i18n";

export const site = {
  name: "Neighbour Juice",
  descriptor: {
    ja: "フレッシュジュース ＆ コーヒースタンド",
    en: "Fresh Juice & Coffee Stand",
  },
  standLabel: "Fresh Juice & Coffee — To Go",
  // 外部リンク
  instagram: "https://www.instagram.com/neighbourjuice/",
  uberEats:
    "https://www.ubereats.com/store-browse-uuid/cf1a071f-3837-4cbf-8b76-aeb07f1e41cf?diningMode=DELIVERY",
  instagramHandle: "@neighbourjuice",
  tiktok: "https://www.tiktok.com/@neighbour.juice",
  tiktokHandle: "@neighbour.juice",
  address: {
    ja: "〒154-0012 東京都世田谷区駒沢3-5-12",
    en: "3-5-12 Komazawa, Setagaya-ku, Tokyo 154-0012, Japan",
  },
  hours: {
    ja: "8:00 – 18:00",
    en: "8:00 – 18:00",
  },
  closed: { ja: "月曜定休", en: "Closed Mondays" },
  service: { ja: "テイクアウト専門（To Go）", en: "To go only" },
  mapQuery: "Neighbour Juice, 3-5-12 Komazawa, Setagaya-ku, Tokyo",
};

export type Bi = { ja: string; en: string };

export type DrinkItem = {
  name: string; // primary (English)
  ja?: string; // Japanese name
  desc?: string; // ingredients, as on the shop board
  price?: string; // single price (spans both columns)
  hot?: string;
  ice?: string;
  ing?: string[]; // canonical fruit tokens for filtering
  tag?: Bi; // small note e.g. "12oz only"
};

export type MenuSection = {
  key: string;
  title: Bi;
  note?: Bi; // size / price header
  layout: "list" | "hotice" | "names";
  accent: string;
  fruit?: boolean; // participates in the fruit filter
  footnotes?: Bi[];
  items: DrinkItem[];
};

// ── Fruit filter (主要な素材で選ぶ) ──────────────────────────────
export const fruits: { key: string; label: Bi; emoji: string }[] = [
  { key: "strawberry", label: { ja: "いちご", en: "Strawberry" }, emoji: "🍓" },
  { key: "banana", label: { ja: "バナナ", en: "Banana" }, emoji: "🍌" },
  { key: "apple", label: { ja: "りんご", en: "Apple" }, emoji: "🍎" },
  { key: "orange", label: { ja: "オレンジ", en: "Orange" }, emoji: "🍊" },
  { key: "pineapple", label: { ja: "パイナップル", en: "Pineapple" }, emoji: "🍍" },
  { key: "blueberry", label: { ja: "ブルーベリー", en: "Blueberry" }, emoji: "🫐" },
  { key: "carrot", label: { ja: "にんじん", en: "Carrot" }, emoji: "🥕" },
  { key: "beetroot", label: { ja: "ビーツ", en: "Beetroot" }, emoji: "🟣" },
  { key: "avocado", label: { ja: "アボカド", en: "Avocado" }, emoji: "🥑" },
  { key: "spinach", label: { ja: "ほうれん草", en: "Spinach" }, emoji: "🥬" },
  { key: "ginger", label: { ja: "しょうが", en: "Ginger" }, emoji: "🫚" },
  { key: "mint", label: { ja: "ミント", en: "Mint" }, emoji: "🌿" },
];

const ACC = {
  shake: "#c85a7c",
  juice: "#4f9d82",
  special: "#f2a33c",
  shot: "#e0612f",
  coffee: "#7a5a3c",
  tea: "#6f8f5a",
  soft: "#4f8ab0",
};

// ── Full menu (language-neutral item content) ───────────────────
export const menu: MenuSection[] = [
  {
    key: "shakes",
    title: { ja: "シェイク", en: "Shakes" },
    note: { ja: "16oz (475ml)", en: "16oz (475ml)" },
    layout: "list",
    accent: ACC.shake,
    fruit: true,
    footnotes: [{ ja: "※ プロテイン追加 +¥200", en: "※ Extra Protein +¥200" }],
    items: [
      { name: "Coffee Banana", ja: "コーヒーバナナ", desc: "Espresso / Banana / Agave / Oat Milk", price: "¥880", ing: ["banana"] },
      { name: "Matcha Banana", ja: "抹茶バナナ", desc: "Matcha / Banana / Peanut Butter / Honey / Oat Milk", price: "¥880", ing: ["banana"] },
      { name: "Komazawa Shake", ja: "駒沢シェイク", desc: "Avocado / Banana / Dates / Agave / Oat Milk", price: "¥980", ing: ["avocado", "banana"] },
      { name: "Notting Hill", ja: "ノッティングヒルの恋人", desc: "Strawberry / Banana / Choco Powder / Almond Milk", price: "¥980", ing: ["strawberry", "banana"] },
      { name: "Neighbour Shake", ja: "ネイバーシェイク", desc: "Strawberry / Blueberry / Banana / Agave / Milk", price: "¥980", ing: ["strawberry", "blueberry", "banana"] },
      { name: "Traore Mode", ja: "トラオレモード", desc: "Banana / Dates / Peanut Butter / Vanilla Protein / Oat Milk", price: "¥1,180", ing: ["banana"] },
      { name: "Choco Boost", ja: "チョコブースト", desc: "Avocado / Banana / Vanilla Protein / Choco Powder / Almond Milk", price: "¥1,180", ing: ["avocado", "banana"] },
      { name: "North London Derby", ja: "ノースロンドンダービー", desc: "Avocado / Strawberry / Banana / Vanilla Protein / Milk", price: "¥1,280", ing: ["avocado", "strawberry", "banana"] },
      { name: "Matcha Friends", ja: "抹茶フレンズ", desc: "Matcha / Vanilla Protein / Banana / Choco Powder / Oat Milk", price: "¥1,280", ing: ["banana"] },
      { name: "Brown Sugar & Kinako Protein", ja: "黒蜜きなこプロテイン", desc: "Kuromitsu / Kinako / Vanilla Protein / Banana / Oat Milk", price: "¥1,280", ing: ["banana"] },
    ],
  },
  {
    key: "juices",
    title: { ja: "ジュース", en: "Juices" },
    note: { ja: "12oz (350ml) ¥880 / 16oz (475ml) ¥1,080", en: "12oz (350ml) ¥880 / 16oz (475ml) ¥1,080" },
    layout: "list",
    accent: ACC.juice,
    fruit: true,
    footnotes: [{ ja: "※ 追加トッピング +¥100 each", en: "※ Extra Ingredients +¥100 each" }],
    items: [
      { name: "Take It Easy", ja: "テイク イット イージー", desc: "Carrot / Ginger / Apple", ing: ["carrot", "ginger", "apple"] },
      { name: "Fitzroy", ja: "フィッツロイ", desc: "Grapefruit / Ginger / Apple", ing: ["ginger", "apple"] },
      { name: "Mexico City", ja: "メキシコシティ", desc: "Mint / Ginger / Apple", ing: ["mint", "ginger", "apple"] },
      { name: "Strawberry Starlight", ja: "ストロベリー・スターライト", desc: "Strawberry / Ginger / Apple", ing: ["strawberry", "ginger", "apple"] },
      { name: "Pink Punch", ja: "ピンク・パンチ", desc: "Strawberry / Pineapple / Apple", ing: ["strawberry", "pineapple", "apple"] },
      { name: "Morning in Barcelona", ja: "バルセロナの朝", desc: "Strawberry / Banana / Apple", ing: ["strawberry", "banana", "apple"] },
      { name: "Veggie Life", ja: "ベジー・ライフ", desc: "Carrot / Orange / Lemon", ing: ["carrot", "orange"] },
      { name: "Sainsberry's", ja: "セインズベリーズ", desc: "Strawberry / Blueberry / Apple", ing: ["strawberry", "blueberry", "apple"] },
      { name: "Forest Fruits", ja: "フォレスト・フルーツ", desc: "Blueberry / Banana / Apple", ing: ["blueberry", "banana", "apple"] },
      { name: "Clean Break", ja: "クリーン・ブレイク", desc: "Orange / Mint / Aloe Water", ing: ["orange", "mint"] },
      { name: "The Girl from Ipanema", ja: "イパネマの娘", desc: "Orange / Banana / Mint", ing: ["orange", "banana", "mint"] },
      { name: "Spice Up", ja: "スパイス・アップ", desc: "Orange / Carrot / Ginger", ing: ["orange", "carrot", "ginger"] },
      { name: "Komazawa Forest", ja: "駒沢の森", desc: "Spinach / Pineapple / Apple", ing: ["spinach", "pineapple", "apple"] },
      { name: "Portobello", ja: "ポートベロー", desc: "Carrot / Beetroot / Apple", ing: ["carrot", "beetroot", "apple"] },
      { name: "Amsterdam Holiday", ja: "アムスの休日", desc: "Beetroot / Avocado / Apple", ing: ["beetroot", "avocado", "apple"] },
      { name: "Shinrinyoku", ja: "森林浴", desc: "Spinach / Celery / Apple", ing: ["spinach", "apple"] },
      { name: "Green Day", ja: "グリーン・デイ", desc: "Spinach / Lemon / Apple", ing: ["spinach", "apple"] },
      { name: "Bethnal Green", ja: "ベスナル・グリーン", desc: "Cucumber / Kale / Celery", ing: [] },
      { name: "100% Orange Juice", ja: "100% オレンジジュース", desc: "Orange", ing: ["orange"], tag: { ja: "12ozのみ", en: "12oz only" } },
      { name: "100% Celery Juice", ja: "100% セロリジュース", desc: "Celery", ing: [], tag: { ja: "12ozのみ", en: "12oz only" } },
    ],
  },
  {
    key: "special",
    title: { ja: "スペシャルジュース", en: "Special Juices" },
    note: { ja: "16oz (475ml) ¥1,280", en: "16oz (475ml) ¥1,280" },
    layout: "list",
    accent: ACC.special,
    fruit: true,
    items: [
      { name: "Hangover", ja: "ハングオーバー", desc: "Carrot / Orange / Lemon / Ginger / Apple", ing: ["carrot", "orange", "ginger", "apple"] },
      { name: "Traditional Vegetable Juice", ja: "昔ながらの野菜ジュース", desc: "Carrot / Spinach / Lemon / Celery / Apple", ing: ["carrot", "spinach", "apple"] },
      { name: "Copacabana", ja: "コパカバーナ", desc: "Strawberry / Ginger / Apple / Banana / Pineapple", ing: ["strawberry", "banana", "apple", "pineapple", "ginger"] },
      { name: "Miracle of Istanbul", ja: "イスタンブールの奇跡", desc: "Beetroot / Carrot / Ginger / Celery / Apple", ing: ["beetroot", "carrot", "ginger", "apple"] },
      { name: "Heisenberg", ja: "ハイゼンベルク", desc: "Cucumber / Celery / Lemon / Grapefruit / Aloe Water", ing: [] },
    ],
  },
  {
    key: "shots",
    title: { ja: "ジンジャーショット", en: "Ginger Shots" },
    note: { ja: "¥380", en: "¥380" },
    layout: "names",
    accent: ACC.shot,
    items: [
      { name: "Ginger Apple Shot", ja: "ジンジャー・アップル", price: "¥380" },
      { name: "Ginger Lemon Shot", ja: "ジンジャー・レモン", price: "¥380" },
      { name: "Turmeric Shot", ja: "ターメリック", price: "¥380" },
      { name: "Cayenne Shot", ja: "カイエン", price: "¥380" },
    ],
  },
  {
    key: "coffee",
    title: { ja: "コーヒー", en: "Coffee" },
    layout: "hotice",
    accent: ACC.coffee,
    footnotes: [
      { ja: "※ ミルク変更（オーツ / アーモンド / 豆乳 / ココナッツ 他）+¥100", en: "※ Alternative Milk (Oat, Almond, Soy, Coconut…) +¥100" },
      { ja: "※ エスプレッソ追加 +¥100 ／ デカフェに変更 +¥50", en: "※ Extra Shot +¥100 / Decaf +¥50" },
    ],
    items: [
      { name: "Neighbour's Filter", ja: "ネイバーズフィルター", desc: "V60 Pour Over", hot: "¥650", ice: "¥700" },
      { name: "Cold Brew", ja: "コールドブリュー", hot: "—", ice: "¥650" },
      { name: "Long Black", ja: "ロングブラック", hot: "¥550", ice: "¥600" },
      { name: "Latte", ja: "ラテ", hot: "¥650", ice: "¥650" },
      { name: "Cappuccino", ja: "カプチーノ", hot: "¥650", ice: "¥650" },
      { name: "Flat White", ja: "フラットホワイト", hot: "¥700", ice: "¥700" },
      { name: "Macchiato", ja: "マキアート", hot: "¥500", ice: "¥500" },
      { name: "Piccolo Latte", ja: "ピッコロラテ", hot: "¥550", ice: "¥550" },
      { name: "Babyccino", ja: "ベビチーノ", hot: "¥200", ice: "¥200" },
      { name: "Hot Chocolate", ja: "ホットチョコレート", hot: "¥650", ice: "—" },
      { name: "Mocha", ja: "モカ", hot: "¥700", ice: "¥750" },
      { name: "Espresso", ja: "エスプレッソ", desc: "Single ¥350 / Double ¥450", hot: "", ice: "" },
      { name: "Vanilla Latte", ja: "バニララテ", hot: "¥700", ice: "¥750" },
      { name: "Salted Caramel Latte", ja: "ソルティキャラメルラテ", hot: "¥700", ice: "¥750" },
      { name: "Matcha Latte", ja: "抹茶ラテ", hot: "¥700", ice: "¥700" },
      { name: "Vanilla Matcha Latte", ja: "バニラ抹茶ラテ", hot: "¥750", ice: "¥800" },
      { name: "Turmeric Spice Latte", ja: "ターメリックスパイスラテ", desc: "Turmeric / Ginger / Cinnamon / Honey / Black Pepper / Milk", hot: "¥700", ice: "¥750" },
      { name: "Black Latte", ja: "ブラックラテ", desc: "Charcoal / Milk", hot: "¥700", ice: "¥700" },
      { name: "Pink Latte", ja: "ピンクラテ", desc: "Beetroot Powder / Honey / Milk", hot: "¥700", ice: "¥750" },
      { name: "Chai Latte", ja: "チャイラテ", desc: "Chai Tea / Honey / Milk / Cardamom / Cinnamon / Ginger", hot: "¥750", ice: "¥800" },
    ],
  },
  {
    key: "tea",
    title: { ja: "ティー", en: "Tea" },
    note: { ja: "Hot ¥550 / Ice ¥600", en: "Hot ¥550 / Ice ¥600" },
    layout: "names",
    accent: ACC.tea,
    items: [
      { name: "Chamomile Tea", ja: "カモミール" },
      { name: "English Breakfast Tea", ja: "イングリッシュブレックファスト" },
      { name: "Earl Grey Tea", ja: "アールグレイ" },
      { name: "Darjeeling Tea", ja: "ダージリン" },
      { name: "Rooibos Tea", ja: "ルイボス" },
      { name: "Green Tea", ja: "緑茶" },
      { name: "Chai Tea", ja: "チャイ" },
      { name: "Ginger Tea", ja: "ジンジャー" },
    ],
  },
];

// ── Ingredient dictionary (English → Japanese) ──────────────────
const ingJa: Record<string, string> = {
  Espresso: "エスプレッソ",
  Banana: "バナナ",
  Agave: "アガベ",
  "Oat Milk": "オーツミルク",
  "Almond Milk": "アーモンドミルク",
  Milk: "ミルク",
  Matcha: "抹茶",
  "Peanut Butter": "ピーナッツバター",
  Honey: "はちみつ",
  Avocado: "アボカド",
  Dates: "デーツ",
  Strawberry: "いちご",
  Blueberry: "ブルーベリー",
  "Choco Powder": "チョコパウダー",
  "Vanilla Protein": "バニラプロテイン",
  Kuromitsu: "黒蜜",
  Kinako: "きなこ",
  Carrot: "にんじん",
  Ginger: "しょうが",
  Apple: "りんご",
  Grapefruit: "グレープフルーツ",
  Mint: "ミント",
  Pineapple: "パイナップル",
  Orange: "オレンジ",
  Lemon: "レモン",
  "Aloe Water": "アロエウォーター",
  Spinach: "ほうれん草",
  Beetroot: "ビーツ",
  "Beetroot Powder": "ビーツパウダー",
  Celery: "セロリ",
  Cucumber: "きゅうり",
  Kale: "ケール",
  Turmeric: "ターメリック",
  Cinnamon: "シナモン",
  "Black Pepper": "ブラックペッパー",
  Charcoal: "チャコール",
  "Chai Tea": "チャイティー",
  Cardamom: "カルダモン",
  Syrup: "シロップ",
  Soda: "ソーダ",
  "Earl Grey Tea": "アールグレイ",
  "Tonic Water": "トニックウォーター",
  "V60 Pour Over": "V60 ハンドドリップ",
  "Single ¥350 / Double ¥450": "シングル ¥350 / ダブル ¥450",
};

/** Localize an ingredient / description string for the menu. */
export function descLocalized(desc: string, lang: Lang): string {
  if (lang !== "ja") return desc;
  if (ingJa[desc]) return ingJa[desc];
  return desc
    .split(" / ")
    .map((tok) => ingJa[tok.trim()] ?? tok.trim())
    .join(" / ");
}

// Signature picks for the home page (reference the real menu).
export const signatures: { section: string; name: string; img: string; blurb: Bi }[] = [
  {
    section: "shakes",
    name: "Komazawa Shake",
    img: "/img/cups-window.jpg",
    blurb: { ja: "アボカド＆バナナの看板シェイク。", en: "Our signature avocado & banana shake." },
  },
  {
    section: "shakes",
    name: "Notting Hill",
    img: "/img/hero-strawberry.jpg",
    blurb: { ja: "いちご×チョコのごほうびシェイク。", en: "Strawberry & chocolate — a little treat." },
  },
  {
    section: "juices",
    name: "Take It Easy",
    img: "/img/juices-duo.jpg",
    blurb: { ja: "にんじん・しょうが・りんごの定番。", en: "Carrot, ginger & apple — an everyday classic." },
  },
  {
    section: "coffee",
    name: "Neighbour's Filter",
    img: "/img/latte.jpg",
    blurb: { ja: "V60 でていねいに淹れる一杯。", en: "Carefully brewed, V60 pour over." },
  },
];

type Dict = {
  nav: { home: string; menu: string; about: string; access: string; order: string };
  langLabel: string;
  hero: {
    eyebrow: string;
    tagline: string;
    lead: string;
    ctaMenu: string;
    ctaOrder: string;
    area: string;
  };
  pillars: {
    heading: string;
    items: { title: string; body: string; emoji: string }[];
  };
  gallery: { heading: string; sub: string; cta: string; tags: string[] };
  signatures: { heading: string; sub: string; cta: string };
  story: { eyebrow: string; heading: string; body: string; cta: string };
  igBlock: { heading: string; body: string; cta: string };
  accessTeaser: { heading: string; body: string; cta: string };
  menuPage: {
    title: string;
    lead: string;
    categoryLabel: string;
    filterLabel: string;
    allLabel: string;
    clear: string;
    results: string; // use {n}
    hot: string;
    ice: string;
    noMatch: string;
  };
  aboutPage: {
    title: string;
    lead: string;
    sections: { heading: string; body: string; link?: { label: string; href: string } }[];
  };
  accessPage: {
    title: string;
    lead: string;
    labels: {
      address: string;
      hours: string;
      closed: string;
      service: string;
      delivery: string;
      sns: string;
    };
    deliveryNote: string;
  };
  footer: { tagline: string; nav: string; connect: string; rights: string };
};

export const copy: Record<Lang, Dict> = {
  ja: {
    nav: { home: "ホーム", menu: "メニュー", about: "お店について", access: "アクセス", order: "注文する" },
    langLabel: "EN",
    hero: {
      eyebrow: "駒沢のジュース＆コーヒースタンド",
      tagline: "健やかな習慣を、いつもの日常に",
      lead:
        "注文を受けてからおつくりする、フレッシュなコールドプレスジュースとスムージー。そして、ていねいに淹れるコーヒー。駒沢の小さな窓から、毎日の一杯をどうぞ。",
      ctaMenu: "メニューを見る",
      ctaOrder: "Uber Eats で注文",
      area: "東京・駒沢",
    },
    pillars: {
      heading: "Neighbour Juice の一杯",
      items: [
        { title: "ジュース", emoji: "🥤", body: "旬のフルーツと野菜をその場でプレス。ロンドンの街角から名前をもらった、18種類のジュース。" },
        { title: "シェイク", emoji: "🍌", body: "バナナやアボカドをベースに、オーツミルクやプロテインでしっかり満たす、満足感のある一杯。" },
        { title: "コーヒー", emoji: "☕", body: "エスプレッソから V60 のハンドドリップまで。プラントベースのミルクにも対応。" },
      ],
    },
    gallery: {
      heading: "できたてを、テイクアウトで",
      sub: "ジュースもシェイクもコーヒーも、すべてその場でおつくりします。",
      cta: "メニューを見る",
      tags: ["コールドプレスジュース", "プロテインシェイク", "スペシャルティコーヒー"],
    },
    signatures: {
      heading: "まずはこの一杯から",
      sub: "迷ったら、人気の定番をどうぞ。",
      cta: "すべてのメニューを見る",
    },
    story: {
      eyebrow: "About",
      heading: "健やかな一杯を、いつもの日常に。",
      body: "Neighbour Juice は、駒沢の“ご近所”にある小さなフレッシュジュース＆コーヒー屋さん。フレッシュな素材と、遊び心のあるメニューで、この街の毎日に寄り添います。",
      cta: "お店について",
    },
    igBlock: {
      heading: "Instagram",
      body: "新作メニューや営業情報は Instagram で発信中。ぜひフォローしてください。",
      cta: "@neighbourjuice をフォロー",
    },
    accessTeaser: {
      heading: "お店に行く / 届ける",
      body: "駒沢の窓口でできたてを。おうちには Uber Eats で。ぜひともお気軽に。",
      cta: "アクセスを見る",
    },
    menuPage: {
      title: "メニュー",
      lead: "フレッシュな素材で、ひとつずつ。ロンドンの街角から名前をもらったジュースやシェイクを、駒沢で。",
      categoryLabel: "ジャンル",
      filterLabel: "素材で選ぶ",
      allLabel: "すべて",
      clear: "クリア",
      results: "{n} 杯が見つかりました",
      hot: "Hot",
      ice: "Ice",
      noMatch: "この組み合わせのドリンクはまだありません。店頭でお声がけいただければ、あなただけのオリジナルもおつくりできます！",
    },
    aboutPage: {
      title: "お店について",
      lead: "Neighbour Juice は、駒沢の“ご近所”にある小さなジュース＆コーヒースタンドです。",
      sections: [
        { heading: "ご近所の一杯を、毎日に", body: "名前のとおり、気軽に立ち寄れる“ご近所”のような場所でありたい。運動の前後に、仕事の合間に、散歩のついでに。通りに面した小さな窓から、からだにうれしい一杯をお渡しします。健やかな習慣を、いつもの日常に——そんな毎日を叶えるためのお店です。" },
        { heading: "素材から、丁寧に", body: "フルーツや野菜はできるだけフレッシュなものを。ジュースやシェイクは注文を受けてからおつくりし、コーヒーも一杯ずつハンドドリップで。オーツミルクなどプラントベースにも対応しています。りんごは、長野県上田市の坂下果樹園（{{link}}）さんから分けていただいています。", link: { label: "@sakashitakajyuen", href: "https://www.instagram.com/sakashitakajyuen" } },
        { heading: "ロンドンと駒沢のあいだで", body: "ノッティングヒル、ベスナル・グリーン、ポートベロー——メニューにはロンドンの街の名前が並びます。遠くの街の空気を、駒沢の日常に少しだけ。そんな一杯を目指しています。" },
      ],
    },
    accessPage: {
      title: "アクセス",
      lead: "通りに面したテイクアウト専門のスタンドです。店頭でも、デリバリーでも。",
      labels: { address: "住所", hours: "営業時間", closed: "定休日", service: "ご利用", delivery: "デリバリー", sns: "SNS" },
      deliveryNote: "Uber Eats、または Instagram の DM からご注文いただけます。",
    },
    footer: { tagline: "健やかな習慣を、いつもの日常に。", nav: "メニュー", connect: "つながる", rights: "All rights reserved." },
  },

  en: {
    nav: { home: "Home", menu: "Menu", about: "About", access: "Access", order: "Order" },
    langLabel: "日本語",
    hero: {
      eyebrow: "A juice & coffee stand in Komazawa",
      tagline: "Healthy habits, woven into everyday life.",
      lead:
        "Cold-pressed juices and smoothies made to order, and coffee brewed with care. From a little window in Komazawa, here's your cup for the day.",
      ctaMenu: "View the menu",
      ctaOrder: "Order on Uber Eats",
      area: "Komazawa, Tokyo",
    },
    pillars: {
      heading: "What's in the cup",
      items: [
        { title: "Juices", emoji: "🥤", body: "Seasonal fruit and veg, pressed to order — 18 juices named after corners of London." },
        { title: "Shakes", emoji: "🍌", body: "Banana and avocado bases with oat milk and protein, for a cup that genuinely fills you up." },
        { title: "Coffee", emoji: "☕", body: "From espresso to V60 pour over, with plant-based milks always available." },
      ],
    },
    gallery: {
      heading: "Made fresh, to go",
      sub: "Juices, shakes and coffee — all made right here at the window.",
      cta: "View the menu",
      tags: ["Cold-pressed juices", "Protein shakes", "Specialty coffee"],
    },
    signatures: {
      heading: "Start here",
      sub: "Not sure what to get? These are the regulars' favourites.",
      cta: "See the full menu",
    },
    story: {
      eyebrow: "About",
      heading: "A healthy cup for everyday life.",
      body: "Neighbour Juice is a little fresh juice & coffee shop in Komazawa. The freshest ingredients and a menu with a sense of play — made to fit the rhythm of the neighbourhood.",
      cta: "About us",
    },
    igBlock: {
      heading: "Instagram",
      body: "New drinks and daily updates live on Instagram. Come say hi and follow along.",
      cta: "Follow @neighbourjuice",
    },
    accessTeaser: {
      heading: "Visit or get it delivered",
      body: "Drop by our Komazawa window for the freshest cup, or get it home via Uber Eats. Come say hello.",
      cta: "See access",
    },
    menuPage: {
      title: "Menu",
      lead: "Made to order with fresh ingredients — juices and shakes named after corners of London, served in Komazawa.",
      categoryLabel: "Category",
      filterLabel: "Filter by ingredient",
      allLabel: "All",
      clear: "Clear",
      results: "{n} drinks",
      hot: "Hot",
      ice: "Ice",
      noMatch: "No drink with this exact combination yet — just ask at the window and we'll blend you an original!",
    },
    aboutPage: {
      title: "About",
      lead: "Neighbour Juice is a little juice & coffee stand in the Komazawa neighbourhood.",
      sections: [
        { heading: "A neighbourhood cup, every day", body: "True to our name, we want to be the kind of close-by spot you just drop into — before or after a workout, between meetings, or on a walk. We hand your cup out through a little window right on the street. Healthy habits, woven into everyday life — that's the kind of place we're here to be." },
        { heading: "Care in every ingredient", body: "We use the freshest fruit and vegetables we can. Juices and shakes are made to order, and coffee is brewed by hand, one cup at a time — with plant-based milks always on hand. Our apples come from Sakashita Orchard ({{link}}) in Ueda, Nagano.", link: { label: "@sakashitakajyuen", href: "https://www.instagram.com/sakashitakajyuen" } },
        { heading: "Between London and Komazawa", body: "Notting Hill, Bethnal Green, Portobello — the menu is dotted with the names of London streets. A little air from a faraway city, folded into an ordinary Komazawa day." },
      ],
    },
    accessPage: {
      title: "Access",
      lead: "A to-go window right on the street. Grab it in person or order for delivery.",
      labels: { address: "Address", hours: "Hours", closed: "Closed", service: "Service", delivery: "Delivery", sns: "Social" },
      deliveryNote: "Order via Uber Eats, or by DM on Instagram.",
    },
    footer: { tagline: "Healthy habits, woven into everyday life.", nav: "Menu", connect: "Connect", rights: "All rights reserved." },
  },
};
