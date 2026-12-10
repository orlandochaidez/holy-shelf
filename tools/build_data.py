#!/usr/bin/env python3
"""Download the public-domain / openly licensed source texts for Holy Shelf
and normalize them to one verse-per-line format:  BOOK chapter:verse text

Sources and licenses are recorded in SOURCES.md. Bible and Tanakh texts come
from eBible.org verse-per-line archives and are copied unchanged. Qur'an
texts come from the AlQuran Cloud API (Arabic text from the Tanzil Project,
CC BY 3.0, verbatim; Pickthall translation, 1930, via Tanzil non-commercial
terms) and are converted from JSON to verse-per-line without changing the
words.
"""

import io
import json
import re
import urllib.request
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"

EBIBLE = {
    "bible-kjv.txt": "eng-kjv2006_vpl.zip",
    "bible-web.txt": "eng-web_vpl.zip",
    "bible-asv.txt": "eng-asv_vpl.zip",
    "tanakh-jps1917.txt": "engjps_vpl.zip",
    "tanakh-hebrew-wlc.txt": "hboWLC_vpl.zip",
}

EXPECTED = {
    "bible-kjv.txt": (66, 1189, 31102),
    "bible-web.txt": (81, 1402, 38058),
    "bible-asv.txt": (66, 1189, 31102),
    "tanakh-jps1917.txt": (39, 929, 23145),
    "tanakh-hebrew-wlc.txt": (39, 929, 23213),
}

LINE = re.compile(r"^(\S+) (\d+):(\d+) ?(.*)$")

# The WLC verse-per-line file leaks stripped markup for large/suspended
# Hebrew letters in 10 verses, e.g. 'l s="H8085"'...'seg type="x-large"'...
# Remove the markup fragments, keep the letters themselves.
MARKUP = re.compile(r"'(?:l s=\"H\d+\"|seg type=\"[^\"]+\"|seg|/l)'")


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": "holy-shelf-build/1.0"})
    with urllib.request.urlopen(req, timeout=120) as response:
        return response.read()


def check(name, text):
    books, chapters, verses = set(), set(), 0
    for line in text.splitlines():
        if not line or line.startswith("#"):
            continue
        match = LINE.match(line)
        if not match:
            raise SystemExit(f"{name}: unparsable line: {line[:80]!r}")
        book, chapter, _verse, _text = match.groups()
        books.add(book)
        chapters.add((book, int(chapter)))
        verses += 1
    got = (len(books), len(chapters), verses)
    want = EXPECTED[name]
    status = "ok" if got == want else f"MISMATCH want {want}"
    print(f"{name}: books={got[0]} chapters={got[1]} verses={got[2]} {status}")
    if got != want:
        raise SystemExit(1)


# Texts over GitHub's upload limit are stored as two part files, split at a
# verse boundary; concatenating the parts reproduces the source exactly.
SPLIT = {"bible-web.txt", "tanakh-hebrew-wlc.txt"}


def write_data(name, text):
    if name not in SPLIT:
        (DATA / name).write_text(text, encoding="utf-8")
        return
    lines = text.splitlines(keepends=True)
    half = len(lines) // 2
    stem = name[:-4]
    (DATA / f"{stem}-1.txt").write_text("".join(lines[:half]), encoding="utf-8")
    (DATA / f"{stem}-2.txt").write_text("".join(lines[half:]), encoding="utf-8")
    full = DATA / name
    if full.exists():
        full.unlink()
    print(f"{name}: split into {stem}-1.txt + {stem}-2.txt")


def build_ebible():
    for out_name, zip_name in EBIBLE.items():
        url = f"https://ebible.org/Scriptures/{zip_name}"
        print(f"fetch {url}")
        archive = zipfile.ZipFile(io.BytesIO(fetch(url)))
        member = [n for n in archive.namelist() if n.endswith("_vpl.txt")][0]
        text = MARKUP.sub("", archive.read(member).decode("utf-8"))
        if not text.endswith("\n"):
            text += "\n"
        check(out_name, text)
        write_data(out_name, text)


QURAN_HEADER = """# Holy Shelf data file. One ayah per line: Qnnn 1:verse text
# Arabic text: Tanzil Project Uthmani text, CC BY 3.0, verbatim copy.
# Source: Tanzil Project (https://tanzil.net), via AlQuran Cloud API.
# Changing the Arabic text is not allowed under Tanzil terms. Keep this notice.
"""

PICKTHALL_HEADER = """# Holy Shelf data file. One ayah per line: Qnnn 1:verse text
# English translation: Mohammed Marmaduke William Pickthall (1930).
# Via Tanzil Project / AlQuran Cloud API, non-commercial use, credited here.
"""


def build_quran():
    jobs = [
        ("quran-arabic-uthmani.txt", "quran-uthmani", QURAN_HEADER),
        ("quran-pickthall.txt", "en.pickthall", PICKTHALL_HEADER),
    ]
    for out_name, edition, header in jobs:
        url = f"https://api.alquran.cloud/v1/quran/{edition}"
        print(f"fetch {url}")
        payload = json.loads(fetch(url))
        surahs = payload["data"]["surahs"]
        lines = [header.rstrip("\n")]
        total = 0
        for surah in surahs:
            code = f"Q{surah['number']:03d}"
            for ayah in surah["ayahs"]:
                text = ayah["text"].replace("\ufeff", "").strip()
                lines.append(f"{code} 1:{ayah['numberInSurah']} {text}")
                total += 1
        if len(surahs) != 114 or total != 6236:
            raise SystemExit(f"{out_name}: surahs={len(surahs)} ayahs={total}, want 114/6236")
        print(f"{out_name}: surahs=114 ayahs=6236 ok")
        write_data(out_name, "\n".join(lines) + "\n")


if __name__ == "__main__":
    DATA.mkdir(parents=True, exist_ok=True)
    build_ebible()
    build_quran()
    print("done")
