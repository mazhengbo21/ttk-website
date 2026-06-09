const fs = require('fs');
let c = fs.readFileSync('E:/Documents/TTK/src/components/Navigation.astro', 'utf8');

// 1. Menu item font: text-[14px] -> text-[16px], color: text-white/70 -> text-white
c = c.replace(/"nav-link flex items-center gap-0\.5 rounded px-3\.5 py-2 text-\[14px\] font-medium transition-colors duration-200"/, '"nav-link flex items-center gap-0.5 rounded px-3.5 py-2 text-[16px] font-medium transition-colors duration-200"');
c = c.replace(/currentPage === item\.key\s*\n\s*\?\s*"text-\[#a2d40a\]"[\s\S]*?"text-white\/70 hover:text-white"/, 'currentPage === item.key\n                ? "text-[#a2d40a]"\n                : "text-white hover:text-[#a2d40a]"');

// 2. Phone+email: change items-end (right-align) to items-start (left-align), keep text-[13px]
c = c.replace('flex flex-col items-end gap-0.5 text-[13px] leading-tight', 'flex flex-col items-start gap-0.5 text-[13px] leading-tight');

// 3. Phone/email text color: text-white/60 -> text-white/70 (slightly brighter for readability)
c = c.replace(/<a href="tel:4006001771" class="flex items-center gap-1 text-white\/60 hover:text-white transition-colors">/, '<a href="tel:4006001771" class="flex items-center gap-1.5 text-white/70 hover:text-white transition-colors">');
c = c.replace(/<a href="mailto:ttk@szttk\.com\.cn" class="flex items-center gap-1 text-white\/60 hover:text-white transition-colors">/, '<a href="mailto:ttk@szttk.com.cn" class="flex items-center gap-1.5 text-white/70 hover:text-white transition-colors">');

fs.writeFileSync('E:/Documents/TTK/src/components/Navigation.astro', c, 'utf8');
console.log('Done: menu 16px white, phone/email left-aligned');