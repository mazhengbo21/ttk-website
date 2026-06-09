const fs = require('fs');
let c = fs.readFileSync('E:/Documents/TTK/src/pages/zh/index.astro', 'utf8');

// Remove the spacer div in index.astro if it exists before hero
// The hero should NOT have a spacer above it — it should go right after the nav spacer

// Change hero to extend behind nav: use negative margin-top to pull it up under the nav
c = c.replace(
  '<section id="hero-carousel" class="relative h-[600px] md:h-[720px] overflow-hidden">',
  '<section id="hero-carousel" class="relative -mt-[72px] h-[672px] md:h-[792px] overflow-hidden pt-[72px]">'
);

fs.writeFileSync('E:/Documents/TTK/src/pages/zh/index.astro', c, 'utf8');
console.log('Hero extends behind nav bar');