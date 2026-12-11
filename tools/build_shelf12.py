#!/usr/bin/env python3
"""Shelf 12: Prose Edda (Anderson), Jubilees (Charles), Pistis Sophia (Horner)."""
import re
from pathlib import Path

SRC = Path.home() / "workspace/holy-shelf-src/shelf12"
OUT = Path.home() / "workspace/holy-shelf/data"

def paras(text):
    return [re.sub(r"\s+", " ", p).strip() for p in re.split(r"\n\s*\n", text) if p.strip()]

def write(name, header, rows):
    p = OUT / name
    p.write_text("\n".join(header + rows) + "\n", encoding="utf-8")
    print(name, len(rows), p.stat().st_size)

# Prose Edda
text = (SRC / "prose-edda.txt").read_text(encoding="utf-8", errors="replace")
body = "\n".join(text.splitlines()[998:])
rows, chapter, verse = [], 0, 0
for p in paras(body):
    if re.match(r"^CHAPTER [IVXLC]+\.?$", p):
        chapter += 1; verse = 0
        rows.append(f"PROSEEDDA {chapter}:0 [{p.title()}]")
        continue
    if chapter == 0 or len(p) < 20 or "Project Gutenberg" in p:
        continue
    verse += 1
    rows.append(f"PROSEEDDA {chapter}:{verse} {p}")
print("prose edda chapters", chapter)
write("norse-prose-edda-anderson.txt",
      ["# The Younger Edda (Prose Edda), translated by Rasmus B. Anderson (1879).",
       "# Project Gutenberg #18947, public domain."],
      rows)

# Jubilees
lines = (SRC / "jubilees.txt").read_text(encoding="utf-8", errors="replace").splitlines()
body = "\n".join(lines[4108:14820])
roman = {"I":1,"II":2,"III":3,"IV":4,"V":5,"VI":6,"VII":7,"VIII":8,"IX":9,"X":10,
         "XI":11,"XII":12,"XIII":13,"XIV":14,"XV":15,"XVI":16,"XVII":17,"XVIII":18,
         "XIX":19,"XX":20,"XXI":21,"XXII":22,"XXIII":23,"XXIV":24,"XXV":25,"XXVI":26,
         "XXVII":27,"XXVIII":28,"XXIX":29,"XXX":30,"XXXI":31,"XXXII":32,"XXXIII":33,
         "XXXIV":34,"XXXV":35,"XXXVI":36,"XXXVII":37,"XXXVIII":38,"XXXIX":39,"XL":40,
         "XLI":41,"XLII":42,"XLIII":43,"XLIV":44,"XLV":45,"XLVI":46,"XLVII":47,
         "XLVIII":48,"XLIX":49,"L":50}
rows, chapter, verse = [], 0, 0
for p in paras(body):
    m = re.match(r"^([IVXLC]{1,6})\.\s+[A-Z]", p)
    if m and roman.get(m.group(1), 0) == chapter + 1:
        chapter += 1; verse = 1
        rows.append(f"JUBILEES {chapter}:1 {p}")
        continue
    if chapter == 0 or len(p) < 30:
        continue
    verse += 1
    rows.append(f"JUBILEES {chapter}:{verse} {p}")
print("jubilees chapters", chapter)
write("ancient-jubilees-charles.txt",
      ["# The Book of Jubilees, translated by R. H. Charles (1917). Public domain in the USA.",
       "# OCR via Internet Archive."],
      rows)

# Pistis Sophia
lines = (SRC / "pistis.txt").read_text(encoding="utf-8", errors="replace").splitlines()
body = "\n".join(lines[2398:])
ps = [p for p in paras(body) if len(p) > 40 and "Project Gutenberg" not in p]
rows = [f"PISTIS {i // 40 + 1}:{i % 40 + 1} {p}" for i, p in enumerate(ps)]
write("gnostic-pistis-sophia-horner.txt",
      ["# Pistis Sophia, literally translated from the Coptic by George Horner (1924).",
       "# Project Gutenberg #76266, public domain in the USA."],
      rows)
