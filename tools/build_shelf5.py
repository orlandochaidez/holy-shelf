#!/usr/bin/env python3
"""Sikh shelf: Japji, Rahiras, Sohila — the daily prayers that open the
Guru Granth Sahib — translated by Max Arthur Macauliffe, The Sikh
Religion vol. 1 (Oxford, 1909), public domain, via Wikisource.
Translator footnotes omitted."""
import html
import json
import re
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
ROMAN = {"I":1,"II":2,"III":3,"IV":4,"V":5,"VI":6,"VII":7,"VIII":8,"IX":9,
         "X":10,"XI":11,"XII":12,"XIII":13,"XIV":14,"XV":15,"XVI":16,
         "XVII":17,"XVIII":18,"XIX":19,"XX":20,"XXI":21,"XXII":22,
         "XXIII":23,"XXIV":24,"XXV":25,"XXVI":26,"XXVII":27,"XXVIII":28,
         "XXIX":29,"XXX":30,"XXXI":31,"XXXII":32,"XXXIII":33,"XXXIV":34,
         "XXXV":35,"XXXVI":36,"XXXVII":37,"XXXVIII":38}


def fetch_lines(page):
    url = ("https://en.wikisource.org/w/api.php?action=parse&prop=text"
           "&format=json&page=" + urllib.parse.quote(
               "The Sikh Religion/Volume 1/" + page))
    req = urllib.request.Request(url, headers={"User-Agent": "holy-shelf-build/1.0"})
    h = json.loads(urllib.request.urlopen(req, timeout=120).read())["parse"]["text"]["*"]
    h = re.sub(r"<style.*?</style>", "", h, flags=re.S)
    h = re.sub(r"<sup[^>]*>.*?</sup>", "", h, flags=re.S)
    # cut translator footnotes
    h = h.split("wst-smallrefs")[0]
    t = html.unescape(re.sub(r"<[^>]+>", "\n", h))
    lines = [re.sub(r"\s+", " ", l).strip() for l in t.splitlines()]
    return [l for l in lines if l and not l.startswith(".mw-parser") and l != "​"]


def join(lines):
    text = " ".join(lines)
    return re.sub(r"\s+([,.;:!?])", r"\1", text).strip()


def build():
    rows = []
    # Japji: preamble verse 0, pauris 1-38, closing slok 39
    lines = fetch_lines("Japji")
    start = lines.index("THE JAPJI") + 1
    verse, buf = 0, []
    for line in lines[start:]:
        if line in ROMAN and ROMAN[line] == verse + 1:
            if buf:
                rows.append(f"JAPJI 1:{verse} {join(buf)}")
            verse, buf = ROMAN[line], []
        elif line == "SLOK":
            rows.append(f"JAPJI 1:{verse} {join(buf)}")
            verse, buf = 39, ["[Closing slok]"]
        else:
            buf.append(line)
    if buf:
        rows.append(f"JAPJI 1:{verse} {join(buf)}")
    # Rahiras + Sohila: hymn blocks split on rag headings
    for page, code, title in [("The Rahiras", "RAHIRAS", "THE RAHIRAS"),
                              ("The Sohila", "SOHILA", "THE SOHILA")]:
        lines = fetch_lines(page)
        start = next(i for i, l in enumerate(lines) if l.upper() == title) + 1
        n, buf = 0, []
        for line in lines[start:]:
            if re.match(r"^Guru [A-Z][a-z]+( [A-Z][a-z]+)?, Rag ", line) and buf:
                n += 1
                rows.append(f"{code} 1:{n} {join(buf)}")
                buf = [f"[{line}]"]
            else:
                buf.append(line)
        if buf:
            n += 1
            rows.append(f"{code} 1:{n} {join(buf)}")
        print(code, n, "hymns")
    header = ("# Japji, Rahiras and Sohila from the Guru Granth Sahib,\n"
              "# translated by Max Arthur Macauliffe, The Sikh Religion\n"
              "# vol. 1 (Oxford, 1909), public domain, via Wikisource.\n"
              "# Translator footnotes omitted. Japji verse 0 is the Mul\n"
              "# Mantar preamble; 1-38 are the pauris; 39 the closing slok.")
    path = DATA / "sikh-daily-prayers-macauliffe.txt"
    path.write_text(header + "\n" + "\n".join(rows) + "\n", encoding="utf-8")
    print(path.name, len(rows), "verses", path.stat().st_size, "bytes")


if __name__ == "__main__":
    DATA.mkdir(parents=True, exist_ok=True)
    build()
