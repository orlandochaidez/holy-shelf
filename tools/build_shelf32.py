#!/usr/bin/env python3
"""Shelf 32: Nihongi, Aston trans. 2 vols (1896), public domain."""
import html
import re
from pathlib import Path

src = Path.home() / "workspace/holy-shelf-src/shelf32"
out = Path.home() / "workspace/holy-shelf/data"
header = ("# Nihongi: Chronicles of Japan, translated by W. G. Aston (1896), "
          "public domain. OCR via Internet Archive.\n")
for vol in (1, 2):
    text = (src / f"n{vol}.txt").read_text(encoding="utf-8", errors="replace")
    m = re.search(r"<pre>(.*?)</pre>", text, re.S)
    if m:
        text = html.unescape(m.group(1))
    ps = []
    for p in re.split(r"\n\s*\n", text):
        p = re.sub(r"\s+", " ", p).strip()
        if len(p) > 60 and "Digitized by" not in p:
            ps.append(p)
    rows = [f"NIHON{vol} {i // 25 + 1}:{i % 25 + 1} {p}" for i, p in enumerate(ps)]
    (out / f"shinto-nihongi-vol{vol}.txt").write_text(
        (header if vol == 1 else "") + "\n".join(rows) + "\n", encoding="utf-8")
    print(vol, len(rows))
