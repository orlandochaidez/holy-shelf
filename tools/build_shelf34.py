#!/usr/bin/env python3
"""Shelf 34: Westminster Confession + Catechisms (1646-47), 1732 ed. OCR."""
import html
import re
from pathlib import Path

text = (Path.home() / "workspace/holy-shelf-src/shelf34/west.txt").read_text(
    encoding="utf-8", errors="replace")
m = re.search(r"<pre>(.*?)</pre>", text, re.S)
if m:
    text = html.unescape(m.group(1))
ps = []
for p in re.split(r"\n\s*\n", text):
    p = re.sub(r"\s+", " ", p).strip()
    if len(p) > 50 and "Digitized by" not in p:
        ps.append(p)
rows = [f"WEST {i // 25 + 1}:{i % 25 + 1} {p}" for i, p in enumerate(ps)]
out = Path.home() / "workspace/holy-shelf/data/presbyterian-westminster.txt"
out.write_text("# Westminster Confession of Faith with Larger and Shorter Catechisms\n"
               "# (1646-47), 1732 edition, public domain. OCR via Internet Archive.\n"
               + "\n".join(rows) + "\n", encoding="utf-8")
print(len(rows))
