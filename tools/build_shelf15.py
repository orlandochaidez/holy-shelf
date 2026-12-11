#!/usr/bin/env python3
"""Shelf 15: Buddhist Legends (Dhammapada Commentary, Burlingame 1921)."""
import re
from pathlib import Path

SRC = Path.home() / "workspace/holy-shelf-src/shelf15"
OUT = Path.home() / "workspace/holy-shelf/data"

ps = []
for name in ["buddhistlegends01buddgoog.txt", "buddhistlegends02buddgoog.txt",
             "buddhistlegends03buddgoog.txt"]:
    text = (SRC / name).read_text(encoding="utf-8", errors="replace")
    for p in re.split(r"\n\s*\n", text):
        p = re.sub(r"\s+", " ", p).strip()
        if len(p) > 60 and "Digitized by" not in p:
            ps.append(p)
rows = [f"LEGENDS {i // 40 + 1}:{i % 40 + 1} {p}" for i, p in enumerate(ps)]
half = len(rows) // 2
header = ("# Buddhist Legends: Dhammapada Commentary, translated by E. W. Burlingame (1921).\n"
          "# Harvard Oriental Series, public domain in the USA. OCR via Internet Archive.\n")
(OUT / "buddhist-legends-burlingame-1.txt").write_text(header + "\n".join(rows[:half]) + "\n", encoding="utf-8")
(OUT / "buddhist-legends-burlingame-2.txt").write_text("\n".join(rows[half:]) + "\n", encoding="utf-8")
print(len(rows))
