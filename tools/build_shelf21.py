#!/usr/bin/env python3
"""Shelf 21: Buddhist Mahayana Texts (SBE XLIX, 1894)."""
import re
from pathlib import Path

SRC = Path.home() / "workspace/holy-shelf-src/shelf21"
ps = []
for name in ["maha1.txt", "maha2.txt"]:
    for p in re.split(r"\n\s*\n", (SRC / name).read_text(encoding="utf-8", errors="replace")):
        p = re.sub(r"\s+", " ", p).strip()
        if len(p) > 60 and "Digitized by" not in p:
            ps.append(p)
rows = [f"MAHAYANA {i // 40 + 1}:{i % 40 + 1} {p}" for i, p in enumerate(ps)]
out = Path.home() / "workspace/holy-shelf/data/buddhist-mahayana-texts.txt"
out.write_text("# Buddhist Mahayana Texts, Sacred Books of the East vol. XLIX (1894).\n"
               "# Public domain. OCR via Internet Archive.\n"
               + "\n".join(rows) + "\n", encoding="utf-8")
print(len(rows))
