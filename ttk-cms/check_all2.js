const Database = require('better-sqlite3');
const db = new Database('.tmp/data.db');
const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table' ORDER BY name").all();
tables.forEach(t => {
  try {
    const cnt = db.prepare('SELECT COUNT(*) as c FROM "' + t.name + '"').get().c;
    console.log(t.name + ': ' + cnt);
  } catch(e) {
    console.log(t.name + ': ERROR');
  }
});
db.close();
