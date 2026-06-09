# TTK 网站页面结构

## 📊 页面统计

- **总页面数**: 21 个
- **中文页面**: 10 个
- **英文页面**: 10 个
- **根页面**: 1 个

---

## 🏠 首页

### 1. 根首页
- **文件**: src/pages/index.astro
- **功能**: 语言重定向，自动跳转到中文首页

### 2. 中文首页
- **文件**: src/pages/zh/index.astro
- **URL**: http://localhost:4321/zh/
- **功能**:
  - 公司介绍
  - 产品展示
  - 工艺展示
  - 新闻动态
  - 联系方式

### 3. 英文首页
- **文件**: src/pages/en/index.astro
- **URL**: http://localhost:4321/en/
- **功能**:
  - 公司介绍
  - 产品展示
  - 工艺展示
  - 新闻动态
  - 联系方式

---

## 📦 产品中心

### 4. 中文产品列表
- **文件**: src/pages/zh/products/index.astro
- **URL**: http://localhost:4321/zh/products/
- **功能**:
  - 产品列表展示
  - 产品筛选（系列、成分、功能等）
  - 产品搜索
  - 分页显示

### 5. 英文产品列表
- **文件**: src/pages/en/products/index.astro
- **URL**: http://localhost:4321/en/products/
- **功能**:
  - 产品列表展示
  - 产品筛选（系列、成分、功能等）
  - 产品搜索
  - 分页显示

### 6. 中文产品详情
- **文件**: src/pages/zh/products/[slug].astro
- **URL**: http://localhost:4321/zh/products/{产品标识}/
- **功能**:
  - 产品详细信息
  - 产品图片展示
  - 技术参数
  - 配套工艺
  - 常见问题

### 7. 英文产品详情
- **文件**: src/pages/en/products/[slug].astro
- **URL**: http://localhost:4321/en/products/{产品标识}/
- **功能**:
  - 产品详细信息
  - 产品图片展示
  - 技术参数
  - 配套工艺
  - 常见问题

---

## ⚙️ 工艺中心

### 8. 中文工艺列表
- **文件**: src/pages/zh/processes/index.astro
- **URL**: http://localhost:4321/zh/processes/
- **功能**:
  - 工艺列表展示
  - 工艺分类
  - 工艺对比

### 9. 英文工艺列表
- **文件**: src/pages/en/processes/index.astro
- **URL**: http://localhost:4321/en/processes/
- **功能**:
  - 工艺列表展示
  - 工艺分类
  - 工艺对比

### 10. 中文工艺详情
- **文件**: src/pages/zh/processes/[slug].astro
- **URL**: http://localhost:4321/zh/processes/{工艺标识}/
- **功能**:
  - 工艺详细信息
  - 工艺特点
  - 适用面料
  - 应用场景
  - 常见问题

### 11. 英文工艺详情
- **文件**: src/pages/en/processes/[slug].astro
- **URL**: http://localhost:4321/en/processes/{工艺标识}/
- **功能**:
  - 工艺详细信息
  - 工艺特点
  - 适用面料
  - 应用场景
  - 常见问题

---

## 📚 资源中心

### 12. 中文资源首页
- **文件**: src/pages/zh/resources/index.astro
- **URL**: http://localhost:4321/zh/resources/
- **功能**:
  - 资源分类展示
  - 文章数量统计
  - 分类导航

### 13. 英文资源首页
- **文件**: src/pages/en/resources/index.astro
- **URL**: http://localhost:4321/en/resources/
- **功能**:
  - 资源分类展示
  - 文章数量统计
  - 分类导航

### 14. 中文资源分类
- **文件**: src/pages/zh/resources/[category].astro
- **URL**: http://localhost:4321/zh/resources/{分类标识}/
- **功能**:
  - 分类文章列表
  - 文章筛选
  - 分页显示

### 15. 英文资源分类
- **文件**: src/pages/en/resources/[category].astro
- **URL**: http://localhost:4321/en/resources/{分类标识}/
- **功能**:
  - 分类文章列表
  - 文章筛选
  - 分页显示

### 16. 中文文章详情
- **文件**: src/pages/zh/resources/[category]/[slug].astro
- **URL**: http://localhost:4321/zh/resources/{分类标识}/{文章标识}/
- **功能**:
  - 文章详细内容
  - 文章图片
  - 标签展示
  - 相关文章

### 17. 英文文章详情
- **文件**: src/pages/en/resources/[category]/[slug].astro
- **URL**: http://localhost:4321/en/resources/{分类标识}/{文章标识}/
- **功能**:
  - 文章详细内容
  - 文章图片
  - 标签展示
  - 相关文章

---

## 🏢 关于我们

### 18. 中文关于我们
- **文件**: src/pages/zh/about/index.astro
- **URL**: http://localhost:4321/zh/about/
- **功能**:
  - 公司简介
  - 发展历程
  - 企业荣誉
  - 团队介绍
  - 企业文化

### 19. 英文关于我们
- **文件**: src/pages/en/about/index.astro
- **URL**: http://localhost:4321/en/about/
- **功能**:
  - 公司简介
  - 发展历程
  - 企业荣誉
  - 团队介绍
  - 企业文化

---

## 📞 联系我们

### 20. 中文联系我们
- **文件**: src/pages/zh/contact/index.astro
- **URL**: http://localhost:4321/zh/contact/
- **功能**:
  - 联系方式
  - 公司地址
  - 联系电话
  - 电子邮箱
  - 在线咨询表单

### 21. 英文联系我们
- **文件**: src/pages/en/contact/index.astro
- **URL**: http://localhost:4321/en/contact/
- **功能**:
  - 联系方式
  - 公司地址
  - 联系电话
  - 电子邮箱
  - 在线咨询表单

---

## 📋 页面功能对照表

| 页面类型 | 中文页面 | 英文页面 | 功能描述 |
|---------|---------|---------|---------|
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

---

## 🔗 页面导航结构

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

---

## 📱 响应式设计

所有页面都支持响应式设计，适配：
- 桌面电脑 (1200px+)
- 平板电脑 (768px - 1199px)
- 手机 (767px 以下)

---

## 🌐 URL 规则

### 中文页面
- 首页: /zh/
- 产品: /zh/products/
- 工艺: /zh/processes/
- 资源: /zh/resources/
- 关于: /zh/about/
- 联系: /zh/contact/

### 英文页面
- 首页: /en/
- 产品: /en/products/
- 工艺: /en/processes/
- 资源: /en/resources/
- 关于: /en/about/
- 联系: /en/contact/

### 动态页面
- 产品详情: /zh/products/{slug}/
- 工艺详情: /zh/processes/{slug}/
- 资源分类: /zh/resources/{category}/
- 文章详情: /zh/resources/{category}/{slug}/


