const Database = require('better-sqlite3');
const db = new Database('.tmp/data.db');

// Check strapi_core_store_settings
const store = db.prepare("SELECT * FROM strapi_core_store_settings WHERE key LIKE '%product%'").all();
console.log('Store settings for products:', store.length);
store.forEach(s => console.log(`  ${s.key}: ${s.value.slice(0, 100)}...`));

// Check if there's a different table for product data
const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name LIKE '%product%'").all();
console.log('\nProduct-related tables:', tables.map(t => t.name));

// Check the products table more broadly - any record at all?
const allRows = db.prepare('SELECT id, document_id, slug FROM products').all();
console.log('\nAll products:', allRows.length);
if (allRows.length) console.log(JSON.stringify(allRows[0]));

db.close();
