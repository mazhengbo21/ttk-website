# 工作留痕协议

## 核心规则

### 规则 1：每次回滚前先 git commit
```bash
git add -A
git commit -m "backup: <描述当前状态> [skip ci]"
```
- 任何 `git checkout --`、`git reset --hard`、`git restore` 之前，必须 commit
- commit message 以 `backup:` 开头，加 `[skip ci]` 避免触发部署
- 即使改动未完成也 commit（反正可以 amend 或后续再改）

### 规则 2：每个会话开始时创建归档备份
```bash
git tag "backup-$(date +%Y%m%d-%H%M)"
```
- 跨天工作时，每天第一条指令创建 tag 基线

### 规则 3：每个会话结束时更新 WORK_LOG.md
- 在下方「工作日志」区追加本次修改摘要
- 记录：修改的文件、关键决策、遗留问题
- 格式见模板

### 规则 4：每次 `Write` 工具调用后记录
- 修改了哪个文件
- 改了什么（一句话）
- 这样即使 git 历史丢失，也能从日志恢复

### 规则 5：涉及大量改动的操作分步提交
- 超过 3 个文件的修改，每完成一个模块 commit 一次
- 例如：`backup: navigation liquid glass [skip ci]`
- 避免一次性修改 10+ 文件后无法回退

### 规则 6：所有问答交流使用中文
- 与用户之间的所有问答、解释、讨论，一律用中文回复
- 代码、变量名、终端命令等保持英文不变
- 仅当用户主动使用英文提问时，才跟随使用英文

---

## 恢复流程

如果误操作导致工作丢失：

### 从 git 恢复：
```bash
git log --oneline -20           # 找最近的 backup commit
git reset --hard <commit-hash>  # 恢复到那个 commit
```

### 从 WORK_LOG.md 重建：
1. 查看「工作日志」中最后一次完整记录的改动
2. 按日志描述逐条恢复

### 从数据库恢复（仅限对话记录）：
- opencode.db: `C:\Users\mazhe\.local\share\opencode\opencode.db`
- mimocode.db: `C:\Users\mazhe\.local\share\mimocode\mimocode.db`

---

## 工作日志

### 2026-06-13 / 2026-06-14 — HomePage 卡片化改造（已丢失）
> **原因**：`git checkout -- src/components/Navigation.astro src/components/HomePage.astro` 回滚了未 commit 的全部改动
> **教训**：之前没有 WORK_LOG 协议，且修改前未 commit

**涉及文件：**
- `src/components/HomePage.astro` — 全部卡片化 + 滚动区域 + 间距 + 背景统一
- `src/components/Navigation.astro` — 液态玻璃效果（已从对话重建）
- `src/components/Footer.astro` — CTA 合并（已重建）
- `public/brand/clients/*` — 15 个品牌 logo（已从 git 恢复）
- `public/brand/cert/*` — 15 个认证 SVG（已从 git 恢复）
- `public/brand/partners/*` — 6 个合作伙伴 logo（已从 git 恢复）

**重建状态：**
- Navigation.astro — ✅ 已从对话记录重建液态玻璃
- Footer.astro — ✅ CTA 合并已完成
- HomePage.astro — ❌ 全部改动丢失，需重新实现（见下方清单）

**丢失的具体改动清单：**
1. About 区 → 卡片形式（左文字+右图片，灰色 bg，圆角 20px）
2. 为什么选择涂泰克 → 水平滚动卡片 h-[400px] w-[280px]
3. 国际合作伙伴 → 6 品牌独立卡片 + 水平滚动
4. 服务的客户品牌 → 15 品牌独立卡片 + 水平滚动
5. 资质认证 → 15 认证项卡片 + 水平滚动
6. 发展历程 → 8 卡片 + 第一张 2001 图片
7. FAQ → CMS 驱动 + 水平滚动卡片
8. 所有区域背景统一 bg-[#f5f5f7]，卡片 bg-white
9. 间距统一 py-8 md:py-12
10. CTA 已合并到 Footer
11. 滚动按钮（绿色毛玻璃 + 蓝色 hover + 边缘隐藏）
12. 全屏 Apple 宽度布局
13. 首张卡片偏移与标题对齐（calc viewport offset）
14. 段落标题改为 Apple 同排模式：h2 + span\[灰色] 同一行
15. 所有 scroll 卡片尺寸改为 card-17 比例 240×300（卡片居中）
16. Playwright 安装用于准确的页面渲染数据采集
### 2026-06-14 — 全部 scroll section 采用苹果 Store 层级结构
- **最终偏移值**: `calc(100vw / 16)` (1440px 下 = 90px)
- **卡片尺寸**: 所有 scroll card 统一 400×500 (Apple card-40 比例)
- **Apple 结构改造**:
  - `rf-cards-scroller > rf-cards-scroller-crop > rf-cards-scroller-content(overflow-x:scroll, scroll-snap-type:x mandatory) > rf-cards-scroller-platter(inline-flex) > div[role=listitem] > rf-cards-scroller-itemview(transform:translateX) > article.card-item`
  - `rs-cards-shelf-header` 代替原有 heading 容器
- **阴影修复**: `overflow-y: auto` 裁切阴影 → scroll 容器加 `padding-bottom: 16px`
- **Snap 方案**: 外层 div(位置 0) 作为 snap target，内部卡片用 transform 偏移，解决 Chromium 自动 scrollLeft 问题

### 2026-06-14 — Apple Store 间距 + 字体 + 标题格式全线对齐
- **section 间距修正**: 取消 `py-16 md:py-20` → scroll section 用 `pt-0 pb-[30px]`、非 scroll 用 `pt-0 pb-[46px]`
  - scroll container `padding-bottom: 16px`(阴影修复) + platter `padding-bottom: 40px` = 总间距 86px，与 Apple 一致
  - sections 间 gap=0，紧密堆叠
- **字体切换**: `--font-family-display/body` 从 `Inter, ...` 改为 Apple 原生字体栈 `SF Pro SC, SF Pro Display, SF Pro Icons, PingFang SC, Helvetica Neue, Helvetica, Arial, sans-serif`
- **标题格式统一**: 全部 scroll section 采用三行结构：绿色英文 (`#a2d40a`) 大写 → 蓝色中文主标题 (`#001f61`) + 逗号 → 灰色副标题 (`#6e6e73`) + 句号
- **副标题补全**: Clients/Milestones/Why TTK/FAQ 基于本地知识库生成了对应中英文副标题
- **字号统一**: 全部 section h2 使用 `text-2xl lg:text-[28px]`（响应式 24→28px）
- **修复 bug**: milestones 节点被误写成"合作伙伴/Partners"，恢复为"发展历程/Milestones"
- git commit: `b69f64c`

### 2026-06-14 — 建立工作留痕协议
- 创建本文件 `WORK_LOG.md`
- git commit `436edd0`: backup: current state before HomePage.astro restoration from conversation records
- 当前基线：液态玻璃导航 ✅ + CTA Footer ✅ + 原始 HomePage.astro

### 2026-06-15 — 为什么选择涂泰克区域重建
- **卡片图标**: 从 `public/brand/icons/` 使用 SVG 图标（icon-workshop、icon-equipment、icon-lab、icon-team）
- **卡片布局**: 改为与 partners/clients 相同格式：上方文字（中文标题 + 英文标题 + 描述）+ 下方图标
- **卡片尺寸**: 400×500（与其他 scroll section 一致）
- **描述内容**: 还原为原始 4 段描述文字
- **RWS SVG**: viewBox 调整为 `250 60 320 340`，增加顶部 20px 留白修复裁切
- git commit: `pending`
