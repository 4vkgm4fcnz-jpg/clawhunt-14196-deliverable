# 麦穗房 2026 秋分节气礼盒预售落地页像素级复刻 · Visual Coding 题包

- **题号**：ClawHunt #14196 ｜ 场景：参考设计复刻 · 设计稿像素级复刻 · 中等
- **一句话**：给一张 1440 桌面稿、一张 390 移动稿、五张状态图，加上设计令牌、标注、实测与逐字文案，要求答题者用纯 HTML/CSS/原生 ES Modules 逐像素复刻一个虚构烘焙品牌「麦穗房」的秋分节气礼盒预售落地页，并实现档位选择、数量与合计联动、FAQ 手风琴、移动抽屉、锚点滚动与预订表单校验。
- **全部内容为原创自产**；品牌、人物、评价与价格均为虚构示例，不含真实数据/隐私/凭据/第三方受版权素材。授权见 `SOURCES.md` 与 `LICENSE`（CC-BY-4.0，明确覆盖 AI 训练、评测与改写）。

## 目录索引（四件套）

```
14196/
├── README.md                  ← 本文件：题目说明、运行方式、验证记录
├── spec.md                    ← ① 原始需求（3 轮真实演进：静态复刻 → 交互状态 → 表单/无障碍/工程）
├── assets/                    ← ② 输入素材
│   ├── design/
│   │   ├── desktop-1440-light.png        桌面默认稿 1440×2520（+ .b64 文本副本）
│   │   ├── mobile-390-light.png          移动默认稿 390×1702（+ .b64）
│   │   ├── states/
│   │   │   ├── desktop-1440-tier-yihe-qty2.png   一合档 ×2（总计 ¥196）1440×2520（+ .b64）
│   │   │   ├── desktop-1440-faq-open.png         满仓 + FAQ 第 3 问展开 1440×2557（+ .b64）
│   │   │   ├── desktop-1440-form-errors.png      表单三条错误 1440×2539（+ .b64）
│   │   │   ├── desktop-1440-form-success.png     表单成功态 1440×2520（+ .b64）
│   │   │   └── mobile-390-drawer.png             移动抽屉展开 390×844（+ .b64）
│   │   ├── annotations.md                设计标注（画板/栅格/逐段尺寸/状态/响应式/无障碍）
│   │   └── measurements.json             DOM 实测矩形、状态尺寸、20 组对比度实测
│   ├── tokens/tokens.json                设计令牌 38 项（color 12 / font 8 / space 10 / radius 5 / shadow 3）
│   └── content/copy.json                 全部页面文案与校验/成功文案模板（逐字）
├── reference/                 ← ③ 参考成品（纯静态、零依赖、零外部请求）
│   ├── index.html
│   ├── css/{tokens.css,base.css,components.css}
│   ├── js/{app.js,pricing.js,validation.js}
│   └── tests/{pricing.test.mjs,validation.test.mjs}   node:test 纯函数单测（14 条）
├── rubric.md                  ← ④ 验收 rubric（视觉 V1–V14 / 功能 F1–F16 / 定量 Q1–Q12，均为是/否，★ 必过）
├── SOURCES.md                 ← 素材来源、授权与无第三方声明
├── LICENSE                    ← CC-BY-4.0（覆盖训练与改写）
├── tools/materialize_assets.py ← 由 *.png.b64 还原 7 张 PNG（逐字节 + SHA-256 校验）
└── verify.py                  ← 一键自检（32 项）
```

> **关于 PNG 的存储**：7 张设计稿/状态图同时以二进制 PNG 与 `*.png.b64`（base64 文本，按 76 列换行）保存，便于纯文本传输与逐文件核对。若克隆后 PNG 缺失或需校验，在仓库根目录执行 `python3 tools/materialize_assets.py`，会解码并比对 `EXPECTED_SHA256`（幂等）。

## 怎么跑参考成品

```bash
cd reference
python3 -m http.server 8419
# 浏览器打开 http://127.0.0.1:8419/
```

- 无需安装依赖、无需构建；必须通过 HTTP 访问（ES Modules 不支持 `file://` 直接打开）。
- 状态直达参数（仅用于复现设计状态图，答题者无需实现）：`?tier=yihe|wugu|mancang`、`?qty=1..20`、`?faq=1..6`（第 N 问展开）、`?form=errors`、`?form=success`、`?drawer=1`。
- 纯函数单测：`cd reference && node --test tests/pricing.test.mjs tests/validation.test.mjs`（Node 22，14 项全部通过）。

## 怎么自检题包

```bash
# 在仓库根目录
python3 tools/materialize_assets.py   # 如需由 .b64 还原 PNG（幂等，含 SHA-256 校验）
python3 verify.py
```

`verify.py` 校验（32 项）：文件齐全 27 个 → 3 个 JSON 可解析 → tokens.json 38 个变量与 `tokens.css` 一一对应 → `base.css` / `components.css` / `index.html` 无字面颜色 → copy.json 27 句 HTML 抽样 + 3 条校验文案 + 成功模板一致 → 7 张 PNG 尺寸 → 无外链/无 `@import`/44 个 id 唯一/17 个锚点有效/2 个 `data-scroll` 目标有效/44 个必需 id 齐全/唯一 h1/lang+viewport/9 个 `data-section` 且 7 个 `<section>` 均有 `aria-labelledby`/3 张档位卡仅五谷选中/6 条 FAQ 默认全收起/4 个 `label for`/4 个 `aria-describedby`/脚本无网络调用/无内联事件 → rubric 编号 V1–V14 F1–F16 Q1–Q12 连续且 42 行均含判定列、★ 27 处 → spec S1.1–S3.6 齐全 → 禁词与凭据扫描 0 命中 → 虚构声明齐备 → `node --test` 14/14。

## 参考实现要点

- **视觉**：桌面容器 960 居中，9 段高度 40/76/480/560/340/220/240/300/264 恰为 2520；移动 <960px 切换为 390 画板（内容宽 350），9 段 44/60/300/360/200/150/120/190.7/277 合计 1702；`scrollWidth == innerWidth`。
- **令牌纪律**：`tokens.css` 是唯一出现颜色字面量的文件（38 个 `--ms-*` 变量与 `tokens.json` 一一对应）；`base.css` / `components.css` 全部使用 `var(--ms-*)`。
- **交互**：档位 radiogroup（点击/方向键/Home/End/Space/Enter，roving tabindex，与 `<select>` 双向同步）；步进器 1–20 钳制与边界禁用；合计 = 单价 × 数量，千分位文案 `合计 ¥168（五谷 ×1）`；FAQ 互斥手风琴（默认全收起、Esc 收起、方向键移焦）；移动抽屉（焦点进入/循环/归还、Esc/遮罩/关闭/链接/≥960px 关闭）；Hero 按钮平滑滚动并聚焦姓名输入；表单四字段校验、逐字段错误、即时修正、成功文案 `预订已登记（示例）：五谷 × 2 盒，合计 ¥336`。
- **纯函数**：`pricing.js`（TIERS、parseQty、clampQty、computeTotal、totalLabel、nextTierKey、formatCNY）与 `validation.js`（validateName/Phone/Tier/Qty/ReserveForm、normalize*、FORM_MESSAGES）零 DOM 依赖，Node 22 与浏览器直接复用；`app.js` 只做 DOM 装配与状态编排。
- **无障碍与对比度**：跳链接、`:focus-visible` 焦点环、§ARIA 同步（`aria-checked` / `aria-expanded` / `aria-controls` / `aria-invalid` / `aria-live`）；20 组文本对比度实测最低 4.60:1，全部 ≥ AA。

### 本轮验证记录（2026-12-26，macOS 26.5.2 / Apple M1，Chrome 158.0.8127.88，Node v22.23.4，Python 3.13.12）

| 验证 | 命令 / 方式 | 原始结果 |
|---|---|---|
| 布局实测（桌面） | CDP `Emulation.setDeviceMetricsOverride(1440×2520)` + `getBoundingClientRect` | `bodyH 2520, scrollH 2520, scrollW 1440`；9 段 (y,h) = (0,40)(40,76)(116,480)(596,560)(1156,340)(1496,220)(1716,240)(1956,300)(2256,264)；三卡 x=240/568/896 304×328；FAQ 6×472×56 @ y=2039/2103/2167；字段 220×48 @ x=240/486.7/733.3/980；提交 260×48 @ x=940；页脚条 1440×40 @ y=2480 |
| 布局实测（移动） | 同上 390×1702（mobile 模式） | `scrollH 1702, scrollW 390`；9 段 = 44/60/300/360/200/150/120/190.7/277；三卡 350×76 gap 6；风物 171×40、时间线 171×44；评价 350×74（次卡 x=378）；FAQ 6×22；字段 171×36；提交 169×36；汉堡 44×44 @ x=326 |
| 设计稿与状态图 | CDP `Page.captureScreenshot`（`captureBeyondViewport`，DPR=1，禁缓存） | desktop 1440×2520；mobile 390×1702；tier-yihe-qty2 1440×2520；faq-open 1440×2557；form-errors 1440×2539；form-success 1440×2520；mobile-drawer 390×844；共 7 张，`.b64` 还原 SHA-256 逐个一致 |
| 交互 E2E（桌面 1440×900） | CDP 注入脚本实际点击/按键/提交并断言 DOM | **27/27 通过**：默认态、点卡/点「选这一档」、方向键循环/Home、下拉同步、步进器（504→336→边界禁用 3,360）、输入 20/19 联动、FAQ 互斥与 Esc、表单空提交/即时修正/多错同亮/合法提交成功文案与重置、Hero 主按钮滚动并聚焦姓名、零外部请求 |
| 交互 E2E（移动 390×844） | 同上 | **12/12 通过**：无横向滚动、汉堡显隐、抽屉打开与焦点进入、Tab 循环、Esc 关闭并归还焦点、关闭按钮/遮罩/抽屉链接关闭且滚到预订区、移动端选档与 FAQ 可用、零外部请求 |
| 单测 | `cd reference && node --test tests/pricing.test.mjs tests/validation.test.mjs` | `# tests 14  # pass 14  # fail 0` |
| 题包自检 | `python3 verify.py` | 全部 PASS，`TOTAL 32/32 checks passed`（详见交付运行输出） |
| 对比度 | WCAG 2.1 相对亮度公式，20 组 | 最低 4.60:1（`primary` on `bg`），其余 4.66–15.75，全部 ≥ AA |
| PNG 还原校验 | `python3 tools/materialize_assets.py` | 7/7 `OK … sha256=…`（幂等） |

## 验收方式

按 `rubric.md` 逐条给出是 / 否；视觉、功能、定量三类通过率均 ≥85% 且全部 ★ 必过项通过即合格。视觉类以 `assets/design/` 下同源截图为准；交互与尺寸类以 `measurements.json` 与脚本断言为准。

## 已知边界

- 字体使用系统字体栈（PingFang SC / Songti SC / Microsoft YaHei），不同操作系统的字形度量略有差异；像素差异阈值按 macOS + Chrome 标定（≤3.0% / 3.5%），跨平台验收请以结构、令牌与布局量测为主。
- 抽屉展开后的完整页面没有单独的整页设计稿，以 `states/mobile-390-drawer.png`（390×844 视口）与 `annotations.md §4.4` 文字要求为准。
- 移动端页脚条（36px）只展示版权行与 3 条链接，「本页为视觉复刻示例…」一句在移动端以省略形式隐藏；桌面端两句均完整显示。
- 移动端档位卡的 4 条风物在 76px 高度内以单行摘要显示，超长部分省略（`annotations.md §3.4`）。
- 移动端评价区为横向滑动（一次只见 1 张卡），3 张卡均存在且可滑动到达；`annotations.md §3.7` 有说明。
- 状态直达 URL 参数（`?tier=` 等）只是本包生成设计状态图的快捷方式，不属于答题者必须实现的接口；验收状态时以交互操作复现为准。
