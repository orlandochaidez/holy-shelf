#!/usr/bin/env python3
"""Build the Buddhist and Rastafari shelf data files for Holy Shelf.

Sources (see SOURCES.md):
- Dhammapada, trans. F. Max Müller (1881), Project Gutenberg #2017, public domain.
- The Diamond Sutra, trans. William Gemmell (1912), Project Gutenberg #64623,
  public domain in the USA.
- The Holy Piby, Robert Athlyi Rogers (1924), Project Gutenberg #61962,
  public domain in the USA.
- Kebra Nagast, trans. E. A. Wallis Budge (1922), Internet Archive OCR of
  "The Queen of Sheba & her only son Menyelek", public domain in the USA.
  OCR spacing/hyphenation is cleaned; wording is not edited.

Output is the same verse-per-line format as the rest of the shelf:
BOOK chapter:verse text. Paragraphs become verses where the source has no
verse numbering.
"""

import re
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": "holy-shelf-build/1.0"})
    with urllib.request.urlopen(req, timeout=120) as response:
        return response.read().decode("utf-8", errors="replace")


def gutenberg(book_id):
    text = fetch(f"https://www.gutenberg.org/cache/epub/{book_id}/pg{book_id}.txt")
    start = text.index("*** START OF")
    start = text.index("\n", start) + 1
    end = text.index("*** END OF")
    return text[start:end].replace("\r\n", "\n")


def paragraphs(text):
    return [re.sub(r"\s+", " ", p).strip() for p in re.split(r"\n\s*\n", text)
            if p.strip()]


def write(name, header, rows):
    lines = [header.rstrip("\n")] + [f"{b} {c}:{v} {t}" for b, c, v, t in rows]
    (DATA / name).write_text("\n".join(lines) + "\n", encoding="utf-8")
    chapters = {(b, c) for b, c, _v, _t in rows}
    print(f"{name}: books={len({b for b, *_ in rows})} chapters={len(chapters)} "
          f"verses={len(rows)}")


# ---------------------------------------------------------------- Dhammapada
def build_dhammapada():
    text = gutenberg(2017)
    rows, chapter, verses, buf = [], 0, [], None

    def flush():
        nonlocal buf
        if buf:
            text = re.sub(r"\s+", " ", buf).strip()
            # Müller prints some verse pairs together ("58, 59. ...");
            # the combined text is entered under both numbers.
            for verse in verses:
                rows.append(("DHP", chapter, verse, text))
            buf = None

    for line in text.splitlines():
        head = re.match(r"^Chapter ([IVX]+)\.", line)
        if head:
            flush()
            chapter += 1
            continue
        m = re.match(r"^(\d+)(?:, (\d+))?\.\s+(.*)$", line)
        if m and chapter:
            flush()
            verses = [int(m.group(1))] + ([int(m.group(2))] if m.group(2) else [])
            buf = m.group(3)
        elif buf is not None and line.strip():
            buf += " " + line.strip()
    flush()
    assert chapter == 26, chapter
    assert len(rows) == 423, len(rows)
    assert rows[0][2] == 1 and rows[-1][2] == 423
    write("buddhist-dhammapada-muller.txt",
          "# Dhammapada, translated from Pali by F. Max Müller (Sacred Books\n"
          "# of the East vol. X, 1881). Public domain. Via Project Gutenberg\n"
          "# eBook #2017. Verse numbering is the traditional continuous 1-423.",
          rows)


# -------------------------------------------------------------- Diamond Sutra
def build_diamond():
    text = gutenberg(64623)
    text = text[text.index("[Chapter 1]"):]
    rows, chapter, in_notes = [], 0, False
    for para in paragraphs(text):
        head = re.match(r"^\[Chapter (\d+)(?: and \d+)?\]$", para)
        if head:
            chapter = int(head.group(1))
            in_notes = False
            continue
        if para == "INDEX":
            break
        if para.startswith("[") and re.match(r"^\[\d+\]", para):
            in_notes = True  # footnotes run to the end of the chapter
        if not chapter or in_notes:
            continue
        para = re.sub(r"\[\d+\]", "", para)
        para = re.sub(r"\s+", " ", para).strip()
        if para:
            verse = 1 + sum(1 for r in rows if r[1] == chapter)
            rows.append(("DIAMOND", chapter, verse, para))
    assert chapter == 32, chapter  # labels run to 32; 3-4 unlabelled in source
    assert rows[0][3].startswith("Thus have I heard"), rows[0]
    write("buddhist-diamond-sutra-gemmell.txt",
          "# The Diamond Sutra (Chin-Kang-Ching), translated from the Chinese\n"
          "# of Kumarajiva by William Gemmell (1912). Public domain in the USA.\n"
          "# Via Project Gutenberg eBook #64623. Translator footnotes omitted;\n"
          "# paragraphs are numbered as verses.",
          rows)


# ----------------------------------------------------------------- Holy Piby
PIBY_BOOKS = [
    (r"THE FIRST BOOK OF ATHLYI", "ATHLYI"),
    (r"THE SECOND BOOK OF ATHLYI", "AGGREGATION"),
    (r"THE THIRD BOOK OF ATHLYI", "APOSTLES"),
    (r"THE FOURTH BOOK OF ATHLYI", "PRECAUTION"),
]


def build_piby():
    text = gutenberg(61962)
    rows = []
    book, chapter, pending = "PREFACE", 1, ""
    # Preface starts at the PREFACE heading; skip title pages and contents.
    text = text[text.index("                                PREFACE"):]
    verse = 0
    for para in paragraphs(text):
        flat = re.sub(r"\s+", " ", para).strip()
        switched = False
        for pattern, code in PIBY_BOOKS:
            if re.search(pattern, flat):
                book, chapter, verse, switched = code, 0, 0, True
                break
        if switched:
            continue
        head = re.match(r"^CHAPTER (\d+|[IVX]+)\.\s*(.*)$", flat)
        if head and book != "PREFACE":
            chapter += 1  # source repeats "Chapter 14"; keep sequence honest
            verse = 0
            if head.group(2):
                rows.append((book, chapter, 0, head.group(2).title()))
            continue
        if (flat in ("PREFACE", "CONTENTS") or flat.startswith("* * *")
                or (book == "PREFACE" and re.match(r"^CHAPTER [IVX]+\.", flat))):
            continue
        m = re.match(r"^(\d+)\.\s+(.*)$", flat)
        if m and book != "PREFACE":
            verse = int(m.group(1))
            text = (pending + " " if pending else "") + m.group(2)
            pending = ""
            rows.append((book, chapter, verse, text))
        elif flat and book != "PREFACE" and len(flat) < 60 and not flat[0].isdigit():
            pending = "[" + flat.rstrip(".") + "]"  # section subheading
        elif flat:
            verse += 1
            rows.append((book, chapter, verse, flat))
    books = [b for b, *_ in rows]
    for code in ("PREFACE", "ATHLYI", "AGGREGATION", "APOSTLES", "PRECAUTION"):
        assert code in books, code
    write("rasta-holy-piby.txt",
          "# The Holy Piby by Robert Athlyi Rogers (Newark, January 1924).\n"
          "# Public domain in the USA. Via Project Gutenberg eBook #61962.\n"
          "# Original spelling and verse numbering preserved.",
          rows)


# --------------------------------------------------------------- Kebra Nagast
def clean_ocr(text):
    text = text.replace("~^HE", "THE").replace("J^ ", "").replace("£ ", '"')
    text = re.sub(r"\s+", " ", text)
    text = re.sub(r"(\w)- ([a-z])", r"\1\2", text)  # hyphenated line breaks
    text = re.sub(r"\s+([,.;:!?])", r"\1", text)
    return text.strip()


def build_kebra():
    text = fetch("https://archive.org/download/queenofshebahero00budgrich/"
                 "queenofshebahero00budgrich_djvu.txt")
    start = text.index("IN  PRAISING  GOD")
    end = text.index("\nINDEX", start)
    text = text[start:end]
    prologue_end = text.index("i.  CONCERNING")
    prologue = clean_ocr(text[:prologue_end])
    text = text[prologue_end:]
    rows, chapter, verse = [], 1, 0
    heading = re.compile(
        r"^\s*([\dOlI][\dOlI ]{0,4}|i{1,3}|no|in)[.\-]\s{2,}(\S.{5,})$")
    for para in re.split(r"\n\s*\n", text):
        lines = [ln.strip() for ln in para.splitlines() if ln.strip()]
        if not lines:
            continue
        first = lines[0]
        head = heading.match(first)
        number = None
        if head:
            raw = head.group(1).replace(" ", "").replace("O", "0")
            raw = raw.replace("l", "1").replace("I", "1") if raw[0].isdigit() else raw
            if raw.isdigit():
                number = int(raw)
            elif chapter == 1 and verse <= 2 and raw == "i":
                number = 1
            elif raw == "ii":
                number = 11
            elif raw == "no":  # OCR of 110
                number = 110
            elif raw == "in":  # OCR of 111
                number = 111
        title_text = head.group(2) if head else ""
        caps = sum(c.isupper() for c in title_text)
        letters = sum(c.isalpha() for c in title_text)
        if (number is not None and letters and caps / letters > 0.55
                and (number == chapter + 1 or number == 1)):
            chapter = number
            verse = 0
            title = clean_ocr(" ".join([head.group(2)] + lines[1:])).title()
            verse += 1
            rows.append(("KEBRA", chapter, verse, title))
            if chapter == 1 and prologue:
                verse += 1
                rows.append(("KEBRA", chapter, verse, prologue))
            continue
        flat = clean_ocr(" ".join(lines))
        if (len(flat) < 20 or flat.isdigit()
                or re.match(r"^(The Queen of|Concerning the|How the|"
                            r"The Glory of Kings|Colophon$)", flat)
                or re.match(r"^\d+ [A-Z][a-z]+ [ivx0-9]", flat)):
            continue  # running heads, page marks, short footnotes
        if flat.startswith("THE GLORY OF KINGS"):
            flat = flat[len("THE GLORY OF KINGS"):].strip()
        verse += 1
        rows.append(("KEBRA", chapter, verse, flat))
    assert chapter == 117, chapter
    write("rasta-kebra-nagast.txt",
          "# Kebra Nagast (The Glory of Kings), translated from the Ethiopic\n"
          "# by E. A. Wallis Budge (1922). Public domain in the USA. Text from\n"
          "# Internet Archive OCR of the 1922 edition; spacing and hyphenation\n"
          "# cleaned, wording unedited. Paragraphs are numbered as verses;\n"
          "# chapter headings are verse 1 of each chapter.",
          rows)


if __name__ == "__main__":
    DATA.mkdir(parents=True, exist_ok=True)
    build_dhammapada()
    build_diamond()
    build_piby()
    build_kebra()
    print("done")
