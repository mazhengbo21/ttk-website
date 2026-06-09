# TTK 网站页面结构图

## 📊 页面统计

`
总页面数: 21 个
├── 中文页面: 10 个
├── 英文页面: 10 个
└── 根页面: 1 个
`

## 🏠 首页结构

`
根首页 (index.astro)
└── 语言重定向
    ├── 中文首页 (zh/index.astro)
    │   ├── 公司介绍
    │   ├── 产品展示
    │   ├── 工艺展示
    │   └── 新闻动态
    │
    └── 英文首页 (en/index.astro)
        ├── 公司介绍
        ├── 产品展示
        ├── 工艺展示
        └── 新闻动态
`

## 📦 产品中心结构

`
产品中心
├── 中文产品列表 (zh/products/index.astro)
│   ├── 产品筛选
│   ├── 产品搜索
│   └── 分页显示
│
├── 英文产品列表 (en/products/index.astro)
│   ├── 产品筛选
│   ├── 产品搜索
│   └── 分页显示
│
├── 中文产品详情 (zh/products/[slug].astro)
│   ├── 产品信息
│   ├── 技术参数
│   ├── 配套工艺
│   └── 常见问题
│
└── 英文产品详情 (en/products/[slug].astro)
    ├── 产品信息
    ├── 技术参数
    ├── 配套工艺
    └── 常见问题
`

## ⚙️ 工艺中心结构

`
工艺中心
├── 中文工艺列表 (zh/processes/index.astro)
│   ├── 工艺分类
│   └── 工艺对比
│
├── 英文工艺列表 (en/processes/index.astro)
│   ├── 工艺分类
│   └── 工艺对比
│
├── 中文工艺详情 (zh/processes/[slug].astro)
│   ├── 工艺特点
│   ├── 适用面料
│   ├── 应用场景
│   └── 常见问题
│
└── 英文工艺详情 (en/processes/[slug].astro)
    ├── 工艺特点
    ├── 适用面料
    ├── 应用场景
    └── 常见问题
`

## 📚 资源中心结构

`
资源中心
├── 中文资源首页 (zh/resources/index.astro)
│   ├── 资源分类
│   └── 文章统计
│
├── 英文资源首页 (en/resources/index.astro)
│   ├── 资源分类
│   └── 文章统计
│
├── 中文资源分类 (zh/resources/[category].astro)
│   ├── 分类文章列表
│   └── 文章筛选
│
├── 英文资源分类 (en/resources/[category].astro)
│   ├── 分类文章列表
│   └── 文章筛选
│
├── 中文文章详情 (zh/resources/[category]/[slug].astro)
│   ├── 文章内容
│   ├── 文章图片
│   └── 标签展示
│
└── 英文文章详情 (en/resources/[category]/[slug].astro)
    ├── 文章内容
    ├── 文章图片
    └── 标签展示
`

## 🏢 关于我们结构

`
关于我们
├── 中文关于我们 (zh/about/index.astro)
│   ├── 公司简介
│   ├── 发展历程
│   ├── 企业荣誉
│   └── 企业文化
│
└── 英文关于我们 (en/about/index.astro)
    ├── 公司简介
    ├── 发展历程
    ├── 企业荣誉
    └── 企业文化
`

## 📞 联系我们结构

`
联系我们
├── 中文联系我们 (zh/contact/index.astro)
│   ├── 联系方式
│   ├── 公司地址
│   ├── 联系电话
│   └── 在线咨询表单
│
└── 英文联系我们 (en/contact/index.astro)
    ├── 联系方式
    ├── 公司地址
    ├── 联系电话
    └── 在线咨询表单
`

## 🔗 导航结构

`
首页
├── 产品中心
│   ├── 产品列表
│   └── 产品详情
├── 工艺中心
│   ├── 工艺列表
│   └── 工艺详情
├── 资源中心
│   ├── 资源分类
│   └── 文章详情
├── 关于我们
└── 联系我们
`

## 📱 页面访问地址

### 中文页面
| 页面 | 地址 |
|------|------|
| 首页 | http://localhost:4321/zh/ |
| 产品列表 | http://localhost:4321/zh/products/ |
| 产品详情 | http://localhost:4321/zh/products/{slug}/ |
| 工艺列表 | http://localhost:4321/zh/processes/ |
| 工艺详情 | http://localhost:4321/zh/processes/{slug}/ |
| 资源首页 | http://localhost:4321/zh/resources/ |
| 资源分类 | http://localhost:4321/zh/resources/{category}/ |
| 文章详情 | http://localhost:4321/zh/resources/{category}/{slug}/ |
| 关于我们 | http://localhost:4321/zh/about/ |
| 联系我们 | http://localhost:4321/zh/contact/ |

### 英文页面
| 页面 | 地址 |
|------|------|
| 首页 | http://localhost:4321/en/ |
| 产品列表 | http://localhost:4321/en/products/ |
| 产品详情 | http://localhost:4321/en/products/{slug}/ |
| 工艺列表 | http://localhost:4321/en/processes/ |
| 工艺详情 | http://localhost:4321/en/processes/{slug}/ |
| 资源首页 | http://localhost:4321/en/resources/ |
| 资源分类 | http://localhost:4321/en/resources/{category}/ |
| 文章详情 | http://localhost:4321/en/resources/{category}/{slug}/ |
| 关于我们 | http://localhost:4321/en/about/ |
| 联系我们 | http://localhost:4321/en/contact/ |

## 📋 页面功能对照表

| 页面类型 | 中文 | 英文 | 功能 |
|---------|------|------|------|
| 首页 | ✅ | ✅ | 公司介绍、产品展示、工艺展示 |
| 产品列表 | ✅ | ✅ | 产品筛选、搜索、分页 |
| 产品详情 | ✅ | ✅ | 产品信息、技术参数、配套工艺 |
| 工艺列表 | ✅ | ✅ | 工艺分类、对比 |
| 工艺详情 | ✅ | ✅ | 工艺特点、适用面料、应用场景 |
| 资源首页 | ✅ | ✅ | 资源分类、文章统计 |
| 资源分类 | ✅ | ✅ | 分类文章列表、筛选 |
| 文章详情 | ✅ | ✅ | 文章内容、图片、标签 |
| 关于我们 | ✅ | ✅ | 公司简介、发展历程、荣誉 |
| 联系我们 | ✅ | ✅ | 联系方式、在线咨询表单 |


