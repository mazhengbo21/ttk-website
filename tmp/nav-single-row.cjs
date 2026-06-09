const fs = require('fs');
let c = fs.readFileSync('E:/Documents/TTK/src/components/Navigation.astro', 'utf8');

// Replace the two-row nav with a single row: logo | nav items | phone + email + lang + CTA
const oldNav = `<!-- Unified nav bar: phone + email + logo + menu + lang + CTA -->
<nav id="main-nav" class="fixed left-0 right-0 top-0 z-50 transition-all duration-300">
  <div class="nav-glass absolute inset-0 transition-all duration-300"></div>
  <div class="relative mx-auto max-w-[1440px] px-4 md:px-6 lg:px-16">

    <!-- Row 1: contact info + lang (compact, 28px) -->
    <div class="flex h-7 items-center justify-between border-b border-white/5 text-[11px] text-white/50">
      <div class="flex items-center gap-4">
        <a href="tel:4006001771" class="flex items-center gap-1 hover:text-white/80 transition-colors">
          <span class="material-symbols-outlined text-[11px]">call</span>400-600-1771
        </a>
        <a href="mailto:ttk@szttk.com.cn" class="hidden items-center gap-1 hover:text-white/80 transition-colors sm:flex">
          <span class="material-symbols-outlined text-[11px]">mail</span>ttk@szttk.com.cn
        </a>
      </div>
      <div class="flex items-center gap-1.5">
        <a href="/zh/" class="rounded px-1.5 py-0.5 hover:text-[#a2d40a] transition-colors font-medium">中文</a>
        <span class="text-white/20">|</span>
        <a href="/en/" class="rounded px-1.5 py-0.5 hover:text-[#a2d40a] transition-colors">EN</a>
      </div>
    </div>

    <!-- Row 2: logo + nav items + CTA (48px) -->
    <div class="flex h-12 items-center justify-between">

      <a href={prefix + "/"} class="flex items-center gap-2 shrink-0">
        <span class="text-xl font-extrabold text-[#a2d40a] tracking-tight">TTK</span>
        <span class="hidden text-[8px] font-semibold leading-[1.1] text-[#a2d40a]/50 uppercase tracking-[0.15em] sm:block">BORN FOR<br/>FUNCTIONS</span>
      </a>

      <div class="hidden items-center gap-0.5 lg:flex">
        {navItems.map((item) => (
          <div class="nav-group relative">
            <a
              href={item.href}
              class:list={[
                "nav-link flex items-center gap-0.5 rounded px-3 py-2 text-[13px] font-medium transition-colors duration-200",
                currentPage === item.key
                  ? "text-[#a2d40a]"
                  : "text-white/70 hover:text-white",
              ]}
            >
              {item.label}
              {item.children?.length ? <span class="material-symbols-outlined text-[14px] text-white/30 transition-transform duration-200">expand_more</span> : null}
            </a>

            {item.children?.length ? (
              <div class="dropdown invisible absolute left-0 top-full z-50 pt-2 opacity-0 transition-all duration-200">
                <div class="dropdown-panel min-w-[180px] rounded-lg bg-[#001f61] py-1.5 shadow-xl shadow-black/30 border border-white/8">
                  {item.children.map((child) => (
                    <a href={child.href} class="flex items-center gap-2 px-4 py-2 text-[13px] text-white/55 transition-colors hover:bg-white/5 hover:text-white">
                      <span class="h-[3px] w-[3px] rounded-full bg-white/15"></span>
                      {child.label}
                    </a>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        ))}
      </div>

      <div class="flex items-center gap-2.5">
        <a href={prefix + "/contact/"} class="hidden items-center gap-1.5 rounded bg-[#a2d40a] px-4 py-2 text-[13px] font-bold text-[#001f61] transition-all duration-200 hover:bg-[#8cb808] hover:shadow-md hover:shadow-[#a2d40a]/20 md:flex">
          <span class="material-symbols-outlined text-[15px]">chat</span>
          {isZh ? "获取报价" : "Get Quote"}
        </a>
        <button id="mobile-menu-btn" class="rounded p-1.5 text-white/50 hover:text-white lg:hidden">
          <span class="material-symbols-outlined text-[22px]">menu</span>
        </button>
      </div>

    </div>
  </div>
</nav>

<!-- Spacer: single nav bar = 28px + 48px = 76px -->
<div class="h-[4.75rem]"></div>`;

const newNav = `<!-- Single-row nav: logo | menu | phone + email + lang + CTA -->
<nav id="main-nav" class="fixed left-0 right-0 top-0 z-50 h-14 transition-all duration-300">
  <div class="nav-glass absolute inset-0 transition-all duration-300"></div>
  <div class="relative mx-auto flex h-14 max-w-[1440px] items-center justify-between px-4 md:px-6 lg:px-16">

    <!-- Logo -->
    <a href={prefix + "/"} class="flex items-center gap-2 shrink-0">
      <span class="text-xl font-extrabold text-[#a2d40a] tracking-tight">TTK</span>
      <span class="hidden text-[8px] font-semibold leading-[1.1] text-[#a2d40a]/50 uppercase tracking-[0.15em] sm:block">BORN FOR<br/>FUNCTIONS</span>
    </a>

    <!-- Center: nav items -->
    <div class="hidden items-center gap-0.5 lg:flex">
      {navItems.map((item) => (
        <div class="nav-group relative">
          <a
            href={item.href}
            class:list={[
              "nav-link flex items-center gap-0.5 rounded px-3 py-2 text-[13px] font-medium transition-colors duration-200",
              currentPage === item.key
                ? "text-[#a2d40a]"
                : "text-white/70 hover:text-white",
            ]}
          >
            {item.label}
            {item.children?.length ? <span class="material-symbols-outlined text-[14px] text-white/30 transition-transform duration-200">expand_more</span> : null}
          </a>

          {item.children?.length ? (
            <div class="dropdown invisible absolute left-0 top-full z-50 pt-2 opacity-0 transition-all duration-200">
              <div class="dropdown-panel min-w-[180px] rounded-lg bg-[#001f61] py-1.5 shadow-xl shadow-black/30 border border-white/8">
                {item.children.map((child) => (
                  <a href={child.href} class="flex items-center gap-2 px-4 py-2 text-[13px] text-white/55 transition-colors hover:bg-white/5 hover:text-white">
                    <span class="h-[3px] w-[3px] rounded-full bg-white/15"></span>
                    {child.label}
                  </a>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      ))}
    </div>

    <!-- Right: phone + email + lang + CTA -->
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
    </div>

    <!-- Mobile: CTA + hamburger -->
    <div class="flex items-center gap-2.5 lg:hidden">
      <a href={prefix + "/contact/"} class="flex items-center gap-1.5 rounded bg-[#a2d40a] px-3 py-1.5 text-[12px] font-bold text-[#001f61]">
        <span class="material-symbols-outlined text-[14px]">chat</span>
        {isZh ? "报价" : "Quote"}
      </a>
      <button id="mobile-menu-btn" class="rounded p-1.5 text-white/50 hover:text-white">
        <span class="material-symbols-outlined text-[22px]">menu</span>
      </button>
    </div>

  </div>
</nav>

<!-- Spacer: single nav bar = 56px -->
<div class="h-14"></div>`;

if (c.includes(oldNav)) {
  c = c.replace(oldNav, newNav);
  fs.writeFileSync('E:/Documents/TTK/src/components/Navigation.astro', c, 'utf8');
  console.log('Nav rewritten: single row with contact+lang+CTA on right');
} else {
  console.log('WARNING: old nav block not found');
}