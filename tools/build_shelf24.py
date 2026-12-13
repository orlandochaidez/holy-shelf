#!/usr/bin/env python3
"""Shelf 24: Martyrs Mirror (van Braght 1660; English 1886). OCR via Internet Archive."""
import html
import re
from pathlib import Path

text = (Path.home() / "workspace/holy-shelf-src/shelf24/martyrs.txt").read_text(
    encoding="utf-8", errors="replace")
m = re.search(r"<pre>(.*?)</pre>", text, re.S)
if m:
    text = html.unescape(m.group(1))
ps = []
for p in re.split(r"\n\s*\n", text):
    p = re.sub(r"\s+", " ", p).strip()
    if len(p) > 60 and "Digitized by" not in p:
        ps.append(p)
rows = [f"MARTYRS {i // 40 + 1}:{i % 40 + 1} {p}" for i, p in enumerate(ps)]
out = Path.home() / "workspace/holy-shelf/data"
header = ("# The Bloody Theater, or Martyrs Mirror, by Thieleman J. van Braght (1660).\n"
          "# English edition 1886, public domain. OCR via Internet Archive.\n")
third = len(rows) // 3
for i, chunk in enumerate([rows[:third], rows[third:2 * third], rows[2 * third:]], 1):
    (out / f"amish-martyrs-mirror-{i}.txt").write_text(
        (header if i == 1 else "") + "\n".join(chunk) + "\n", encoding="utf-8")
print(len(rows))
