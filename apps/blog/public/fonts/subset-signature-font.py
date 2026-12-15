"""Regenerate the signature display font used by .hero-accent and .site-name.

The FLIP signature animation (src/signature-animation.ts) renders the author name in this
font, so the subset must cover every glyph in the strings passed to --text. Google's
subsetter does the trimming; we re-wrap to woff2 and verify the cmap before writing.

    python apps/blog/public/fonts/subset-signature-font.py "Bùi Đức Hùng" "Bui Duc Hung"

Requires: pip install fonttools brotli
"""

import io
import re
import sys
import urllib.parse
import urllib.request
from pathlib import Path

from fontTools.ttLib import TTFont

FAMILY = "Dancing Script"
WEIGHT = "700"
# SIL OFL 1.1 — https://openfontlicense.org
LICENSE_URL = "https://raw.githubusercontent.com/google/fonts/main/ofl/dancingscript/OFL.txt"
CHROME_UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36"
HERE = Path(__file__).resolve().parent
OUT_FONT = HERE / "Signature-subset.woff2"
OUT_LICENSE = HERE / "OFL.txt"
DEFAULT_NAMES = ["Bùi Đức Hùng", "Bui Duc Hung"]


def fetch(url: str) -> bytes:
    request = urllib.request.Request(url, headers={"User-Agent": CHROME_UA})
    return urllib.request.urlopen(request, timeout=60).read()


def main() -> int:
    text = " " + " ".join(sys.argv[1:] or DEFAULT_NAMES)
    needed = set(text)

    query = urllib.parse.quote(f"{FAMILY}:wght@{WEIGHT}", safe=":@")
    css_url = f"https://fonts.googleapis.com/css2?family={query}&text={urllib.parse.quote(text)}"
    css = fetch(css_url).decode("utf-8")
    match = re.search(r"url\((https://[^)]+)\)", css)
    if not match:
        print(f"FAIL: no font url in css2 response for {FAMILY} {WEIGHT}", file=sys.stderr)
        return 1

    font = TTFont(io.BytesIO(fetch(match.group(1))))
    font.flavor = "woff2"
    font.save(OUT_FONT)

    if not OUT_LICENSE.exists():
        OUT_LICENSE.write_bytes(fetch(LICENSE_URL))

    written = set(TTFont(str(OUT_FONT)).getBestCmap())
    missing = "".join(sorted(c for c in needed if ord(c) not in written))
    print(f"wrote {OUT_FONT.name}: {len(written)} codepoints, {OUT_FONT.stat().st_size} bytes")
    if missing:
        print(f"MISSING GLYPHS: {missing}", file=sys.stderr)
        return 1
    print("MISSING: ok")
    return 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    raise SystemExit(main())
