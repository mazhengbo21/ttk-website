# TTK 项目审计与收尾记录（2026-06-04）

## 当前结论

项目当前为 `Astro 前台 + Strapi CMS 后台`：

- 前台中文站已使用新版品牌风格和 `TailwindLayout`。
- 后台 Strapi 已提供产品、快速产品、工艺、文章、资源分类和导航菜单内容类型。
- 前台已接入 CMS，CMS 不可用或暂无数据时会使用本地兜底数据。
- 前后端构建均已通过，关键页面和 CMS 接口已抽检可访问。

## 已修复问题

### 1. CMS 本地连接慢

问题：

- 前台 `.env` 使用 `http://localhost:1337` 访问 Strapi，在当前 Windows 环境下存在约 2 秒地址解析/连接等待。
- `.env` 中还存在无效长 token，前台请求会先带 token，再 401 后公开重试，进一步干扰判断。

处理：

- `.env` 和 `.env.example` 改为 `CMS_API_URL=http://127.0.0.1:1337`。
- 清空本地 `CMS_API_TOKEN`。
- 移除 `.env` 文件 BOM，避免环境变量解析异常。

验证：

- `http://127.0.0.1:1337/api/products?pagination[pageSize]=1` 响应约 5ms。
- `http://127.0.0.1:1337/api/quick-products?pagination[pageSize]=1` 响应约 7ms。

### 2. 前台 dev 服务端口混乱

问题：

- 曾同时存在多个 Astro dev 进程，第二个实例落到 `4322`，容易造成“我看的不是同一个站”的错觉。

处理：

- 停掉多余 Astro dev 实例。
- `package.json` 的 `dev` 脚本改为 `astro dev --host localhost`。
- 当前只保留 `http://localhost:4321/`。

验证：

- `http://localhost:4321/zh/` 可访问。
- 关键中文页面响应均为 200。

### 3. 旧 sitemap / robots 冲突

问题：

- 根目录存在旧 `sitemap.xml` / `robots.txt`，域名和路由信息过期。

处理：

- 删除根目录旧 `sitemap.xml` / `robots.txt`。
- 使用 `src/pages/sitemap.xml.ts` 动态生成 sitemap。
- 保留 `public/robots.txt` 指向 `https://www.szttk.com.cn/sitemap.xml`。

验证：

- `http://localhost:4321/sitemap.xml` 返回 200。
- sitemap 中包含中文、英文产品详情、工艺详情、资源分类、资源文章、对比页和隐私页。

### 4. SEO / GEO 结构化数据不足

处理：

- `TailwindLayout.astro` 输出增强版 `Organization` Schema。
- `BaseLayout.astro` 同步增强旧英文布局的 `Organization` Schema。
- 首页 FAQ 扩展为 20 条，并输出 `FAQPage` Schema。
- 中文产品详情输出 `Product + BreadcrumbList`。
- 中文工艺详情输出 `Service + HowTo + BreadcrumbList`。
- 中文资源文章输出 `Article + BreadcrumbList`。
- 产品对比页、工艺对比页补 `Article` Schema。

验证：

- 浏览器检查 `/zh/`：存在 `Organization` 与 `FAQPage`。
- 浏览器检查 `/zh/products/compare/`：存在 `Organization`、`BreadcrumbList`、`ItemList`、`Article`。
- 浏览器检查 `/zh/processes/compare/`：存在 `Organization`、`BreadcrumbList`、`FAQPage`、`Article`。

### 5. CMS 快速上架产品不够像电商上架

问题：

- `快速上架产品` 字段不足，不能直接填写用途、兼容工艺、纱支、门幅、密度。
- 前台映射只处理功能文本，对用途和工艺文本支持不完整。

处理：

- `quick-product` schema 新增：
  - `usages`
  - `processes`
  - `yarn`
  - `width`
  - `density`
- 前台 `cms.ts` 增加中文/英文工艺名到 slug 的映射。
- 前台产品映射支持文本形式的用途和工艺。
- 更新 `TTK-CMS-使用说明.md`。

验证：

- 前台 `npm run build` 通过。
- 后台 `ttk-cms` 的 `npm run build` 通过。

### 6. CMS 接口已通但内容为空

问题：

- Strapi 公开接口已可访问，但产品、快速产品、工艺、文章、导航等集合最初均为 0 条。
- 这会让“后台发布内容是否能出现在前台”的验证不充分。

处理：

- 在 `ttk-cms/src/index.ts` 增加空库初始化种子。
- 首次空库启动会自动创建：
  - 4 个资源分类
  - 2 个快速上架产品
  - 1 个工艺
  - 2 篇资源文章
  - 1 条中文导航菜单
- 当前已改为默认不自动生成；仅当 `TTK_SEED_CMS=true` 时生成演示内容。

验证：

- `http://127.0.0.1:1337/api/quick-products?populate=*` 返回 2 条快速产品。
- `http://127.0.0.1:1337/api/articles?populate=*` 返回 2 篇文章。
- `http://localhost:4321/zh/products/elastic-waterproof-softshell/` 可显示 CMS 发布产品。
- `http://localhost:4321/zh/resources/company-news/website-content-center-upgrade/` 可显示 CMS 发布文章。
- CMS 运行且已有已发布数据时，`http://localhost:4321/sitemap.xml` 会包含 CMS 发布的产品、工艺和文章详情 URL。

### 7. 联系表单只是 UI 展示

问题：

- 中文新版联系页和英文联系页均有表单，但提交动作没有形成可用闭环。

处理：

- 中文联系页提交表单后会打开邮件客户端，并自动填充发送给 `ttk@szttk.com.cn` 的主题和正文。
- 英文联系页同样通过邮件客户端提交。

验证：

- 构建产物中存在 `mailto:ttk@szttk.com.cn` 提交脚本。
- `/zh/contact/` 与 `/en/contact/` 均存在表单、必填字段和提交按钮。

### 8. 文档中存在过期端口和敏感信息

问题：

- 多个说明文档还写旧开发端口。
- 结构说明文档中曾出现后台登录敏感信息。

处理：

- 文档端口统一为 `localhost:4321`。
- 移除文档中的后台登录敏感信息。
- 敏感信息扫描未再发现后台登录敏感信息和旧开发端口。

### 9. 工程临时文件未忽略

处理：

- `.gitignore` 新增：
  - `*.log`
  - `strapi-dev-test*.log`
  - `ttk-cms/.tmp/`
  - `ttk-cms/.cache/`
  - `ttk-cms/build/`

### 10. CMS 导航覆盖默认完整菜单

问题：

- 后台导航一旦存在数据，前台会直接使用 CMS 导航，导致代码兜底中的完整二级/三级入口可能被覆盖。
- 这会再次造成“首页导航没有完整下拉菜单”的体验问题，尤其是 CMS 导航内容少于前台默认导航时。

处理：

- `src/components/Navigation.astro` 增加导航合并逻辑。
- CMS 导航仍可管理文字、顺序和新增项。
- 如果 CMS 某个栏目没有填写完整子菜单，前台会保留默认完整子菜单，不再丢失产品系列对比、工艺对比和七大工艺入口。

验证：

- 浏览器 DOM 检查确认导航链接中存在：
  - `/zh/products/compare/`
  - `/zh/processes/compare/`
  - `/zh/processes/dry-coating/`
  - `/zh/processes/calendering/`

### 11. AI 引用入口继续补强

处理：

- 新增中文 AI 引用摘要页：`/zh/ai-summary/`。
- 新增英文 AI 引用摘要页：`/en/ai-summary/`，避免中文页 hreflang 指向不存在页面。
- 新增 `public/llms.txt`，汇总公司实体、产品系列、核心工艺、推荐引用页面和常见问题。
- 产品详情页补充产品问答和 `FAQPage` Schema。
- 工艺详情页补充工艺问答和 `FAQPage` Schema。
- 产品系列对比页补充选型决策表、选型步骤、`HowTo` 和 `FAQPage` Schema。
- 工艺对比页补充决策树、选型 FAQ、`HowTo` 和 `FAQPage` Schema。
- sitemap 补充 `/zh/ai-summary/` 和 `/en/ai-summary/`。

验证：

- `http://localhost:4321/zh/ai-summary/` 返回 200。
- `http://localhost:4321/en/ai-summary/` 返回 200。
- `http://localhost:4321/llms.txt` 返回 200。
- sitemap 在 CMS 未运行时使用本地兜底数据，当前全量 56 个 URL 抽检全部返回 200。
- sitemap 在 CMS 运行且存在初始化数据时会额外包含 CMS 发布内容 URL，数量会随后台已发布内容动态增加。

### 12. Strapi schema 编码隐患

问题：

- `navigation` 和 `quick-product` 两个 Strapi 内容类型 schema 文件带 UTF-8 BOM。
- Strapi 本身可以构建，但普通 JSON 工具直接用 UTF-8 读取时会失败，容易造成后续脚本、审计工具或迁移工具误判。

处理：

- 重写以下文件并移除 BOM，字段内容保持不变：
  - `ttk-cms/src/api/navigation/content-types/navigation/schema.json`
  - `ttk-cms/src/api/quick-product/content-types/quick-product/schema.json`

验证：

- 所有 `ttk-cms/src/api/*/content-types/*/schema.json` 均可用普通 UTF-8 `json.loads` 解析。
- 6 个 Strapi 内容类型 schema 均无 BOM。
- `cd ttk-cms && npm run build` 通过。

### 13. 内链、hreflang 与 JSON-LD 全量审计

验证：

- sitemap 当前在 CMS 未运行时共 56 个 URL，全部返回 200。
- sitemap 数量会随 Strapi CMS 已发布产品、工艺、文章和分类动态增加。
- 全站内部链接与 hreflang 目标共检查 68 个，坏链 0，错误 alternate 0。
- sitemap 页面中的 JSON-LD 全部可解析，解析错误 0。
- 全部 sitemap 页面均存在 `Organization` Schema。
- 当前结构化数据类型统计：
  - `Organization`: 56
  - `BreadcrumbList`: 22
  - `FAQPage`: 17
  - `HowTo`: 10
  - `Product`: 7
  - `Service`: 8
  - `Article`: 4
  - `ItemList`: 1
  - `AboutPage`: 1

### 15. 英文旧布局结构化数据扩展

问题：

- 英文站仍使用旧 `BaseLayout.astro`。
- 旧布局此前只输出固定 `Organization` Schema，不能接收页面级 `structuredData`。
- 新增英文 AI 摘要页需要输出 `FAQPage`，否则页面内容存在但结构化数据不完整。

处理：

- `src/layouts/BaseLayout.astro` 增加可选 `structuredData` prop。
- `path` 改为可选，默认使用 `Astro.url.pathname`，避免新页面漏传 `path` 时 canonical 与 hreflang 异常。
- 英文 AI 摘要页现在输出 `Organization + FAQPage`。

验证：

- `http://localhost:4321/en/ai-summary/` 返回 200。
- `http://localhost:4321/en/ai-summary/` JSON-LD 类型为 `Organization`、`FAQPage`。
- 全量 JSON-LD 审计解析错误 0，缺失 `Organization` 页面 0；统计数量会随 CMS 发布内容动态变化。

### 16. 项目源码 BOM 编码收口

问题：

- 后续全局扫描发现部分配置、文档、CSS 和 Strapi 源文件仍带 UTF-8 BOM。
- BOM 对浏览器通常无害，但会影响部分命令行工具、JSON/TS 脚本解析和自动化审计。

处理：

- 移除项目源码与说明文档中的 UTF-8 BOM。
- 覆盖范围包括：
  - `astro.config.mjs`
  - `stitch.config.js`
  - `css/style.css`
  - `TTK-*.md`
  - `strapi-chinese-terms.md`
  - `ttk-cms/src/api/navigation/**`
  - `ttk-cms/src/api/quick-product/**`

验证：

- 全项目源码/文档 BOM 扫描结果：`bom_files=0`。
- 前台 `npm run build` 通过。
- 后台 `cd ttk-cms && npm run build` 通过。

### 17. 遗留静态参考文件影响范围

检查：

- 根目录存在 `stitch-homepage.html`、`style3d-*.js`、`style3d-fabric-page.html`、`css/style.css`、`stitch-screens/` 等参考或第三方文件。
- 这些文件不是当前 Astro 前台的入口，不在 `src/` 页面、布局、组件、`astro.config.mjs`、`package.json` 中被引用。
- `stitch-homepage.html` 中仍有占位联系方式，但它是参考稿，不参与当前站点构建或运行。

结论：

- 当前线上/本地 Astro 页面不受这些遗留参考文件影响。
- 如果后续要整理仓库，可以把参考稿迁移到 `docs/` 或单独归档，但不属于当前运行阻塞项。

### 18. CMS 演示内容正式化

问题：

- 早期用于验证前后台联通的 CMS 演示内容带有 `CMS`、`测试`、`初始化` 等字样。
- 当 Strapi 在线时，这些内容会进入前台产品、工艺、资源中心和 sitemap，容易让官网显得像测试站。

处理：

- `ttk-cms/src/index.ts` 中的演示内容改为正式业务样例：
  - `高弹防水软壳面料`
  - `环保再生功能面料`
  - `干法涂层工艺方案`
  - `涂泰克官网内容中心完成升级`
  - `产品知识：功能面料上架资料应包含哪些信息`
- 演示内容 slug 改为正式短链接：
  - `/zh/products/elastic-waterproof-softshell/`
  - `/zh/products/recycled-functional-fabric/`
  - `/zh/processes/dry-coating-solution/`
  - `/zh/resources/company-news/website-content-center-upgrade/`
  - `/zh/resources/product-guides/functional-fabric-listing-guide/`
- 当前本地 Strapi SQLite 数据已同步为正式中文内容。

验证：

- 以上 5 个 CMS 发布路由均返回 200。
- 使用 Unicode 方式检查，页面包含正确中文标题。
- 前台页面未再出现早期联调/演示阶段的测试感文案。

### 14. CMS 初始化内容上线风险

问题：

- 之前 Strapi 空库启动时默认会生成示例产品、工艺、文章、分类和导航。
- 这对本地验证有帮助，但如果生产环境误用，可能把测试内容带入正式后台。

处理：

- `ttk-cms/src/index.ts` 改为只有 `TTK_SEED_CMS=true` 时才生成初始化内容。
- `ttk-cms/.env.example` 增加 `TTK_SEED_CMS=false`。
- `README.md`、`ttk-cms/README.md`、`TTK-CMS-使用说明.md` 均说明：正式上线不要开启该变量。

验证：

- 前台 `npm run build` 通过。
- 后台 `cd ttk-cms && npm run build` 通过。
- `git check-ignore` 确认真实 `.env`、日志、Strapi `.tmp` 和 `build` 目录不会提交。

## 最终验证命令

已执行并通过：

```bash
npm run build
cd ttk-cms && npm run build
python check_products.py
```

关键路由抽检：

```text
200 http://localhost:4321/zh/
200 http://localhost:4321/zh/products/
200 http://localhost:4321/zh/processes/
200 http://localhost:4321/zh/resources/
200 http://localhost:4321/zh/contact/
200 http://localhost:4321/zh/ai-summary/
200 http://localhost:4321/en/ai-summary/
200 http://localhost:4321/llms.txt
200 http://localhost:4321/sitemap.xml
200 http://127.0.0.1:1337/api/products?pagination[pageSize]=1
200 http://127.0.0.1:1337/api/quick-products?pagination[pageSize]=1
200 http://localhost:4321/zh/products/elastic-waterproof-softshell/
200 http://localhost:4321/zh/resources/company-news/website-content-center-upgrade/
全量 sitemap：CMS 未运行时 56 个 URL，0 个失败；CMS 运行且有已发布内容时会动态增加。
```

敏感/过期信息扫描：

```bash
rg -n "旧端口|后台登录敏感信息|乱码特征" .
```

结果：未发现真实敏感信息匹配项（排除 `node_modules`、`dist`、Strapi 临时目录和大型第三方文件）。

## 仍需后续人工确认

这些不是代码阻塞项，但上线前建议确认：

1. 证书列表真实性：ISO9001、ISO14001、OHSAS18001、Bluesign、OEKO-TEX STANDARD 100、RWS、GRS 是否都有有效证书和编号。
2. 公司成立年份：当前结构化数据使用 `2001`，建议以后按营业执照或品牌册最终确认。
3. 联系人公开范围：当前官网展示了多个部门手机号和邮箱，建议确认是否全部允许公开。
4. 英文站设计：英文站功能完整但视觉仍沿用旧 `BaseLayout`，中文站优先级更高；如要统一品牌风格，后续应继续重构英文页面。
5. 生产部署策略：当前为本地开发配置；上线时应设置正式 `CMS_API_URL`、域名、HTTPS、Strapi 数据库和备份策略。
