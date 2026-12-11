#!/usr/bin/env python3
"""Shelf 13: Atharvaveda (Whitney) + Yasna & Gathas (Mills). OCR paragraph import."""
import re
from pathlib import Path

SRC = Path.home() / "workspace/holy-shelf-src/shelf13"
OUT = Path.home() / "workspace/holy-shelf/data"

def paras(text):
    out = []
    for p in re.split(r"\n\s*\n", text):
        p = re.sub(r"\s+", " ", p).strip()
        if len(p) > 60 and "Digitized by" not in p and "Google" not in p[:40]:
            out.append(p)
    return out

def chunk(code, ps, per=40):
    return [f"{code} {i // per + 1}:{i % per + 1} {p}" for i, p in enumerate(ps)]

ath = paras((SRC / "atharva1.txt").read_text(encoding="utf-8", errors="replace")) + \
      paras((SRC / "atharva2.txt").read_text(encoding="utf-8", errors="replace"))
rows = chunk("ATHARVA", ath)
(OUT / "hindu-atharvaveda-whitney.txt").write_text(
    "# Atharva-Veda Samhita, translated by William Dwight Whitney (1905).\n"
    "# Public domain in the USA. OCR via Internet Archive, commentary included.\n"
    + "\n".join(rows) + "\n", encoding="utf-8")
print("atharva", len(rows))

yas = paras((SRC / "yasna.txt").read_text(encoding="utf-8", errors="replace"))
rows = chunk("YASNA", yas)
(OUT / "zoroastrian-yasna-mills.txt").write_text(
    "# The Zend-Avesta Part III: Yasna, Visparad, Afrinagan, Gahs, translated by L. H. Mills (1887).\n"
    "# Sacred Books of the East vol. XXXI, public domain. OCR via Internet Archive.\n"
    + "\n".join(rows) + "\n", encoding="utf-8")
print("yasna", len(rows))
