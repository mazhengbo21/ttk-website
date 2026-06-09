const fs = require('fs');
let c = fs.readFileSync('E:/Documents/TTK/src/pages/zh/index.astro', 'utf8');

// Replace Slide 3: full-bleed image with gradient overlay for text readability
const oldSlide3 = `    <!-- Slide 3: TURIGHT Membrane -->
    <div class="hero-slide absolute inset-0 bg-[#001f61] opacity-0 transition-opacity duration-700" style="background: linear-gradient(135deg, #00236b 0%, #001f61 60%, #001a4d 100%);">
      <div class="absolute inset-0 opacity-10" style="background-image: url('/banner/slide-03.jpg'); background-size: cover; background-position: center;"></div>
      <div class="relative mx-auto flex h-full max-w-[1280px] items-center px-6 lg:px-16">
        <div class="max-w-3xl">
          <p class="mb-4 text-sm font-semibold tracking-[0.2em] text-[#a2d40a] uppercase">TOLRITE® MEMBRANE</p>
          <h1 class="mb-6 text-5xl font-semibold leading-[1.1] text-white md:text-7xl">涂睿特®膜材</h1>
          <p class="mb-10 max-w-xl text-lg leading-relaxed text-white/70">城市舒适科技膜材（Urban Comfort Tech-Membrane），面向防水透湿、防风、户外防护和耐久复合项目。</p>
          <div class="flex flex-wrap gap-4">
            <a href="/zh/membranes/turight/" class="inline-flex items-center gap-2 rounded bg-[#a2d40a] px-8 py-4 text-sm font-semibold text-[#001f61] transition-all hover:bg-[#8cb808] hover:shadow-lg hover:shadow-[#a2d40a]/20">了解涂睿特® <span class="material-symbols-outlined text-base">arrow_forward</span></a>
            <a href="/zh/membranes/" class="inline-flex items-center gap-2 rounded border border-white/30 px-8 py-4 text-sm font-semibold text-white transition-all hover:bg-white/10">所有膜材</a>
          </div>
        </div>
      </div>
    </div>`;

const newSlide3 = `    <!-- Slide 3: TURIGHT Membrane — full-bleed image -->
    <div class="hero-slide absolute inset-0 opacity-0 transition-opacity duration-700">
      <img src="/banner/slide-03.jpg" alt="涂睿特膜材 - 户外防水透湿面料" class="absolute inset-0 h-full w-full object-cover" />
      <!-- Left gradient overlay for text -->
      <div class="absolute inset-0" style="background: linear-gradient(90deg, rgba(0,31,97,0.85) 0%, rgba(0,31,97,0.5) 40%, rgba(0,31,97,0.1) 65%, transparent 100%);"></div>
      <div class="relative mx-auto flex h-full max-w-[1280px] items-center px-6 lg:px-16">
        <div class="max-w-3xl">
          <p class="mb-4 text-sm font-semibold tracking-[0.2em] text-[#a2d40a] uppercase">TOLRITE® MEMBRANE</p>
          <h1 class="mb-6 text-5xl font-semibold leading-[1.1] text-white md:text-7xl">涂睿特®膜材</h1>
          <p class="mb-10 max-w-xl text-lg leading-relaxed text-white/80">城市舒适科技膜材（Urban Comfort Tech-Membrane），面向防水透湿、防风、户外防护和耐久复合项目。</p>
          <div class="flex flex-wrap gap-4">
            <a href="/zh/membranes/turight/" class="inline-flex items-center gap-2 rounded bg-[#a2d40a] px-8 py-4 text-sm font-semibold text-[#001f61] transition-all hover:bg-[#8cb808] hover:shadow-lg hover:shadow-[#a2d40a]/20">了解涂睿特® <span class="material-symbols-outlined text-base">arrow_forward</span></a>
            <a href="/zh/membranes/" class="inline-flex items-center gap-2 rounded border border-white/30 px-8 py-4 text-sm font-semibold text-white transition-all hover:bg-white/10">所有膜材</a>
          </div>
        </div>
      </div>
    </div>`;

if (c.includes(oldSlide3)) {
  c = c.replace(oldSlide3, newSlide3);
  fs.writeFileSync('E:/Documents/TTK/src/pages/zh/index.astro', c, 'utf8');
  console.log('Slide 3 updated to full-bleed image mode');
} else {
  console.log('WARNING: Could not find old Slide 3 block. Manual edit needed.');
}