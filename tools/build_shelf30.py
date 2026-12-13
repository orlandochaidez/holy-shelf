#!/usr/bin/env python3
"""Shelf 30: The Sikh Religion, Macauliffe 6 vols (1909), public domain."""
import html
import re
from pathlib import Path

src = Path.home() / "workspace/holy-shelf-src/shelf30"
out = Path.home() / "workspace/holy-shelf/data"
header = ("# The Sikh Religion: Its Gurus, Sacred Writings and Authors, "
          "by Max Arthur Macauliffe (1909), public domain. OCR via Internet Archive.\n")
for vol in range(1, 7):
    text = (src / f"v{vol}.txt").read_text(encoding="utf-8", errors="replace")
    m = re.search(r"<pre>(.*?)</pre>", text, re.S)
    if m:
        text = html.unescape(m.group(1))
    ps = []
    for p in re.split(r"\n\s*\n", text):
        p = re.sub(r"\s+", " ", p).strip()
        if len(p) > 60 and "Digitized by" not in p:
            ps.append(p)
    rows = [f"SIKH{vol} {i // 25 + 1}:{i % 25 + 1} {p}" for i, p in enumerate(ps)]
    (out / f"sikh-macauliffe-vol{vol}.txt").write_text(
        (header if vol == 1 else "") + "\n".join(rows) + "\n", encoding="utf-8")
    print(vol, len(rows))
