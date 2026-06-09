# TTK 涂泰克网站结构图

## 🏗️ 项目架构

`
E:\Documents\TTK\
├── 🌐 前端 (Astro)
│   ├── src/
│   │   ├── components/     # 组件
│   │   ├── data/          # 数据
│   │   ├── layouts/       # 布局
│   │   ├── lib/           # 库文件
│   │   ├── pages/         # 页面
│   │   └── styles/        # 样式
│   └── astro.config.mjs   # 配置
│
├── 🗄️ 后台 (Strapi)
│   ├── ttk-cms/
│   │   ├── src/api/       # 内容类型
│   │   ├── src/admin/     # 管理后台
│   │   ├── config/        # 配置
│   │   └── .tmp/data.db   # 数据库
│   └── package.json
│
└── 📦 依赖
    └── node_modules/
`

## 🌐 访问地址

### 前端网站
| 页面 | 地址 |
|------|------|
| 中文首页 | http://localhost:4321/zh/ |
| 英文首页 | http://localhost:4321/en/ |
| 产品中心 | http://localhost:4321/zh/products/ |
| 工艺中心 | http://localhost:4321/zh/processes/ |
| 资源中心 | http://localhost:4321/zh/resources/ |
| 关于我们 | http://localhost:4321/zh/about/ |
| 联系我们 | http://localhost:4321/zh/contact/ |

### Strapi 后台
| 功能 | 地址 |
|------|------|
| 管理后台 | http://localhost:1337/admin |

## 📊 内容类型

### 1. 文章管理
`
Article
├── slug          # 文章标识
├── category      # 分类
├── date          # 发布日期
├── titleZh/En    # 标题（中/英）
├── summaryZh/En  # 摘要（中/英）
├── bodyZh/En     # 正文（中/英）
└── tagsZh/En     # 标签（中/英）
`

### 2. 产品管理
`
Product
├── slug          # 产品标识
├── series        # 产品系列
├── nameZh/En     # 产品名称（中/英）
├── code          # 产品编号
├── composition   # 成分
├── weight        # 克重
├── yarn          # 纱支
├── width         # 门幅
├── density       # 密度
├── functions     # 功能
├── usages        # 用途
├── processes     # 配套工艺
├── image         # 产品图片
└── summaryZh/En  # 摘要（中/英）
`

### 3. 简化产品
`
Quick Product
├── name          # 产品名称
├── code          # 产品编号
├── series        # 产品系列
├── composition   # 成分
├── weight        # 克重
├── functions     # 功能
├── summary       # 摘要
└── image         # 产品图片
`

### 4. 工艺管理
`
Process
├── slug          # 工艺标识
├── zh/En         # 工艺名称（中/英）
├── summaryZh/En  # 摘要（中/英）
├── heroImage     # 主图
└── applicationsZh/En  # 应用场景（中/英）
`

### 5. 导航管理
`
Navigation
├── locale        # 语言
└── items         # 导航项（JSON）
`

### 6. 资源分类
`
Resource Category
├── slug          # 分类标识
└── zh/En         # 分类名称（中/英）
`

## 🔧 技术栈

### 前端技术
- **框架**: Astro 4.16.19
- **运行模式**: SSR（服务端渲染）
- **适配器**: @astrojs/node
- **样式**: CSS 变量 + 响应式设计
- **语言**: TypeScript

### 后端技术
- **CMS**: Strapi 5.47.0
- **数据库**: SQLite
- **认证**: JWT
- **国际化**: 支持中英文

## 📱 功能模块

### 1. 首页
- 公司介绍
- 产品展示
- 工艺展示
- 新闻动态

### 2. 产品中心
- 产品列表
- 产品筛选
- 产品详情
- 产品搜索

### 3. 工艺中心
- 工艺列表
- 工艺详情
- 工艺对比
- 工艺应用

### 4. 资源中心
- 公司新闻
- 行业资讯
- 工艺知识
- 产品指南

### 5. 关于我们
- 公司简介
- 发展历程
- 企业荣誉
- 联系方式

### 6. 联系我们
- 联系方式
- 在线咨询
- 地图定位
- 反馈表单

## 📊 数据流程

`
用户访问 → Astro 前端 → CMS API → Strapi 后台 → 数据库
    ↓
页面渲染 ← 数据处理 ← 数据获取 ← 数据查询 ← 数据存储
`

## 🎯 使用流程

### 创建产品
1. 登录 Strapi 后台
2. 选择 "Quick Product" 类型
3. 点击 "Create new entry"
4. 填写产品信息
5. 保存并发布

### 发布文章
1. 登录 Strapi 后台
2. 选择 "Article" 类型
3. 点击 "Create new entry"
4. 填写文章信息
5. 保存并发布

### 管理导航
1. 登录 Strapi 后台
2. 选择 "Navigation" 类型
3. 点击 "Create new entry"
4. 配置导航菜单
5. 保存并发布

## 🔍 故障排除

### 1. 前端无法访问
- 检查 Astro 服务是否运行
- 检查端口 4322 是否被占用
- 重启 Astro 服务

### 2. 后台无法访问
- 检查 Strapi 服务是否运行
- 检查端口 1337 是否被占用
- 重启 Strapi 服务

### 3. 数据不显示
- 检查 CMS API 是否正常
- 检查数据库连接
- 清除浏览器缓存

### 4. 界面显示英文
- 清除浏览器缓存
- 重新登录后台
- 在用户设置中选择中文


