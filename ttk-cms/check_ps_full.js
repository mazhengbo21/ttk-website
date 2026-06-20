const db = require('better-sqlite3')('.tmp/data.db');
const row = db.prepare("SELECT value FROM strapi_core_store_settings WHERE key = 'strapi_content_types_schema'").get();
const schema = JSON.parse(row.value);
const ps = schema['api::product-series.product-series'];
console.log('Full product-series entry:');
console.log(JSON.stringify(ps, null, 2));
db.close();
