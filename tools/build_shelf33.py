#!/usr/bin/env python3
"""Shelf 33: The Pilgrim's Progress, Bunyan (1678), PG #131."""
import re
from pathlib import Path

text = (Path.home() / "workspace/holy-shelf-src/shelf33/pilgrim.txt").read_text(
    encoding="utf-8", errors="replace")
start = text.find("*** START OF THE PROJECT GUTENBERG")
end = text.find("*** END OF THE PROJECT GUTENBERG")
body = text[start:end]
ps = []
for p in re.split(r"\n\s*\n", body):
    p = re.sub(r"\s+", " ", p).strip()
    if len(p) > 60:
        ps.append(p)
rows = [f"PILGRIM {i // 25 + 1}:{i % 25 + 1} {p}" for i, p in enumerate(ps)]
out = Path.home() / "workspace/holy-shelf/data/baptist-pilgrims-progress.txt"
out.write_text("# The Pilgrim's Progress by John Bunyan (1678), public domain.\n"
               "# Project Gutenberg #131.\n" + "\n".join(rows) + "\n", encoding="utf-8")
print(len(rows))
