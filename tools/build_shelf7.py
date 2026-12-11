#!/usr/bin/env python3
"""Ancient batch: Poetic Edda (Bellows 1923, PG #73533), Egyptian Book
of the Dead (Renouf/Naville 1904, PG #69566), Old Babylonian Gilgamesh
(Jastrow & Clay, PG #11000). All public domain in the USA.
Translator introductions/commentary omitted where separable."""
import re
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
SRC = ROOT.parent / "holy-shelf-src" / "shelf7"
ROMAN = {}
_vals = [(100,"C"),(90,"XC"),(50,"L"),(40,"XL"),(10,"X"),(9,"IX"),(5,"V"),(4,"IV"),(1,"I")]
for _n in range(1, 201):
    _x, _s = _n, ""
    for _v, _r in _vals:
        while _x >= _v:
            _s += _r; _x -= _v
    ROMAN[_s] = _n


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


def build_edda():
    text = get("73533.txt", "https://www.gutenberg.org/cache/epub/73533/pg73533.txt")
    text = text[text.index("\nVOLUSPO\n"):]
    rows, poem, expect, heading = [], 0, 1, ""
    for p in paras(text):
        if re.match(r"^[A-Z][A-Z'’\- ]{3,}$", p) and len(p) < 60 \
                and p not in ("INTRODUCTORY NOTE", "NOTES", "CONTENTS"):
            heading = p.title()
            continue
        m = re.match(r"^(\d+)\.\s+(.+)$", p, re.S)
        if m and "|" in p:
            n = int(m.group(1))
            if n == 1:
                poem += 1
                rows.append(f"EDDA {poem}:0 [{heading}]")
            if n == expect or n == 1:
                rows.append(f"EDDA {poem}:{n} " +
                            m.group(2).replace("|", "/"))
                expect = n + 1
    write("norse-poetic-edda-bellows.txt",
          "# The Poetic Edda, translated by Henry Adams Bellows (1923),\n"
          "# Project Gutenberg eBook #73533, public domain in the USA.\n"
          "# Chapter = poem (verse 0 gives its name), verse = stanza.\n"
          "# Introductions and notes omitted.", rows)


def build_dead():
    text = get("dead.txt", "https://www.gutenberg.org/cache/epub/69566/pg69566.txt")
    text = text[text.index("CHAPTER I.", 5000):]
    rows, chapter, verse = [], 0, 0
    for p in paras(text):
        if p.startswith("*** END"):
            break
        m = re.match(r"^CHAPTER ([IVXLC]+)\.?$", p)
        if m and ROMAN.get(m.group(1), 0) > chapter:
            chapter, verse = ROMAN[m.group(1)], 0
            continue
        if chapter and len(p) > 2 and not p.startswith("[Illustration"):
            verse += 1
            clean = re.sub(r"\(\d+\.\)", "", p).replace("_", "")
            rows.append(f"DEAD {chapter}:{verse} {clean}")
    write("egyptian-book-of-the-dead-renouf.txt",
          "# The Egyptian Book of the Dead, translated by P. Le Page\n"
          "# Renouf, completed by E. Naville (1904), Project Gutenberg\n"
          "# eBook #69566, public domain in the USA.", rows)


def build_gilgamesh():
    text = get("gil.txt", "https://www.gutenberg.org/cache/epub/11000/pg11000.txt")
    rows = []
    for chapter, (a, b) in enumerate(
            [("TRANSLATION.", "COMMENTARY ON THE PENNSYLVANIA"),
             ("TRANSLATION.", "*** END")], 1):
        start = text.index(a) if chapter == 1 else text.index(a, text.index("YALE TABLET."))
        end = text.index(b, start) if b in text[start:] else len(text)
        verse = 0
        for p in paras(text[start:end]):
            if len(p) > 2 and p != "TRANSLATION.":
                verse += 1
                rows.append(f"GILGAMESH {chapter}:{verse} {p}")
    write("mesopotamian-gilgamesh-jastrow.txt",
          "# An Old Babylonian Version of the Gilgamesh Epic, translated\n"
          "# by Morris Jastrow Jr. and Albert T. Clay, Project Gutenberg\n"
          "# eBook #11000, public domain in the USA. Chapter 1 = the\n"
          "# Pennsylvania tablet, chapter 2 = the Yale tablet.", rows)


if __name__ == "__main__":
    DATA.mkdir(parents=True, exist_ok=True)
    build_edda()
    build_dead()
    build_gilgamesh()
