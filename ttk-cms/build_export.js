const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const crypto = require('crypto');

const srcDir = 'E:/Documents/TTK/ttk-cms/.tmp/';
const outDir = 'E:/Documents/TTK/ttk-cms/.tmp/build_export/';

// Clean and create output directory
if (fs.existsSync(outDir)) fs.rmSync(outDir, { recursive: true });
fs.mkdirSync(outDir + 'schemas', { recursive: true });
fs.mkdirSync(outDir + 'entities', { recursive: true });
fs.mkdirSync(outDir + 'links', { recursive: true });
fs.mkdirSync(outDir + 'configuration', { recursive: true });

// 1. Copy schemas from original export
const schemas = fs.readFileSync(srcDir + 'schemas/schemas_00001.jsonl', 'utf8');
fs.writeFileSync(outDir + 'schemas/schemas_00001.jsonl', schemas);

// 2. Copy original entities
const originalEntities = fs.readFileSync(srcDir + 'entities/entities_00001.jsonl', 'utf8').split('\n').filter(Boolean);

// 3. Load saved API products
const zhProducts = JSON.parse(fs.readFileSync(srcDir + 'products.json', 'utf8'));
const enProducts = JSON.parse(fs.readFileSync(srcDir + 'products_en.json', 'utf8'));

// 4. Convert API products to export format and add
let newEntities = [...originalEntities];
let nextId = 1000; // Start IDs after original range

function slugify(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'product';
}

// For each unique product (by documentId), create 2 entries (zh and en locale)
const processedDocIds = new Set();

// Process ZH products
for (const prod of zhProducts) {
  if (processedDocIds.has(prod.documentId)) continue;
  processedDocIds.add(prod.documentId);
  
  const enProd = enProducts.find(e => e.documentId === prod.documentId);
  
  // Generate slug from code or name
  const slug = prod.slug || slugify(prod.code || prod.nameZh);
  
  // Create entry data (same format as export)
  const entryData = {
    documentId: prod.documentId,
    slug: slug,
    series: prod.series || '',
    nameZh: prod.nameZh || '',
    nameEn: (enProd && enProd.nameEn) ? enProd.nameEn : (prod.nameEn || ''),
    code: prod.code || '',
    composition: prod.composition || '',
    weight: prod.weight || '',
    yarn: prod.yarn || '',
    width: prod.width || '',
    density: prod.density || '',
    functions: prod.functions || [],
    usages: prod.usages || [],
    processes: prod.processes || [],
    summaryZh: prod.summaryZh || '',
    summaryEn: (enProd && enProd.summaryEn) ? enProd.summaryEn : (prod.summaryEn || ''),
    showOnHomepage: prod.showOnHomepage || false,
    createdAt: prod.createdAt || new Date().toISOString(),
    updatedAt: prod.updatedAt || new Date().toISOString(),
    publishedAt: prod.publishedAt || new Date().toISOString(),
    locale: 'zh'
  };
  
  // Create English locale entry
  const enEntryData = { ...entryData, locale: 'en' };
  
  // If English data exists, use it
  if (enProd) {
    enEntryData.nameZh = enProd.nameZh || entryData.nameZh;
    enEntryData.nameEn = enProd.nameEn || enProd.nameZh || entryData.nameEn;
    enEntryData.summaryZh = enProd.summaryZh || entryData.summaryZh;
    enEntryData.summaryEn = enProd.summaryEn || enProd.summaryZh || entryData.summaryEn;
  }
  
  // Add both entries
  newEntities.push(JSON.stringify({ type: 'api::product.product', id: nextId++, data: entryData }));
  newEntities.push(JSON.stringify({ type: 'api::product.product', id: nextId++, data: enEntryData }));
}

console.log('Original entities:', originalEntities.length);
console.log('New entities:', newEntities.length);
console.log('Products added:', processedDocIds.size);

// Write entities file
fs.writeFileSync(outDir + 'entities/entities_00001.jsonl', newEntities.join('\n'));

// 5. Copy links and config as-is
const links = fs.readFileSync(srcDir + 'links/links_00001.jsonl', 'utf8');
fs.writeFileSync(outDir + 'links/links_00001.jsonl', links);

const config = fs.readFileSync(srcDir + 'configuration/configuration_00001.jsonl', 'utf8');
fs.writeFileSync(outDir + 'configuration/configuration_00001.jsonl', config);

// 6. Create metadata
const metadata = {
  version: 1,
  exportedAt: new Date().toISOString(),
  include: ['schemas', 'entities', 'links', 'configuration']
};
fs.writeFileSync(outDir + 'metadata.json', JSON.stringify(metadata));

// 7. Create tar.gz
execSync(`tar -czf "${srcDir}full_export.tar.gz" -C "${outDir}" .`, { stdio: 'inherit' });
console.log('\nExport created: full_export.tar.gz');
console.log('Size:', fs.statSync(srcDir + 'full_export.tar.gz').size, 'bytes');
