const db = require('better-sqlite3')('.tmp/data.db');
const row = db.prepare("SELECT value FROM strapi_core_store_settings WHERE key = 'strapi_content_types_schema'").get();
if (row) {
  const schema = JSON.parse(row.value);
  const ps = schema['api::product-series.product-series'];
  if (ps) {
    console.log('PS kind:', ps.kind);
    console.log('PS modelType:', ps.modelType);
    console.log('PS __schema__ key:', ps.__schema__ ? 'exists' : 'missing');
    console.log('Has collectionName:', ps.__schema__ ? ps.__schema__.collectionName : 'N/A');
  } else {
    const keys = Object.keys(schema).filter(k => k.includes('product'));
    console.log('product-series NOT found. Matches:', keys);
  }
  // Check the SQLite strapi_database_schema too
  const dbRow = db.prepare("SELECT value FROM strapi_database_schema LIMIT 1").get();
  if (dbRow) {
    const dbSchema = JSON.parse(dbRow.value);
    const tables = Object.keys(dbSchema);
    console.log('DB tables count:', tables.length);
    console.log('Has product_series:', tables.includes('product_series'));
  }
}
db.close();
