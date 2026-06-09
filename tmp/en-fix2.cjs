const fs = require('fs');
let c = fs.readFileSync('E:/Documents/TTK/src/pages/en/index.astro', 'utf8');

// Replace Chinese 终端 with English
c = c.replace(/from source to\u7ec8\u7aef/g, 'from source to end-product');
c = c.replace(/\u7ec8\u7aef/g, 'end-product');

fs.writeFileSync('E:/Documents/TTK/src/pages/en/index.astro', c, 'utf8');
console.log('Fixed remaining Chinese');