
# TTK 涂泰克网站结构

## 📁 项目根目录
E:\Documents\TTK\

├── 📄 astro.config.mjs          # Astro 配置文件
├── 📄 package.json              # 项目依赖配置
├── 📄 .env                      # 环境变量配置
├── 📄 README.md                 # 项目说明文档
│
├── 📁 src/                      # 源代码目录
│   ├── 📁 components/           # 组件目录
│   │   ├── 📄 Navigation.astro  # 中文新版导航组件（支持多级菜单与 CMS 导航）
│   │   ├── 📄 Footer.astro      # 中文新版页脚组件
│   │   ├── 📄 ContactContent.astro # 联系我们内容组件
│   │   ├── 📄 AboutContent.astro # 关于我们内容组件
│   │   ├── 📄 ProductCenter.astro # 产品中心组件
│   │   ├── 📄 ProcessCenter.astro # 工艺中心组件
│   │   ├── 📄 InnerPage.astro   # 内部页面组件
│   │   └── 📄 ...               # 其他组件
│   │
│   ├── 📁 data/                 # 数据目录
│   │   ├── 📄 site.ts           # 站点配置数据
│   │   ├── 📄 products.ts       # 产品数据
│   │   ├── 📄 processes.ts      # 工艺数据
│   │   └── 📄 resources.ts      # 资源数据
│   │
│   ├── 📁 layouts/              # 布局目录
│   │   ├── 📄 BaseLayout.astro      # 英文/旧页面基础布局
│   │   └── 📄 TailwindLayout.astro  # 中文新版页面布局
│   │
│   ├── 📁 lib/                  # 库文件目录
│   │   └── 📄 cms.ts            # CMS 集成库
│   │
│   ├── 📁 pages/                # 页面目录
│   │   ├── 📁 zh/               # 中文页面
│   │   │   ├── 📄 index.astro   # 首页
│   │   │   ├── 📁 products/     # 产品页面
│   │   │   ├── 📁 processes/    # 工艺页面
│   │   │   ├── 📁 resources/    # 资源页面
│   │   │   ├── 📁 about/        # 关于我们页面
│   │   │   └── 📁 contact/      # 联系我们页面
│   │   │
│   │   └── 📁 en/               # 英文页面
│   │       ├── 📄 index.astro   # 首页
│   │       ├── 📁 products/     # 产品页面
│   │       ├── 📁 processes/    # 工艺页面
│   │       ├── 📁 resources/    # 资源页面
│   │       ├── 📁 about/        # 关于我们页面
│   │       └── 📁 contact/      # 联系我们页面
│   │
│   └── 📁 styles/               # 样式目录
│       ├── 📄 global.css        # 英文/旧页面样式
│       └── 📄 tailwind.css      # 中文新版 Tailwind 样式
│
├── 📁 ttk-cms/                  # Strapi CMS 目录
│   ├── 📁 src/                  # 源代码目录
│   │   ├── 📁 api/              # API 目录
│   │   │   ├── 📁 article/      # 文章内容类型
│   │   │   ├── 📁 product/      # 产品内容类型
│   │   │   ├── 📁 quick-product/ # 简化产品内容类型
│   │   │   ├── 📁 process/      # 工艺内容类型
│   │   │   ├── 📁 navigation/   # 导航内容类型
│   │   │   └── 📁 resource-category/ # 资源分类内容类型
│   │   │
│   │   ├── 📁 admin/            # 管理后台配置
│   │   │   └── 📄 app.tsx       # 管理后台主配置
│   │   │
│   │   └── 📁 plugins/          # 插件目录
│   │
│   ├── 📁 config/               # 配置目录
│   │   ├── 📄 database.ts       # 数据库配置
│   │   ├── 📄 admin.ts          # 管理后台配置
│   │   └── 📄 middlewares.js    # 中间件配置
│   │
│   ├── 📁 public/               # 公共资源目录
│   ├── 📁 dist/                 # 编译输出目录
│   └── 📄 package.json          # 依赖配置
│
└── 📁 node_modules/             # 依赖包目录

## 🌐 访问地址

### 前端网站
- **中文首页**: http://localhost:4321/zh/
- **英文首页**: http://localhost:4321/en/
- **产品中心**: http://localhost:4321/zh/products/
- **工艺中心**: http://localhost:4321/zh/processes/
- **资源中心**: http://localhost:4321/zh/resources/
- **关于我们**: http://localhost:4321/zh/about/
- **联系我们**: http://localhost:4321/zh/contact/

### Strapi 后台
- **管理后台**: http://localhost:1337/admin

## 📝 内容类型

### 1. Article（文章）
- slug: 文章标识
- category: 分类
- date: 发布日期
- titleZh/TitleEn: 标题
- summaryZh/SummaryEn: 摘要
- bodyZh/BodyEn: 正文
- tagsZh/TagsEn: 标签

### 2. Product（产品）
- slug: 产品标识
- series: 产品系列
- nameZh/NameEn: 产品名称
- code: 产品编号
- composition: 成分
- weight: 克重
- yarn: 纱支
- width: 门幅
- density: 密度
- functions: 功能
- usages: 用途
- processes: 配套工艺
- image: 产品图片
- summaryZh/SummaryEn: 摘要

### 3. Quick Product（简化产品）
- name: 产品名称
- code: 产品编号
- series: 产品系列
- composition: 成分
- weight: 克重
- functions: 功能
- summary: 摘要
- image: 产品图片

### 4. Process（工艺）
- slug: 工艺标识
- zh/En: 工艺名称
- summaryZh/SummaryEn: 摘要
- heroImage: 主图
- applicationsZh/ApplicationsEn: 应用场景

### 5. Navigation（导航）
- locale: 语言
- items: 导航项（JSON）

### 6. Resource Category（资源分类）
- slug: 分类标识
- zh/En: 分类名称

## 🔧 技术栈

### 前端
- **框架**: Astro 4.16.19
- **运行模式**: SSR（服务端渲染）
- **适配器**: @astrojs/node
- **样式**: CSS 变量 + 响应式设计

### 后端
- **CMS**: Strapi 5.47.0
- **数据库**: SQLite
- **认证**: JWT
- **国际化**: 支持中英文

## 📊 数据流程

1. **内容发布**: 在 Strapi 后台发布内容
2. **API 获取**: 前端通过 CMS API 获取数据
3. **页面渲染**: Astro 渲染页面并返回给用户
4. **缓存机制**: CMS 库文件提供缓存机制

## 🎯 功能状态

### ✅ 已完成
- 前端网站搭建完成
- CMS 对接成功
- 内容类型创建完成
- 中英文双语支持
- 响应式设计

### ⚠️ 待优化
- Strapi 后台完全中文化
- 导航管理 API 对接
- 产品创建流程简化

## 📱 使用说明

### 创建产品
1. 访问 http://localhost:1337/admin
2. 登录账号
3. 点击 "Content Manager"
4. 选择 "Quick Product" 类型
5. 点击 "+ Create new entry"
6. 填写产品信息
7. 点击 "Save" 然后 "Publish"

### 发布文章
1. 在 "Content Manager" 中选择 "Article" 类型
2. 点击 "+ Create new entry"
3. 填写文章信息
4. 点击 "Save" 然后 "Publish"

### 管理导航
1. 在 "Content Manager" 中选择 "Navigation" 类型
2. 点击 "+ Create new entry"
3. 填写导航配置
4. 点击 "Save" 然后 "Publish"


