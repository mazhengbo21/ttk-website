const fs = require('fs');
let c = fs.readFileSync('E:/Documents/TTK/src/pages/zh/index.astro', 'utf8');

const oldSlide2 = `    <!-- Slide 2: Processes -->
    <div class="hero-slide absolute inset-0 bg-[#001f61] opacity-0 transition-opacity duration-700" style="background: linear-gradient(135deg, #001a4d 0%, #001f61 50%, #003399 100%);">
      <div class="absolute inset-0 opacity-10" style="background-image: url('/banner/slide-02.jpg'); background-size: cover; background-position: center;"></div>
      <div class="relative mx-auto flex h-full max-w-[1280px] items-center px-6 lg:px-16">
        <div class="max-w-3xl">
          <p class="mb-4 text-sm font-semibold tracking-[0.2em] text-[#a2d40a] uppercase">MULTI-PROCESS CAPABILITY</p>
          <h1 class="mb-6 text-5xl font-semibold leading-[1.1] text-white md:text-7xl">七大核心工艺</h1>
          <p class="mb-10 max-w-xl text-lg leading-relaxed text-white/70">干法涂层、湿法涂层、贴膜复合、转移涂层、滚涂印花、小湿法涂层、精品压光——一站式后整理服务能力。</p>
          <div class="flex flex-wrap gap-4">
            <a href="/zh/processes/" class="inline-flex items-center gap-2 rounded bg-[#a2d40a] px-8 py-4 text-sm font-semibold text-[#001f61] transition-all hover:bg-[#8cb808] hover:shadow-lg hover:shadow-[#a2d40a]/20">了解工艺中心 <span class="material-symbols-outlined text-base">arrow_forward</span></a>
            <a href="/zh/processes/compare/" class="inline-flex items-center gap-2 rounded border border-white/30 px-8 py-4 text-sm font-semibold text-white transition-all hover:bg-white/10">工艺对比</a>
          </div>
        </div>
      </div>
    </div>`;

const newSlide2 = `    <!-- Slide 2: Processes — full-bleed image -->
    <div class="hero-slide absolute inset-0 opacity-0 transition-opacity duration-700">
      <img src="/banner/slide-02.jpg" alt="七大核心工艺 - 功能性面料后整理" class="absolute inset-0 h-full w-full object-cover" />
      <!-- Left gradient overlay for text -->
      <div class="absolute inset-0" style="background: linear-gradient(90deg, rgba(0,31,97,0.85) 0%, rgba(0,31,97,0.5) 40%, rgba(0,31,97,0.1) 65%, transparent 100%);"></div>
      <div class="relative mx-auto flex h-full max-w-[1280px] items-center px-6 lg:px-16">
        <div class="max-w-3xl">
          <p class="mb-4 text-sm font-semibold tracking-[0.2em] text-[#a2d40a] uppercase">MULTI-PROCESS CAPABILITY</p>
          <h1 class="mb-6 text-5xl font-semibold leading-[1.1] text-white md:text-7xl">七大核心工艺</h1>
          <p class="mb-10 max-w-xl text-lg leading-relaxed text-white/80">干法涂层、湿法涂层、贴膜复合、转移涂层、滚涂印花、小湿法涂层、精品压光——一站式后整理服务能力。</p>
          <div class="flex flex-wrap gap-4">
            <a href="/zh/processes/" class="inline-flex items-center gap-2 rounded bg-[#a2d40a] px-8 py-4 text-sm font-semibold text-[#001f61] transition-all hover:bg-[#8cb808] hover:shadow-lg hover:shadow-[#a2d40a]/20">了解工艺中心 <span class="material-symbols-outlined text-base">arrow_forward</span></a>
            <a href="/zh/processes/compare/" class="inline-flex items-center gap-2 rounded border border-white/30 px-8 py-4 text-sm font-semibold text-white transition-all hover:bg-white/10">工艺对比</a>
          </div>
        </div>
      </div>
    </div>`;

if (c.includes(oldSlide2)) {
  c = c.replace(oldSlide2, newSlide2);
  fs.writeFileSync('E:/Documents/TTK/src/pages/zh/index.astro', c, 'utf8');
  console.log('Slide 2 updated to full-bleed image mode');
} else {
  console.log('WARNING: old Slide 2 block not found');
}