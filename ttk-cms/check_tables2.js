const Database = require('better-sqlite3');
const db = new Database('E:/Documents/TTK/ttk-cms/.tmp/data.db');

const store = db.prepare("SELECT name FROM sqlite_master WHERE type='table' ORDER BY name").all();
console.log('Total tables:', store.length);
store.forEach(t => console.log(t.name));

db.close();
