const Database = require('E:/Documents/TTK/ttk-cms/node_modules/better-sqlite3');
const fs = require('fs');
const db = new Database('E:/Documents/TTK/ttk-cms/.tmp/data.db');
const p = 'E:/Documents/TTK/ttk-cms/.tmp/';

// Check current state
const productsCount = db.prepare('SELECT COUNT(*) as c FROM products').get().c;
console.log('Current products in DB:', productsCount);

// Read saved API data
const zhProducts = JSON.parse(fs.readFileSync(p + 'products.json', 'utf8'));
const enProducts = JSON.parse(fs.readFileSync(p + 'products_en.json', 'utf8'));

console.log('ZH products from API:', zhProducts.length);
console.log('EN products from API:', enProducts.length);

// Check columns
const cols = db.prepare("PRAGMA table_info(products)").all();
console.log('Products table columns:', cols.map(c => c.name).join(', '));

// Try to insert one product
if (zhProducts.length > 0) {
  const prod = zhProducts[0];
  console.log('\nSample product:', JSON.stringify(prod, null, 2).slice(0, 300));
}

db.close();
