#!/usr/bin/env python3
"""Shelf 14: White Yajurveda + Samaveda (Griffith). OCR paragraph import."""
import re
from pathlib import Path

SRC = Path.home() / "workspace/holy-shelf-src/shelf14"
OUT = Path.home() / "workspace/holy-shelf/data"

def paras(text):
    out = []
    for p in re.split(r"\n\s*\n", text):
        p = re.sub(r"\s+", " ", p).strip()
        if len(p) > 60 and "Digitized by" not in p:
            out.append(p)
    return out

def chunk(code, ps, per=40):
    return [f"{code} {i // per + 1}:{i % per + 1} {p}" for i, p in enumerate(ps)]

for code, src, name, header in [
    ("YAJUR", "yajur.txt", "hindu-yajurveda-griffith.txt",
     "# The Texts of the White Yajurveda, translated by Ralph T. H. Griffith (1899).\n# Public domain. OCR via Internet Archive."),
    ("SAMA", "sama.txt", "hindu-samaveda-griffith.txt",
     "# The Hymns of the Samaveda, translated by Ralph T. H. Griffith (1893).\n# Public domain. OCR via Internet Archive."),
]:
    rows = chunk(code, paras((SRC / src).read_text(encoding="utf-8", errors="replace")))
    (OUT / name).write_text(header + "\n" + "\n".join(rows) + "\n", encoding="utf-8")
    print(name, len(rows))
