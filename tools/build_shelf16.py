#!/usr/bin/env python3
"""Shelf 16: Lotus Sutra (Kern 1884). OCR paragraph import."""
import re
from pathlib import Path

SRC = Path.home() / "workspace/holy-shelf-src/shelf16/lotus.txt"
OUT = Path.home() / "workspace/holy-shelf/data/buddhist-lotus-sutra-kern.txt"

ps = []
for p in re.split(r"\n\s*\n", SRC.read_text(encoding="utf-8", errors="replace")):
    p = re.sub(r"\s+", " ", p).strip()
    if len(p) > 60 and "Digitized by" not in p:
        ps.append(p)
rows = [f"LOTUS {i // 40 + 1}:{i % 40 + 1} {p}" for i, p in enumerate(ps)]
OUT.write_text("# The Saddharma-Pundarika (Lotus of the True Law), translated by H. Kern (1884).\n"
               "# Sacred Books of the East vol. XXI, public domain. OCR via Internet Archive.\n"
               + "\n".join(rows) + "\n", encoding="utf-8")
print(len(rows))
