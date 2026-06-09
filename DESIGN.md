# TTK Design System

## Brand Direction

TTK 的官网视觉采用"高级工业品牌"方向：深藏青、黄绿和冷浅灰形成稳定的专业科技气质。页面应克制、清晰、可信，像一位懂工艺的销售工程师在讲方案，而不是模板化营销页。

## Color

- Primary: `#001f61` (深藏青)
- Accent: `#a2d40a` (黄绿)
- Surface: `#ffffff` (主背景)
- Subtle: `#f5f7fb` (次背景/卡片容器)
- Ink: `#1e2a3a` (主要文字)
- Muted Ink: `#5a6874` (次要文字)
- Border: `#e2e8f0` (边框线)
- Deep: `#001a4d` (更深藏青，用于悬停/强调)

导航栏、页脚和 Hero 区域使用深藏青 `#001f61` 背景。黄绿 `#a2d40a` 仅用于主按钮、高亮、图标和 CTA 元素。

## Typography

- Body and display: `Inter`, then system sans-serif.
- Technical labels: `SF Mono`, `Monaco`, `Consolas` for specs and metadata.
- H1/H2 should feel strong but not cramped; avoid oversized headings that overflow on Chinese text.
- Body copy should be specific, with 65-75 Chinese characters per comfortable line on desktop.
- Heading weights: H1 600, H2 600, H3 500, H4 500.

## Components

- Navigation: deep navy background, white text, lime accent for CTA, dropdowns white with navy text.
- Hero: dark navy material stage, one dominant message, one primary CTA, one secondary CTA.
- Cards: subtle border, 8px radius, minimal shadow. Hover adds shadow层级.
- Buttons: 4px radius, primary lime, secondary outlined, ghost transparent.
- Product cards: image, series, product name, short summary, 2×2 specs, CTA.
- Product detail: left side product/fabric preview; right side series, title, summary, specs, two icon groups.
- Contact blocks: department cards with phone/email readability.

## Layout

Use a max width of `1280px` (content) with generous gutters. 12-column grid, 24px gutters. Prefer asymmetric two-column hero layouts, then clean reading sections.

## Motion

Motion is subtle: hover lifts (2px), shadow transitions (0.25s), menu reveal. No bounce, no decorative looping animation. All motion must degrade cleanly under `prefers-reduced-motion`.

## Copy

Use concrete nouns: 防水透湿、贴膜复合、打样、检测、量产、膜材、基布、应用场景.
Avoid generic terms like "赋能"、"颠覆"、"极致"、"全球领先" unless backed by specific proof.