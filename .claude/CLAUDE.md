# TTK 涂泰克官网 — Claude Code 项目配置

## 技术栈
- **框架**: Astro 4.16 (SSR模式, @astrojs/node adapter, standalone)
- **CSS**: Tailwind CSS 4, CSS变量主题系统
- **CMS**: Strapi 5 (MySQL, Docker), API通过Apache反向代理
- **测试**: Vitest 2.1, 162个测试用例, 3层架构
- **部署**: 阿里云 (47.109.62.132), Apache httpd, PM2

## 设计系统
设计 token 见 `.claude/design-tokens.json`。

### 主题色
| Token | 值 | 用途 |
|-------|-----|------|
| `--color-brand-primary` | `#001f61` | 主色调，头部背景、CTA按钮 |
| `--color-brand-accent` | `#a2d40a` | 强调色，点缀、hover状态 |
| `--color-bg-subtle` | `#f5f7fb` | 浅色背景区 |
| `--color-on-surface-secondary` | `#5a6874` | 正文、说明文字 |
| `--color-border` | `#e2e8f0` | 卡片、表格边框 |

### 设计规范
- 页面最大宽度: 1280px
- 标题: Inter 字体，行高 1.1 (h1) / 1.2 (h2-h3)
- 滚动动画: `.reveal` + `.visible`，0.7s cubic-bezier
- 按钮: 13-14px，圆角 4px，悬停上移 1px
- 卡片: 8px 圆角，悬停阴影加深

## 项目结构
```
src/
├── components/      # .astro 组件
│   ├── HomeHeroCarousel.astro  # 首页轮播
│   ├── Navigation.astro        # 导航菜单
│   ├── Footer.astro            # 页脚
│   ├── AboutContent.astro      # 关于我们
│   ├── ContactContent.astro    # 联系表单(含Strapi POST)
│   └── ...
├── layouts/         # 页面布局
│   ├── TailwindLayout.astro    # 新布局(含Schema.org, OG)
│   └── BaseLayout.astro       # 旧布局
├── lib/             # 业务逻辑
│   ├── cms.ts       # CMS集成核心(740行, 17个导出函数)
│   ├── zh-page-data.ts / en-page-data.ts  # 页面数据映射
│   └── __tests__/   # 3个测试文件(162用例)
├── data/            # 静态数据
│   ├── products.ts  # 产品数据(本地备份)
│   ├── processes.ts # 工艺数据(含extraProcessDetails)
│   ├── resources.ts # 资源/文章
│   ├── ttk.ts       # 企业基础数据
│   └── site.ts      # 站点导航
├── pages/           # 路由页面
│   ├── zh/          # 中文站
│   └── en/          # 英文站
└── styles/          # 样式
    └── tailwind.css # 全局样式+组件库
```

## 数据流
本地静态数据(备份) ← mergeBySlug → Strapi CMS API (主数据源)
- CMS不可用时自动回退到本地数据
- CSS类名带 `ttk-` 前缀的为自定义组件样式
- 测试: `/test` 运行全部162个测试
- 部署: `/deploy` 构建+上传+重启
