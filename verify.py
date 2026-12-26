#!/usr/bin/env python3
"""麦穗房 2026 秋分节气礼盒预售落地页题包 · 一键自检。

用法：
    python3 verify.py

检查项：
  1. 文件齐全（四件套 + README/LICENSE/SOURCES/verify.py + 设计稿 + 状态图 + 工具）
  2. 全部 JSON 合法；tokens.json 38 项与 reference/css/tokens.css 一一对应
  3. 字面色值纪律：base.css / components.css / index.html 不得出现字面颜色
  4. 文案抽样：copy.json 关键句逐字出现在 index.html 与 validation.js
  5. 设计稿/状态图 PNG 尺寸与画板一致
  6. HTML 结构：无外链、id 唯一、锚点与 data-scroll 目标有效、关键 id 齐全、唯一 h1、
     3 张档位卡、6 条 FAQ 默认全收起、4 个 label for、无网络调用
  7. rubric.md 编号连续（V1..V14 / F1..F16 / Q1..Q12）且标注 ★
  8. 禁词与密钥扫描（不打印命中内容以外的任何敏感信息）
  9. 参考实现纯函数单测（node --test）14/14 通过
退出码 0 表示全部通过。
"""

from __future__ import annotations

import json
import re
import shutil
import struct
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
REF = ROOT / "reference"

checks: list[tuple[str, bool, str]] = []


def check(name: str, condition: bool, detail: str = "") -> None:
    checks.append((name, bool(condition), detail))
    status = "PASS" if condition else "FAIL"
    line = f"[{status}] {name}"
    if detail:
        line += f" — {detail}"
    print(line)


def png_size(path: Path) -> tuple[int, int]:
    with path.open("rb") as fh:
        head = fh.read(24)
    if head[:8] != b"\x89PNG\r\n\x1a\n":
        raise ValueError(f"not a PNG: {path}")
    width, height = struct.unpack(">II", head[16:24])
    return width, height


# ---------------------------------------------------------------- 1. 文件齐全
REQUIRED = [
    "README.md",
    "spec.md",
    "rubric.md",
    "SOURCES.md",
    "LICENSE",
    "verify.py",
    "tools/materialize_assets.py",
    "assets/tokens/tokens.json",
    "assets/content/copy.json",
    "assets/design/annotations.md",
    "assets/design/measurements.json",
    "assets/design/desktop-1440-light.png",
    "assets/design/mobile-390-light.png",
    "assets/design/states/desktop-1440-tier-yihe-qty2.png",
    "assets/design/states/desktop-1440-faq-open.png",
    "assets/design/states/desktop-1440-form-errors.png",
    "assets/design/states/desktop-1440-form-success.png",
    "assets/design/states/mobile-390-drawer.png",
    "reference/index.html",
    "reference/css/tokens.css",
    "reference/css/base.css",
    "reference/css/components.css",
    "reference/js/app.js",
    "reference/js/pricing.js",
    "reference/js/validation.js",
    "reference/tests/pricing.test.mjs",
    "reference/tests/validation.test.mjs",
]
missing = [rel for rel in REQUIRED if not (ROOT / rel).is_file()]
check("交付文件齐全", not missing, f"{len(REQUIRED) - len(missing)}/{len(REQUIRED)}" + (f"；缺失 {missing}" if missing else ""))

# ---------------------------------------------------------------- 2. JSON 与令牌
json_files = sorted(ROOT.rglob("*.json"))
json_ok = True
json_detail = []
for jf in json_files:
    try:
        json.loads(jf.read_text(encoding="utf-8"))
        json_detail.append(jf.relative_to(ROOT).as_posix())
    except Exception as exc:  # noqa: BLE001
        json_ok = False
        json_detail.append(f"{jf.name}: {exc}")
check("JSON 全部可解析", json_ok, f"{len(json_files)} 个文件：" + ", ".join(json_detail))

tokens = json.loads((ROOT / "assets/tokens/tokens.json").read_text(encoding="utf-8"))
tokens_css = (REF / "css/tokens.css").read_text(encoding="utf-8")
css_vars = {m.group(1): m.group(2).strip() for m in re.finditer(r"(--ms-[a-z0-9-]+)\s*:\s*([^;]+);", tokens_css)}

expected_vars: dict[str, str] = {}
for key, value in tokens["color"].items():
    expected_vars[f"--ms-color-{key.replace('_', '-')}"] = value
for key, value in tokens["font"].items():
    expected_vars[f"--ms-font-{key.replace('_', '-')}"] = value
for key, value in tokens["space"].items():
    expected_vars[f"--ms-space-{key}"] = value
for key, value in tokens["radius"].items():
    expected_vars[f"--ms-radius-{key}"] = value
for key, value in tokens["shadow"].items():
    expected_vars[f"--ms-shadow-{key}"] = value

token_mismatch = []
for var, value in expected_vars.items():
    got = css_vars.get(var)
    if got is None:
        token_mismatch.append(f"{var} 缺失")
    elif got.strip().lower() != str(value).strip().lower():
        token_mismatch.append(f"{var}: {got!r} != {value!r}")
extra_vars = sorted(set(css_vars) - set(expected_vars))
check(
    "tokens.json ↔ tokens.css 一一对应",
    not token_mismatch and not extra_vars,
    "; ".join(token_mismatch[:4]) or f"{len(expected_vars)} 个变量一致" + (f"；多余 {extra_vars}" if extra_vars else "，无多余变量"),
)
counts = {k: len(v) for k, v in tokens.items() if k != "meta"}
check(
    "令牌数量 38（color12+font8+space10+radius5+shadow3）",
    counts == {"color": 12, "font": 8, "space": 10, "radius": 5, "shadow": 3},
    json.dumps(counts, ensure_ascii=False),
)

# ---------------------------------------------------------------- 3. 字面色值纪律
LITERAL_COLOR = re.compile(r"#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(")
color_offenders = []
for rel in ["reference/css/base.css", "reference/css/components.css"]:
    text = (ROOT / rel).read_text(encoding="utf-8")
    for m in LITERAL_COLOR.finditer(text):
        color_offenders.append(f"{rel}:{m.group(0)}")
html_text = (REF / "index.html").read_text(encoding="utf-8")
for m in re.finditer(r'style="([^"]*)"', html_text):
    if LITERAL_COLOR.search(m.group(1)):
        color_offenders.append(f"index.html inline style:{m.group(1)[:40]}")
check("tokens.css 之外无字面颜色（#hex / rgb / hsl）", not color_offenders, "; ".join(color_offenders[:6]) or "base.css / components.css / index.html 均为 0 处")

# ---------------------------------------------------------------- 4. 文案抽样
copy_deck = json.loads((ROOT / "assets/content/copy.json").read_text(encoding="utf-8"))
validation_js = (REF / "js/validation.js").read_text(encoding="utf-8")
html_required = [
    copy_deck["announce"],
    copy_deck["brand"]["copyright"],
    copy_deck["hero"]["eyebrow"],
    copy_deck["hero"]["title"][0],
    copy_deck["hero"]["title"][1],
    copy_deck["hero"]["lead"],
    copy_deck["hero"]["badge"],
    copy_deck["tiers"]["eyebrow"],
    copy_deck["tiers"]["title"],
    copy_deck["tiers"]["sub"],
    copy_deck["tiers"]["items"][0]["tag"],
    copy_deck["tiers"]["items"][1]["tag"],
    copy_deck["tiers"]["items"][2]["tag"],
    copy_deck["contents"]["note"],
    copy_deck["contents"]["items"][5]["desc"],
    copy_deck["timeline"]["note"],
    copy_deck["timeline"]["nodes"][3]["desc"],
    copy_deck["reviews"]["score"],
    copy_deck["reviews"]["items"][1]["author"],
    copy_deck["faq"]["items"][5]["q"],
    copy_deck["faq"]["items"][5]["a"],
    copy_deck["reserve"]["title"],
    copy_deck["reserve"]["note"],
    copy_deck["reserve"]["placeholder"]["phone"],
    copy_deck["reserve"]["qtyHint"],
    copy_deck["reserve"]["hint"],
    copy_deck["reserve"]["footerNote"],
]
missing_copy = [s for s in html_required if s not in html_text]
check("页面文案与 copy.json 抽样一致（HTML）", not missing_copy, f"{len(html_required) - len(missing_copy)}/{len(html_required)}" + (f"；缺 {missing_copy[:2]}" if missing_copy else ""))
js_required = [
    copy_deck["reserve"]["errors"]["name"],
    copy_deck["reserve"]["errors"]["phone"],
    copy_deck["reserve"]["errors"]["qty"],
]
missing_js_copy = [s for s in js_required if s not in validation_js]
check("校验文案与 copy.json 一致（validation.js）", not missing_js_copy, f"{len(js_required) - len(missing_js_copy)}/{len(js_required)}" + (f"；缺 {missing_js_copy}" if missing_js_copy else ""))
check("成功文案模板与 copy.json 一致（app.js）", "预订已登记（示例）：" in (REF / "js/app.js").read_text(encoding="utf-8"), "app.js 含固定前缀「预订已登记（示例）：」")

# ---------------------------------------------------------------- 5. PNG 尺寸
expected_png = {
    "assets/design/desktop-1440-light.png": (1440, 2520),
    "assets/design/mobile-390-light.png": (390, 1702),
    "assets/design/states/desktop-1440-tier-yihe-qty2.png": (1440, 2520),
    "assets/design/states/desktop-1440-faq-open.png": (1440, 2557),
    "assets/design/states/desktop-1440-form-errors.png": (1440, 2539),
    "assets/design/states/desktop-1440-form-success.png": (1440, 2520),
    "assets/design/states/mobile-390-drawer.png": (390, 844),
}
png_bad = []
for rel, want in expected_png.items():
    path = ROOT / rel
    if not path.is_file():
        png_bad.append(f"{rel}: 缺失")
        continue
    got = png_size(path)
    if got != want:
        png_bad.append(f"{rel}: {got} != {want}")
check("设计稿/状态图 PNG 尺寸正确", not png_bad, "; ".join(png_bad) or "7 张画板/状态图尺寸全部符合")

# ---------------------------------------------------------------- 6. HTML 结构
external = re.findall(r'(?:href|src)\s*=\s*"(https?://[^"]+)"', html_text)
check("参考实现无外部链接/资源", not external, f"外部引用 {len(external)} 个")
css_external = []
for css in (REF / "css").glob("*.css"):
    css_text = css.read_text(encoding="utf-8")
    if re.search(r"@import|url\(\s*['\"]?https?://", css_text):
        css_external.append(css.name)
check("CSS 无 @import / 外链 url()", not css_external, ", ".join(css_external) or "3 个样式文件均为本地手写")

ids = re.findall(r'\sid="([^"]+)"', html_text)
dup_ids = sorted({i for i in ids if ids.count(i) > 1})
check("HTML id 无重复", not dup_ids, f"{len(ids)} 个 id" + (f"；重复 {dup_ids}" if dup_ids else "，全部唯一"))

anchors = re.findall(r'href="#([^"]+)"', html_text)
bad_anchors = sorted({a for a in anchors if a not in ids})
check("锚点链接全部有效", not bad_anchors, f"{len(anchors)} 个锚点" + (f"；失效 {bad_anchors}" if bad_anchors else "，目标均存在"))

scroll_targets = re.findall(r'data-scroll="#([^"]+)"', html_text)
bad_scroll = sorted({t for t in scroll_targets if t not in ids})
check("data-scroll 目标全部存在", not bad_scroll, f"{len(scroll_targets)} 个按钮" + (f"；失效 {bad_scroll}" if bad_scroll else "：#reserve / #tiers"))

required_ids = [
    "top", "main", "hero", "hero-title", "tiers", "tiers-title", "contents", "contents-title",
    "timeline", "timeline-title", "reviews", "reviews-title", "faq", "faq-title", "reserve", "reserve-title",
    "reserve-status", "reserve-form", "f-name", "f-phone", "f-tier", "f-qty",
    "f-name-error", "f-phone-error", "f-tier-error", "f-qty-error",
    "qty-minus", "qty-plus", "qty-hint", "form-hint", "mobile-drawer", "drawer-title",
] + [f"faq-q-{i}" for i in range(1, 7)] + [f"faq-a-{i}" for i in range(1, 7)]
missing_ids = [i for i in required_ids if i not in ids]
check("关键节点 id 齐全", not missing_ids, ", ".join(missing_ids) or f"{len(required_ids)} 个必需 id 全部存在")

h1_count = len(re.findall(r"<h1\b", html_text))
check("唯一 h1", h1_count == 1, f"h1={h1_count}")
lang_ok = 'lang="zh-CN"' in html_text and 'name="viewport"' in html_text
check("lang=zh-CN 与 viewport 声明", lang_ok, "OK" if lang_ok else "缺失")
sections_total = len(re.findall(r'data-section="[a-z]+"', html_text))
sections_labelled = len(re.findall(r'<section[^>]*data-section="[a-z]+"[^>]*aria-labelledby="[a-z-]+"', html_text))
check("9 个区块均带 data-section，7 个 <section> 均以 aria-labelledby 指向标题", sections_total == 9 and sections_labelled == 7, f"data-section={sections_total}/9, aria-labelledby={sections_labelled}/7")

tier_cards = len(re.findall(r'class="tier-card(?: tier-card--featured)?"', html_text))
checked = len(re.findall(r'aria-checked="true"', html_text))
check("3 张档位卡（radiogroup），默认仅五谷选中", tier_cards == 3 and checked == 1 and 'role="radiogroup"' in html_text, f"cards={tier_cards}, aria-checked=true={checked}")

faq_items = len(re.findall(r'class="faq-item"', html_text))
faq_triggers = re.findall(r'class="faq-q"[^>]*aria-expanded="(true|false)"', html_text)
faq_panels = re.findall(r'class="faq-a"[^>]*\bhidden\b', html_text)
check(
    "FAQ 6 问且初始全部收起（aria-expanded=false、面板 hidden）",
    faq_items == 6 and len(faq_triggers) == 6 and all(v == "false" for v in faq_triggers) and len(faq_panels) == 6,
    f"items={faq_items}, triggers={len(faq_triggers)}, all_false={all(v == 'false' for v in faq_triggers)}, hidden_panels={len(faq_panels)}",
)

labels_ok = all(re.search(rf'<label[^>]*for="{cid}"', html_text) for cid in ("f-name", "f-phone", "f-tier", "f-qty"))
check("4 个表单控件均有 label for", labels_ok, "4/4")
described = all(f'aria-describedby="{e}"' in html_text for e in ("f-name-error", "f-phone-error", "f-tier-error", "qty-hint f-qty-error"))
check("4 个控件均以 aria-describedby 关联错误/合计节点", described, "4/4")

ref_js = "\n".join(p.read_text(encoding="utf-8") for p in (REF / "js").glob("*.js"))
network_calls = re.findall(r"\b(fetch|XMLHttpRequest|WebSocket|sendBeacon)\b", ref_js)
check("参考实现脚本无网络调用", not network_calls, f"命中 {len(network_calls)} 处")
inline_handlers = re.findall(r'\son[a-z]+="', html_text)
check("HTML 无内联事件处理器", not inline_handlers, f"命中 {len(inline_handlers)} 处")

# ---------------------------------------------------------------- 7. Rubric 编号
rubric = (ROOT / "rubric.md").read_text(encoding="utf-8")
prefix_expected = {"V": 14, "F": 16, "Q": 12}
rubric_problems = []
for prefix, expected in prefix_expected.items():
    found = [int(m.group(1)) for m in re.finditer(rf"^\|\s*{prefix}(\d+)\b", rubric, flags=re.M)]
    if not found:
        rubric_problems.append(f"{prefix}: 未找到条目")
        continue
    if found != list(range(1, expected + 1)):
        rubric_problems.append(f"{prefix}: 编号 {found} 应为 1..{expected}")
check("rubric 编号连续且数量正确", not rubric_problems, "; ".join(rubric_problems) or "V1–V14 / F1–F16 / Q1–Q12 连续")
rubric_rows = re.findall(r"^\|\s*[VFQ]\d+\b.*\|\s*$", rubric, flags=re.M)
bad_rows = [r[:24] for r in rubric_rows if r.count("|") < 5]
check("rubric 每条含判定方法列", not bad_rows, f"{len(rubric_rows)} 行；缺列 {len(bad_rows)}")
check("rubric 标注必过项 ★（≥15）", rubric.count("★") >= 15, f"★ 出现 {rubric.count('★')} 次")
spec_text = (ROOT / "spec.md").read_text(encoding="utf-8")
spec_ids = re.findall(r"\*\*(S[123]\.\d)", spec_text)
expected_spec = [f"S1.{i}" for i in range(1, 7)] + [f"S2.{i}" for i in range(1, 7)] + [f"S3.{i}" for i in range(1, 7)]
check("spec 编号 S1.1–S3.6 齐全", spec_ids == expected_spec, f"{len(spec_ids)} 条")

# ---------------------------------------------------------------- 8. 禁词与密钥
TEXT_SUFFIXES = {".md", ".html", ".css", ".js", ".mjs", ".json", ".py", ".txt"}
BANNED = [
    "微信", "支付宝", "淘宝", "天猫", "京东", "抖音", "小红书", "拼多多", "美团",
    "腾讯", "阿里巴巴", "字节跳动", "星巴克", "瑞幸", "华为",
    "患者", "病历", "身份证", "住院号", "门诊号",
]
SECRET_PATTERNS = [
    r"cph_[A-Za-z0-9]{8,}",
    r"sk-[A-Za-z0-9]{16,}",
    r"Bearer\s+[A-Za-z0-9._-]{10,}",
    r"CLAWHUNT_API_KEY\s*=\s*\S+",
]
banned_hits: list[str] = []
secret_hits: list[str] = []
for path in ROOT.rglob("*"):
    if not path.is_file() or path.suffix.lower() not in TEXT_SUFFIXES:
        continue
    rel = path.relative_to(ROOT).as_posix()
    if rel == "verify.py" or rel.startswith("reference/tests/"):
        continue
    text = path.read_text(encoding="utf-8", errors="ignore")
    for word in BANNED:
        if word in text:
            banned_hits.append(f"{rel}:{word}")
    for pattern in SECRET_PATTERNS:
        if re.search(pattern, text):
            secret_hits.append(f"{rel}:<redacted>")
check("禁词扫描（真实品牌/隐私字段）", not banned_hits, "; ".join(banned_hits[:6]) or "无命中")
check("密钥/凭据扫描", not secret_hits, "; ".join(secret_hits[:4]) or "无凭据、无 Bearer、无 API Key")
fictional = all("虚构" in (ROOT / rel).read_text(encoding="utf-8") for rel in ["assets/content/copy.json", "SOURCES.md", "spec.md"])
check("虚构声明覆盖文案与文档", fictional, "copy.json / SOURCES.md / spec.md 均含“虚构”")

# ---------------------------------------------------------------- 9. 单测
node = shutil.which("node")
if node:
    test_files = ["tests/pricing.test.mjs", "tests/validation.test.mjs"]
    proc = subprocess.run([node, "--test", *test_files], cwd=REF, capture_output=True, text=True)
    passed = re.search(r"# pass (\d+)", proc.stdout)
    failed = re.search(r"# fail (\d+)", proc.stdout)
    n_pass = int(passed.group(1)) if passed else 0
    n_fail = int(failed.group(1)) if failed else 0
    check("参考实现单测（node --test）", proc.returncode == 0 and n_pass == 14 and n_fail == 0, f"pass={n_pass} fail={n_fail}")
else:
    check("参考实现单测（node --test）", False, "未找到 node，可手动在 reference/ 执行 node --test tests/*.test.mjs")

# ---------------------------------------------------------------- 汇总
passed_n = sum(1 for _, ok, _ in checks if ok)
print("-" * 62)
print(f"TOTAL {passed_n}/{len(checks)} checks passed")
if passed_n == len(checks):
    print("ALL CHECKS PASSED · 题包可交付")
    sys.exit(0)
print("VERIFY FAILED · 请修复上面的 FAIL 项")
sys.exit(1)
