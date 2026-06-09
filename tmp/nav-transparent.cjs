const fs = require('fs');
let c = fs.readFileSync('E:/Documents/TTK/src/components/Navigation.astro', 'utf8');

// 1. Make nav transparent at top, solid on scroll
c = c.replace(
  `  #main-nav .nav-glass {
    background: #001f61;
    backdrop-filter: blur(20px) saturate(180%);
    -webkit-backdrop-filter: blur(20px) saturate(180%);
  }
  #main-nav.scrolled .nav-glass {
    background: #001a4d;
    box-shadow: 0 4px 30px rgba(0, 0, 0, 0.25);
  }`,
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
  }`
);

// 2. Mobile drawer: also make it consistent (already solid, fine)
// 3. Lower scroll threshold from 40 to 20 for faster transition
c = c.replace('window.scrollY > 40', 'window.scrollY > 20');

fs.writeFileSync('E:/Documents/TTK/src/components/Navigation.astro', c, 'utf8');
console.log('Nav now transparent at top, solid on scroll');