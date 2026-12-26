# 设计标注 · 麦穗房 2026 秋分节气礼盒预售落地页

> 本文件与 `measurements.json`、`desktop-1440-light.png`、`mobile-390-light.png` 以及 `states/*.png` 共同构成设计交付物。
> 所有尺寸来自 `reference/` 在当前 Chrome（DPR=1）下 `getBoundingClientRect()` / `getComputedStyle()` 实测（2026-12-26，macOS 26 / Apple M1）。误差容忍 ±2px。

## 1. 画板与栅格

| 项 | 桌面 | 移动 |
|---|---|---|
| 画板 | 1440 × 2520 | 390 × 1702（抽屉态截图视口 390×844） |
| 内容容器 | 960 居中（x=240..1200，左右留白 240） | 100%，左右留白 20，内容宽 350 |
| 断点 | ≥ 960px 桌面 | < 960px 移动（最小支持 320px） |
| 背景节奏 | 公告条墨色 `ink` → 页面 `bg` → 三档 `surface_alt` → 风物 `bg` → 时间线 `surface_alt` → 口碑 `bg` → FAQ `bg` → 预订 `surface` → 页脚条 `footer_bg` | 同色序 |

### 桌面 9 段高度（合计 2520）

| 段 | key | y | h |
|---|---|---|---|
| 公告条 | announce | 0 | 40 |
| 顶栏导航 | nav | 40 | 76 |
| 主视觉 | hero | 116 | 480 |
| 礼盒三档 | tiers | 596 | 560 |
| 内含风物 | contents | 1156 | 340 |
| 节气时间线 | timeline | 1496 | 220 |
| 口碑评价 | reviews | 1716 | 240 |
| 常见问题 | faq | 1956 | 300（6 项全收起） |
| 预订与页脚 | reserve | 2256 | 264 |

### 移动 9 段高度（默认态合计 1702）

| 段 | y | h |
|---|---|---|
| 公告条 | 0 | 44 |
| 顶栏导航 | 44 | 60 |
| 主视觉 | 104 | 300 |
| 礼盒三档 | 404 | 360 |
| 内含风物 | 764 | 200 |
| 节气时间线 | 964 | 150 |
| 口碑评价 | 1114 | 120 |
| 常见问题 | 1234 | 190.7（6 行 ×22 收起） |
| 预订与页脚 | 1424.7 | 277（含 36 页脚条） |

## 2. 设计令牌（`assets/tokens/tokens.json` ↔ `reference/css/tokens.css`）

- 前缀 `--ms-`；38 项 = color 12 + font 8 + space 10 + radius 5 + shadow 3。
- **只有 `css/tokens.css` 允许出现颜色字面量**；`base.css` / `components.css` 中只允许 `var(--ms-*)`（`transparent` 为关键字、允许）。
- 字体：正文 `family_sans`（PingFang SC / Hiragino Sans GB / Microsoft YaHei / system-ui）；标题与品牌 `family_display`（Songti SC / STSong / SimSun），不加载任何 Web Font。
- 颜色用法约定：`primary` 用于主按钮底、数字编号、星级、圆点、描边；`primary-strong` 用于浅底小字（eyebrow、日期、标签）与特色卡底；`accent` 在浅色底上**只做装饰**（圆点、短条、描边、背景），作文字色时只出现在深底（`ink` 上 6.11:1）；`border` 作深底上的文字色（在 `footer_bg` 上 11.24:1）。

## 3. 逐段标注

### 3.1 公告条（40 / 移动 44）
- 通栏 `ink` 底、`surface` 字 13px；文字左侧 6px `accent` 圆点；居中。
- 移动端 12px、左右 16px，文案可折成两行（行高 16）。

### 3.2 顶栏导航（76 / 移动 60）
- 背景 `bg`，1px `border` 底边；`.container` 960 内 flex 居中，gap 32。
- 左：Logo 标（34×34 圆角 9 的 `primary` 方块 + 白色麦穗/麦芒路径）+ 品牌名「麦穗房」24px 衬线 700 字距 .08em。
- 中右：5 个导航链接 15px `ink`，gap 32，hover 变 `primary-strong` 并出现 2px `accent` 下划线（`padding: 8px 0`）。
- 右：主按钮 96×40 胶囊（`primary` 底、`surface` 字 14px 600）。
- 移动：只保留 Logo（品牌名 20px）与 44×44 汉堡（三横 2px `ink`，间距 5px）；抽屉见 §4.4。

### 3.3 主视觉 Hero（480 / 移动 300）
- 桌面：左文右图，垂直居中。左列最大宽 480：
  - eyebrow 13px 600 `primary-strong` 字距 .08em，下距 16；
  - H1 56px/1.14 衬线 700，两行各一个 `span`（「把秋天装进」「一只麦穗房礼盒」），下距 20；
  - lead 16px/1.7 `ink_muted`，最大宽 440（两行），下距 32；
  - 按钮组 gap 12：主按钮 154×48、次按钮（ghost：透明底 + 1px `border` 描边 + `ink` 字）156×48，下距 24；
  - 信任项 3 条 13px `ink_muted` gap 24，每项前缀 6px `success` 圆点。
- 右列插画 380×380 内联 SVG（`aria-hidden="true"`）：米色圆盘 + 虚线环 + 琥珀月 + 礼盒（`primary` 盒身 / `primary-strong` 盒盖 / `accent` 丝带与蝴蝶结）+ 几笔麦穗；右上「秋分限定」胶囊（`primary` 底白字 12px，绝对定位 right 16 / top 66）。
- 移动：插画隐藏（`display:none`）；单列左对齐。eyebrow 12px；H1 32px/1.18 两行；lead 13px/1.55；按钮 36 高（padding 0 16）；信任项 12px gap 12。区块内上下留白 20。

### 3.4 礼盒三档（560 / 移动 360）
- 桌面：`surface_alt` 底；上内边距 44。居中标题组：eyebrow 12px 700 字距 .14em `primary-strong`「THREE TIERS · 三档礼盒」+ 标题 36px/1.25 衬线「按人数，挑一档正好」+ 副文 15px `ink_muted`；标题组下距 32。
- 卡片：3 列 304×328，gap 24，x=240/568/896。圆角 20，1px `border`，`shadow-card`，内边距 24，纵向 flex。
  - 头部行高 24：左标签胶囊（22 高、`surface_alt` 底、`primary-strong` 12px 600）「尝鲜」/「送礼」；右人数 13px `ink_muted`。
  - 档名 28px 衬线 700 字距 .06em，上距 12；价格行：¥16px + 金额 40px 700 `tabular-nums` + 「/ 盒」13px `ink_muted`。
  - 风物清单上距 16：4 条 13px，前缀 5px `primary` 圆点，行距 6。
  - CTA 贴底：254×36 胶囊；未选中为透明底 + 1px `primary` 描边 + `primary-strong` 字；选中为 `primary` 底 + `surface` 字。
- 特色卡「五谷」：`primary-strong` 底、`surface` 字、无顶标签；右上角骑边胶囊「最受欢迎」（`accent` 底 + `ink` 字 12px 700，高 24，top −11，right 24）；CTA 为 `accent` 底 + `ink` 字。
- 移动：标题组紧凑（eyebrow 11 / 标题 22 / 副文 11）；卡片单列 350×76、gap 6、圆角 12、内边距 8×12；网格：第 1 行「档名 19px 衬线 | 标签胶囊 18 高 10px + 人数 11px | 价格 22px 右对齐」，第 2 行「风物摘要 11px 单行省略（以 · 连接） | CTA 28 高 12px 右对齐」；骑边角标移动端隐藏（标签位改由头部行展示人数）。

### 3.5 内含风物（340 / 移动 200）
- `bg` 底，上下内边距 40。分栏标题行：左标题 28px/1.25 衬线，右注记 14px `ink_muted` 基线对齐，下距 20。
- 6 项 3 列 304×92，gap 16。卡片：`surface` 底 + 1px `border` 圆角 12，内边距 16；左编号 22px 衬线 700 `primary`；右名称 17px 600、描述 13px `ink_muted` 上距 4。
- 移动：标题 17px/22、注记 11px，下距 8；2 列 171×40，gap 8；行内 flex 居中，编号 15px、名称 13px、描述 10px（单行省略）。

### 3.6 节气时间线（220 / 移动 150）
- `surface_alt` 底，上下内边距 32。分栏标题（28 / 14），下距 20。
- 4 节点 216×96，gap 32，x=240/488/736/984。卡片 `surface` + 1px `border` 圆角 12，内边距 16（上）；顶部 32×3 `primary` 短条贴左边距 16；日期 12px 600 `primary-strong` 字距 .04em；节气 22px 衬线 700；描述 13px `ink_muted`。
- 移动：上下 14；标题 17/22 + 11；2 列 171×44 gap 8；节点内边距 4×8、顶部短条 18×2；日期 10px 与节气 14px 同行，描述 10px 单行省略。

### 3.7 口碑评价（240 / 移动 120）
- `bg` 底，上下内边距 32；分栏标题（28 / 14），下距 20。
- 3 卡 304×120 gap 24。卡片 `surface` + 1px `border` 圆角 12 + `shadow-card`，内边距 16：星级「★★★★★」13px `primary` 字距 2px（`aria-label="5 星评价"`）；引文 14px/1.55 `ink` 上下距 8/6；落款 12px `ink_muted`。
- 移动：上下 14；标题 17/22 + 11；横向滚动容器：卡 350×74（`flex: 0 0 350px`），gap 8，`scroll-snap-type: x mandatory`，隐藏滚动条；星级 11px、引文 12px 单行省略、落款 10px。

### 3.8 常见问题（300 / 移动 190.7）
- `bg` 底，上下内边距 32；分栏标题（28 / 14），下距 16。
- 6 项 2 列 472×56，列 gap 16、行 gap 8，x=240/728，y=2039/2103/2167。收起态：`surface` 底 + 1px `border` 圆角 6，触发器高 54、左右内边距 16，问题 15px 600 `ink`，右侧 14×14 加号（两条 14×2 `primary-strong` 横竖线，`::before/::after`）。
- 展开态（`.is-open`）：卡片描边变 `primary`、高度自适应；竖线旋转为 0 变减号；答案区 14px/1.65 `ink_muted`，左右 16、下 14。
- 移动：上下 14；标题 17/22 + 11，下距 8；单列 6 行，每行 350×22（透明底、仅 1px 底边），问题 12px，图标 10px；展开时该行变白底描边圆角 6 并显示答案 12px。

### 3.9 预订表单与页脚（264 / 移动 277）
- 桌面：`surface` 底。容器上内边距 24。
  - 标题行：左标题 28px/1.25 衬线「现在预订，秋分第一炉」；右注记 13px `ink_muted`「全款预订 · 发货前 7 天可免费改期」（`#reserve-status`，`role="status"`）。
  - 表单（上距 12）12 列等效栅格：第一行 4 个字段 220×48，x=240/486.7/733.3/980（space-between）；字段 = 标签 12px/18 `ink_muted` 600（数量标签带 `.label-hint`「1–20 盒」置灰常规字重）+ 4px 间距 + 控件 48 高（输入框/下拉 圆角 6、`bg` 底、1px `border`，聚焦/悬停描边 `primary`；下拉 `appearance:none` + CSS 三角箭头；步进器 = 32 宽 − / + 按钮（`surface_alt` 底）+ 居中输入框）。
  - 第二行（`reserve-action`，整行，上距 12）：左合计 15px 600 `ink`（`#qty-hint`，`aria-live="polite"`）；右提交按钮 260×48 胶囊 `primary` 底白字 15px 600。
  - 提示行（上距 6）：12px/16 `ink_muted`「仅用于本次预订联系；示例页面不会真正发送数据。」；成功时变 `success` 色 600（`.is-success`）。
  - 字段错误：12px/16 `danger`，出现在控件下方 4px；控件 `aria-invalid="true"` 时描边 `danger`（步进器输入文字变 `danger`）。错误出现时该行增高（表单区 283 高，整页 2539）。
  - 页脚条：通栏 `footer_bg` 高 40；内容与容器同宽（`padding: 0 calc((100% - 960px)/2)`）；左说明 12px `border` 色；右 3 条下划线链接 12px `border`，hover 变 `surface`。
- 移动：`surface` 底，上内边距 14、下 8。标题 18px/24；注记 11px/15 折到标题下方。表单 2 列 gap 6/8：字段 171×36（标签 11px/14 + 2px + 控件 36 高、字号 12）；提交按钮 169×36 靠右、合计 12px 靠左；提示 10px/14。页脚条高 36、左右 20、字号 10。

## 4. 状态与交互标注

### 4.1 档位选择（S2.1）
- `role="radiogroup"`，3 个 `role="radio"`；roving tabindex；点击整卡或 CTA 均选中；`←/→/↑/↓` 循环并移焦；Home/End；Space/Enter。
- 选中样式：普通卡 1px `primary` 描边 + `shadow-hover` + CTA 主色底白字；特色卡 1px `accent` 描边 + CTA 琥珀底墨字；下拉框值同步。

### 4.2 数量与合计（S2.2）
- 步进 1–20；边界按钮 `disabled`（`ink_muted` 55% 不透明度）；输入非纯数字在失焦时还原，越界数字保留在输入框以便提交时报错。
- 合计文案模板：`合计 ¥{千分位合计}（{档位名} ×{数量}）`。参照值：168×1 → `合计 ¥168（五谷 ×1）`；98×2 → `合计 ¥196（一合 ×2）`；268×5 → `合计 ¥1,340（满仓 ×5）`；168×20 → `合计 ¥3,360（五谷 ×20）`；268×20 → `合计 ¥5,360（满仓 ×20）`。

### 4.3 FAQ 手风琴（S2.3）
- 默认全部收起；互斥展开；重复点击收起；Esc 收起保留焦点；`↑↓ Home End` 移焦。

### 4.4 移动抽屉（S2.4，见 `states/mobile-390-drawer.png`，390×844）
- 全屏 `position: fixed` 层：遮罩 `ink` 55% 不透明；右贴边面板 300 宽（`max-width: 84vw`）、`bg` 底、`shadow-hover`、内边距 20、纵向 gap 20。
- 头部：标题「浏览本页」20px 衬线 + 40×40 圆形描边关闭按钮（×，18×18 `ink` 描边 2px）。
- 导航：5 条 16px `ink`，下边 1px `border`，上下内边距 12；底部「预订礼盒」44 高主按钮。
- 焦点：打开时进入首个可交互元素（关闭按钮）；Tab 循环；关闭后回到汉堡按钮。

### 4.5 表单错误与成功（见 `states/desktop-1440-form-errors.png`、`desktop-1440-form-success.png`）
- 错误态示例：姓名空 → 「请填写 2–20 个字的称呼」；手机号 `12345` → 「请填写 11 位有效手机号」；数量 `0` → 「数量需在 1–20 之间」。三条同时出现，逐字段在控件下方；焦点落姓名。
- 成功态示例：五谷 ×2 → 提示行「预订已登记（示例）：五谷 × 2 盒，合计 ¥336」`is-success`；姓名与手机号清空、数量回到 1、档位保持。
- 校验通过/失败均不产生任何网络请求。

## 5. 响应式规则

1. 断点 960px：`≥960` 桌面（容器 960 固定居中）；`<960` 移动（容器 100%、左右留白 20）。
2. 移动端隐藏项：Hero 插画与「秋分限定」胶囊、顶部 5 链接、头部 CTA、档位骑边角标（其信息由头部行保留）。
3. 移动端紧凑化：档位卡改为 350×76 两行网格卡；风物/时间线 2 列；评价改横向滑动；FAQ 单列细行；预订字段 2×2。
4. 页面任何宽度下 `scrollWidth == innerWidth`（320px 起）；横向滑动只发生在评价容器内部。
5. `prefers-reduced-motion: reduce`：全局过渡/动画降到 0.01ms、`scroll-behavior: auto`，Hero 按钮改用瞬时滚动。

## 6. 无障碍标注

- 跳链接「跳到主要内容」→ `#main`（聚焦时出现在左上，墨色底白字胶囊）。
- 焦点环：`:focus-visible` 2px `primary-strong`、偏移 2px；深色页脚条内改为 `surface`；步进器 `:focus-within` 整组轮廓。
- 标题：唯一 `h1`（Hero），`h2` 为各段标题与抽屉标题，`h3` 为卡片/节点/问题标题，不跳级。
- 各 `section` 带 `aria-labelledby` 指向自身标题 id；`nav` 均有 `aria-label`。
- 装饰性 SVG 与圆点：`aria-hidden="true"`；星级文字带 `aria-label="5 星评价"`。
- 动态区域：`#qty-hint`、`#form-hint`、`#reserve-status` 均 `aria-live="polite"`。
- 对比度实测 20 组全部 ≥4.5:1（见 `measurements.json → contrast`，最低 4.60）。
