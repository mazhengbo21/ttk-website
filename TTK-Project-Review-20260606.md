# TTK 官网项目复查记录（2026-06-06）

## 本轮目标

- 复查前台 Astro 与后台 Strapi 的联通情况。
- 首页 Banner 区域需要有后台编辑入口。
- 首页常见问题 FAQ 区域需要有后台编辑入口。
- 找出仍未后台化、后续容易让“前台和后台不一致”的风险点。

## 已完成并验证

### 1. 首页 Banner 已接入后台

- 新增 Strapi 内容类型：`首页 Banner 轮播`
- API 路径：`/api/homepage-banners`
- 前端读取函数：`getHomeBanners(locale, fallback)`
- 中文首页读取：`src/pages/zh/index.astro`
- 英文首页读取：`src/pages/en/index.astro`
- 前端组件：`src/components/HomeHeroCarousel.astro`

验证结果：

- `http://localhost:1337/api/homepage-banners?...filters[homeLocale][$eq]=zh` 返回 `200`
- 带 `CMS_API_URL=http://localhost:1337` 的前端测试服务可以渲染 3 张首页 Banner
- 浏览器检查 `/zh/` 首屏 H1 为 `涂泰克`

### 2. 首页 FAQ 已接入后台

- 新增 Strapi 内容类型：`首页常见问题`
- API 路径：`/api/homepage-faqs`
- 前端读取函数：`getHomeFaqs(locale, fallback)`
- 首页 `FAQPage` Schema 使用后台 FAQ 数据生成

验证结果：

- `http://localhost:1337/api/homepage-faqs?...filters[homeLocale][$eq]=zh` 返回 `200`
- 浏览器检查 `/zh/` 页面输出 `Organization + FAQPage`
- 页面可见 FAQ 包含后台种子问题，例如 `TTK 提供哪些核心服务？`

### 3. 修复了一个真实 CMS 联通问题

最初新增字段命名为 `locale`，Strapi 查询时报错：

```text
Invalid key locale
```

处理方式：

- 字段改名为 `homeLocale`
- 前端筛选改为 `filters[homeLocale][$eq]=zh/en`
- 增加 `migrateHomepageLocaleFields`，自动把已存在的旧 `locale` 数据迁移到 `homeLocale`

### 4. 构建验证

- Astro 前端构建通过：`D:\AI\node\node.exe node_modules/astro/astro.js build`
- Strapi 后台构建通过：`npm run build`（目录：`ttk-cms`）
- PowerShell 全量部署脚本语法通过：`deploy-full-stack.ps1`

### 5. 核心 URL 巡检

使用带 CMS 环境变量的本地测试服务 `http://localhost:4322` 检查了 20 个核心页面，全部返回 `200`：

- `/zh/`、`/en/`
- `/zh/products/`、`/en/products/`
- `/zh/processes/`、`/en/processes/`
- `/zh/resources/`、`/en/resources/`
- `/zh/about/`、`/en/about/`
- `/zh/contact/`、`/en/contact/`
- `/zh/membranes/`、`/en/membranes/`
- `/zh/ai-summary/`、`/en/ai-summary/`
- `/zh/processes/dry-coating/`、`/en/processes/dry-coating/`
- `/zh/products/recycled-functional-fabric/`、`/en/products/recycled-functional-fabric/`

## 当前 CMS 覆盖情况

| 模块 | 后台编辑 | 前台读取 | 备注 |
|---|---:|---:|---|
| 产品 | 是 | 是 | 同时读取 `product` 和 `quick-product` |
| 工艺 | 是 | 是 | 工艺详情仍有部分详情内容来自本地兜底 |
| 资源分类 | 是 | 是 | 文章分类可后台维护 |
| 文章 | 是 | 是 | 资源中心文章可后台发布 |
| 导航菜单 | 是 | 是 | 支持中英文菜单和多级菜单 |
| 联系部门 | 是 | 是 | 联系我们部门卡片可后台维护 |
| 首页 Banner | 是 | 是 | 本轮新增 |
| 首页 FAQ | 是 | 是 | 本轮新增 |

## 仍未完全后台化的内容

这些不是错误，但如果以后经常修改，建议继续做后台入口：

1. 首页统计数据：`26+ / 10+ / 16+ / 20+ / 7+ / 9+ / 200+`
2. 首页客户品牌墙：DuPont、3M、Uniqlo、The North Face 等
3. 首页认证列表：ISO、Bluesign、OEKO-TEX、RWS 等
4. 首页发展历程：2001、2004、2009、2012、2015、2017、2020、2024
5. 关于我们首页和三个子页的介绍卡片
6. 膜材页面 `涂睿特 / 涂睿适` 的 PPT 风格内容和下载资料
7. 产品详情页内的产品 FAQ，目前是根据产品自动生成，不是后台独立编辑
8. 工艺详情页 FAQ，目前来自工艺数据或页面兜底
9. 对比页面内容：产品对比、工艺对比仍为静态专题内容

## 部署风险与处理

旧的 `redeploy-fixed.bat` 只更新前端，不会上传 CMS 新模型。  
本轮已新增：

```text
deploy-full-stack.ps1
```

用途：

- 构建前端
- 打包前端 `dist`
- 打包 `ttk-cms` 后台源码
- 上传到飞牛 NAS
- 重新构建 `ttk-cms` 和 `ttk-website` 两个 Docker 服务

以后只改前台样式，可以用轻量部署；只要改了后台模型、字段、接口或 Strapi 配置，必须用全量部署。

## 下一步建议优先级

### P0

- 用 `deploy-full-stack.ps1` 发布到 NAS，并验证 NAS 上：
  - `http://192.168.6.4:4321/zh/`
  - `http://192.168.6.4:1337/admin`
  - `/api/homepage-banners`
  - `/api/homepage-faqs`

### P1

- 后台增加“首页统计/荣誉/客户品牌”入口，避免首页核心信任背书继续写死。
- 后台增加“膜材资料”入口，管理涂睿特、涂睿适页面内容和下载文件。

### P2

- 把产品详情 FAQ、工艺详情 FAQ 做成后台可编辑的结构化字段。
- 清理旧组件 `HomePage.astro / AboutContent.astro / ContactContent.astro / InnerPage.astro`，避免未来误用旧版页面。
