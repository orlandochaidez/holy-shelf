#!/usr/bin/env python3
"""Shelf 18: Buddhist Suttas (Rhys Davids 1881, SBE XI)."""
import re
from pathlib import Path

text = (Path.home() / "workspace/holy-shelf-src/shelf18/suttas.txt").read_text(
    encoding="utf-8", errors="replace")
ps = []
for p in re.split(r"\n\s*\n", text):
    p = re.sub(r"\s+", " ", p).strip()
    if len(p) > 60 and "Digitized by" not in p:
        ps.append(p)
rows = [f"SUTTAS {i // 40 + 1}:{i % 40 + 1} {p}" for i, p in enumerate(ps)]
out = Path.home() / "workspace/holy-shelf/data/buddhist-suttas-rhysdavids.txt"
out.write_text("# Buddhist Suttas, translated by T. W. Rhys Davids (1881).\n"
               "# Sacred Books of the East vol. XI, public domain. OCR via Internet Archive.\n"
               + "\n".join(rows) + "\n", encoding="utf-8")
print(len(rows))
