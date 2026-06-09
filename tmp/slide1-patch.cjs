const fs = require('fs');
let c = fs.readFileSync('E:/Documents/TTK/src/pages/zh/index.astro', 'utf8');

const oldSlide1 = `    <!-- Slide 1: Brand -->
    <div class="hero-slide active absolute inset-0 bg-[#001f61]" style="background: linear-gradient(135deg, #001f61 0%, #001a4d 40%, #00236b 100%);">
      <div class="absolute inset-0 opacity-10" style="background-image: url('/banner/slide-01.jpg'); background-size: cover; background-position: center;"></div>
      <div class="relative mx-auto flex h-full max-w-[1280px] items-center px-6 lg:px-16">
        <div class="max-w-3xl">
          <p class="mb-4 text-sm font-semibold tracking-[0.2em] text-[#a2d40a] uppercase">BORN FOR FUNCTIONAL FABRIC</p>
          <h1 class="mb-6 text-5xl font-semibold leading-[1.1] text-white md:text-7xl">涂泰克</h1>
          <p class="mb-3 max-w-xl text-lg leading-relaxed text-white/80">為功能面料而生，我們執著於高標準。</p>
          <p class="mb-10 max-w-xl text-base leading-relaxed text-white/60">TTK 涂泰克是一家拥有自营进出口权的国家双白名单企业，深耕功能性抗菌面料 26 年，构建从源头到终端的全链条服务能力。</p>
          <div class="flex flex-wrap gap-4">
            <a href="/zh/about/company/" class="inline-flex items-center gap-2 rounded bg-[#a2d40a] px-8 py-4 text-sm font-semibold text-[#001f61] transition-all hover:bg-[#8cb808] hover:shadow-lg hover:shadow-[#a2d40a]/20">了解涂泰克 <span class="material-symbols-outlined text-base">arrow_forward</span></a>
            <a href="/zh/contact/" class="inline-flex items-center gap-2 rounded border border-white/30 px-8 py-4 text-sm font-semibold text-white transition-all hover:bg-white/10">获取报价</a>
          </div>
        </div>
      </div>
    </div>`;

const newSlide1 = `    <!-- Slide 1: Brand — full-bleed image -->
    <div class="hero-slide active absolute inset-0">
      <img src="/banner/slide-01.jpg" alt="苏州涂泰克纺织科技集团 - 工厂全景" class="absolute inset-0 h-full w-full object-cover" />
      <!-- Left gradient overlay for text -->
      <div class="absolute inset-0" style="background: linear-gradient(90deg, rgba(0,31,97,0.88) 0%, rgba(0,31,97,0.55) 40%, rgba(0,31,97,0.15) 65%, transparent 100%);"></div>
      <div class="relative mx-auto flex h-full max-w-[1280px] items-center px-6 lg:px-16">
        <div class="max-w-3xl">
          <p class="mb-4 text-sm font-semibold tracking-[0.2em] text-[#a2d40a] uppercase">BORN FOR FUNCTIONAL FABRIC</p>
          <h1 class="mb-6 text-5xl font-semibold leading-[1.1] text-white md:text-7xl">涂泰克</h1>
          <p class="mb-3 max-w-xl text-lg leading-relaxed text-white/80">為功能面料而生，我們執著於高標準。</p>
          <p class="mb-10 max-w-xl text-base leading-relaxed text-white/70">TTK 涂泰克是一家拥有自营进出口权的国家双白名单企业，深耕功能性抗菌面料 26 年，构建从源头到终端的全链条服务能力。</p>
          <div class="flex flex-wrap gap-4">
            <a href="/zh/about/company/" class="inline-flex items-center gap-2 rounded bg-[#a2d40a] px-8 py-4 text-sm font-semibold text-[#001f61] transition-all hover:bg-[#8cb808] hover:shadow-lg hover:shadow-[#a2d40a]/20">了解涂泰克 <span class="material-symbols-outlined text-base">arrow_forward</span></a>
            <a href="/zh/contact/" class="inline-flex items-center gap-2 rounded border border-white/30 px-8 py-4 text-sm font-semibold text-white transition-all hover:bg-white/10">获取报价</a>
          </div>
        </div>
      </div>
    </div>`;

if (c.includes(oldSlide1)) {
  c = c.replace(oldSlide1, newSlide1);
  fs.writeFileSync('E:/Documents/TTK/src/pages/zh/index.astro', c, 'utf8');
  console.log('Slide 1 updated to full-bleed factory image');
} else {
  console.log('WARNING: old Slide 1 block not found');
}