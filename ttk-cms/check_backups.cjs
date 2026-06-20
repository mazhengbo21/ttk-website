const Database = require('better-sqlite3');
const path = require('path');

const backups = [
  'data.before-faq-seed-2026-06-11T03-17-24-237Z.db',
  'data.before-document-service-repair-2026-06-05T01-44-25-963Z.db',
  'data.backup-20260605-093311.db'
];

for (const bk of backups) {
  try {
    const db = new Database(path.join(__dirname, '.tmp', bk));
    const count = db.prepare('SELECT COUNT(*) as c FROM products').get();
    console.log(bk + ': products=' + count.c + ' rows');
    
    // get unique products by slug
    const unique = db.prepare('SELECT DISTINCT slug, name_zh FROM products').all();
    console.log('  unique products: ' + unique.length);
    for (const p of unique) console.log('    ' + p.slug + ' (' + p.name_zh + ')');
    
    db.close();
  } catch(e) {
    console.log(bk + ': ERROR - ' + e.message.substring(0, 60));
  }
}
