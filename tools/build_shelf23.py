#!/usr/bin/env python3
"""Shelf 23: Luther's Small Catechism (Smith translation, public domain, PG #1670)."""
import re
from pathlib import Path

text = (Path.home() / "workspace/holy-shelf-src/shelf23/catechism.txt").read_text(
    encoding="utf-8", errors="replace")
start = text.find("I. The Ten Commandments")
end = text.find("*** END OF THE PROJECT GUTENBERG")
body = text[start:end] if start >= 0 and end > start else text
ps = []
for p in re.split(r"\n\s*\n", body):
    p = re.sub(r"\s+", " ", p).strip()
    if len(p) > 30:
        ps.append(p)
rows = [f"CATECHISM {i // 20 + 1}:{i % 20 + 1} {p}" for i, p in enumerate(ps)]
out = Path.home() / "workspace/holy-shelf/data/lutheran-small-catechism.txt"
out.write_text("# Luther's Small Catechism, translated by Robert E. Smith (public domain).\n"
               "# Project Gutenberg #1670.\n" + "\n".join(rows) + "\n", encoding="utf-8")
print(len(rows))
