#!/usr/bin/env python3
"""Newer batch: Kybalion (1908, PG #14209), Science and Health
(Eddy, PG #3458), Meditations (Long trans., PG #2680), Secret
Doctrine vol. 1 (Blavatsky 1888, PG #54488), Urantia Book (1955,
public domain per US court ruling; text via Internet Archive EPUB).
All public domain in the USA."""
import html
import re
import urllib.request
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
SRC = ROOT.parent / "holy-shelf-src" / "shelf8"
ROMAN = {}
_vals = [(100,"C"),(90,"XC"),(50,"L"),(40,"XL"),(10,"X"),(9,"IX"),(5,"V"),(4,"IV"),(1,"I")]
for _n in range(1, 60):
    _x, _s = _n, ""
    for _v, _r in _vals:
        while _x >= _v:
            _s += _r; _x -= _v
    ROMAN[_s] = _n
WORDS = {"FIRST":1,"SECOND":2,"THIRD":3,"FOURTH":4,"FIFTH":5,"SIXTH":6,
         "SEVENTH":7,"EIGHTH":8,"NINTH":9,"TENTH":10,"ELEVENTH":11,"TWELFTH":12}


def get(name, url):
    path = SRC / name
    if not path.exists():
        SRC.mkdir(parents=True, exist_ok=True)
        req = urllib.request.Request(url, headers={"User-Agent": "holy-shelf-build/1.0"})
        path.write_bytes(urllib.request.urlopen(req, timeout=180).read())
    return path


def paras(text):
    return [re.sub(r"\s+", " ", p).strip() for p in re.split(r"\n\s*\n", text)]


def write(name, header, rows):
    path = DATA / name
    path.write_text(header + "\n" + "\n".join(rows) + "\n", encoding="utf-8")
    print(name, len(rows), "verses", path.stat().st_size, "bytes")


def chaptered(code, text, heading_re, group=1, words=False):
    rows, chapter, verse = [], 0, 0
    for p in paras(text):
        if p.startswith("*** END"):
            break
        m = re.match(heading_re, p)
        if m:
            n = WORDS.get(m.group(group), 0) if words else ROMAN.get(m.group(group), 0)
            if n > chapter:
                chapter, verse = n, 0
                rows.append(f"{code} {chapter}:0 [{p}]")
                continue
        if chapter and len(p) > 2:
            verse += 1
            rows.append(f"{code} {chapter}:{verse} {p}")
    return rows


def build():
    ky = get("14209.txt", "https://www.gutenberg.org/cache/epub/14209/pg14209.txt") \
        .read_text(encoding="utf-8-sig", errors="replace")
    write("hermetic-kybalion.txt",
          "# The Kybalion (1908), Project Gutenberg eBook #14209,\n"
          "# public domain in the USA.",
          chaptered("KYBALION", ky, r"^([IVX]+)\. [A-Z]"))
    sh = get("3458.txt", "https://www.gutenberg.org/cache/epub/3458/pg3458.txt") \
        .read_text(encoding="utf-8-sig", errors="replace")
    write("christian-science-science-and-health.txt",
          "# Science and Health with Key to the Scriptures, by Mary\n"
          "# Baker Eddy, Project Gutenberg eBook #3458, public domain\n"
          "# in the USA.",
          chaptered("SCIENCEHEALTH", sh, r"^CHAPTER ([IVX]+)\b"))
    med = get("2680.txt", "https://www.gutenberg.org/cache/epub/2680/pg2680.txt") \
        .read_text(encoding="utf-8-sig", errors="replace")
    med = med[med.index("THE FIRST BOOK"):]
    write("stoic-meditations-long.txt",
          "# Meditations of Marcus Aurelius, translated by George Long\n"
          "# (1862), Project Gutenberg eBook #2680, public domain in\n"
          "# the USA.",
          chaptered("MEDITATIONS", med,
                    r"^THE (FIRST|SECOND|THIRD|FOURTH|FIFTH|SIXTH|SEVENTH|EIGHTH|NINTH|TENTH|ELEVENTH|TWELFTH) BOOK",
                    words=True))
    sd = get("54488.txt", "https://www.gutenberg.org/cache/epub/54488/pg54488.txt") \
        .read_text(encoding="utf-8-sig", errors="replace")
    rows = chaptered("SECRETDOCTRINE", sd, r"^(?:PART|BOOK) ([IVX]+)\b")
    if len(rows) < 100:  # fall back: whole volume as sequential chapters of 200 paras
        rows, verse = [], 0
        body = sd[sd.index("*** START"):] if "*** START" in sd else sd
        for p in paras(body):
            if p.startswith("*** END"):
                break
            if len(p) > 2:
                verse += 1
                rows.append(f"SECRETDOCTRINE {(verse-1)//200+1}:{(verse-1)%200+1} {p}")
    write("theosophy-secret-doctrine-vol1.txt",
          "# The Secret Doctrine vol. 1 (Cosmogenesis), by H. P.\n"
          "# Blavatsky (1888), Project Gutenberg eBook #54488, public\n"
          "# domain in the USA.", rows)
    epub = get("urantia.epub",
               "https://archive.org/download/the-urantia-book/The-Urantia-Book-USoGNY.epub")
    rows = []
    with zipfile.ZipFile(epub) as z:
        names = sorted((n for n in z.namelist()
                        if re.search(r"p\d+s\d+\.xhtml$", n)),
                       key=lambda n: [int(x) for x in re.findall(r"\d+", n)])
        for name in names:
            m = re.search(r"p(\d+)s(\d+)", name)
            paper = int(m.group(1))
            raw = z.read(name).decode("utf-8", errors="replace")
            ps = re.findall(r"<p[^>]*>(.*?)</p>", raw, re.S)
            verse = 0
            for p in ps:
                clean = html.unescape(re.sub(r"<[^>]+>", " ", p))
                clean = re.sub(r"\s+", " ", clean).strip()
                if len(clean) > 2:
                    verse += 1
                    rows.append(f"URANTIA {paper+1}:{verse} {clean}")
    write("urantia-book.txt",
          "# The Urantia Book (1955). Copyright held invalid by US\n"
          "# courts (Michael Foundation v. Urantia Foundation, 9th Cir.\n"
          "# 2003); text via Internet Archive. Chapter = paper + 1\n"
          "# (chapter 1 = Foreword).", rows)


if __name__ == "__main__":
    DATA.mkdir(parents=True, exist_ok=True)
    build()
