# Signature font

`Signature-subset.woff2` is a per-character subset of **Dancing Script 700**, requested from
Google Fonts with the `text=` parameter and re-saved as woff2 by `subset-signature-font.py`.
It contains only the glyphs the site name needs and nothing else — currently 22 codepoints for
`" Bùi Đức Hùng Bui Duc Hung"`.

- Upstream: https://github.com/googlefonts/DancingScript — Copyright 2016 The Dancing Script Project Authors
- License: SIL Open Font License 1.1 (`OFL.txt`, fetched by the script and required to stay beside the font)
- Family name served as `Signature`, never `Dancing Script`: under the OFL a modified version —
  and a subset is a modification — may not be distributed under a Reserved Font Name.

Regenerate it whenever the name in `src/config.ts` changes:

```bash
python subset-signature-font.py "Bùi Đức Hùng"
```

The script verifies the written file's `cmap` and exits non-zero listing any missing
character, which is the only reliable glyph check available — the browser reports a subset
font as covering characters it does not contain.
