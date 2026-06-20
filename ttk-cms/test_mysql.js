const mysql = require('mysql2');
const c = mysql.createConnection({
  host: '127.0.0.1',
  port: 3307,
  user: 'root',
  password: 'ttk4006001771',
  database: 'ttk_cms'
});
c.connect(e => {
  if (e) {
    console.log('FAIL:', e.message);
  } else {
    console.log('MySQL connected OK');
    c.query('SELECT COUNT(*) as cnt FROM products', (e, r) => {
      console.log('Products in MySQL:', r && r[0] && r[0].cnt);
      c.close();
    });
  }
});
