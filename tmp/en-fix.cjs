const fs = require('fs');
let c = fs.readFileSync('E:/Documents/TTK/src/pages/en/index.astro', 'utf8');

// Add opening frontmatter fence if missing
if (!c.startsWith('---')) {
  // Remove BOM if present
  c = c.replace(/^\ufeff/, '');
  c = '---\n' + c;
  fs.writeFileSync('E:/Documents/TTK/src/pages/en/index.astro', '\ufeff' + c, 'utf8');
  console.log('Added opening frontmatter fence');
} else {
  console.log('Frontmatter already present');
}

// Also check for Chinese characters that slipped in
if (c.includes('\u7ec8\u7aef')) {
  c = c.replace(/\u7ec8\u7aef/g, '终端');
  fs.writeFileSync('E:/Documents/TTK/src/pages/en/index.astro', '\ufeff' + c, 'utf8');
  console.log('Fixed Chinese chars');
}