#!/usr/bin/env python3
"""Shelf 25: The Upanishads complete, Max Muller SBE I + XV (1879/1884)."""
import html
import re
from pathlib import Path

src = Path.home() / "workspace/holy-shelf-src/shelf25"
out = Path.home() / "workspace/holy-shelf/data"
rows = []
for code, fname in [("UPAN1", "up1.txt"), ("UPAN2", "up2.txt")]:
    text = (src / fname).read_text(encoding="utf-8", errors="replace")
    m = re.search(r"<pre>(.*?)</pre>", text, re.S)
    if m:
        text = html.unescape(m.group(1))
    ps = []
    for p in re.split(r"\n\s*\n", text):
        p = re.sub(r"\s+", " ", p).strip()
        if len(p) > 60 and "Digitized by" not in p:
            ps.append(p)
    rows += [f"{code} {i // 30 + 1}:{i % 30 + 1} {p}" for i, p in enumerate(ps)]
    print(code, len(ps))
header = ("# The Upanishads, translated by F. Max Muller, Sacred Books of the East "
          "vols. I (1879) and XV (1884), public domain. OCR via Internet Archive.\n")
half = len(rows) // 2
(out / "upanishads-muller-1.txt").write_text(header + "\n".join(rows[:half]) + "\n", encoding="utf-8")
(out / "upanishads-muller-2.txt").write_text("\n".join(rows[half:]) + "\n", encoding="utf-8")
print(len(rows))
