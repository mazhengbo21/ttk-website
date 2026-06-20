const Database = require('better-sqlite3');
const db = new Database('.tmp/data.db');

const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'strapi%' AND name NOT LIKE 'up%' AND name NOT LIKE 'admin%' AND name NOT LIKE 'upload%' AND name NOT LIKE 'files%' AND name NOT LIKE 'i18n%' ORDER BY name").all();
tables.forEach(t => {
  try {
    const cnt = db.prepare('SELECT COUNT(*) as c FROM "' + t.name + '"').get().c;
    if (cnt > 0) console.log(t.name + ': ' + cnt + ' rows');
  } catch(e) {}
});

const storeCnt = db.prepare('SELECT COUNT(*) as c FROM strapi_core_store_settings').get().c;
console.log('strapi_core_store_settings: ' + storeCnt + ' rows');

db.close();
