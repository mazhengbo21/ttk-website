const fs = require('fs');
let c = fs.readFileSync('E:/Documents/TTK/src/components/Navigation.astro', 'utf8');

// 1. Nav bar height: h-14 (56px) -> h-[72px] (72px)
c = c.replace(/class="fixed left-0 right-0 top-0 z-50 h-14 transition-all/, 'class="fixed left-0 right-0 top-0 z-50 h-[72px] transition-all');
c = c.replace(/class="relative mx-auto flex h-14 max-w/, 'class="relative mx-auto flex h-[72px] max-w');

// 2. Spacer: h-14 -> h-[72px]
c = c.replace(/<!-- Spacer: single nav bar = 56px -->\s*<div class="h-14"><\/div>/, '<!-- Spacer: single nav bar = 72px -->\n<div class="h-[72px]"></div>');

// 3. Phone + email: change to vertical layout with larger font, replace the horizontal block
const oldRight = `    <!-- Right: phone + email + lang + CTA -->
    <div class="hidden items-center gap-3 lg:flex">
      <a href="tel:4006001771" class="flex items-center gap-1 text-[12px] text-white/50 hover:text-white/80 transition-colors">
        <span class="material-symbols-outlined text-[13px]">call</span>400-600-1771
      </a>
      <span class="text-white/15">|</span>
      <a href="mailto:ttk@szttk.com.cn" class="flex items-center gap-1 text-[12px] text-white/50 hover:text-white/80 transition-colors">
        <span class="material-symbols-outlined text-[13px]">mail</span>ttk@szttk.com.cn
      </a>
      <span class="text-white/15">|</span>
      <div class="flex items-center gap-0.5">
        <a href="/zh/" class="rounded px-1.5 py-0.5 text-[12px] text-white/50 hover:text-[#a2d40a] transition-colors font-medium">中文</a>
        <span class="text-white/20">/</span>
        <a href="/en/" class="rounded px-1.5 py-0.5 text-[12px] text-white/50 hover:text-[#a2d40a] transition-colors">EN</a>
      </div>
      <a href={prefix + "/contact/"} class="flex items-center gap-1.5 rounded bg-[#a2d40a] px-4 py-2 text-[13px] font-bold text-[#001f61] transition-all duration-200 hover:bg-[#8cb808] hover:shadow-md hover:shadow-[#a2d40a]/20">
        <span class="material-symbols-outlined text-[15px]">chat</span>
        {isZh ? "获取报价" : "Get Quote"}
      </a>
    </div>`;

const newRight = `    <!-- Right: phone+email stacked | lang | CTA -->
    <div class="hidden items-center gap-4 lg:flex">
      <!-- Phone + Email: vertically stacked -->
      <div class="flex flex-col items-end gap-0.5 text-[13px] leading-tight">
        <a href="tel:4006001771" class="flex items-center gap-1 text-white/60 hover:text-white transition-colors">
          <span class="material-symbols-outlined text-[14px]">call</span>400-600-1771
        </a>
        <a href="mailto:ttk@szttk.com.cn" class="flex items-center gap-1 text-white/60 hover:text-white transition-colors">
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

// 4. Also increase nav item font size: text-[13px] -> text-[14px] for menu items
c = c.replace(/"nav-link flex items-center gap-0\.5 rounded px-3 py-2 text-\[13px\] font-medium/, '"nav-link flex items-center gap-0.5 rounded px-3.5 py-2 text-[14px] font-medium');

// 5. Dropdown item font size
c = c.replace(/class="flex items-center gap-2 px-4 py-2 text-\[13px\] text-white\/55/, 'class="flex items-center gap-2 px-4 py-2.5 text-[14px] text-white/55');

// 6. Mobile CTA font size bump
c = c.replace(/<a href=\{prefix "\/contact\/"\} class="flex items-center gap-1\.5 rounded bg=\[#a2d40a\] px-3 py-1\.5 text-\[12px\] font-bold/, '<a href={prefix + "/contact/"} class="flex items-center gap-1.5 rounded bg-[#a2d40a] px-3 py-1.5 text-[13px] font-bold');

if (c.includes(oldRight)) {
  c = c.replace(oldRight, newRight);
  fs.writeFileSync('E:/Documents/TTK/src/components/Navigation.astro', c, 'utf8');
  console.log('Nav updated: taller bar, bigger fonts, stacked phone+email');
} else {
  console.log('WARNING: old right block not found, trying partial patches');
  fs.writeFileSync('E:/Documents/TTK/src/components/Navigation.astro', c, 'utf8');
  console.log('Applied height + font size patches only');
}