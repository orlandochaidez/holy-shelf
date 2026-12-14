#!/usr/bin/env python3
"""Shelf 44: Doctrine and Covenants (1908 ed.). OCR via Internet Archive."""
import html
import re
from pathlib import Path

text = (Path.home() / "workspace/holy-shelf-src/shelf44/dc.txt").read_text(
    encoding="utf-8", errors="replace")
m = re.search(r"<pre>(.*?)</pre>", text, re.S)
if m:
    text = html.unescape(m.group(1))
ps = []
for p in re.split(r"\n\s*\n", text):
    p = re.sub(r"\s+", " ", p).strip()
    if len(p) > 60 and "Digitized by" not in p:
        ps.append(p)
rows = [f"DC {i // 25 + 1}:{i % 25 + 1} {p}" for i, p in enumerate(ps)]
out = Path.home() / "workspace/holy-shelf/data"
header = ("# The Doctrine and Covenants (1908 edition). Public domain. "
          "OCR via Internet Archive.\n")
half = len(rows) // 2
(out / "mormon-doctrine-covenants-1.txt").write_text(header + "\n".join(rows[:half]) + "\n", encoding="utf-8")
(out / "mormon-doctrine-covenants-2.txt").write_text("\n".join(rows[half:]) + "\n", encoding="utf-8")
print(len(rows))
