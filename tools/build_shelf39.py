#!/usr/bin/env python3
"""Shelf 39: Confucian Four Books (Legge). OCR via Internet Archive."""
import html
import re
from pathlib import Path

text = (Path.home() / "workspace/holy-shelf-src/shelf39/fourbooks.txt").read_text(
    encoding="utf-8", errors="replace")
m = re.search(r"<pre>(.*?)</pre>", text, re.S)
if m:
    text = html.unescape(m.group(1))
ps = []
for p in re.split(r"\n\s*\n", text):
    p = re.sub(r"\s+", " ", p).strip()
    if len(p) > 60 and "Digitized by" not in p:
        ps.append(p)
rows = [f"FOURBOOKS {i // 25 + 1}:{i % 25 + 1} {p}" for i, p in enumerate(ps)]
out = Path.home() / "workspace/holy-shelf/data"
header = ("# The Four Books: Analects, Great Learning, Doctrine of the Mean, Mencius, "
          "trans. James Legge. Public domain. OCR via Internet Archive.\n")
half = len(rows) // 2
(out / "confucian-four-books-1.txt").write_text(header + "\n".join(rows[:half]) + "\n", encoding="utf-8")
(out / "confucian-four-books-2.txt").write_text("\n".join(rows[half:]) + "\n", encoding="utf-8")
print(len(rows))
