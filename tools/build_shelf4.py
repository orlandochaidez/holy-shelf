#!/usr/bin/env python3
"""Shelf 4: Book of Mormon (PG #17, public domain), Kitab-i-Aqdas
(PG #16523) and Hidden Words (PG #16941), both Copyright Bahai
International Community, reproduced under its blanket non-commercial
permission with notice attached."""
import re
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
SRC = ROOT.parent / "holy-shelf-src" / "shelf4"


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


BOM_BOOKS = {
    "1 Nephi": "1NEPHI", "2 Nephi": "2NEPHI", "Jacob": "JACOB",
    "Enos": "ENOS", "Jarom": "JAROM", "Omni": "OMNI",
    "Words of Mormon": "WORDS", "Mosiah": "MOSIAH", "Alma": "ALMA",
    "Helaman": "HELAMAN", "3 Nephi": "3NEPHI", "4 Nephi": "4NEPHI",
    "Mormon": "MORMON", "Ether": "ETHER", "Moroni": "MORONI",
}


def build_bom():
    text = get("bom.txt", "https://www.gutenberg.org/files/17/17-0.txt")
    rows, code = [], None
    for p in paras(text):
        m = re.match(r"^(.+?) Chapter (\d+)$", p)
        if m and m.group(1) in BOM_BOOKS:
            code = BOM_BOOKS[m.group(1)]
            continue
        if p == "THE WORDS OF MORMON":
            code = "WORDS"; continue
        m = re.match(r"^THE BOOK OF ([A-Z ]+)$", p)
        if m:
            name = m.group(1).title()
            code = BOM_BOOKS.get(name, code)
            continue
        m = re.match(r"^(?:4 Nephi )?(\d+):(\d+) (.+)$", p, re.S)
        if m and code:
            if p.startswith("4 Nephi"):
                code = "4NEPHI"
            rows.append(f"{code} {m.group(1)}:{m.group(2)} {m.group(3)}")
    write("lds-book-of-mormon.txt",
          "# The Book of Mormon (1830), Project Gutenberg eBook #17,\n"
          "# public domain in the USA.", rows)


def build_aqdas():
    text = get("aqdas.txt", "https://www.gutenberg.org/files/16523/16523-0.txt")
    start = text.index("In The Name Of Him Who Is The Supreme Ruler")
    end = text.index("from the Tablet of", start)
    rows = []
    for p in paras(text[start:end]):
        m = re.match(r"^(\d+) (.+)$", p, re.S)
        if m and int(m.group(1)) == len(rows) + 1:
            rows.append(f"AQDAS 1:{m.group(1)} {m.group(2)}")
    write("bahai-kitab-i-aqdas.txt",
          "# The Kitab-i-Aqdas by Baha'u'llah, authorized English translation.\n"
          "# Copyright (c) Baha'i International Community. Reproduced under\n"
          "# its blanket permission for non-commercial use with this notice\n"
          "# attached; text unmodified. Via Project Gutenberg eBook #16523.",
          rows)


def build_hidden():
    text = get("hidden.txt", "https://www.gutenberg.org/files/16941/16941-0.txt")
    start = text.index("HE IS THE GLORY OF GLORIES")
    rows, part, expect = [], 1, 1
    for p in paras(text[start:]):
        p = p.strip("“”\" ")
        m = re.match(r"^(\d+): (.+)$", p, re.S)
        if m and int(m.group(1)) == expect:
            rows.append(f"HIDDEN {part}:{expect} {m.group(2)}")
            expect += 1
            if part == 1 and expect > 71:
                part, expect = 2, 1
    write("bahai-hidden-words.txt",
          "# The Hidden Words of Baha'u'llah, translated by Shoghi Effendi.\n"
          "# Copyright (c) Baha'i International Community. Reproduced under\n"
          "# its blanket permission for non-commercial use with this notice\n"
          "# attached; text unmodified. Via Project Gutenberg eBook #16941.\n"
          "# Chapter 1 = From the Arabic (71), chapter 2 = From the Persian (82).",
          rows)


if __name__ == "__main__":
    DATA.mkdir(parents=True, exist_ok=True)
    build_bom()
    build_aqdas()
    build_hidden()
