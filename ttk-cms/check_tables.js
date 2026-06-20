const Database = require('better-sqlite3');
const db = new Database('E:/Documents/TTK/ttk-cms/.tmp/data.db');
const schema = db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'strapi_%' AND name NOT LIKE 'admin_%' AND name NOT LIKE 'up_%' AND name NOT LIKE 'upload_%' AND name NOT LIKE 'files_%' AND name NOT LIKE 'i18n_%' ORDER BY name").all();
schema.forEach(t => {
  try {
    const cnt = db.prepare('SELECT COUNT(*) as c FROM "' + t.name + '"').get().c;
    if (cnt > 0) console.log(t.name + ': ' + cnt);
  } catch(e) {}
});
db.close();
