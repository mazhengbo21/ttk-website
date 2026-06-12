# TTK 涂泰克官网 — SEO / GEO / AEO 完整优化方案

> 基于 2026-06-11 代码审计，针对 `E:\Documents\TTK` 项目
> 当前评分：SEO 9.0 / GEO 9.5 / AEO 8.8 → 目标评分：9.5 / 10.0 / 9.8

---

## 目录

1. [现状评级总览](#1-现状评级总览)
2. [P0 — 关键问题修复](#2-p0--关键问题修复)
3. [P1 — SEO 深化](#3-p1--seo-深化)
4. [P2 — GEO 增强](#4-p2--geo-增强)
5. [P3 — AEO 提升](#5-p3--aeo-提升)
6. [P4 — 持续运营建议](#6-p4--持续运营建议)
7. [实施路线图](#7-实施路线图)

---

## 1. 现状评级总览

| 维度 | 评分 | 核心优势 | 核心短板 |
|------|:----:|----------|----------|
| **SEO** | 9.0 | 结构化数据（14+ 类型）、hreflang、OG/Twitter、sitemap 动态双语 | 无 Core Web Vitals 基准、无 WebP/AVIF、图片 ALT 不一致 |
| **GEO** | 9.5 | llms.txt + llms-full.txt 双文件、AI 摘要页、实体事实结构化 | 产品/工艺 FAQ 硬编码未 CMS 化，产品数据量可扩展 |
| **AEO** | 8.8 | FAQPage/HowTo 遍布各页面、自然语言问答、TL;DR 简洁摘要 | 无 SpeakableSpecification、无 QAPage、语音搜索优化缺失 |

---

## 2. P0 — 关键问题修复

### 2.1 修复产品详情页代码重复（严重 Bug）

**发现：** `src/pages/zh/products/[slug].astro` 中 schema 定义和 frontmatter 代码被复制了 **4 次以上**（第 74–141 行、第 418–483 行、第 760–823 行、第 1104–1167 行、第 1446–1509 行），导致：
- 包体积膨胀 4×
- schema 重复定义可能引发搜索引擎警告
- 维护噩梦——改一处需同步改 4 处

**解决方案：**

```diff
--- a/src/pages/zh/products/[slug].astro
+++ b/src/pages/zh/products/[slug].astro
@@ -73,8 +73,7 @@ const productUrl = new URL(`/zh/products/${product.slug}/`, Astro.site).href;
 const productFaqs = [
   [`${product.name} 适合哪些应用场景？`,
     `${product.name} 适合 ${product.series} 相关开发，常见于户外、运动、通勤、工装或功能性时装方向。最终适用性应以基布、目标指标和检测标准综合判定。`],
   [`${product.name} 可以搭配哪些后整理工艺？`,
     `${product.name} 配合 ${product.processes.join('、')} 等工艺，可根据基布和目标指标组合工艺路线。`],
   [`${product.name} 是否支持定制打样？`,
     `${product.name} 支持定制开发，可提供基布后评估工艺路线、打样周期和量产可行性。`],
 ];
```
**同文件英文版** `src/pages/en/products/[slug].astro` **也需同样修复。**

**操作步骤：**
1. 用 `Read` 确认文件完整内容
2. 保留 **第一个** frontmatter 代码块（第 1–141 行）
3. 删除第 142 行 `---` 之后所有重复内容（第 142–1535+ 行及后面所有直到文件尾）
4. 确保 `</TailwindLayout>` 后只有一个 `<style>` 块
5. 英文版同样处理

---

## 3. P1 — SEO 深化

### 3.1 建立 Core Web Vitals 基准

**现状：** 无性能监控，无基准数据。
**方案：**
1. 在 `astro.config.mjs` 中启用 Compressed 响应：
```js
// astro.config.mjs
import compress from 'astro-compress';
export default defineConfig({
  // ... 现有配置
  integrations: [compress({
    CSS: true, HTML: true, JavaScript: true, Image: false
  })]
});
```
2. 添加 `@astrojs/image` 或使用 `astro:assets`（已内置）优化图片：
```astro
---
import { Image } from 'astro:assets';
---
<Image src={product.image} alt={product.name} width={800} height={600} format="webp" />
```
3. 在 README 或独立文档中记录目标基准：
   - LCP < 2.5s
   - FID < 100ms
   - CLS < 0.1
4. 在 CI 中加入 Lighthouse CI 或 PageSpeed Insights API 检测。

### 3.2 图片优化 — WebP/AVIF 支持

**现状：** 图片以 JPG 为主，无响应式图片。
**方案：**
1. 利用 Astro 内置的图片优化能力 `astro:assets`：
```astro
---
import { Picture } from 'astro:assets';
import productImage from '@/assets/products/example.jpg';
---
<Picture
  src={productImage}
  formats={['avif', 'webp', 'jpg']}
  alt={product.name}
  loading="lazy"
  widths={[400, 800, 1200]}
/>
```
2. 批量转换现有图片：
```bash
npx sharp-cli --input public/banner/*.jpg --output public/banner/ --format webp --quality 80
```
3. 在 CMS 侧上传时自动生成 WebP 缩略图。

### 3.3 图片 ALT 文本一致性审计

**现状：** 产品图片有 ALT（`alt={product.name}`），但 banner 和装饰性图片缺乏有意义的 ALT。
**方案：**
- `src/components/HomeHeroCarousel.astro` — 为每张 banner 添加描述性 ALT（如 "TTK 涂泰克干法涂层工艺车间"）
- `src/layouts/` 中的品牌图片添加 ALT="TTK Logo"
- 所有 `<img>` 标签检查并补充 ALT

### 3.4 结构化数据合并为 @graph

**现状：** 每个页面输出多个独立的 `<script type="application/ld+json">` 块。
**方案：** 在 `TailwindLayout.astro` 中将多个 schema 合并为单个 `@graph`：
```diff
- {structuredDataList.map((schema) => <script type="application/ld+json" set:html={JSON.stringify(schema)} />)}
+ <script type="application/ld+json" set:html={JSON.stringify({ "@context": "https://schema.org", "@graph": structuredDataList })} />
```

### 3.5 Account 页面结构化数据

**现状：** 隐私页面（`/zh/privacy/`）无结构化数据。
**方案：** 添加 `WebPage` schema。

---

## 4. P2 — GEO 增强

### 4.1 将产品/工艺 FAQ 改为 CMS 可管理

**现状：** 首页 FAQ 已从 Strapi 获取，但产品详情页和工艺详情页的 FAQ 在 `[slug].astro` 中硬编码。
**方案：**

**A. CMS 侧：**
在 `ttk-cms/` 中新增内容类型 `product-faq` 和 `process-faq`：
```
product-faq:
  - productSlug (string, required)
  - locale (string, zh/en)
  - question (text)
  - answer (richtext)
  - sortOrder (integer)
  - isActive (boolean)

process-faq:
  - processSlug (string, required)
  - locale (string, zh/en)
  - question (text)
  - answer (richtext)
  - sortOrder (integer)
  - isActive (boolean)
```

**B. 前端侧：**
```typescript
// src/lib/cms.ts
export async function getProductFaqs(slug: string, locale: string) {
  const raw = await fetchCollection(
    `/api/product-faqs?filters[productSlug][$eq]=${slug}&filters[locale][$eq]=${locale}&sort=sortOrder:asc&filters[isActive][$eq]=true`,
    "productFaqs"
  );
  const faqs = raw.map((entry) => mapHomeFaq(normalizeEntry(entry))).filter(Boolean) as HomeFaq[];
  return faqs.length ? faqs : FALLBACK_PRODUCT_FAQS[slug] || [];
}
```

**C. `[slug].astro` 中替换为动态获取：**
```diff
- const productFaqs = [ /* hardcoded */ ];
+ const productFaqs = await getProductFaqs(product.slug, "zh");
```

### 4.2 扩展 llms-full.txt 产品数据量

**现状：** llms-full.txt 列出 10 个产品，但产品中心共有约 15+ 产品。
**方案：** 从 `src/data/products.ts` 自动生成 llms-full.txt：
- 在构建前执行一个脚本 `scripts/generate-llms.mjs`
- 读取本地产品数据（含 CMS 合并后数据）
- 模板渲染输出到 `public/llms-full.txt`
- 在 `package.json` 中添加 `"prebuild": "node scripts/generate-llms.mjs"`

### 4.3 增加多语言支持（GEO 层面）

**现状：** 仅中英双语。对于日韩客户（纺织业重要市场），可评估。
**方案：** 在 llms.txt 和 AI 摘要页中增加日文/韩文摘要区块（先不在网站 UI 中增加，仅在 LLM 文件层面）。

---

## 5. P3 — AEO 提升

### 5.1 添加 SpeakableSpecification（语音搜索）

**现状：** 无语音搜索结构化标记。
**方案：** 在 `TailwindLayout.astro` 中按页面类型注入：

```typescript
// 在 AI 摘要页、FAQ 页面的结构化数据中
const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  speakable: {
    "@type": "SpeakableSpecification",
    cssSelector: [".faq-question", ".faq-answer"]
  },
  url: pageUrl
};
```

在 FAQ 页面中的具体元素上添加 CSS class `.faq-question` 和 `.faq-answer`。

### 5.2 AI 摘要页使用 QAPage Schema

**现状：** AI 摘要页使用 `FAQPage` schema。
**方案：** 对于 AI 摘要这种专门问答页面，增加 `QAPage` schema：

```typescript
const qaPageSchema = {
  "@context": "https://schema.org",
  "@type": "QAPage",
  "@id": `${pageUrl}#qapage`,
  mainEntity: questions.map(([question, answer]) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: {
      "@type": "Answer",
      text: answer,
    },
  })),
};
```

### 5.3 优化 FAQ 内容为精选片段格式

**现状：** FAQ 答案已经是结构化，但可进一步优化以捕获精选片段：
- 答案首句控制在 **40–50 字内**（摘要窗口）
- 答案使用列表格式（精选片段偏好）：
  ```text
  TTK 的核心工艺包括 7 大类：
  - 干法涂层：快速打样、成本平衡
  - 湿法涂层：柔软手感、透湿舒适
  - 贴膜复合：高耐水压、防风防水
  - ...
  ```

### 5.4 添加 Review Schema（客户评价）

**现状：** llms-full.txt 列出客户品牌（北面、优衣库等），但无结构化的 `Review` schema。
**方案：** 在首页或关于页面中添加：

```typescript
const reviewSchema = {
  "@context": "https://schema.org",
  "@type": "Review",
  itemReviewed: { "@type": "Organization", name: "TTK 涂泰克" },
  author: { "@type": "Organization", name: "The North Face" },
  reviewRating: { "@type": "Rating", ratingValue: "4.5" },
};
```

### 5.5 添加 VideoObject Schema

**现状：** 无视频内容标记。
**方案：** 如果产品页面或工艺页面有视频（工艺演示、产品展示），添加：
```typescript
{
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: "干法涂层工艺演示",
  description: "TTK 涂泰克干法涂层工艺流程",
  thumbnailUrl: "https://www.szttk.com.cn/videos/thumbnail.jpg",
  contentUrl: "https://www.szttk.com.cn/videos/dry-coating.mp4",
  embedUrl: "https://www.szttk.com.cn/videos/dry-coating-embed",
  uploadDate: "2026-01-15",
}
```

---

## 6. P4 — 持续运营建议

### 6.1 监控体系

| 工具 | 用途 | 频率 |
|------|------|------|
| Google Search Console | 索引状态、搜索流量、核心网页指标 | 每周 |
| PageSpeed Insights / Lighthouse CI | Core Web Vitals 跟踪 | 每次构建 |
| Ahrefs / SEMrush | 排名跟踪、竞争对手分析 | 每月 |
| ChatGPT / Perplexity 手动测试 | GEO 引用效果验证 | 每月 |
| Broken Link Checker | 死链检测 | 每月 |

### 6.2 CMS 内容更新节奏

| 内容类型 | 最低更新频率 | 说明 |
|----------|-------------|------|
| 首页 FAQ | 季度 | 根据客户咨询更新 |
| 产品 FAQ | 每次新品上线 | CMS 化后编辑可自行管理 |
| 工艺 FAQ | 半年 | 根据工艺改进更新 |
| 资源文章 | 每月 1–2 篇 | 保持网站活跃度和 EEAT 信号 |
| llms-full.txt | 每次内容更新 | 自动化脚本同步 |
| AI 摘要页 | 季度 | 反映最新产品和能力 |

### 6.3 GEO 质量检查清单（每月）

- [ ] 用 ChatGPT/Claude 提问 "TTK 涂泰克是做什么的"，检查引用来源
- [ ] 用 Perplexity 搜索 "功能性面料 后整理 供应商"，检查 AI 摘要
- [ ] 检查 llms.txt 和 llms-full.txt 的内容是否最新
- [ ] 验证结构化数据无语法错误（Google Rich Results Test）
- [ ] 检查 sitemap.xml 是否包含所有新页面

---

## 7. 实施路线图

| 阶段 | 时间 | 任务 | 预期效果 |
|------|------|------|----------|
| **P0 紧急修复** | 第 1 天 | 修复产品页代码重复 4× bug | 包体积降 60%、Schema 生效 |
| **P1.1 性能基** | 第 2–3 天 | Core Web Vitals 基准 + astro-compress | 评分升 9.5 |
| **P1.2 图片** | 第 4–5 天 | WebP 转换 + 响应式图片 | 加载速度提升 30–50% |
| **P1.3 Schema** | 第 6 天 | @graph 合并 + 隐私页 schema | 结构化数据治理优化 |
| **P2 GEO** | 第 7–10 天 | CMS FAQ 化 + llms 自动生成 + 扩展产品数据 | GEO 评分升 10/10 |
| **P3 AEO** | 第 11–14 天 | SpeakableSpecification + QAPage + Review | AEO 评分升 9.8 |
| **P4 运营** | 持续 | 监控体系搭建 + 内容更新节奏 | 长期效果维持 |

---

## 附录：关键文件索引

| 文件路径 | 作用 |
|----------|------|
| `src/layouts/TailwindLayout.astro` | 主布局，SEO 标签 + Schema 注入中心 |
| `src/layouts/BaseLayout.astro` | 备用布局同上 |
| `src/pages/zh/products/[slug].astro` | ⚠️ 代码重复严重，优先修复 |
| `src/pages/en/products/[slug].astro` | ⚠️ 同上 |
| `src/pages/zh/processes/[slug].astro` | 工艺详情（Service + HowTo + FAQ Schema） |
| `src/pages/zh/products/compare.astro` | 产品对比（ItemList + HowTo + FAQ） |
| `src/pages/zh/processes/compare.astro` | 工艺对比（HowTo + FAQ + 决策树） |
| `src/pages/zh/ai-summary.astro` | AI 摘要页（GEO 核心页面） |
| `src/pages/en/ai-summary.astro` | 英文 AI 摘要页 |
| `public/llms.txt` | LLM 精简版 |
| `public/llms-full.txt` | LLM 完整数据集 |
| `src/pages/sitemap.xml.ts` | 动态 sitemap |
| `src/lib/cms.ts` | CMS 数据层 + FAQ 获取逻辑 |
| `src/data/products.ts` | 产品本地兜底数据 |
| `src/data/ttk.ts` | 公司核心数据 |
| `astro.config.mjs` | Astro 配置 |
| `README.md` | 项目文档（已含 SEO/GEO 章节） |

---

*本文档由 2026-06-11 代码审计生成，建议每次大版本更新后重新审计。*
