const Database = require('E:/Documents/TTK/ttk-cms/node_modules/better-sqlite3');
const db = new Database('E:/Documents/TTK/ttk-cms/.tmp/data.db');

// Check content types schema
try {
  const schemas = db.prepare('SELECT * FROM strapi_content_types_schema').all();
  console.log('Content types in schema table:', schemas.length);
  schemas.forEach(s => console.log(' ', s.uid || s.plugin || s.name || JSON.stringify(s).slice(0, 80)));
} catch(e) {
  console.log('strapi_content_types_schema error:', e.message);
}

// Check core store settings for content manager config
try {
  const configs = db.prepare("SELECT key FROM strapi_core_store_settings WHERE key LIKE '%content_manager%'").all();
  console.log('\nContent manager configs:', configs.length);
  configs.forEach(c => console.log(' ', c.key.slice(0, 80)));
} catch(e) {
  console.log('strapi_core_store_settings error:', e.message);
}

// Check if tables exist and have data
const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'strapi_%' AND name NOT LIKE 'admin_%' AND name NOT LIKE 'up_%' AND name NOT LIKE 'upload_%' AND name NOT LIKE 'files_%' AND name NOT LIKE 'i18n_%' AND name NOT LIKE 'components_%' ORDER BY name").all();
console.log('\nContent tables:');
tables.forEach(t => {
  try {
    const cnt = db.prepare('SELECT COUNT(*) as c FROM "' + t.name + '"').get().c;
    if (cnt > 0) console.log('  ' + t.name + ': ' + cnt);
  } catch(e) {}
});

db.close();
