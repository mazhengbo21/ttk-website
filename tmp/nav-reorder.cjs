const fs = require('fs');
let c = fs.readFileSync('E:/Documents/TTK/src/components/Navigation.astro', 'utf8');

const oldRight = `    <!-- Right: phone+email stacked | lang | CTA -->
    <div class="hidden items-center gap-4 lg:flex">
      <!-- Phone + Email: vertically stacked -->
      <div class="flex flex-col items-start gap-0.5 text-[13px] leading-tight">
        <a href="tel:4006001771" class="flex items-center gap-1.5 text-white/70 hover:text-white transition-colors">
          <span class="material-symbols-outlined text-[14px]">call</span>400-600-1771
        </a>
        <a href="mailto:ttk@szttk.com.cn" class="flex items-center gap-1.5 text-white/70 hover:text-white transition-colors">
          <span class="material-symbols-outlined text-[14px]">mail</span>ttk@szttk.com.cn
        </a>
      </div>
      <!-- Divider -->
      <div class="h-8 w-px bg-white/15"></div>
      <!-- Language -->
      <div class="flex items-center gap-0.5 text-[13px]">
        <a href="/zh/" class="rounded px-1.5 py-0.5 text-white/60 hover:text-[#a2d40a] transition-colors font-medium">中文</a>
        <span class="text-white/25">/</span>
        <a href="/en/" class="rounded px-1.5 py-0.5 text-white/60 hover:text-[#a2d40a] transition-colors">EN</a>
      </div>
      <!-- CTA -->
      <a href={prefix + "/contact/"} class="flex items-center gap-1.5 rounded bg-[#a2d40a] px-5 py-2.5 text-[14px] font-bold text-[#001f61] transition-all duration-200 hover:bg-[#8cb808] hover:shadow-md hover:shadow-[#a2d40a]/20">
        <span class="material-symbols-outlined text-[16px]">chat</span>
        {isZh ? "获取报价" : "Get Quote"}
      </a>
    </div>`;

const newRight = `    <!-- Right: lang | CTA | divider | phone+email stacked -->
    <div class="hidden items-center gap-3 lg:flex">
      <!-- Language -->
      <div class="flex items-center gap-0.5 text-[14px]">
        <a href="/zh/" class="rounded px-1.5 py-0.5 text-white/60 hover:text-[#a2d40a] transition-colors font-medium">中文</a>
        <span class="text-white/25">/</span>
        <a href="/en/" class="rounded px-1.5 py-0.5 text-white/60 hover:text-[#a2d40a] transition-colors">EN</a>
      </div>
      <!-- CTA -->
      <a href={prefix + "/contact/"} class="flex items-center gap-1.5 rounded bg-[#a2d40a] px-5 py-2.5 text-[14px] font-bold text-[#001f61] transition-all duration-200 hover:bg-[#8cb808] hover:shadow-md hover:shadow-[#a2d40a]/20">
        <span class="material-symbols-outlined text-[16px]">chat</span>
        {isZh ? "获取报价" : "Get Quote"}
      </a>
      <!-- Divider -->
      <div class="h-8 w-px bg-white/15"></div>
      <!-- Phone + Email: vertically stacked -->
      <div class="flex flex-col items-start gap-0.5 text-[13px] leading-tight">
        <a href="tel:4006001771" class="flex items-center gap-1.5 text-white/70 hover:text-white transition-colors">
          <span class="material-symbols-outlined text-[14px]">call</span>400-600-1771
        </a>
        <a href="mailto:ttk@szttk.com.cn" class="flex items-center gap-1.5 text-white/70 hover:text-white transition-colors">
          <span class="material-symbols-outlined text-[14px]">mail</span>ttk@szttk.com.cn
        </a>
      </div>
    </div>`;

if (c.includes(oldRight)) {
  c = c.replace(oldRight, newRight);
  fs.writeFileSync('E:/Documents/TTK/src/components/Navigation.astro', c, 'utf8');
  console.log('Right section reordered: lang | CTA | phone+email');
} else {
  console.log('WARNING: old block not found');
}