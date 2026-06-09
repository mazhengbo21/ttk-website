const fs = require('fs');
let c = fs.readFileSync('E:/Documents/TTK/src/components/Navigation.astro', 'utf8');
c = c.replace('bg-[#001a4d]"', 'bg-[#001f61] border-b border-white/5"');
c = c.replace('text-white/40', 'text-white/70');
fs.writeFileSync('E:/Documents/TTK/src/components/Navigation.astro', c, 'utf8');
console.log('OK');