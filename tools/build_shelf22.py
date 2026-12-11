#!/usr/bin/env python3
"""Shelf 22: Vinaya Texts (SBE XIII, XVII, XX, 1881-85)."""
import html
import re
from pathlib import Path

SRC = Path.home() / "workspace/holy-shelf-src/shelf22"
ps = []
for name in ["vinaya1.txt", "vinaya2.txt", "vinaya3.txt"]:
    text = (SRC / name).read_text(encoding="utf-8", errors="replace")
    m = re.search(r"<pre>(.*?)</pre>", text, re.S)
    if m:
        text = html.unescape(m.group(1))
    for p in re.split(r"\n\s*\n", text):
        p = re.sub(r"\s+", " ", p).strip()
        if len(p) > 60 and "Digitized by" not in p:
            ps.append(p)
rows = [f"VINAYA {i // 40 + 1}:{i % 40 + 1} {p}" for i, p in enumerate(ps)]
half = len(rows) // 2
out = Path.home() / "workspace/holy-shelf/data"
header = ("# Vinaya Texts, translated by T. W. Rhys Davids & H. Oldenberg (1881-1885).\n"
          "# Sacred Books of the East vols. XIII, XVII, XX, public domain. OCR via Internet Archive.\n")
(out / "buddhist-vinaya-texts-1.txt").write_text(header + "\n".join(rows[:half]) + "\n", encoding="utf-8")
(out / "buddhist-vinaya-texts-2.txt").write_text("\n".join(rows[half:]) + "\n", encoding="utf-8")
print(len(rows))
