#!/usr/bin/env python3
"""Shelf 11: Mahabharata (Ganguli, lazy per-parva), Ramayana (Griffith)."""
import re
from pathlib import Path

SRC = Path.home() / "workspace/holy-shelf-src/shelf11"
OUT = Path.home() / "workspace/holy-shelf/data"

def paras(text):
    return [re.sub(r"\s+", " ", p).strip() for p in re.split(r"\n\s*\n", text) if p.strip()]

# Mahabharata
lines = (SRC / "mahabharata.txt").read_text(encoding="utf-8", errors="replace").splitlines()
# book starts: first occurrence lines found by grep; book1 starts at first SECTION I
starts = {}
for i, ln in enumerate(lines):
    m = re.match(r"^BOOK (\d+)\s*$", ln)
    if m and int(m.group(1)) not in starts and i > 1000:
        starts[int(m.group(1))] = i
starts[1] = next(i for i, ln in enumerate(lines) if ln.strip() == "SECTION I")
bounds = sorted(starts.items(), key=lambda kv: kv[1])
print(bounds)
for idx, (book, start) in enumerate(bounds):
    end = bounds[idx + 1][1] if idx + 1 < len(bounds) else len(lines)
    rows = []
    chapter = 0
    verse = 0
    for p in paras("\n".join(lines[start:end])):
        if re.match(r"^SECTION [IVXLC]+\.?$", p) or re.match(r"^The Mahabharata, Book \d+:.*Section \d+\s*$", p):
            chapter += 1; verse = 0
            rows.append(f"PARVA{book} {chapter}:0 [{p.title()}]")
            continue
        if chapter == 0 or len(p) < 30 or p.startswith("file://") or "Table of Contents" in p:
            continue
        verse += 1
        rows.append(f"PARVA{book} {chapter}:{verse} {p}")
    out = OUT / f"hindu-mahabharata-parva{book}.txt"
    out.write_text("# Mahabharata, translated by Kisari Mohan Ganguli (1883-1896), public domain.\n"
                   "# Scanned at sacred-texts.com; attribution notice retained.\n" + "\n".join(rows) + "\n",
                   encoding="utf-8")
    print(book, chapter, len(rows), out.stat().st_size)

# Ramayana
text = (SRC / "ramayana.txt").read_text(encoding="utf-8", errors="replace")
start = text.find("*** START")
body = text[start:]
rows = []
chapter = 0
verse = 0
for p in paras(body):
    cm = re.match(r"^Canto ([IVXLC]+)\.\s*(.*)$", p)
    if cm:
        chapter += 1; verse = 0
        rows.append(f"RAMAYANA {chapter}:0 [Canto {cm.group(1)}. {cm.group(2)}]")
        continue
    if chapter == 0 or len(p) < 20 or "Project Gutenberg" in p:
        continue
    verse += 1
    rows.append(f"RAMAYANA {chapter}:{verse} {p}")
out = OUT / "hindu-ramayana-griffith.txt"
out.write_text("# The Ramayan of Valmiki, translated into English verse by Ralph T. H. Griffith (1870-1874).\n"
               "# Project Gutenberg #24869, public domain in the USA. Books I-VI.\n" + "\n".join(rows) + "\n",
               encoding="utf-8")
print("ramayana cantos", chapter, len(rows), out.stat().st_size)
