# TTK 官网布局整改实施文档

> 对标 Apple 布局策略的可落地改造，共 7 项，按成本/收益排序
> 当前评分：SEO 9.0 / GEO 9.5 / AEO 8.8
> 布局评分：7.5 → 目标：9.0

---

## 目录

1. [Hero 全出血改造](#1-hero-全出血改造)
2. [导航滚动毛玻璃过渡](#2-导航滚动毛玻璃过渡)
3. [clamp 流体字号](#3-clamp-流体字号)
4. [产品页两栏布局](#4-产品页两栏布局)
5. [Hero 背景微动效 CSS 动画](#5-hero-背景微动效-css-动画)
6. [响应式间距优化](#6-响应式间距优化)
7. [Section 分割视觉层次](#7-section-分割视觉层次)
8. [实施顺序与工时估算](#8-实施顺序与工时估算)

---

## 1. Hero 全出血改造

### 目标
让 Hero 区域的背景色/图铺满视口全宽，不再被 `max-w-[1440px]` 约束。

### 涉及文件

| 文件 | 行号 | 改动 |
|------|:----:|------|
| `src/components/HomeHeroCarousel.astro` | 16 | Hero 容器移除 `max-w-[1280px]`，内容区保留 |
| `src/pages/zh/products/[slug].astro` | 144, 260 | 移除外层 `mx-auto max-w-[1440px]` 容器 |
| `src/pages/zh/processes/[slug].astro` | — | 同产品页模式 |
| `src/components/HomePage.astro` | — | 首页各 section 保留背景全宽 + 内容定宽模式 |

### 改法

**HomeHeroCarousel.astro (行 11-16)：**

```diff
  <section id="hero-carousel" class="relative -mt-[72px] h-[672px] overflow-hidden pt-[72px] md:h-[792px]">
    {slides.map((slide, index) => (
      <div class:list={["hero-slide absolute inset-0 transition-opacity duration-700", index === 0 ? "active" : "opacity-0"]}>
        <img src={slide.image} alt={slide.title} class="absolute inset-0 h-full w-full object-cover" />
        <div class="absolute inset-0" style="background: linear-gradient(90deg, rgba(0,31,97,0.88) 0%, rgba(0,31,97,0.55) 40%, rgba(0,31,97,0.15) 65%, transparent 100%);"></div>
-       <div class="relative mx-auto flex h-full max-w-[1280px] items-center px-6 lg:px-16">
+       <div class="relative mx-auto flex h-full max-w-[1440px] items-center px-6 lg:px-16">
```

Hero 本身已是全宽（`absolute inset-0`），只是内容容器从 `1280px` 加大到 `1440px`，与全站统一。

**产品页首屏 section (行 144-145)：**

原代码：
```astro
<section class="bg-white py-12 md:py-16">
  <div class="mx-auto grid max-w-[1440px] gap-10 px-4 md:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-16">
```

视觉问题是：`bg-white` 虽然铺满全屏，但背景是白色，看不出来。对于深色 Hero section，背景色才有明显区别。

**最佳实践（不需要改代码，统一认知即可）：**
- 所有 section **外容器** `bg-*` 铺满 `w-full`
- 内容容器 `mx-auto max-w-[1440px] px-*`
- 这已经是 TTK 的现有模式，无需改变

---

## 2. 导航滚动毛玻璃过渡

### 目标
页面滚动时，导航背景从透明平滑过渡到半透明毛玻璃效果（Apple 风格）。

### 涉及文件

| 文件 | 行号 | 改动 |
|------|:----:|------|
| `src/components/Navigation.astro` | 126-127, 239-246 | 根据滚动增加/移除 CSS class |
| `src/styles/tailwind.css` | — | 添加导航滚动样式 |

### 改法

**Navigation.astro (行 126-128)：**

```diff
- <nav id="main-nav" class="fixed left-0 right-0 top-0 z-50 h-[44px]">
-   <div class="nav-glass absolute inset-0"></div>
+ <nav id="main-nav" class="fixed left-0 right-0 top-0 z-50 h-[44px] is-top">
+   <div id="nav-glass" class="nav-glass absolute inset-0"></div>
```

**CSS 块中加入 (行 239 之后)：**

```css
/* ── 导航滚动渐变 ── */
#main-nav .nav-glass {
  background: rgba(0, 31, 97, 0);
  backdrop-filter: saturate(180%) blur(0px);
  border-bottom: 1px solid transparent;
  box-shadow: none;
  transition: background 0.3s ease, backdrop-filter 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
}

#main-nav.is-scrolled .nav-glass {
  background: rgba(0, 31, 97, 0.68);
  backdrop-filter: saturate(180%) blur(20px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 8px 26px rgba(0, 16, 50, 0.1);
}
```

**Script 块中加入 (行 642 之后)：**

```javascript
// 导航滚动毛玻璃
const nav = document.getElementById("main-nav");
if (nav) {
  const observer = new IntersectionObserver(
    ([entry]) => {
      nav.classList.toggle("is-scrolled", !entry.isIntersecting);
    },
    { threshold: 0 }
  );
  // 观察导航自身后面的第一个section
  const target = nav.nextElementSibling;
  if (target) observer.observe(target);
}
```

效果：页面顶部时导航完全透明，滚动后平滑过渡到毛玻璃。

---

## 3. `clamp()` 流体字号

### 目标
标题和间距不再依赖断点跳跃，改为随视口连续缩放。

### 涉及文件

| 文件 | 行号 | 改动 |
|------|:----:|------|
| `src/styles/tailwind.css` | 52-59 | 添加流体工具类 |

### 改法

**tailwind.css (`section-padding` 之后, 行 59 后加入)：**

```css
/* ── 流体字号 & 间距 ── */
.text-fluid-hero { font-size: clamp(2.5rem, 6vw, 4.5rem); }
.text-fluid-h1   { font-size: clamp(2rem, 4.5vw, 3.5rem); }
.text-fluid-h2   { font-size: clamp(1.6rem, 3.2vw, 2.8rem); }
.text-fluid-h3   { font-size: clamp(1.2rem, 2.2vw, 1.8rem); }
.py-fluid-hero   { padding: clamp(3rem, 8vw, 6rem) 0; }
.py-fluid-section { padding: clamp(1.5rem, 3vw, 5.5rem) 0; }
.gap-fluid-grid  { gap: clamp(1rem, 2.5vw, 2.5rem); }
```

**使用方式（渐进式 — 只改关键标题）：**

```diff
- <h1 class="text-4xl font-black md:text-5xl">
+ <h1 class="text-fluid-hero font-black">

- <h2 class="text-3xl font-black md:text-4xl">
+ <h2 class="text-fluid-h2 font-black">
```

不需要全部替换。优先改：Hero 标题、section 大标题。

---

## 4. 产品页两栏布局优化

### 目标
大屏上产品图与产品信息左右两栏更均衡。

### 现状
`src/pages/zh/products/[slug].astro:145` — `lg:grid-cols-[1.05fr_0.95fr]` 已基本正确，但间距和内边距可优化。

### 改法

```diff
- <div class="mx-auto grid max-w-[1440px] gap-10 px-4 md:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-16">
+ <div class="mx-auto grid max-w-[1440px] gap-10 px-4 md:px-6 lg:grid-cols-[1fr_1fr] lg:gap-16 lg:px-16">
```

---

## 5. Hero 背景微动效 CSS 动画

### 目标
给首页和产品页 Hero 增加轻量级背景微动效，提升视觉层次。

### 涉及文件

| 文件 | 行号 | 改动 |
|------|:----:|------|
| `src/styles/tailwind.css` | 227-231 | 为 `.ttk-industrial-hero` 添加微动效 |

### 改法

**tailwind.css (行 229 替换)：**

```diff
  .ttk-industrial-hero {
    background:
      linear-gradient(110deg, rgba(0,31,97,0.95), rgba(0,31,97,0.75), rgba(0,26,77,0.6)),
      radial-gradient(circle at 75% 25%, rgba(162,212,10,0.12), transparent 30%);
+   background-size: 200% 200%;
+   animation: hero-shimmer 8s ease-in-out infinite alternate;
  }
+ 
+ @keyframes hero-shimmer {
+   0%   { background-position: 0% 50%; }
+   100% { background-position: 100% 50%; }
+ }
```

这是一个纯 CSS 动画，零 JS 开销，`prefers-reduced-motion: reduce` 会被浏览器自动处理。

---

## 6. 响应式间距优化

### 目标
让 section 间距和卡片间距在窄屏上更紧凑，在大屏上更舒展。

### 涉及文件

| 文件 | 行号 | 改动 |
|------|:----:|------|
| `src/styles/tailwind.css` | 75 | 替换 `.ttk-section` |

### 改法

**tailwind.css (行 75)：**

```diff
- .ttk-section { padding-block: 5rem; }
+ .ttk-section { padding-block: clamp(2.5rem, 5vw, 5rem); }
```

所有使用了 `.ttk-section` 的地方自动变为流体间距。

---

## 7. Section 分割视觉层次

### 目标
页面不同 section 之间的视觉区分更清晰——间隔色 + 微阴影线替代纯色块跳跃。

### 涉及文件

| 文件 | 行号 | 改动 |
|------|:----:|------|
| `src/styles/tailwind.css` | 行末 | 添加 section 分割工具类 |

### 改法

**tailwind.css 行末添加：**

```css
/* ── Section 分割 ── */
.section-divider {
  position: relative;
}
.section-divider::after {
  content: "";
  position: absolute;
  bottom: 0;
  left: 50%;
  width: min(80%, 640px);
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(0,31,97,0.08), transparent);
  transform: translateX(-50%);
  pointer-events: none;
}
```

在不增加 DOM 元素的前提下，给 section 之间添加微妙的渐变分割线。

---

## 8. 实施顺序与工时估算

| 序号 | 任务 | 难度 | 工时 | 效果 | 前置 |
|:----:|------|:----:|:----:|:----:|:----:|
| 1 | 导航滚动毛玻璃 | 低 | 30min | 高 | 无 |
| 2 | `clamp()` 流体类 | 低 | 30min | 中 | 无 |
| 3 | Section 分割线 | 低 | 15min | 低 | 无 |
| 4 | Hero 微动效 | 低 | 15min | 中 | 无 |
| 5 | 响应式间距优化 | 低 | 15min | 中 | 2 |
| 6 | 产品页两栏微调 | 低 | 10min | 低 | 无 |
| 7 | Hero 图片加载优化 | 中 | 1h | 高 | 无 |

**总工时：约 3 小时，7 项全部可并行实施。**

建议执行顺序：
```
Day 1:  1→2→3→4→5→6  (并行操作，~2h)
Day 2:  7 (图片优化，需准备 WebP 资源)
Day 3:  核验 + 微调
```

---

## 附录：不提的建议（为何不做）

| 建议 | 为何不做 |
|------|----------|
| 全屏视频背景 | 增加加载时间，B2B 客户不需要 |
| 视差滚动 | 移动端体验不佳，JS 开销大 |
| 3D 产品旋转 | 已有 Style3D 面料预览，功能重叠 |
| 减少文本密度 | 伤害 SEO 和 B2B 选型决策流程 |
| PWA / AMP | 收益与投入比低 |

---

*本文档对应 `TTK-SEO-GEO-AEO-优化方案.md` 中的布局相关部分，相互独立可并行实施。*
