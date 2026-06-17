import Database from 'better-sqlite3';
import XLSX from 'xlsx';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

const DB_PATH = '.tmp/data.db';
const UPLOADS_DIR = 'public/uploads';
const FABRIC_DIR = 'E:/Downloads/面料资料包';
const SHEET_FILE = path.join(FABRIC_DIR, '产品信息.xlsx');

fs.mkdirSync(path.resolve(UPLOADS_DIR), { recursive: true });

const db = new Database(DB_PATH);

// ── Process mapping ──
function mapProcess(processCode) {
  if (!processCode || processCode === '1') return [];
  const code = String(processCode).toLowerCase();
  const result = [];
  if (code.includes('lamination') || code.includes('tpu') || code.includes('pu milky') || code.includes('pu clear') || code.includes('tolrite') || code.includes('protect') || code.includes('贴膜') || code.includes('烫膜') || code.includes('防绒膜')) {
    result.push('lamination');
  }
  if (code.includes('coating') || code.includes('涂层') || code.includes('pd')) {
    if (!result.includes('dry-coating')) result.push('dry-coating');
  }
  if (code.includes('microporous') || code.includes('湿法')) {
    result.push('wet-coating');
  }
  if (code.includes('calendering') || code.includes('压光')) {
    result.push('calendering');
  }
  if (code.includes('print') || code.includes('印花') || code.includes('roller')) {
    result.push('roller-printing');
  }
  if (code.includes('transfer') || code.includes('转移') || code.includes('rpt')) {
    result.push('transfer-coating');
  }
  return result.length ? result : ['dry-coating'];
}

function mapUsage(usageText) {
  if (!usageText) return [];
  const usageMap = {
    'T恤': 'casual', '衬衫': 'casual', '衬衫（女）': 'casual',
    '短裤': 'casual', '长裤': 'casual',
    '冲锋衣': 'outdoor', '工装外套': 'outdoor', '夹克': 'softshell', '夹克（女）': 'softshell',
    '风衣（女）': 'urban',
  };
  return String(usageText).split(/[,，]/).map(u => {
    const trimmed = u.trim();
    const mapped = usageMap[trimmed];
    return { zh: trimmed, en: mapped ? mapped.toUpperCase() : trimmed, icon: mapped || 'outdoor' };
  }).filter(u => u.zh);
}

function uid() {
  return crypto.randomBytes(8).toString('hex');
}

// ── Build folder map ──
const dirs = fs.readdirSync(FABRIC_DIR).filter(d => {
  try { return fs.statSync(path.join(FABRIC_DIR, d)).isDirectory(); } catch(e) { return false; }
});

const folderMap = {};
dirs.forEach(dir => {
  const base = dir.replace(/\(\d+\)$/, '').replace(/正$/, '');
  if (!folderMap[base]) folderMap[base] = [];
  folderMap[base].push(dir);
});

// ── Find best image for a folder ──
function findImage(folderName) {
  const folderPath = path.join(FABRIC_DIR, folderName);
  const files = fs.readdirSync(folderPath).filter(f => /\.(png|jpg|jpeg)$/i.test(f));
  // Priority: preview.png > hdPreview.png > any png
  if (files.includes('preview.png')) return path.join(folderPath, 'preview.png');
  if (files.includes('hdPreview.png')) return path.join(folderPath, 'hdPreview.png');
  for (const f of files) {
    if (f !== 'preview.png' && f !== 'hdPreview.png') return path.join(folderPath, f);
  }
  return null;
}

// ── Read spreadsheet ──
console.log('Reading spreadsheet...');
const wb = XLSX.readFile(SHEET_FILE);
const ws = wb.Sheets[wb.SheetNames[0]];
const rows = XLSX.utils.sheet_to_json(ws, { header: 1, defval: '' }).slice(1).filter(r => r[1]);

console.log(`Sheet has ${rows.length} rows`);

// ── No dedup — every row is a different variant ──
const uniqueRows = rows;
console.log(`All rows: ${uniqueRows.length}`);

// ── Prepare statements ──
const insertProduct = db.prepare(`
  INSERT INTO products (document_id, slug, series, name_zh, name_en, code, composition, weight, yarn, width, density, functions, usages, processes, summary_zh, summary_en, created_at, updated_at, published_at, locale)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`);
const insertFile = db.prepare(`
  INSERT INTO files (document_id, name, alternative_text, hash, ext, mime, size, url, provider, folder_path, created_at, updated_at, published_at, locale)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`);
const insertRelation = db.prepare(`
  INSERT INTO files_related_mph (file_id, related_id, related_type, field, "order")
  VALUES (?, ?, ?, ?, ?)
`);

// We'll use last_insert_rowid() after each insert for file/product IDs

let imported = 0, withImages = 0, noImages = 0;
const codeCount = {};

const batchInsert = db.transaction(() => {
  uniqueRows.forEach(row => {
    const code = String(row[1]).trim();
    const nameZh = String(row[2] || '').trim();
    const composition = String(row[3] || '').trim();
    const weightVal = String(row[4] || '').trim();
    const weightUnit = String(row[5] || 'GSM').trim();
    const widthVal = String(row[6] || '').trim();
    const widthUnit = String(row[7] || '').trim();
    const spec = String(row[8] || '').trim();
    const density = String(row[9] || '').trim();
    const processCode = String(row[10] || '').trim();
    const seriesName = String(row[11] || '').trim();
    const usageText = String(row[22] || '').trim();
    const season = String(row[31] || '').trim();

    const weight = weightVal ? (weightVal + (weightUnit && !weightVal.toUpperCase().endsWith(weightUnit.toUpperCase()) ? weightUnit : '')) : '';
    const width = widthVal ? (widthVal + (widthUnit && !widthVal.toUpperCase().endsWith(widthUnit.toUpperCase()) ? widthUnit : '')) : '';
    const processes = mapProcess(processCode);
    const usages = mapUsage(usageText);
    const series = seriesName || '风暴山行';
    const baseSlug = (nameZh + '-' + code).replace(/[^a-z0-9\u4e00-\u9fa5]+/gi, '-').toLowerCase().replace(/^-+|-+$/g, '');
    codeCount[code] = (codeCount[code] || 0) + 1;
    const slug = codeCount[code] > 1 ? (baseSlug + '-' + codeCount[code]).slice(0, 200) : baseSlug.slice(0, 200);
    const now = Date.now();
    const docId = uid() + uid();

    // Functions
    const functions = [];
    if (processCode.toLowerCase().includes('wr')) functions.push({ zh: '防水', en: 'Water Repellent', icon: 'waterproof' });
    if (processCode.toLowerCase().includes('镀钛')) functions.push({ zh: '抗紫外线', en: 'UV Protection', icon: 'uv-protection' });
    if (season && (season.includes('冬') || season.includes('秋'))) functions.push({ zh: '保暖', en: 'Thermal', icon: 'thermal' });
    if (!functions.length) functions.push({ zh: '透气', en: 'Breathable', icon: 'breathable' });

    const summaryZh = [series, nameZh, composition, weight, spec].filter(Boolean).join('，') + '。适用于' + (usageText || '多种场景') + '。';
    const summaryEn = `${nameZh}, ${composition}, ${weight}. Suitable for ${usageText || 'various applications'}.`;

    // Handle image
    let fileId = null;
    const folders = folderMap[code] || [];
    let imgPath = null;
    let imgExt = null;

    for (const folder of folders) {
      imgPath = findImage(folder);
      if (imgPath) break;
    }

    if (imgPath) {
      const stat = fs.statSync(imgPath);
      imgExt = path.extname(imgPath).toLowerCase();
      const fileName = code + imgExt;
      const destPath = path.resolve(UPLOADS_DIR, fileName);

      // Always copy (overwrite if exists)
      fs.copyFileSync(imgPath, destPath);

      const fileDocId = uid() + uid();
      insertFile.run(fileDocId, fileName, nameZh, uid(), imgExt, 'image/' + (imgExt === '.png' ? 'png' : 'jpeg'), stat.size, '/uploads/' + fileName, 'local', '/', now, now, now, null);
      fileId = db.prepare('SELECT last_insert_rowid() as id').get().id;
      withImages++;
    } else {
      noImages++;
    }

    // Insert product
    insertProduct.run(docId, slug, series, nameZh, nameZh, code, composition, weight, spec, width, density,
      JSON.stringify(functions), JSON.stringify(usages), JSON.stringify(processes),
      summaryZh, summaryEn, now, now, now, null);
    const prodId = db.prepare('SELECT last_insert_rowid() as id').get().id;

    // Link image if exists
    if (fileId) {
      insertRelation.run(fileId, prodId, 'api::product.product', 'image', 1);
    }
    imported++;
  });
});

console.log('Importing...');
batchInsert();
db.close();

console.log(`\nDone!`);
console.log(`  Total imported: ${imported}`);
console.log(`  With images: ${withImages}`);
console.log(`  Without images: ${noImages}`);
