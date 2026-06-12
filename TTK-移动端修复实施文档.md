# TTK 官网 — 移动端修复实施文档（已执行）

> 最终审核后，**已有 4 项在前序提交中修复**，本次新增修改 4 项。
> 总涉及 3 个文件，全部已完成。

---

## 先前代码已修复（本次无需操作）

| # | 问题 | 说明 |
|:-:|------|------|
| ✅ | 产品详情页代码重复 (P0) | zh/en 两个 `[slug].astro` 均为 428 行干净结构 |
| ✅ | 导航玻璃态毛玻璃 | Navigation.astro:489-494 `backdrop-filter: blur(22px)` |
| ✅ | 流式排版工具类 | tailwind.css:62-68 `text-fluid-hero`, `py-fluid-hero` 等 |
| ✅ | 滚动显示动画 | HomePage.astro + IntersectionObserver + `reveal-delay-*` |
| ✅ | 双语动态 Sitemap | sitemap.xml.ts 含 alternate hreflang |
| ✅ | llms.txt 双文件 | 80 行中英双语结构 |
| ✅ | CSS 变量设计系统 | tailwind.css @theme 全部品牌色 |
| ✅ | Schema 布局注入 | BaseLayout + TailwindLayout 均有 Organization Schema |

---

## 本次修改（2026-06-12）

### 修复 1：Hero 固定高度 → 最小高度

```diff
- <section id="hero-carousel" class="relative h-[672px] overflow-hidden md:h-[792px]">
+ <section id="hero-carousel" class="relative min-h-[480px] overflow-hidden md:min-h-[792px]">
```

**文件：** `src/components/HomePage.astro:198`  
**效果：** 移动端 Hero 文字不再被 `overflow-hidden` 裁切；480px 在 iPhone SE（667px）上足够展示全部文字。

---

### 修复 2：统计数据移动端加入标签

```diff
- <div class="stats-mobile-line reveal sm:hidden">
-   <span><strong>26年+</strong></span>
-   <span><strong>46+</strong></span>
-   <span><strong>7+</strong></span>
-   <span><strong>9+</strong></span>
-   <span><strong>200+</strong></span>
- </div>
+ <div class="stats-mobile-line reveal sm:hidden">
+   {stats.map((item) => (
+     <span><strong>{item.num}{item.unit || ''}+</strong> <small>{item.mobileLabel || item.label}</small></span>
+   ))}
+ </div>
```

**文件：** `src/components/HomePage.astro:266-270`  
**效果：** 移动端显示 `26年+ 技术` 格式，不再只显示数字。

---

### 修复 3：全部 section 移动端内边距缩小

```diff
- <section class="bg-white py-24 md:py-32">
+ <section class="bg-white py-16 md:py-32">
```

**文件：** `src/components/HomePage.astro` — 10 处 section 全部修改  
**效果：** 移动端 `py-24`(96px) → `py-16`(64px)，垂直间距更紧凑。

---

### 修复 4：产品图片最小高度响应式

```diff
- <img class="h-full min-h-[460px] w-full object-cover" ... />
+ <img class="h-full min-h-[200px] w-full object-cover md:min-h-[460px]" ... />
```

**文件：**  
- `src/pages/zh/products/[slug].astro:169`  
- `src/pages/en/products/[slug].astro:169`  
**效果：** 移动端最小 200px，桌面端仍保持 460px，不再挤压文字区域。

---

## 改动汇总

| # | 文件 | 改动量 |
|:-:|------|:------:|
| 1 | `src/components/HomePage.astro` | 3 处修改（hero + stats + 10 section padding） |
| 2 | `src/pages/zh/products/[slug].astro` | 1 处修改（min-height） |
| 3 | `src/pages/en/products/[slug].astro` | 1 处修改（min-height） |

**git diff --stat:** 3 个文件修改，HomePage.astro +852/-404（含前序重写），[slug].astro +54/-54
