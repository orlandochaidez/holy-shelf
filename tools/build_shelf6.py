#!/usr/bin/env python3
"""Shelf 6: Analects (Legge, PG #3330) and 1 Enoch (Charles, PG #77935),
both public domain in the USA."""
import re
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
SRC = ROOT.parent / "holy-shelf-src" / "shelf6"
ROMAN = {"I":1,"II":2,"III":3,"IV":4,"V":5,"VI":6,"VII":7,"VIII":8,"IX":9,
         "X":10,"XI":11,"XII":12,"XIII":13,"XIV":14,"XV":15,"XVI":16,
         "XVII":17,"XVIII":18,"XIX":19,"XX":20,"XXI":21,"XXII":22,
         "XXIII":23,"XXIV":24,"XXV":25,"XXVI":26,"XXVII":27,"XXVIII":28,
         "XXIX":29,"XXX":30,"XXXI":31,"XXXII":32,"XXXIII":33,"XXXIV":34,
         "XXXV":35,"XXXVI":36,"XXXVII":37,"XXXVIII":38,"XXXIX":39,"XL":40,
         "XLI":41,"XLII":42,"XLIII":43,"XLIV":44,"XLV":45,"XLVI":46,
         "XLVII":47,"XLVIII":48,"XLIX":49,"L":50,"LI":51,"LII":52,
         "LIII":53,"LIV":54,"LV":55,"LVI":56,"LVII":57,"LVIII":58,
         "LIX":59,"LX":60,"LXI":61,"LXII":62,"LXIII":63,"LXIV":64,
         "LXV":65,"LXVI":66,"LXVII":67,"LXVIII":68,"LXIX":69,"LXX":70,
         "LXXI":71,"LXXII":72,"LXXIII":73,"LXXIV":74,"LXXV":75,"LXXVI":76,
         "LXXVII":77,"LXXVIII":78,"LXXIX":79,"LXXX":80,"LXXXI":81,
         "LXXXII":82,"LXXXIII":83,"LXXXIV":84,"LXXXV":85,"LXXXVI":86,
         "LXXXVII":87,"LXXXVIII":88,"LXXXIX":89,"XC":90,"XCI":91,
         "XCII":92,"XCIII":93,"XCIV":94,"XCV":95,"XCVI":96,"XCVII":97,
         "XCVIII":98,"XCIX":99,"C":100,"CI":101,"CII":102,"CIII":103,
         "CIV":104,"CV":105,"CVI":106,"CVII":107,"CVIII":108}


def get(name, url):
    path = SRC / name
    if not path.exists():
        SRC.mkdir(parents=True, exist_ok=True)
        req = urllib.request.Request(url, headers={"User-Agent": "holy-shelf-build/1.0"})
        path.write_bytes(urllib.request.urlopen(req, timeout=120).read())
    return path.read_text(encoding="utf-8-sig", errors="replace")


def paras(text):
    return [re.sub(r"\s+", " ", p).strip() for p in re.split(r"\n\s*\n", text)]


def write(name, header, rows):
    path = DATA / name
    path.write_text(header + "\n" + "\n".join(rows) + "\n", encoding="utf-8")
    print(name, len(rows), "verses", path.stat().st_size, "bytes")


def build_analects():
    text = get("analects.txt",
               "https://www.gutenberg.org/cache/epub/3330/pg3330.txt")
    rows, book, verse = [], 0, 0
    text = text[text.index("BOOK I."):]
    text = re.sub(r"\n(?=\s*(?:CHAPTER|CHAP\.) [IVX]+\.)", "\n\n", text)
    for p in paras(text):
        m = re.match(r"^BOOK ([IVX]+)\.", p)
        if m and ROMAN.get(m.group(1), 0) == book + 1:
            book, verse = book + 1, 0
            continue
        if book and re.match(r"^(CHAPTER|CHAP\.) [IVX]+\.", p):
            verse += 1
            rows.append(f"ANALECTS {book}:{verse} {p}")
        elif book and verse and not p.startswith("***"):
            rows[-1] += " " + p
    write("confucian-analects-legge.txt",
          "# The Analects of Confucius, translated by James Legge\n"
          "# (Chinese Classics vol. 1), Project Gutenberg eBook #3330,\n"
          "# public domain in the USA. Chapter = book, verse = chapter.",
          rows)


def build_enoch():
    text = get("77935.txt", "https://www.gutenberg.org/files/77935/77935-0.txt")
    start = text.index("I. 1. The words of the blessing of Enoch", 5000)
    text = re.sub(r"\n(?=[IVXLC]+\. (?:1\. )?[A-Z])", "\n\n", text[start:])
    rows, chapter, verse = [], 0, 0
    for p in paras(text):
        if p.startswith("*** END") or p.startswith("PRINTED IN GREAT BRITAIN"):
            break
        if False:
            break
        if re.match(r"^[IVXLC]+\. ([IVXLC]+\.|\d+-\d+\.|\d+\. _)", p):
            continue
        m = re.match(r"^([IVXLC]+)\. (?:1\. )?(.+)$", p, re.S)
        if m and chapter < ROMAN.get(m.group(1), 0) <= chapter + 2:
            chapter, verse = ROMAN[m.group(1)], 1
            rows.append(f"ENOCH {chapter}:1 {m.group(2)}")
        elif chapter and not re.match(r"^[IVXLC]+-[IVXLC]+\.", p) \
                and not p.startswith("_") and len(p) > 2:
            verse += 1
            rows.append(f"ENOCH {chapter}:{verse} {p}")
    write("ancient-1-enoch-charles.txt",
          "# The Book of Enoch (1 Enoch), translated by R. H. Charles\n"
          "# (1917), Project Gutenberg eBook #77935, public domain in\n"
          "# the USA. Verses are paragraphs within each chapter.", rows)


if __name__ == "__main__":
    DATA.mkdir(parents=True, exist_ok=True)
    build_analects()
    build_enoch()
