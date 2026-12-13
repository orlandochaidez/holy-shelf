#!/usr/bin/env python3
"""Shelf 26: Ausbund, the Amish hymnal (1564), German. OCR via Internet Archive."""
import html
import re
from pathlib import Path

text = (Path.home() / "workspace/holy-shelf-src/shelf26/ausbund.txt").read_text(
    encoding="utf-8", errors="replace")
m = re.search(r"<pre>(.*?)</pre>", text, re.S)
if m:
    text = html.unescape(m.group(1))
ps = []
for p in re.split(r"\n\s*\n", text):
    p = re.sub(r"\s+", " ", p).strip()
    if len(p) > 40 and "Digitized by" not in p:
        ps.append(p)
rows = [f"AUSBUND {i // 25 + 1}:{i % 25 + 1} {p}" for i, p in enumerate(ps)]
out = Path.home() / "workspace/holy-shelf/data/amish-ausbund.txt"
out.write_text("# Ausbund (1564), the Amish hymnal, in German. Public domain.\n"
               "# OCR via Internet Archive.\n" + "\n".join(rows) + "\n", encoding="utf-8")
print(len(rows))
