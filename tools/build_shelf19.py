#!/usr/bin/env python3
"""Shelf 19: Jataka Tales vols 1-2 (Cowell ed. 1895)."""
import re
from pathlib import Path

SRC = Path.home() / "workspace/holy-shelf-src/shelf19"
ps = []
for name in ["jataka1.txt", "jataka2.txt"]:
    for p in re.split(r"\n\s*\n", (SRC / name).read_text(encoding="utf-8", errors="replace")):
        p = re.sub(r"\s+", " ", p).strip()
        if len(p) > 60 and "Digitized by" not in p:
            ps.append(p)
rows = [f"JATAKA {i // 40 + 1}:{i % 40 + 1} {p}" for i, p in enumerate(ps)]
out = Path.home() / "workspace/holy-shelf/data/buddhist-jataka-cowell.txt"
out.write_text("# The Jataka, or Stories of the Buddha's Former Births, ed. E. B. Cowell (1895), vols. 1-2.\n"
               "# Public domain. OCR via Internet Archive.\n"
               + "\n".join(rows) + "\n", encoding="utf-8")
print(len(rows))
