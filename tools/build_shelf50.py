#!/usr/bin/env python3
"""Shelf 50: Spiritual Exercises of St. Ignatius. OCR via IA."""
import html
import re
from pathlib import Path

text = (Path.home() / "workspace/holy-shelf-src/shelf50/exercises.txt").read_text(
    encoding="utf-8", errors="replace")
m = re.search(r"<pre>(.*?)</pre>", text, re.S)
if m:
    text = html.unescape(m.group(1))
ps = []
for p in re.split(r"\n\s*\n", text):
    p = re.sub(r"\s+", " ", p).strip()
    if len(p) > 60 and "Digitized by" not in p:
        ps.append(p)
rows = [f"IGNATIUS {i // 25 + 1}:{i % 25 + 1} {p}" for i, p in enumerate(ps)]
out = Path.home() / "workspace/holy-shelf/data"
header = "# Spiritual Exercises of St. Ignatius of Loyola (1548). PD. OCR via IA.\n"
(out / "jesuit-spiritual-exercises.txt").write_text(header + "\n".join(rows) + "\n", encoding="utf-8")
print(len(rows))
