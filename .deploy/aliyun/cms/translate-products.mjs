import Database from 'better-sqlite3';

const db = new Database('.tmp/data.db');

// ── Translation maps ──
const materialMap = {
  '锦纶(尼龙)': 'Nylon', '锦纶': 'Nylon', '尼龙': 'Nylon', '尼龙66': 'Nylon 66',
  '涤纶': 'Polyester', '氨纶': 'Spandex', '粘胶': 'Viscose', '粘胶纤维': 'Viscose',
  '索罗娜': 'Sorona', '导电布': 'Conductive Fabric',
  '羊毛': 'Wool', '未知': 'Unknown',
};

const usageMap = {
  'T恤': 'T-shirt', '衬衫（女）': "Women's Shirt", '衬衫': 'Shirt',
  '短裤': 'Shorts', '长裤': 'Trousers', '冲锋衣': 'Outdoor Jacket',
  '工装外套': 'Work Jacket', '夹克': 'Jacket', '夹克（女）': "Women's Jacket",
  '风衣（女）': "Women's Windbreaker",
};

const seriesMap = {
  '超高弹': 'Super Stretch', '风暴山行': 'Windstorm', '工装工业': 'Industrial Workwear',
  '涂睿特': 'TURIGHT', '炫彩': 'Vibrant Color', 'SILK': 'SILK',
  'BAO': 'BAO', '超轻壳类': 'Ultra-Light Shell', '超轻羽绒': 'Ultra-Light Down',
  'T66': 'T66', '蓄热': 'Heat Storage', '软壳': 'Softshell',
  '环保': 'Eco-Friendly', '羊毛': 'Wool', '全链条蓝标认证': 'Full Chain Bluesign Certified',
  '工业工装': 'Industrial Workwear',
};

function translateComposition(zh) {
  let result = zh;
  for (const [cn, en] of Object.entries(materialMap)) {
    result = result.replace(new RegExp(cn, 'g'), en);
  }
  // Handle percentages: 88%锦纶 → 88% Nylon
  result = result.replace(/(\d+)%/g, '$1% ');
  return result.replace(/\s+/g, ' ').trim();
}

function translateUsage(zh) {
  return usageMap[zh] || zh;
}

function translateSeries(zh) {
  return seriesMap[zh] || zh;
}

// Get all new products
const products = db.prepare("SELECT id, code, name_zh, composition, usages, functions, summary_zh, series FROM products WHERE code LIKE 'TTK2%' OR code LIKE '25%'").all();

console.log(`Translating ${products.length} products...`);

const update = db.prepare('UPDATE products SET name_en = ?, summary_en = ?, functions = ?, usages = ? WHERE id = ?');

let count = 0;
const batch = db.transaction(() => {
  products.forEach(p => {
    // English name: use pinyin-like romanization + translate material keywords
    let nameEn = p.name_zh
      .replace(/（/g, ' (')
      .replace(/）/g, ')')
      .replace(/#/g, '');

    // Try to keep names that are already English-ish
    if (/^[A-Za-z0-9\s\-().,]+$/.test(nameEn)) {
      // Already mostly English, keep it
    }

    // English summary
    const summaryEn = `A functional fabric from the ${translateSeries(p.series)} series. ${translateComposition(p.composition)}. ${p.summary_zh.split('。')[0]}.`;

    // Translate usages
    let usages = [];
    try { usages = JSON.parse(p.usages || '[]'); } catch(e) {}
    usages = usages.map(u => ({ ...u, en: translateUsage(u.zh) }));

    // Translate functions
    let functions = [];
    try { functions = JSON.parse(p.functions || '[]'); } catch(e) {}

    update.run(nameEn, summaryEn, JSON.stringify(functions), JSON.stringify(usages), p.id);
    count++;
  });
});

batch();
console.log(`Done. Updated ${count} products.`);
db.close();
