#!/usr/bin/env python3
"""Shelf 31: Journal of George Fox, 2 vols (PG #75559/#75590, public domain)."""
import re
from pathlib import Path

src = Path.home() / "workspace/holy-shelf-src/shelf31"
out = Path.home() / "workspace/holy-shelf/data"
header = ("# The Journal of George Fox, founder of the Quakers (1694).\n"
          "# Public domain. Project Gutenberg #75559 and #75590.\n")
for vol in (1, 2):
    text = (src / f"fox{vol}.txt").read_text(encoding="utf-8", errors="replace")
    start = text.find("*** START OF THE PROJECT GUTENBERG")
    end = text.find("*** END OF THE PROJECT GUTENBERG")
    body = text[start:end] if start >= 0 and end > start else text
    ps = []
    for p in re.split(r"\n\s*\n", body):
        p = re.sub(r"\s+", " ", p).strip()
        if len(p) > 60:
            ps.append(p)
    rows = [f"FOX{vol} {i // 25 + 1}:{i % 25 + 1} {p}" for i, p in enumerate(ps)]
    (out / f"quaker-fox-journal-vol{vol}.txt").write_text(
        (header if vol == 1 else "") + "\n".join(rows) + "\n", encoding="utf-8")
    print(vol, len(rows))
