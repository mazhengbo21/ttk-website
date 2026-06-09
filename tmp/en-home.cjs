const fs = require('fs');

const enContent = `import TailwindLayout from "@/layouts/TailwindLayout.astro";
import { getEnProcesses, getEnProducts, productSeries } from "@/lib/en-page-data";

const products = await getEnProducts();
const processes = await getEnProcesses();

const advantages = [
  { icon: "science", title: "R&D Driven", text: "Testing and sampling support for membrane performance, finishing validation and target indicators." },
  { icon: "verified", title: "Quality System", text: "Stable delivery built around ISO, environmental compliance and in-process inspection." },
  { icon: "precision_manufacturing", title: "Multi-Process Capability", text: "Coating, lamination, transfer coating, roller printing, mini wet coating and calendering." },
  { icon: "public", title: "Global Service", text: "Serving outdoor, sports, commuter and functional fashion B2B customers worldwide." },
];

const departments = [
  { name: "Dry Coating", slug: "dry-coating", icon: "format_paint" },
  { name: "Wet Coating", slug: "wet-coating", icon: "water_drop" },
  { name: "Mini Wet Coating", slug: "mini-wet-coating", icon: "opacity" },
  { name: "Lamination", slug: "lamination", icon: "layers" },
  { name: "Transfer Coating", slug: "transfer-coating", icon: "swap_horiz" },
  { name: "Roller Printing", slug: "roller-printing", icon: "print" },
  { name: "Calendering", slug: "calendering", icon: "compress" },
  { name: "Test Centre", slug: "test-centre", icon: "science" },
  { name: "Trading", slug: "trading", icon: "local_shipping" },
];

const timeline = [
  { year: "2001", text: "TTK founded, entering the textile finishing industry." },
  { year: "2008", text: "Expanded capacity and obtained ISO 9001 certification." },
  { year: "2015", text: "Recognized as National High-Tech Enterprise." },
  { year: "2020", text: "Obtained Bluesign, OEKO-TEX and RWS certifications." },
  { year: "2024", text: "Launched Tolrite and Turis proprietary membrane brands." },
];

const faqs = [
  ["What core services does TTK provide?", "TTK provides functional textile finishing including dry coating, wet coating, lamination, transfer coating, roller printing, mini wet coating and calendering."],
  ["Does TTK support custom development?", "Yes. Customers provide base fabric, target functions and scenarios. TTK evaluates product direction, process route and sampling lead time."],
  ["What applications are TTK fabrics suitable for?", "Outdoor sports, cycling, trekking, softshell, rainwear, downproof, recycled fabrics, protective workwear and functional fashion."],
  ["How do I choose the right process?", "Start with target functions (waterproofness, breathability, wind resistance, hand feel, weight, cost), then evaluate dry coating, wet coating, lamination or calendering."],
  ["How can I request a quotation?", "Submit your application, base fabric, target performance, quantity and timeline through the contact page, phone or email."],
  ["Does TTK serve overseas customers?", "Yes. TTK supports Chinese and English communication for brands, traders, buyers and fabric development teams globally."],
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(([question, answer]) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};
---

<TailwindLayout locale="en" title="TTK Tutaike Textile Technology Group - Born for Functions" description="TTK Tutaike provides functional textile finishing and fabric solutions including dry coating, wet coating, lamination and calendering." currentPage="home" structuredData={faqSchema}>

  <!-- Hero Banner Carousel -->
  <section id="hero-carousel" class="relative -mt-[72px] h-[672px] md:h-[792px] overflow-hidden pt-[72px]">
    <!-- Slide 1: Brand -->
    <div class="hero-slide active absolute inset-0">
      <img src="/banner/slide-01.jpg" alt="TTK Tutaike Textile Technology Group - Factory" class="absolute inset-0 h-full w-full object-cover" />
      <div class="absolute inset-0" style="background: linear-gradient(90deg, rgba(0,31,97,0.88) 0%, rgba(0,31,97,0.55) 40%, rgba(0,31,97,0.15) 65%, transparent 100%);"></div>
      <div class="relative mx-auto flex h-full max-w-[1280px] items-center px-6 lg:px-16">
        <div class="max-w-3xl">
          <p class="mb-4 text-sm font-semibold tracking-[0.2em] text-[#a2d40a] uppercase">BORN FOR FUNCTIONAL FABRIC</p>
          <h1 class="mb-6 text-5xl font-semibold leading-[1.1] text-white md:text-7xl">TTK Tutaike</h1>
          <p class="mb-3 max-w-xl text-lg leading-relaxed text-white/80">Born for functional fabric. We are committed to the highest standards.</p>
          <p class="mb-10 max-w-xl text-base leading-relaxed text-white/70">TTK Tutaike is a national dual-white-list enterprise with self-operated import and export rights. With 26 years of expertise in functional antibacterial fabrics, we deliver end-to-end services from source to终端.</p>
          <div class="flex flex-wrap gap-4">
            <a href="/en/about/company/" class="inline-flex items-center gap-2 rounded bg-[#a2d40a] px-8 py-4 text-sm font-semibold text-[#001f61] transition-all hover:bg-[#8cb808] hover:shadow-lg hover:shadow-[#a2d40a]/20">About TTK <span class="material-symbols-outlined text-base">arrow_forward</span></a>
            <a href="/en/contact/" class="inline-flex items-center gap-2 rounded border border-white/30 px-8 py-4 text-sm font-semibold text-white transition-all hover:bg-white/10">Get Quote</a>
          </div>
        </div>
      </div>
    </div>

    <!-- Slide 2: Processes -->
    <div class="hero-slide absolute inset-0 opacity-0 transition-opacity duration-700">
      <img src="/banner/slide-02.jpg" alt="Seven Core Processes" class="absolute inset-0 h-full w-full object-cover" />
      <div class="absolute inset-0" style="background: linear-gradient(90deg, rgba(0,31,97,0.85) 0%, rgba(0,31,97,0.5) 40%, rgba(0,31,97,0.1) 65%, transparent 100%);"></div>
      <div class="relative mx-auto flex h-full max-w-[1280px] items-center px-6 lg:px-16">
        <div class="max-w-3xl">
          <p class="mb-4 text-sm font-semibold tracking-[0.2em] text-[#a2d40a] uppercase">MULTI-PROCESS CAPABILITY</p>
          <h1 class="mb-6 text-5xl font-semibold leading-[1.1] text-white md:text-7xl">Seven Core Processes</h1>
          <p class="mb-10 max-w-xl text-lg leading-relaxed text-white/80">Dry coating, wet coating, lamination, transfer coating, roller printing, mini wet coating and calendering -- comprehensive finishing capability.</p>
          <div class="flex flex-wrap gap-4">
            <a href="/en/processes/" class="inline-flex items-center gap-2 rounded bg-[#a2d40a] px-8 py-4 text-sm font-semibold text-[#001f61] transition-all hover:bg-[#8cb808] hover:shadow-lg hover:shadow-[#a2d40a]/20">View Processes <span class="material-symbols-outlined text-base">arrow_forward</span></a>
            <a href="/en/processes/compare/" class="inline-flex items-center gap-2 rounded border border-white/30 px-8 py-4 text-sm font-semibold text-white transition-all hover:bg-white/10">Compare Processes</a>
          </div>
        </div>
      </div>
    </div>

    <!-- Slide 3: Membrane -->
    <div class="hero-slide absolute inset-0 opacity-0 transition-opacity duration-700">
      <img src="/banner/slide-03.jpg" alt="Tolrite Membrane Technology" class="absolute inset-0 h-full w-full object-cover" />
      <div class="absolute inset-0" style="background: linear-gradient(90deg, rgba(0,31,97,0.85) 0%, rgba(0,31,97,0.5) 40%, rgba(0,31,97,0.1) 65%, transparent 100%);"></div>
      <div class="relative mx-auto flex h-full max-w-[1280px] items-center px-6 lg:px-16">
        <div class="max-w-3xl">
          <p class="mb-4 text-sm font-semibold tracking-[0.2em] text-[#a2d40a] uppercase">TOLRITE MEMBRANE</p>
          <h1 class="mb-6 text-5xl font-semibold leading-[1.1] text-white md:text-7xl">Tolrite Membrane</h1>
          <p class="mb-10 max-w-xl text-lg leading-relaxed text-white/80">Urban Comfort Tech-Membrane for waterproof breathable, windproof, outdoor protection and durable lamination projects.</p>
          <div class="flex flex-wrap gap-4">
            <a href="/en/membranes/turight/" class="inline-flex items-center gap-2 rounded bg-[#a2d40a] px-8 py-4 text-sm font-semibold text-[#001f61] transition-all hover:bg-[#8cb808] hover:shadow-lg hover:shadow-[#a2d40a]/20">Discover Tolrite <span class="material-symbols-outlined text-base">arrow_forward</span></a>
            <a href="/en/membranes/" class="inline-flex items-center gap-2 rounded border border-white/30 px-8 py-4 text-sm font-semibold text-white transition-all hover:bg-white/10">All Membranes</a>
          </div>
        </div>
      </div>
    </div>

    <!-- Carousel dots -->
    <div class="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 gap-3">
      <button class="hero-dot h-2 w-8 rounded-full bg-[#a2d40a] transition-all" data-index="0" aria-label="Slide 1"></button>
      <button class="hero-dot h-2 w-2 rounded-full bg-white/40 transition-all hover:bg-white/60" data-index="1" aria-label="Slide 2"></button>
      <button class="hero-dot h-2 w-2 rounded-full bg-white/40 transition-all hover:bg-white/60" data-index="2" aria-label="Slide 3"></button>
    </div>

    <script>
      (function() {
        let current = 0;
        const slides = document.querySelectorAll('.hero-slide');
        const dots = document.querySelectorAll('.hero-dot');
        const total = slides.length;
        function goTo(index) {
          slides[current].classList.remove('active');
          slides[current].classList.add('opacity-0');
          dots[current].classList.remove('bg-[#a2d40a]', 'w-8');
          dots[current].classList.add('bg-white/40', 'w-2');
          current = index;
          slides[current].classList.remove('opacity-0');
          slides[current].classList.add('active');
          dots[current].classList.remove('bg-white/40', 'w-2');
          dots[current].classList.add('bg-[#a2d40a]', 'w-8');
        }
        dots.forEach((dot) => {
          dot.addEventListener('click', () => goTo(parseInt(dot.dataset.index)));
        });
        setInterval(() => { goTo((current + 1) % total); }, 5000);
      })();
    </script>
  </section>

  <!-- Stats strip -->
  <section class="bg-[#f5f7fb] py-14">
    <div class="mx-auto max-w-[1280px] px-6 lg:px-16">
      <div class="flex flex-wrap items-end justify-center gap-x-6 gap-y-8 md:gap-x-0">
        <div class="flex flex-col items-center px-5 text-center md:border-r md:border-[#d0d5dd] reveal">
          <p class="text-5xl font-bold text-[#001f61]">26<span class="text-[#a2d40a]">+</span></p>
          <p class="mt-2 text-sm text-[#5a6874]">Years of Expertise</p>
        </div>
        <div class="flex flex-col items-center px-5 text-center md:border-r md:border-[#d0d5dd] reveal reveal-delay-1">
          <p class="text-5xl font-bold text-[#001f61]">10<span class="text-[#a2d40a]">+</span></p>
          <p class="mt-2 text-sm text-[#5a6874]">Key Patents</p>
        </div>
        <div class="flex flex-col items-center px-5 text-center md:border-r md:border-[#d0d5dd] reveal reveal-delay-2">
          <p class="text-5xl font-bold text-[#001f61]">16<span class="text-[#a2d40a]">+</span></p>
          <p class="mt-2 text-sm text-[#5a6874]">Utility Model Patents</p>
        </div>
        <div class="flex flex-col items-center px-5 text-center md:border-r md:border-[#d0d5dd] reveal reveal-delay-3">
          <p class="text-5xl font-bold text-[#001f61]">20<span class="text-[#a2d40a]">+</span></p>
          <p class="mt-2 text-sm text-[#5a6874]">International Patents</p>
        </div>
        <div class="flex flex-col items-center px-5 text-center md:border-r md:border-[#d0d5dd] reveal reveal-delay-4">
          <p class="text-5xl font-bold text-[#001f61]">7<span class="text-[#a2d40a]">+</span></p>
          <p class="mt-2 text-sm text-[#5a6874]">Standards Participated</p>
        </div>
        <div class="flex flex-col items-center px-5 text-center md:border-r md:border-[#d0d5dd] reveal reveal-delay-1">
          <p class="text-5xl font-bold text-[#001f61]">9<span class="text-[#a2d40a]">+</span></p>
          <p class="mt-2 text-sm text-[#5a6874]">Production Departments</p>
        </div>
        <div class="flex flex-col items-center px-5 text-center reveal reveal-delay-3">
          <p class="text-5xl font-bold text-[#001f61]">200<span class="text-[#a2d40a]">+</span></p>
          <p class="mt-2 text-sm text-[#5a6874]">Global Partners</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Company Profile -->
  <section class="bg-white py-24 md:py-32">
    <div class="mx-auto max-w-[1280px] px-6 lg:px-16">
      <div class="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-center">
        <div class="reveal">
          <p class="mb-3 text-sm font-semibold tracking-[0.15em] text-[#a2d40a] uppercase">ABOUT TTK</p>
          <h2 class="mb-6 text-3xl font-semibold text-[#001f61] md:text-4xl">Company Profile</h2>
          <p class="mb-4 text-base leading-relaxed text-[#5a6874]">
            TTK Tutaike is an enterprise with self-operated import and export rights, certified under ISO 9001 and recognized by multiple international bodies including Bluesign, RWS and OEKO-TEX STANDARD 100.
          </p>
          <p class="mb-4 text-base leading-relaxed text-[#5a6874]">
            We specialize in textile finished product sales and fabric after-treatment services. As a research-driven enterprise focused on functional fabrics, we provide end-to-end capability from source to终端.
          </p>
          <p class="mb-8 text-base leading-relaxed text-[#5a6874]">
            A national high-tech enterprise with 26 years in functional antibacterial fabric technology, recognized as a Jiangsu Provincial Specialized and New Enterprise and Jiangsu Provincial Enterprise Technology Center.
          </p>
          <div class="flex flex-wrap gap-3">
            <a href="/en/about/company/" class="inline-flex items-center gap-2 rounded bg-[#001f61] px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-[#001a4d]">Learn More <span class="material-symbols-outlined text-base">arrow_forward</span></a>
            <a href="/en/about/brand/" class="inline-flex items-center gap-2 rounded border border-[#001f61]/20 px-6 py-3 text-sm font-semibold text-[#001f61] transition-all hover:bg-[#f5f7fb]">Brand Heritage</a>
          </div>
        </div>
        <div class="relative overflow-hidden rounded-lg bg-[#f5f7fb] reveal">
          <img src="/brand/brochure-2017.jpg" alt="TTK Brand Brochure" class="h-[420px] w-full object-cover" onerror="this.onerror=null;this.src='/og-image.jpg';" />
        </div>
      </div>
    </div>
  </section>

  <!-- Departments & Processes -->
  <section class="bg-[#f5f7fb] py-24 md:py-32">
    <div class="mx-auto max-w-[1280px] px-6 lg:px-16">
      <div class="mb-16 text-center reveal">
        <p class="mb-3 text-sm font-semibold tracking-[0.15em] text-[#a2d40a] uppercase">DEPARTMENTS</p>
        <h2 class="text-3xl font-semibold text-[#001f61] md:text-4xl">Departments & Processes</h2>
      </div>
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {departments.map((dept, i) => (
          <a href={\`/en/processes/\${dept.slug}/\`} class:list={["group flex items-center gap-4 rounded-lg border border-[#e2e8f0] bg-white p-6 transition-all hover:border-[#a2d40a]/30 hover:shadow-lg hover:shadow-[#001f61]/5", "reveal", \`reveal-delay-\${Math.min(i % 4 + 1, 4)}\`]}>
            <span class="material-symbols-outlined text-3xl text-[#a2d40a]">{dept.icon}</span>
            <div>
              <h3 class="font-semibold text-[#001f61] group-hover:text-[#a2d40a] transition-colors">{dept.name}</h3>
              <p class="text-xs text-[#5a6874]">View details</p>
            </div>
          </a>
        ))}
      </div>
    </div>
  </section>

  <!-- Product System -->
  <section class="bg-white py-24 md:py-32">
    <div class="mx-auto max-w-[1280px] px-6 lg:px-16">
      <div class="mb-16 flex flex-col justify-between gap-4 md:flex-row md:items-end reveal">
        <div>
          <p class="mb-3 text-sm font-semibold tracking-[0.15em] text-[#a2d40a] uppercase">PRODUCT SYSTEM</p>
          <h2 class="text-3xl font-semibold text-[#001f61] md:text-4xl">Core Product Series</h2>
        </div>
        <p class="max-w-xl text-sm leading-relaxed text-[#5a6874]">Products organized by application scenarios for faster selection.</p>
      </div>
      <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {productSeries.map((series, i) => (
          <a href="/en/products/" class:list={["group rounded-lg border border-[#e2e8f0] p-6 transition-all hover:border-[#a2d40a]/30 hover:shadow-lg hover:shadow-[#001f61]/5", "reveal", \`reveal-delay-\${Math.min(i + 1, 4)}\`]}>
            <p class="mb-2 text-xs font-semibold tracking-[0.15em] text-[#a2d40a] uppercase">{series.zh}</p>
            <h3 class="mb-3 text-xl font-semibold text-[#001f61]">{series.name}</h3>
            <p class="text-sm leading-relaxed text-[#5a6874]">{series.description}</p>
          </a>
        ))}
      </div>
    </div>
  </section>

  <!-- International Partners -->
  <section class="bg-[#f5f7fb] py-16">
    <div class="mx-auto max-w-[1280px] px-6 lg:px-16">
      <div class="mb-10 text-center reveal">
        <p class="mb-3 text-sm font-semibold tracking-[0.15em] text-[#a2d40a] uppercase">PARTNERS</p>
        <h2 class="text-3xl font-semibold text-[#001f61] md:text-4xl">International Partners</h2>
      </div>
      <div class="flex flex-wrap items-center justify-center gap-8 md:gap-12 reveal">
        <img src="/brand/partner-dupont.svg" alt="DuPont" class="h-10 opacity-50 grayscale transition hover:opacity-100 hover:grayscale-0" onerror="this.style.display='none'" />
        <img src="/brand/partner-3m.svg" alt="3M" class="h-10 opacity-50 grayscale transition hover:opacity-100 hover:grayscale-0" onerror="this.style.display='none'" />
        <img src="/brand/partner-nike.svg" alt="Nike" class="h-10 opacity-50 grayscale transition hover:opacity-100 hover:grayscale-0" onerror="this.style.display='none'" />
        <img src="/brand/partner-adidas.svg" alt="Adidas" class="h-10 opacity-50 grayscale transition hover:opacity-100 hover:grayscale-0" onerror="this.style.display='none'" />
        <img src="/brand/partner Columbia.svg" alt="Columbia" class="h-10 opacity-50 grayscale transition hover:opacity-100 hover:grayscale-0" onerror="this.style.display='none'" />
        <img src="/brand/partner-lululemon.svg" alt="Lululemon" class="h-10 opacity-50 grayscale transition hover:opacity-100 hover:grayscale-0" onerror="this.style.display='none'" />
      </div>
    </div>
  </section>

  <!-- Why TTK -->
  <section class="bg-white py-24 md:py-32">
    <div class="mx-auto max-w-[1280px] px-6 lg:px-16">
      <div class="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div class="overflow-hidden rounded-lg reveal">
          <img class="h-full min-h-[420px] w-full object-cover" src="/brand/brochure-2017.jpg" alt="TTK R&D and production" onerror="this.onerror=null;this.src='/og-image.jpg';" />
        </div>
        <div class="reveal">
          <p class="mb-3 text-sm font-semibold tracking-[0.15em] text-[#a2d40a] uppercase">WHY TTK</p>
          <h2 class="mb-8 text-3xl font-semibold text-[#001f61] md:text-4xl">Why Choose TTK</h2>
          <div class="grid gap-4 sm:grid-cols-2">
            {advantages.map((item) => (
              <article class="flex gap-3 rounded-lg border border-[#e2e8f0] p-5">
                <span class="material-symbols-outlined shrink-0 text-xl text-[#a2d40a]">{item.icon}</span>
                <div>
                  <h3 class="mb-1 font-semibold text-[#001f61]">{item.title}</h3>
                  <p class="text-sm leading-relaxed text-[#5a6874]">{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Featured Products -->
  <section class="bg-[#f5f7fb] py-24 md:py-32">
    <div class="mx-auto max-w-[1280px] px-6 lg:px-16">
      <div class="mb-16 flex flex-col justify-between gap-4 md:flex-row md:items-end reveal">
        <div>
          <p class="mb-3 text-sm font-semibold tracking-[0.15em] text-[#a2d40a] uppercase">FEATURED PRODUCTS</p>
          <h2 class="text-3xl font-semibold text-[#001f61] md:text-4xl">Featured Products</h2>
        </div>
        <a href="/en/products/" class="text-sm font-semibold text-[#001f61] hover:text-[#a2d40a]">All Products &rarr;</a>
      </div>
      <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {products.map((product, i) => (
          <a href={\`/en/products/\${product.slug}/\`} class:list={["group overflow-hidden rounded-lg border border-[#e2e8f0] bg-white transition-all hover:shadow-lg hover:shadow-[#001f61]/5", "reveal", \`reveal-delay-\${Math.min(i + 1, 4)}\`]}>
            <div class="overflow-hidden bg-[#f5f7fb]">
              <img class="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105" src={product.image} alt={product.name} onerror="this.onerror=null;this.src='/og-image.jpg';" />
            </div>
            <div class="p-5">
              <span class="mb-2 inline-block rounded bg-[#f5f7fb] px-2 py-0.5 text-xs font-semibold text-[#001f61]">{product.series}</span>
              <h3 class="mb-2 text-lg font-semibold text-[#1e2a3a]">{product.name}</h3>
              <p class="text-sm leading-relaxed text-[#5a6874]">{product.summary}</p>
            </div>
          </a>
        ))}
      </div>
    </div>
  </section>

  <!-- FAQ -->
  <section class="bg-white py-24 md:py-32">
    <div class="mx-auto max-w-[1280px] px-6 lg:px-16">
      <div class="mb-16 text-center reveal">
        <p class="mb-3 text-sm font-semibold tracking-[0.15em] text-[#a2d40a] uppercase">FAQ</p>
        <h2 class="text-3xl font-semibold text-[#001f61] md:text-4xl">Frequently Asked Questions</h2>
      </div>
      <div class="mx-auto grid max-w-[960px] gap-4 md:grid-cols-2">
        {faqs.map(([question, answer], i) => (
          <article class:list={["rounded-lg border border-[#e2e8f0] p-6 transition-all hover:border-[#a2d40a]/30 hover:shadow-md", "reveal", \`reveal-delay-\${Math.min(i % 4 + 1, 4)}\`]}>
            <h3 class="mb-2 text-sm font-semibold text-[#001f61]">{question}</h3>
            <p class="text-sm leading-relaxed text-[#5a6874]">{answer}</p>
          </article>
        ))}
      </div>
    </div>
  </section>

  <!-- CTA Banner -->
  <section class="bg-white px-6 py-16 lg:px-16">
    <div class="mx-auto max-w-[1280px]">
      <div class="rounded-lg bg-[#001f61] px-8 py-12 text-white md:px-16 md:py-16 reveal">
        <div class="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p class="mb-2 text-sm font-semibold tracking-[0.15em] text-[#a2d40a] uppercase">CONTACT TTK</p>
            <h2 class="mb-3 text-2xl font-semibold md:text-3xl">Need Functional Fabric Solutions?</h2>
            <p class="max-w-xl text-sm leading-relaxed text-white/70">Tell us your base fabric, application scenario and target functions. TTK can help evaluate product direction and process route. Hotline: 400-600-1771</p>
          </div>
          <a href="/en/contact/" class="inline-flex shrink-0 items-center gap-2 rounded bg-[#a2d40a] px-8 py-4 text-sm font-semibold text-[#001f61] transition-all hover:bg-[#8cb808] hover:shadow-lg hover:shadow-[#a2d40a]/20">Contact Sales <span class="material-symbols-outlined text-base">arrow_forward</span></a>
        </div>
      </div>
    </div>
  </section>

  <!-- Scroll reveal script -->
  <script>
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
  </script>

</TailwindLayout>
`;

// Fix the template literal issue - we need to escape backticks inside the content
// Actually let's just write it directly
fs.writeFileSync('E:/Documents/TTK/src/pages/en/index.astro', '\ufeff' + enContent, 'utf8');
console.log('EN homepage rewritten successfully, lines:', enContent.split('\n').length);