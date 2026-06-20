const Database = require('better-sqlite3');
const path = require('path');
const db = new Database(path.join(__dirname, '.tmp/data.db'));

// All product-related tables
const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND (name LIKE '%product%' OR name LIKE '%article%' OR name LIKE '%process%' OR name LIKE '%banner%' OR name LIKE '%faq%' OR name LIKE '%navigation%' OR name LIKE '%resource%' OR name LIKE '%contact%' OR name LIKE '%inquir%' OR name LIKE '%milestone%') ORDER BY name").all();

console.log('=== All content-related tables ===');
for (const t of tables) {
  const count = db.prepare('SELECT COUNT(*) as c FROM "' + t.name + '"').get();
  console.log('  ' + t.name + ': ' + count.c + ' rows');
}

console.log('\n=== Products table FULL dump ===');
const products = db.prepare('SELECT id, document_id, slug, series, code, name_zh, name_en, published_at, locale FROM products').all();
console.log('  Total rows in products:', products.length);
for (const p of products) {
  console.log('  [' + p.id + '] slug=' + p.slug + ' name_zh=' + p.name_zh + ' name_en=' + p.name_en + ' locale=' + p.locale + ' published=' + (p.published_at ? 'YES' : 'DRAFT'));
}

console.log('\n=== quick_products table ===');
const qp = db.prepare('SELECT id, slug, name_zh, name_en, published_at, locale FROM quick_products').all();
console.log('  Total:', qp.length);
for (const p of qp) console.log('  [' + p.id + '] slug=' + p.slug + ' name_zh=' + p.name_zh + ' locale=' + p.locale);

console.log('\n=== articles table ===');
const arts = db.prepare('SELECT id, slug, title, published_at FROM articles').all();
console.log('  Total:', arts.length);
for (const a of arts) console.log('  [' + a.id + '] slug=' + a.slug + ' title=' + a.title + ' published=' + (a.published_at ? 'YES' : 'DRAFT'));

console.log('\n=== processes table ===');
const procs = db.prepare('SELECT id, slug, name_zh, published_at FROM processes').all();
console.log('  Total:', procs.length);
for (const p of procs) console.log('  [' + p.id + '] slug=' + p.slug + ' name_zh=' + p.name_zh);

console.log('\n=== homepage_banners table ===');
const banners = db.prepare('SELECT id, title, slug, published_at FROM homepage_banners').all();
console.log('  Total:', banners.length);
for (const b of banners) console.log('  [' + b.id + '] title=' + b.title + ' slug=' + b.slug);

db.close();
