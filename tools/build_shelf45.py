#!/usr/bin/env python3
"""Shelf 45: Thomas Paine, The Age of Reason (PG #3743, PD)."""
import re
from pathlib import Path

text = (Path.home() / "workspace/holy-shelf-src/shelf45/paine.txt").read_text(
    encoding="utf-8", errors="replace")
body = text[text.find("*** START OF THE PROJECT GUTENBERG"):
            text.find("*** END OF THE PROJECT GUTENBERG")]
ps = []
for p in re.split(r"\n\s*\n", body):
    p = re.sub(r"\s+", " ", p).strip()
    if len(p) > 50:
        ps.append(p)
rows = [f"PAINE {i // 25 + 1}:{i % 25 + 1} {p}" for i, p in enumerate(ps)]
out = Path.home() / "workspace/holy-shelf/data"
header = "# Thomas Paine, The Age of Reason (1794). Public domain, PG #3743.\n"
half = len(rows) // 2
(out / "deist-paine-age-reason-1.txt").write_text(header + "\n".join(rows[:half]) + "\n", encoding="utf-8")
(out / "deist-paine-age-reason-2.txt").write_text("\n".join(rows[half:]) + "\n", encoding="utf-8")
print(len(rows))
