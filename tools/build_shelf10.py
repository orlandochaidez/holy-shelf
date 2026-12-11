#!/usr/bin/env python3
"""Shelf 10: Kojiki (Chamberlain selections), Jain Sutras (Jacobi), Rigveda (Griffith)."""
import re
from pathlib import Path

SRC = Path.home() / "workspace/holy-shelf-src/shelf10"
OUT = Path.home() / "workspace/holy-shelf/data"

def paras(text):
    return [re.sub(r"\s+", " ", p).strip() for p in re.split(r"\n\s*\n", text) if p.strip()]

def write(name, header, rows):
    p = OUT / name
    p.write_text("\n".join(header + rows) + "\n", encoding="utf-8")
    print(name, len(rows), p.stat().st_size)

# Kojiki selections, parts as chapters
text = (SRC / "kojiki.txt").read_text(encoding="utf-8", errors="replace")
body = "\n".join(text.splitlines()[2673:])
parts = re.split(r"\nPART\s+(?:L|I{1,3}|IV|V)[.\-]", body)
rows = []
for ci, chunk in enumerate(parts[1:], 1):
    for vi, p in enumerate([p for p in paras(chunk) if len(p) > 40], 1):
        rows.append(f"KOJIKI {ci}:{vi} {p}")
write("shinto-kojiki-chamberlain.txt",
      ["# The Kojiki, translated by Basil Hall Chamberlain (1882), selections (Parts I-IV). Public domain.",
       "# OCR via Internet Archive."],
      rows)

# Jain Sutras from Acharanga start
lines = (SRC / "jain.txt").read_text(encoding="utf-8", errors="replace").splitlines()
body = "\n".join(lines[5538:])
ps = [p for p in paras(body) if len(p) > 60 and "Digitized by" not in p
      and "Google" not in p[:30]]
rows = [f"JAIN {i // 40 + 1}:{i % 40 + 1} {p}" for i, p in enumerate(ps)]
write("jain-sutras-jacobi.txt",
      ["# Jaina Sutras, translated by Hermann Jacobi (Sacred Books of the East XXII & XLV, 1884/1895). Public domain.",
       "# OCR via Internet Archive; Acharanga, Kalpa, Uttaradhyayana, Sutrakritanga."],
      rows)

# Rigveda Griffith
text = (SRC / "rigveda.txt").read_text(encoding="utf-8", errors="replace")
rows = []
book = 0
hymn_seq = 0
verse = 0
text=re.sub(r"\n={10,}\n","\n\n",text)
text=re.sub(r"\n-{10,}\n","\n\n",text)
for p in paras(text):
    bm = re.match(r"^BOOK (\d+)$", p)
    if bm:
        book = int(bm.group(1)); continue
    hm = re.match(r"^HYMN ([IVXLC]+)\.\s*(?:\[\s*\d+\s*\])?\s*(.*)$", p) or re.search(r"Book (\d+) — Hymn (\d+)", p)
    if hm and book:
        hymn_seq += 1; verse = 0
        rows.append(f"RIGVEDA {hymn_seq}:0 [Book {book}, Hymn {hm.group(2) if hm.lastindex==2 and hm.group(1).isdigit() else hm.group(1)}]")
        continue
    if not hymn_seq or set(p) <= set("=- ") or p.startswith("↑"):
        continue
    vm = re.match(r"^(\d{1,2})\.?\s+(.*)$", p)
    if vm:
        verse = int(vm.group(1))
        rows.append(f"RIGVEDA {hymn_seq}:{verse} {vm.group(2)}")
    elif verse == 0:
        verse = 1
        rows.append(f"RIGVEDA {hymn_seq}:1 {p}")
    elif rows:
        rows[-1] += " " + p
print("rigveda hymns", hymn_seq)
write("hindu-rigveda-griffith.txt",
      ["# The Hymns of the Rigveda, translated by Ralph T. H. Griffith (1896). Public domain.",
       "# Text via Wikisource transcription. Chapter = hymn in sequence; verse 0 names book and hymn."],
      rows)
