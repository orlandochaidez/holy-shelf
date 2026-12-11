#!/usr/bin/env python3
"""Shelf 20: Questions of King Milinda (Rhys Davids 1890-94, SBE XXXV-XXXVI)."""
import re
from pathlib import Path

SRC = Path.home() / "workspace/holy-shelf-src/shelf20"
ps = []
for name in ["milinda1.txt", "milinda2.txt"]:
    for p in re.split(r"\n\s*\n", (SRC / name).read_text(encoding="utf-8", errors="replace")):
        p = re.sub(r"\s+", " ", p).strip()
        if len(p) > 60 and "Digitized by" not in p:
            ps.append(p)
rows = [f"MILINDA {i // 40 + 1}:{i % 40 + 1} {p}" for i, p in enumerate(ps)]
out = Path.home() / "workspace/holy-shelf/data/buddhist-milinda-rhysdavids.txt"
out.write_text("# The Questions of King Milinda, translated by T. W. Rhys Davids (1890-1894).\n"
               "# Sacred Books of the East vols. XXXV-XXXVI, public domain. OCR via Internet Archive.\n"
               + "\n".join(rows) + "\n", encoding="utf-8")
print(len(rows))
