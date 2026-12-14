#!/usr/bin/env python3
"""Shelf 47: Bundahishn etc. (West, SBE V). OCR via Internet Archive."""
import html
import re
from pathlib import Path

text = (Path.home() / "workspace/holy-shelf-src/shelf47/bundahishn.txt").read_text(
    encoding="utf-8", errors="replace")
m = re.search(r"<pre>(.*?)</pre>", text, re.S)
if m:
    text = html.unescape(m.group(1))
ps = []
for p in re.split(r"\n\s*\n", text):
    p = re.sub(r"\s+", " ", p).strip()
    if len(p) > 60 and "Digitized by" not in p:
        ps.append(p)
rows = [f"BUNDAHISHN {i // 25 + 1}:{i % 25 + 1} {p}" for i, p in enumerate(ps)]
out = Path.home() / "workspace/holy-shelf/data"
header = ("# Pahlavi Texts I: Bundahishn, Bahman Yasht, Shayast La-Shayast, "
          "trans. E.W. West (SBE V). Public domain. OCR via Internet Archive.\n")
half = len(rows) // 2
(out / "zoroastrian-bundahishn-1.txt").write_text(header + "\n".join(rows[:half]) + "\n", encoding="utf-8")
(out / "zoroastrian-bundahishn-2.txt").write_text("\n".join(rows[half:]) + "\n", encoding="utf-8")
print(len(rows))
