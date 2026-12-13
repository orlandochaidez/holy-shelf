#!/usr/bin/env python3
"""Shelf 29: Paradise of the Holy Fathers, Budge trans. (1907), public domain."""
import html
import re
from pathlib import Path

src = Path.home() / "workspace/holy-shelf-src/shelf29"
rows = []
for code, fname in [("PARA1", "p1.txt"), ("PARA2", "p2.txt")]:
    text = (src / fname).read_text(encoding="utf-8", errors="replace")
    m = re.search(r"<pre>(.*?)</pre>", text, re.S)
    if m:
        text = html.unescape(m.group(1))
    ps = []
    for p in re.split(r"\n\s*\n", text):
        p = re.sub(r"\s+", " ", p).strip()
        if len(p) > 60 and "Digitized by" not in p:
            ps.append(p)
    rows += [f"{code} {i // 25 + 1}:{i % 25 + 1} {p}" for i, p in enumerate(ps)]
    print(code, len(ps))
out = Path.home() / "workspace/holy-shelf/data"
header = ("# The Paradise, or Garden of the Holy Fathers, translated by "
          "E. A. Wallis Budge (1907), public domain. OCR via Internet Archive.\n")
half = len(rows) // 2
(out / "orthodox-paradise-fathers-1.txt").write_text(header + "\n".join(rows[:half]) + "\n", encoding="utf-8")
(out / "orthodox-paradise-fathers-2.txt").write_text("\n".join(rows[half:]) + "\n", encoding="utf-8")
print(len(rows))
