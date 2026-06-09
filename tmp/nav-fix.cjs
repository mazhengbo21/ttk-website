const fs = require('fs');
let c = fs.readFileSync('E:/Documents/TTK/src/components/Navigation.astro', 'utf8');

// Revert: solid dark background always, but no border/shadow at top
c = c.replace(
  `  /* Transparent at top → solid on scroll */
  #main-nav .nav-glass {
    background: transparent;
    transition: background 0.3s ease, box-shadow 0.3s ease;
  }
  #main-nav.scrolled .nav-glass {
    background: #001f61;
    box-shadow: 0 2px 20px rgba(0, 0, 0, 0.3);
    backdrop-filter: blur(20px) saturate(180%);
    -webkit-backdrop-filter: blur(20px) saturate(180%);
  }`,
  `  /* Solid dark nav — seamless with hero via negative margin */
  #main-nav .nav-glass {
    background: #001f61;
  }
  #main-nav.scrolled .nav-glass {
    background: #001a4d;
    box-shadow: 0 2px 20px rgba(0, 0, 0, 0.3);
  }`
);

fs.writeFileSync('E:/Documents/TTK/src/components/Navigation.astro', c, 'utf8');
console.log('Nav reverted to solid dark background');