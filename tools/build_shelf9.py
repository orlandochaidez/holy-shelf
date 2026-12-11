#!/usr/bin/env python3
"""Shelf 9: Avesta (Vendidad, Darmesteter), I Ching (Legge), Popol Vuh (Spence retelling)."""
import re
from pathlib import Path

SRC = Path.home() / "workspace/holy-shelf-src/shelf9"
OUT = Path.home() / "workspace/holy-shelf/data"

def paras(text):
    return [re.sub(r"\s+", " ", p).strip() for p in re.split(r"\n\s*\n", text) if p.strip()]

def write(name, header, rows):
    p = OUT / name
    p.write_text("\n".join(header + rows) + "\n", encoding="utf-8")
    print(name, len(rows), p.stat().st_size)

# --- Vendidad: Fargards, numbered verses after "Translation" marker ---
text = (SRC / "vendidad.txt").read_text(encoding="utf-8", errors="replace")
rows = []
# split on FARGARD headings in body (after contents ~line 3000)
body = "\n".join(text.splitlines()[3000:])
parts = re.split(r"\nFARGARD\s+(\d+|l)\s*\.", body)
# parts: [pre, num, chunk, num, chunk...]
for i in range(1, len(parts) - 1, 2):
    fargard = 1 if parts[i] == "l" else int(parts[i])
    if fargard > 22:
        continue
    chunk = parts[i + 1]
    # translation starts at a line "Translation"
    m = re.search(r"\nTranslation\s*\n", chunk)
    if m:
        chunk = chunk[m.end():]
    expect = 1
    for p in paras(chunk):
        vm = re.match(r"^(\d{1,3})\.\s+(.*)$", p)
        if vm and int(vm.group(1)) == expect:
            rows.append(f"VENDIDAD {fargard}:{expect} {vm.group(2)}")
            expect += 1
        elif rows and expect > 1 and not re.match(r"^\d{1,3}\s", p) and len(p) > 40 \
                and "Synopsis" not in p and not p.startswith("Vendidad"):
            # continuation paragraph of current verse
            rows[-1] += " " + p
    print("fargard", fargard, "verses", expect - 1)
write("zoroastrian-vendidad-darmesteter.txt",
      ["# The Vendidad (Avesta), translated by James Darmesteter (Sacred Books of the East, 1880/1895). Public domain.",
       "# OCR via Internet Archive; synopses and footnotes omitted; verse numbering as printed."],
      rows)

# --- I Ching: hexagram sections in the Text ---
text = (SRC / "iching.txt").read_text(encoding="utf-8", errors="replace")
lines = text.splitlines()
# find text section start/end heuristically: first hexagram heading after line 4000
rows = []
roman = {"I":1,"II":2,"III":3,"IV":4,"V":5,"VI":6,"VII":7,"VIII":8,"IX":9,"X":10,
         "XI":11,"XII":12,"XIII":13,"XIV":14,"XV":15,"XVI":16,"XVII":17,"XVIII":18,
         "XIX":19,"XX":20,"XXI":21,"XXII":22,"XXIII":23,"XXIV":24,"XXV":25,"XXVI":26,
         "XXVII":27,"XXVIII":28,"XXIX":29,"XXX":30,"XXXI":31,"XXXII":32,"XXXIII":33,
         "XXXIV":34,"XXXV":35,"XXXVI":36,"XXXVII":37,"XXXVIII":38,"XXXIX":39,"XL":40,
         "XLI":41,"XLII":42,"XLIII":43,"XLIV":44,"XLV":45,"XLVI":46,"XLVII":47,
         "XLVIII":48,"XLIX":49,"L":50,"LI":51,"LII":52,"LIII":53,"LIV":54,"LV":55,
         "LVI":56,"LVII":57,"LVIII":58,"LIX":59,"LX":60,"LXI":61,"LXII":62,
         "LXIII":63,"LXIV":64}
cur = 0
verse = 0
buf = []
def flush():
    global verse
    if cur and buf:
        t = re.sub(r"\s+", " ", " ".join(buf)).strip()
        if len(t) > 25:
            verse += 1
            rows.append(f"ICHING {cur}:{verse} {t}")
    buf.clear()
for ln in lines[4000:]:
    s = ln.strip()
    hm = re.match(r"^(?:SECT\.\s*)?([IVXL]{1,7})\.?\s+THE\s+.*HEXAGRAM", s)
    if hm and hm.group(1) in roman and roman[hm.group(1)] == cur + 1:
        flush()
        cur = roman[hm.group(1)]
        verse = 0
        rows.append(f"ICHING {cur}:0 [{s.title()}]")
        continue
    if cur >= 64 and re.match(r"^(APPENDIX|THE APPENDIXES)", s):
        break
    if not cur:
        continue
    if not s:
        flush()
        continue
    if re.match(r"^(p\.\s*\d+|\d{1,3}\s*$)", s):
        continue
    buf.append(s)
flush()
print("iching hexagrams reached", cur)
write("confucian-i-ching-legge.txt",
      ["# The Yi King (I Ching), translated by James Legge (Sacred Books of the East XVI, 1882). Public domain.",
       "# OCR via Internet Archive; hexagrams = chapters; appendixes omitted."],
      rows)

# --- Popol Vuh: Spence retelling, paragraphs in chapters of 40 ---
text = (SRC / "popol.txt").read_text(encoding="utf-8", errors="replace")
start = text.find("*** START")
end = text.find("*** END")
body = text[start:end]
ps = [p for p in paras(body) if len(p) > 60 and "Project Gutenberg" not in p
      and "Produced by" not in p]
rows = []
for i, p in enumerate(ps):
    rows.append(f"POPOL {i // 40 + 1}:{i % 40 + 1} {p}")
write("maya-popol-vuh-spence.txt",
      ["# The Popol Vuh: mythic and heroic sagas of the Kiches, retold by Lewis Spence (1908).",
       "# Project Gutenberg #56550, public domain in the USA. A retelling/study, not a literal translation."],
      rows)
