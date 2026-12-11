#!/usr/bin/env python3
"""Shelf 17: Sutta Nipata (Fausboll 1881, SBE X part II)."""
import re
from pathlib import Path

lines = (Path.home() / "workspace/holy-shelf-src/shelf17/sbe10.txt").read_text(
    encoding="utf-8", errors="replace").splitlines()
body = "\n".join(lines[10687:])
ps = []
for p in re.split(r"\n\s*\n", body):
    p = re.sub(r"\s+", " ", p).strip()
    if len(p) > 60 and "Digitized by" not in p:
        ps.append(p)
rows = [f"SUTTANIPATA {i // 40 + 1}:{i % 40 + 1} {p}" for i, p in enumerate(ps)]
out = Path.home() / "workspace/holy-shelf/data/buddhist-sutta-nipata-fausboll.txt"
out.write_text("# The Sutta-Nipata, translated by V. Fausboll (1881).\n"
               "# Sacred Books of the East vol. X, public domain. OCR via Internet Archive.\n"
               + "\n".join(rows) + "\n", encoding="utf-8")
print(len(rows))
