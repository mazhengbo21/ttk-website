const Database = require('better-sqlite3');
const path = require('path');
const db = new Database(path.join(__dirname, '.tmp/data.db'));

// All tables with their row counts
const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table' ORDER BY name").all();
console.log('=== ALL TABLES WITH ROW COUNTS ===');
let totalRows = 0;
for (const t of tables) {
  try {
    const count = db.prepare('SELECT COUNT(*) as c FROM "' + t.name + '"').get();
    if (count.c > 0) {
      console.log('  ' + t.name + ': ' + count.c + ' rows');
      totalRows += count.c;
    }
  } catch(e) {}
}
console.log('  Total rows across all tables: ' + totalRows);

// Products - ALL columns
console.log('\n=== products - ALL fields ===');
const pCols = db.prepare("PRAGMA table_info(products)").all();
console.log('  Columns:', pCols.map(c => c.name).join(', '));

const allProducts = db.prepare('SELECT * FROM products ORDER BY id').all();
console.log('  Total rows:', allProducts.length);
for (const p of allProducts) {
  console.log('  --- id=' + p.id + ' ---');
  for (const key of Object.keys(p)) {
    if (p[key] !== null && p[key] !== undefined) {
      let val = String(p[key]);
      if (val.length > 80) val = val.substring(0, 80) + '...';
      console.log('    ' + key + ' = ' + val);
    }
  }
}

// Check if any products in other tables too
console.log('\n=== quick_products ===');
const qp = db.prepare('SELECT * FROM quick_products').all();
console.log('  Total:', qp.length);
for (const p of qp) {
  console.log('  [' + p.id + '] slug=' + p.slug + ' name_zh=' + p.name_zh + ' name_en=' + p.name_en);
}

// Check product_series
console.log('\n=== product_series ===');
try {
  const ps = db.prepare('SELECT * FROM product_series').all();
  console.log('  Total:', ps.length);
  for (const p of ps) console.log('  [' + p.id + '] name_zh=' + p.name_zh + ' slug=' + p.slug);
} catch(e) { console.log('  Table not found:', e.message); }

db.close();
