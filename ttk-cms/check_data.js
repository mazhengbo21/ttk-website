const Database = require('better-sqlite3');
const db = new Database('.tmp/data.db');

// Check products table columns
const cols = db.prepare("PRAGMA table_info(products)").all();
console.log('Products columns:');
cols.forEach(c => console.log(`  ${c.name} (${c.type})`));

// Try to select all
const all = db.prepare('SELECT * FROM products LIMIT 5').all();
console.log('\nProducts data:', all.length, 'rows');
if (all.length) console.log(JSON.stringify(all[0], null, 2).slice(0, 500));

db.close();
