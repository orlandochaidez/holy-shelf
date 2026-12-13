#!/usr/bin/env python3
"""Shelf 37: Lucretius, On the Nature of Things (Leonard, PG #785, PD)."""
import re
from pathlib import Path

text = (Path.home() / "workspace/holy-shelf-src/shelf37/lucretius.txt").read_text(
    encoding="utf-8", errors="replace")
start = text.find("*** START OF THE PROJECT GUTENBERG")
end = text.find("*** END OF THE PROJECT GUTENBERG")
body = text[start:end]
ps = []
for p in re.split(r"\n\s*\n", body):
    p = re.sub(r"\s+", " ", p).strip()
    if len(p) > 50:
        ps.append(p)
rows = [f"LUCRETIUS {i // 25 + 1}:{i % 25 + 1} {p}" for i, p in enumerate(ps)]
out = Path.home() / "workspace/holy-shelf/data"
header = ("# Lucretius, On the Nature of Things, trans. William Ellery Leonard (1916).\n"
          "# Public domain. Project Gutenberg #785.\n")
half = len(rows) // 2
(out / "epicurean-lucretius-1.txt").write_text(header + "\n".join(rows[:half]) + "\n", encoding="utf-8")
(out / "epicurean-lucretius-2.txt").write_text("\n".join(rows[half:]) + "\n", encoding="utf-8")
print(len(rows))
