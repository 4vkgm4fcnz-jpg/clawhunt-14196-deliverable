# 原始需求 · 麦穗房 2026 秋分节气礼盒预售落地页像素级复刻

> 题型：Visual Coding · 参考设计复刻 · 设计稿像素级复刻 · 中等
> 交付对象：一道可独立作答、可自动或人工验收的编程题。输入为两套设计稿、5 张状态图、设计令牌、标注与文案；目标是用纯前端代码高保真复刻页面并实现交互。
> 说明：题目内品牌「麦穗房」、人物、评价、价格、节气文案均为虚构示例，不涉及真实生产数据、个人隐私、有效凭证或受版权保护的第三方素材。

## 0. 背景

「麦穗房」是一家虚构的西安独立烘焙工作室。2026 年秋分前，团队要上线一只节气礼盒的预售落地页。设计团队已经定稿：桌面 1440 画板（`assets/design/desktop-1440-light.png`，1440×2520）与移动 390 画板（`assets/design/mobile-390-light.png`，390×1702），以及档位切换、FAQ 展开、表单错误、表单成功、移动抽屉 5 张状态图（`assets/design/states/`），另附令牌 `assets/tokens/tokens.json`、文案 `assets/content/copy.json`、标注 `assets/design/annotations.md` 与实测 `assets/design/measurements.json`。

现在需要前端工程师把它实现为**纯静态、零依赖、可交互**的预售落地页：不接后端、不依赖任何外部资源，所有行为在浏览器内完成。

## 第 1 轮 · 静态像素级复刻

**S1.1** 以 `assets/design/desktop-1440-light.png`（1440×2520）为准，在 1440px 视口下复刻完整页面，9 段顺序与内容不得增删：公告条（40）、顶栏导航（76）、主视觉（480）、礼盒三档（560）、内含风物（340）、节气时间线（220）、口碑评价（240）、常见问题（300）、预订表单与页脚（264）。整页总高 2520±2px；内容容器宽 960 居中（x=240..1200，左右留白 240）。

**S1.2** 以 `assets/design/mobile-390-light.png`（390×1702）为准，在 390px 视口下复刻移动布局：公告条两行（44）、顶栏只留 Logo 与汉堡（60）、主视觉单列且插画隐藏（300）、三档卡改为 350×76 的紧凑三行卡（360，gap 6）、风物 2 列（200）、时间线 2 列（150）、评价改单卡横向滑动 350×74（120）、FAQ 单列 6 行每行 22（190.7）、表单 2 列（277，含 36 页脚条）；`scrollWidth` 必须等于 390，不得出现横向滚动。

**S1.3** 全部颜色、字体、字号、行高、间距、圆角、阴影取自 `assets/tokens/tokens.json`（38 项 = color 12 + font 8 + space 10 + radius 5 + shadow 3），通过 CSS 自定义属性（前缀 `--ms-`）落地，且 `css/tokens.css` 与 tokens.json 一一对应；`base.css` / `components.css` 中不得出现字面颜色值。禁止引入 Web Font、图标库、CSS 框架或任何第三方脚本。

**S1.4** 所有图形（Logo 麦穗标、Hero 礼盒插画、「秋分限定」与「最受欢迎」胶囊、下拉箭头、步进器 +/−、FAQ 加/减图标、抽屉关闭 ×、汉堡三横、星级、圆点与短条）均为内联 SVG 或 CSS 绘制；不得引用外部图片或字体文件；设计稿中不存在的图片不得自行添加。

**S1.5** 文案逐字取自 `assets/content/copy.json`（含全角括号、间隔号「·」、连接号「–」与空格），例如「合计 ¥168（五谷 ×1）」「4.9 / 5 · 虚构用户评价示例」「2026 丙午年 · 秋」「© 2026 麦穗房烘焙工作室 · 虚构品牌，仅作示例」、6 条 FAQ 问答、3 条评价与全部按钮/标签/占位符。

**S1.6** 关键几何与 `assets/design/measurements.json` 一致（误差 ≤2px）：三档卡 304×328 三列 gap 24（x=240/568/896），五谷卡为深主色高亮卡且「最受欢迎」胶囊骑在上边框（top −11，right 24）；风物项 304×92 三列 gap 16；时间线节点 216×96 四列 gap 32；评价卡 304×120 三列 gap 24；FAQ 项 472×56 两列（列距 16 行距 8）；预订字段 220×48（x=240/486.7/733.3/980）、提交按钮 260×48、页脚条高 40。

## 第 2 轮 · 交互与状态

**S2.1 档位选择（radiogroup）**：三张 `.tier-card` 均为 `role="radio"`，默认选中「五谷」（`aria-checked="true"`，roving tabindex：选中卡 `tabindex="0"`，其余 `-1`）。点击卡片任意位置或卡内「选这一档」按钮即选中该档：被选卡 `aria-checked="true"`，同步 `<select id="f-tier">` 的值与合计。视觉：普通卡选中 → 1px `primary` 描边 + `shadow-hover` + CTA 变 `primary` 底白字；特色卡（五谷）选中 → 1px `accent` 描边 + CTA 琥珀底墨字；特色卡未选中 → 保持 `primary-strong` 底与白字描边 CTA。键盘：聚焦卡后 `←/→/↑/↓` 循环切换选中并移动焦点，`Home/End` 跳首尾，`Space/Enter` 选中当前聚焦卡。

**S2.2 数量与合计联动**：`#qty-minus` / `#qty-plus` 每次 ±1 并钳制在 1–20；数量为 1 时减号 `disabled`，为 20 时加号 `disabled`。输入框（`inputmode="numeric"`）接受数字：合法时实时更新合计，非法字符或越界时合计保持不变，失焦时把非数字输入还原为最近一次合法值（越界数字保留，供提交时报错）。合计文案固定为 `合计 ¥{千分位合计}（{档位名} ×{数量}）`，显示在 `#qty-hint`（同时作为数量输入的 `aria-describedby` 目标），仅由档位单价与数量决定：一合 98、五谷 168、满仓 268，例：168×1 → `合计 ¥168（五谷 ×1）`；98×2 → `合计 ¥196（一合 ×2）`；268×5 → `合计 ¥1,340（满仓 ×5）`；168×20 → `合计 ¥3,360（五谷 ×20）`。档位或数量被修正为合法值时，同步清除对应字段的错误态。

**S2.3 FAQ 手风琴**：共 6 问；默认全部收起（`aria-expanded="false"`、面板 `hidden`）。点击某一问题：展开该项并收起其余项；再次点击已展开项则全部收起；展开项添加 `is-open` 类，卡片描边变 `primary`，加号图标旋为减号，答案显示在问题下方。触发器与面板通过 `aria-controls` / `aria-labelledby` / `aria-expanded` / `hidden` 同步。键盘：`↑ ↓` 在 6 个触发器间循环移动焦点，`Home/End` 跳首尾，`Esc` 收起当前项并把焦点保留在触发器上。展开时页面自然增高（参考 `states/desktop-1440-faq-open.png`，整页 1440×2557）。

**S2.4 移动端抽屉**：视口 < 960px 时隐藏 `.main-nav` 与 `.nav-cta`、显示 44×44 汉堡按钮（`aria-controls="mobile-drawer"`、`aria-expanded` 同步）。点击汉堡打开右侧抽屉（`role="dialog"`、`aria-modal="true"`、`aria-labelledby="drawer-title"`）：右侧贴边面板宽 300（`max-width: 84vw`）、`bg` 底、`shadow-hover`，内容为标题「浏览本页」+ 40×40 关闭按钮 + 5 个导航链接 + 「预订礼盒」主按钮（44 高）；全屏遮罩为 `ink` 55% 不透明。打开时焦点进入抽屉首个可交互元素（关闭按钮）；`Tab` 在抽屉内循环（末项→首项，`Shift+Tab` 反向）；`Esc`、关闭按钮、遮罩、任一抽屉内链接、视口放大到 ≥960px 时关闭；关闭后焦点回到汉堡按钮（经抽屉链接关闭时不抢焦点）。状态参考 `states/mobile-390-drawer.png`（390×844）。

**S2.5 锚点与滚动**：顶栏 5 个链接、抽屉 5 个链接、页脚 3 个链接、Hero 两个按钮与头部「预订礼盒」均指向页内区块（`#tiers` `#contents` `#timeline` `#reviews` `#faq` `#reserve`），锚点全部有效。点击后平滑滚动（`html{scroll-behavior:smooth}`）；`prefers-reduced-motion: reduce` 时改为瞬时滚动。Hero 主按钮（`[data-scroll="#reserve"]`）用 `scrollIntoView` 滚到预订区后，焦点落在姓名输入框（`focus({preventScroll:true})`）。

**S2.6 预订表单**：`<form id="reserve-form" novalidate>`，点击「提交预订」时自校验四个字段：
- 姓名：去首尾空格后 2–20 字，否则显示「请填写 2–20 个字的称呼」；
- 手机号：去除空格与连字符后匹配 `^1[3-9]\d{9}$`，否则「请填写 11 位有效手机号」；
- 礼盒档位：值必须为 `yihe` / `wugu` / `mancang` 之一，否则「请选择礼盒档位（一合、五谷或满仓）」；
- 数量：去空格后为纯数字且在 1–20 之间，否则「数量需在 1–20 之间」。

错误逐字段显示在控件下方（`.field-error`，初始 `hidden`），对应控件 `aria-invalid="true"` 且描边变 `danger`；多个错误可同时出现；不通过时不出现成功提示，焦点移到第一个出错控件（顺序：姓名 → 手机号 → 档位 → 数量）。已出错的字段在输入被修正为合法值后即时清除错误与 `aria-invalid`。全部通过后：`#form-hint` 文本变为成功文案「预订已登记（示例）：{档位名} × {数量} 盒，合计 ¥{千分位合计}」并加 `is-success` 类（`success` 色、加粗），姓名与手机号清空、数量重置为 1、档位保持当前选中；页面不发起任何网络请求。错误态参考 `states/desktop-1440-form-errors.png`（1440×2539，三条错误同时出现），成功态参考 `states/desktop-1440-form-success.png`（1440×2520）。

## 第 3 轮 · 无障碍、对比度与工程

**S3.1 键盘与焦点**：提供「跳到主要内容」跳链接（仅键盘聚焦时出现在左上角）；所有可交互元素可 `Tab` 到达且焦点顺序与视觉顺序一致；`:focus-visible` 为 2px `primary-strong` 轮廓、偏移 2px（深色页脚条内改为 `surface`）；步进器 `:focus-within` 时整组显示轮廓；抽屉内焦点循环且关闭后归还；不存在键盘陷阱。

**S3.2 语义与 ARIA**：`lang="zh-CN"`、`meta viewport`、唯一 `<h1>`、标题层级不跳级、每个 `section` 以 `aria-labelledby` 指向自身标题；档位组 `role="radiogroup"`；表单 4 个控件均有显式 `<label for>`；装饰性 SVG 与图形 `aria-hidden="true"`，星级带 `aria-label="5 星评价"`；`#qty-hint`、`#form-hint`、`#reserve-status` 为 `aria-live="polite"` 或 `role="status"`；部件状态用 `aria-expanded` / `aria-controls` / `aria-checked` / `aria-invalid` 表达。

**S3.3 色彩对比**：所有文本与背景组合达到 WCAG 2.1 AA（正文 ≥4.5:1，大字 ≥3:1），实测值见 `measurements.json → contrast`（20 组，最低 4.60：`primary` on `bg`，用于数字编号与星级；`surface` on `primary` 4.91 用于主按钮文字）。`accent` 只做浅底装饰或深底文字（在 `ink` 上 6.11:1）。

**S3.4 响应式**：≥960px 为桌面布局（容器固定 960 居中，字号/间距取桌面令牌）；<960px 为移动布局（容器 100%、左右留白 20px，最小支持 320px 宽）。任意宽度下 `document.documentElement.scrollWidth == innerWidth`；移动端评价区为内部横向滚动容器，不得撑破页面宽度；移动端默认态 9 段高度之和 = 1702±2。

**S3.5 工程与运行**：`reference/index.html` 在干净环境通过 `python3 -m http.server`（或任意静态服务器）直接访问即可运行；零构建、零 npm/pip 依赖、零外部请求、零 404（只引用 `css/tokens.css`、`css/base.css`、`css/components.css` 与 `js/app.js` 及其同源静态 import）；`prefers-reduced-motion: reduce` 时关闭过渡与平滑滚动；控制台无报错。

**S3.6 代码组织**：样式至少拆为 `tokens.css`（仅令牌）、`base.css`（重置/排版/容器/画板高度/动效降级）、`components.css`（区块、状态、响应式）；脚本使用原生 ES Modules，拆出可独立测试的纯函数模块 `js/pricing.js`（档位表、数量解析与钳制、合计与文案、方向键循环）与 `js/validation.js`（逐字段校验与错误文案）以及 DOM 装配 `js/app.js`；纯函数模块零 DOM/浏览器全局依赖，附 `node --test` 单测（14 条）且在 Node 22 下全部通过。

## 交付物清单（答题者应提交）

1. `index.html` + `css/tokens.css` + `css/base.css` + `css/components.css`；
2. `js/app.js` + `js/pricing.js` + `js/validation.js`（或等效拆分；纯逻辑必须可独立单测）；
3. 纯函数单测（`node:test`）与运行说明（如何起静态服务器、如何跑单测）；
4. 简短实现说明：与设计稿的偏差（如有）、对照 S1.1–S3.6 的自查结果。
