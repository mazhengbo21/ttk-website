# TTK 涂泰克官网

Astro 前台 + Strapi 后台的双语企业官网项目。中文站已按新版品牌风格重构，并接入 CMS 作为产品、工艺、资源文章和导航的数据来源；CMS 无内容或接口不可用时，前台会使用本地兜底数据。

## 运行地址

- 前台：`http://localhost:4321/zh/`
- 后台：`http://localhost:1337/admin`
- Sitemap：`http://localhost:4321/sitemap.xml`

## 前台命令

```bash
npm install
npm run dev
npm run build
```

本地 `.env` 默认使用：

```env
CMS_API_URL=http://127.0.0.1:1337
CMS_API_TOKEN=
```

本机开发优先使用 `127.0.0.1` 连接 Strapi，避免 Windows 上 `localhost` 解析带来的等待。

如需演示或本地快速验证 CMS 到前台的读取链路，可在首次启动前手动开启初始化内容：

```env
TTK_SEED_CMS=true
```

正式上线建议不要开启该变量，避免自动生成测试内容。

## 后台命令

```bash
cd ttk-cms
npm install
npm run dev
npm run build
```

## 主要目录

- `src/pages/zh/`：中文页面，使用新版 `TailwindLayout`
- `src/pages/en/`：英文页面，保留英文内容与兜底页面
- `src/components/Navigation.astro`：中文新版导航，支持 CMS 导航和默认多级菜单
- `src/components/Footer.astro`：中文新版页脚
- `src/lib/cms.ts`：Strapi 数据读取、公开接口回退、本地数据合并
- `src/lib/zh-page-data.ts`：中文页面数据适配层
- `ttk-cms/src/api/`：Strapi 内容类型、路由、控制器和服务
- `ttk-cms/src/index.ts`：Strapi 启动逻辑与空库初始化种子

## CMS 内容类型

- `产品`：日常唯一产品发布入口，像电商上传产品一样填写名称、编号、系列、图片、卖点和规格
- `系统产品资料库`：历史导入/高级结构化数据保留入口，普通后台菜单隐藏，前台仍会读取以避免旧产品丢失
- `工艺`：发布干法涂层、湿法涂层、贴膜复合等工艺介绍
- `文章/新闻`：发布公司新闻、行业资讯、工艺知识、产品手册
- `资源分类`：管理资源中心栏目
- `导航菜单`：管理前台多级导航结构

详细后台填写方式见 `TTK-CMS-使用说明.md`。

## SEO / GEO

- `src/layouts/TailwindLayout.astro` 和 `src/layouts/BaseLayout.astro` 输出 `Organization` Schema。
- 首页输出 `FAQPage` Schema。
- 产品详情输出 `Product` + `BreadcrumbList` Schema。
- 工艺详情输出 `Service` + `HowTo` + `BreadcrumbList` Schema。
- 资源文章输出 `Article` + `BreadcrumbList` Schema。
- `src/pages/sitemap.xml.ts` 动态生成中文和英文页面 sitemap。
