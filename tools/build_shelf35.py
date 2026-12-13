#!/usr/bin/env python3
"""Shelf 35: Book of Common Prayer (PG #29622, public domain)."""
import re
from pathlib import Path

text = (Path.home() / "workspace/holy-shelf-src/shelf35/bcp.txt").read_text(
    encoding="utf-8", errors="replace")
start = text.find("*** START OF THE PROJECT GUTENBERG")
end = text.find("*** END OF THE PROJECT GUTENBERG")
body = text[start:end]
ps = []
for p in re.split(r"\n\s*\n", body):
    p = re.sub(r"\s+", " ", p).strip()
    if len(p) > 50:
        ps.append(p)
rows = [f"BCP {i // 25 + 1}:{i % 25 + 1} {p}" for i, p in enumerate(ps)]
out = Path.home() / "workspace/holy-shelf/data"
header = ("# The Book of Common Prayer (1662) with the Scottish Liturgy.\n"
          "# Public domain. Project Gutenberg #29622.\n")
half = len(rows) // 2
(out / "anglican-book-common-prayer-1.txt").write_text(header + "\n".join(rows[:half]) + "\n", encoding="utf-8")
(out / "anglican-book-common-prayer-2.txt").write_text("\n".join(rows[half:]) + "\n", encoding="utf-8")
print(len(rows))
