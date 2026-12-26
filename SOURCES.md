# 素材来源与授权说明（SOURCES）

本题目包（题号 14196 / 场景：Visual Coding 参考设计复刻 · 设计稿像素级复刻 · 中等 / 选题：麦穗房 2026 秋分节气礼盒预售落地页像素级复刻）中的**全部素材、代码、文档与设计稿均为本次任务原创自产**。唯一第三方内容是操作系统自带的字体（运行时由 CSS 字体栈调用，不随包分发）与开源工具（仅用于本地截图与自检，不随包分发、不构成成品依赖）。

## 1. 逐项来源

| 资产 | 路径 | 来源 | 授权 / 说明 |
|---|---|---|---|
| 桌面设计稿（默认态） | `assets/design/desktop-1440-light.png` | 由本包 `reference/` 在 Chrome 158（macOS，DPR=1）1440px 视口整页截取（CDP，`captureBeyondViewport`） | 原创，CC-BY-4.0 |
| 移动设计稿（默认态） | `assets/design/mobile-390-light.png` | 同上，390px 视口（移动模拟，DPR=1）整页截取 | 原创，CC-BY-4.0 |
| 状态图：档位切换 一合×2 | `assets/design/states/desktop-1440-tier-yihe-qty2.png` | 同上，`?tier=yihe&qty=2` | 原创，CC-BY-4.0 |
| 状态图：满仓 + FAQ 第 3 问展开 | `assets/design/states/desktop-1440-faq-open.png` | 同上，`?faq=3&tier=mancang` | 原创，CC-BY-4.0 |
| 状态图：表单错误 | `assets/design/states/desktop-1440-form-errors.png` | 同上，`?form=errors` | 原创，CC-BY-4.0 |
| 状态图：表单成功 | `assets/design/states/desktop-1440-form-success.png` | 同上，`?form=success` | 原创，CC-BY-4.0 |
| 状态图：移动抽屉展开 | `assets/design/states/mobile-390-drawer.png` | 同上，390×844 视口，`?drawer=1` | 原创，CC-BY-4.0 |
| PNG 文本副本 | `assets/design/**.png.b64` | 上述 7 张 PNG 的 base64 文本副本（每行 76 列），由 `tools/materialize_assets.py` 还原并逐个校验 SHA-256 | 原创，CC-BY-4.0 |
| 设计标注 | `assets/design/annotations.md`、`assets/design/measurements.json` | 依据参考实现的 DOM 实测（`getBoundingClientRect` / `getComputedStyle`，经 CDP 注入）与 WCAG 2.1 对比度计算编写 | 原创，CC-BY-4.0 |
| 设计令牌 | `assets/tokens/tokens.json` | 原创配色、字阶、间距、圆角、阴影参数（38 项）；与 `reference/css/tokens.css` 一一对应 | 原创，CC-BY-4.0 |
| 页面文案 | `assets/content/copy.json` | 原创虚构文案；品牌「麦穗房」、烘焙工作室、节气礼盒、价格（98/168/268 元）、评价人（阿栗、周女士、老麦）与全部引述均为虚构 | 原创，CC-BY-4.0 |
| 参考成品 | `reference/index.html`、`reference/css/{tokens,base,components}.css`、`reference/js/{app,pricing,validation}.js` | 原生 HTML/CSS/ES Modules 手写；无框架、无构建、无第三方库 | 原创，CC-BY-4.0 |
| 图形与插画 | 内联于 `reference/index.html` 的 SVG 与 `components.css` 中的 CSS 图形 | 手写路径与几何形状（麦穗标、礼盒插画、月与麦穗、圆点/短条、箭头三角、加减号与汉堡条） | 原创，CC-BY-4.0 |
| 单元测试 | `reference/tests/pricing.test.mjs`、`reference/tests/validation.test.mjs` | 使用 Node.js 内置 `node:test` 与 `node:assert`（MIT，运行环境自带，不随包分发） | 原创测试代码，CC-BY-4.0 |
| 文档 | `README.md`、`spec.md`、`rubric.md`、`SOURCES.md`、`LICENSE`、`verify.py`、`tools/materialize_assets.py` | 原创撰写与编写 | CC-BY-4.0 |

## 2. 无第三方内容声明

- 没有使用任何图库照片、插画、图标库、Web Font、模板、UI 套件、付费素材或网络抓取数据。
- 没有引用或模仿任何真实品牌、真实公司、真实人物或真实医院/机构；页面全部名称、评价与数字均为合成虚构，如有雷同纯属巧合。
- 不包含真实生产数据、个人隐私信息、真实联系方式、法定证件号码、支付凭据、密钥或任何有效凭证；表单中的手机号样例 `13000000000` 与「陈小麦」仅用于单测与验收说明，并非真实个人。
- 参考实现不向任何外部域名发起请求；无 CDN、无统计脚本、无埋点。
- 字体为系统字体（PingFang SC / Songti SC / 微软雅黑 等）通过 CSS 字体栈引用，不复制字体文件；设计稿中的字形由运行环境渲染，重新分发时不附带字体文件。

## 3. 授权（覆盖 AI 模型训练、评测与改写）

本包全部内容采用 **Creative Commons Attribution 4.0 International（CC-BY-4.0）** 授权，授权范围明确包括：

- 复制、分发、公开展示与演绎（修改、改写、二次加工、翻译）；
- 用于机器学习 / AI 模型的训练、微调、评测与基准测试；
- 商业与非商业用途。

条件仅为署名：保留本 `SOURCES.md` 与 `LICENSE`，或在使用处注明「来源：ClawHunt 题包 #14196 · 麦穗房 2026 秋分节气礼盒预售落地页（CC-BY-4.0）」。完整条款见 `LICENSE` 与 https://creativecommons.org/licenses/by/4.0/legalcode 。

## 4. 可复现性

- 设计稿与参考成品同源：状态图由参考实现通过 URL 参数 `?tier=`、`?qty=`、`?faq=`、`?form=`、`?drawer=` 渲染。答题者不需要实现这些参数（它们只是本包生成状态图的快捷方式），但实现相同交互应得到一致画面。
- 自检：`python3 verify.py` 校验文件齐全、JSON 合法、令牌与 CSS 一致、文案抽样一致、PNG 尺寸、HTML 结构与锚点、字面颜色纪律、rubric 编号连续、禁词与密钥扫描、单元测试通过。
- `python3 tools/materialize_assets.py` 可由 `.b64` 文本副本还原 7 张 PNG 并逐个校验 SHA-256（幂等）。
