#!/usr/bin/env python3
"""Shelf 41: Ellen G. White, Steps to Christ (1892). OCR via Internet Archive."""
import html
import re
from pathlib import Path

text = (Path.home() / "workspace/holy-shelf-src/shelf41/steps.txt").read_text(
    encoding="utf-8", errors="replace")
m = re.search(r"<pre>(.*?)</pre>", text, re.S)
if m:
    text = html.unescape(m.group(1))
ps = []
for p in re.split(r"\n\s*\n", text):
    p = re.sub(r"\s+", " ", p).strip()
    if len(p) > 60 and "Digitized by" not in p:
        ps.append(p)
rows = [f"STEPS {i // 25 + 1}:{i % 25 + 1} {p}" for i, p in enumerate(ps)]
out = Path.home() / "workspace/holy-shelf/data"
header = ("# Ellen G. White, Steps to Christ (1892). Public domain. "
          "OCR via Internet Archive.\n")
(out / "adventist-steps-to-christ.txt").write_text(header + "\n".join(rows) + "\n", encoding="utf-8")
print(len(rows))
