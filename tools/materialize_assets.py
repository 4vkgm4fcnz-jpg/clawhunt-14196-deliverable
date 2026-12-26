#!/usr/bin/env python3
"""把仓库内以 base64 文本存放的设计稿/状态图还原为 PNG（逐字节可校验）。

用法：在仓库根目录执行 `python3 tools/materialize_assets.py`
输出：assets/design/*.png 与 assets/design/states/*.png（幂等，已存在也会重写并校验）
校验：每张图还原后的 SHA-256 必须等于 EXPECTED_SHA256，否则抛出 AssertionError。
"""
import base64
import hashlib
import pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
TARGETS = [
    "assets/design/desktop-1440-light.png",
    "assets/design/mobile-390-light.png",
    "assets/design/states/desktop-1440-tier-yihe-qty2.png",
    "assets/design/states/desktop-1440-faq-open.png",
    "assets/design/states/desktop-1440-form-errors.png",
    "assets/design/states/desktop-1440-form-success.png",
    "assets/design/states/mobile-390-drawer.png"
]
EXPECTED_SHA256 = {
    "assets/design/desktop-1440-light.png": "ec914e71a98318a6c5b62e7d1d16c95ab66d920c9e0d686fc33d1bd46a56878e",
    "assets/design/mobile-390-light.png": "d3265b7b994262ac772d9233e16f471bca2c8dd05df28ed33788e9f795efc558",
    "assets/design/states/desktop-1440-tier-yihe-qty2.png": "8eee5d49f6f43957a2ae4f5059b64391014bc25c082a236bd439cac53d6a936a",
    "assets/design/states/desktop-1440-faq-open.png": "85308925f99b1c3b7b9c5948a62bfbeb5347d90a12250a28ad49658576efce00",
    "assets/design/states/desktop-1440-form-errors.png": "6988581f1e39a044897d95e79cf0a8b21c8060fb949dfae7f50b1f23687ae2bc",
    "assets/design/states/desktop-1440-form-success.png": "e6bc3e1570ab63d953f09697a7602aabb6e093b136f24c2f60768682e4a5811a",
    "assets/design/states/mobile-390-drawer.png": "dc2f379e98316aad1c47d0aa441fb1c2eb39e08d1ed1a6cb9fac61831f88b820"
}


def main() -> None:
    for rel in TARGETS:
        src = ROOT / (rel + ".b64")
        dst = ROOT / rel
        dst.parent.mkdir(parents=True, exist_ok=True)
        dst.write_bytes(base64.b64decode(src.read_text()))
        got = hashlib.sha256(dst.read_bytes()).hexdigest()
        assert got == EXPECTED_SHA256[rel], f"{rel}: sha256 mismatch"
        print(f"OK {rel} {dst.stat().st_size} bytes sha256={got[:12]}")


if __name__ == "__main__":
    main()
