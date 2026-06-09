const fs = require('fs');
const full = fs.readFileSync('E:/Documents/TTK/src/components/Navigation.astro', 'utf8');
const lines = full.split('\n');

// Keep frontmatter: lines 0-126 (indices), line 127 is ---
const frontmatter = lines.slice(0, 127).join('\n');

const newTemplate = `

<!-- Unified nav bar: phone + email + logo + menu + lang + CTA -->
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
<div class="h-[4.75rem]"></div>

<!-- Mobile drawer -->
<div id="mobile-menu" class="fixed inset-0 z-[100] hidden">
  <div id="mobile-menu-backdrop" class="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
  <div class="absolute right-0 top-0 h-full w-[300px] max-w-[85vw] bg-[#001f61] shadow-2xl overflow-y-auto border-l border-white/8">
    <div class="flex items-center justify-between px-5 py-3.5 border-b border-white/8">
      <span class="text-lg font-extrabold text-[#a2d40a]">TTK</span>
      <button id="mobile-menu-close" class="rounded p-1.5 text-white/40 hover:text-white">
        <span class="material-symbols-outlined text-[22px]">close</span>
      </button>
    </div>
    <!-- Mobile contact info -->
    <div class="flex items-center gap-4 px-5 py-2.5 text-[11px] text-white/40 border-b border-white/5">
      <a href="tel:4006001771" class="flex items-center gap-1 hover:text-white/70 transition-colors">
        <span class="material-symbols-outlined text-[11px]">call</span>400-600-1771
      </a>
      <a href="mailto:ttk@szttk.com.cn" class="flex items-center gap-1 hover:text-white/70 transition-colors">
        <span class="material-symbols-outlined text-[11px]">mail</span>ttk@szttk.com.cn
      </a>
    </div>
    <div class="p-3">
      {navItems.map((item) => (
        <div class="mb-0.5">
          {item.children?.length ? (
            <>
              <button class="mobile-accordion flex w-full items-center justify-between rounded px-3 py-2.5 text-[13px] font-medium text-white/55 hover:text-white hover:bg-white/5 transition-colors">
                {item.label}
                <span class="material-symbols-outlined text-[16px] transition-transform duration-200">expand_more</span>
              </button>
              <div class="mobile-accordion-content hidden pl-3">
                <a href={item.href} class="block px-3 py-1.5 text-[12px] text-white/25 hover:text-[#a2d40a] transition-colors">{isZh ? "查看全部" : "View All"}</a>
                {item.children.map((child) => (
                  <a href={child.href} class="block px-3 py-1.5 text-[13px] text-white/45 hover:text-white transition-colors">{child.label}</a>
                ))}
              </div>
            </>
          ) : (
            <a href={item.href} class="block rounded px-3 py-2.5 text-[13px] font-medium text-white/55 hover:text-white hover:bg-white/5 transition-colors">{item.label}</a>
          )}
        </div>
      ))}
      <div class="mt-4 pt-3 border-t border-white/8">
        <a href={prefix + "/contact/"} class="block w-full rounded bg-[#a2d40a] py-2.5 text-center text-[13px] font-bold text-[#001f61] hover:bg-[#8cb808] transition-colors">{isZh ? "获取报价" : "Get Quote"}</a>
      </div>
    </div>
  </div>
</div>

<style>
  #main-nav .nav-glass {
    background: #001f61;
    backdrop-filter: blur(20px) saturate(180%);
    -webkit-backdrop-filter: blur(20px) saturate(180%);
  }
  #main-nav.scrolled .nav-glass {
    background: #001a4d;
    box-shadow: 0 4px 30px rgba(0, 0, 0, 0.25);
  }
  .nav-group:hover .dropdown {
    visibility: visible;
    opacity: 1;
  }
  .nav-group:hover > a .material-symbols-outlined {
    transform: rotate(180deg);
  }
  .nav-group .material-symbols-outlined {
    transition: transform 0.2s ease;
  }
  .dropdown-panel {
    animation: dropdown-in 0.2s ease-out;
  }
  @keyframes dropdown-in {
    from { opacity: 0; transform: translateY(4px); }
    to { opacity: 1; transform: translateY(0); }
  }
</style>

<script>
  const nav = document.getElementById('main-nav');
  window.addEventListener('scroll', () => {
    nav?.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  document.getElementById('mobile-menu-btn')?.addEventListener('click', () => {
    document.getElementById('mobile-menu')?.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  });
  document.getElementById('mobile-menu-close')?.addEventListener('click', closeMobile);
  document.getElementById('mobile-menu-backdrop')?.addEventListener('click', closeMobile);
  function closeMobile() {
    document.getElementById('mobile-menu')?.classList.add('hidden');
    document.body.style.overflow = '';
  }
  document.querySelectorAll('.mobile-accordion').forEach((btn) => {
    btn.addEventListener('click', () => {
      btn.nextElementSibling?.classList.toggle('hidden');
      btn.querySelector('.material-symbols-outlined')?.classList.toggle('rotate-180');
    });
  });
</script>
`;

fs.writeFileSync('E:/Documents/TTK/src/components/Navigation.astro', frontmatter + newTemplate, 'utf8');
console.log('Navigation.astro rewritten successfully');