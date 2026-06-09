const fs = require('fs');
let c = fs.readFileSync('E:/Documents/TTK/src/components/Navigation.astro', 'utf8');

// Fix language links
c = c.replace(
  '<a href="/zh/" class="hover:text-white/70 transition-colors">中文</a>\n      <span class="text-white/20">/</span>\n      <a href="/en/" class="hover:text-white/70 transition-colors">EN</a>',
  '<a href="/zh/" class="hover:text-[#a2d40a] transition-colors font-medium">中文</a>\n      <span class="text-white/30">/</span>\n      <a href="/en/" class="hover:text-[#a2d40a] transition-colors">EN</a>'
);

fs.writeFileSync('E:/Documents/TTK/src/components/Navigation.astro', c, 'utf8');
console.log('OK');