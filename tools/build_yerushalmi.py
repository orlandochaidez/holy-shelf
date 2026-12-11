#!/usr/bin/env python3
"""Build Jerusalem Talmud (Yerushalmi) data for Holy Shelf.

Source: Sefaria (sefaria.org), edition/translation by Heinrich W.
Guggenheimer (De Gruyter, 1999-2015), CC BY, English and Hebrew.
Chapters are perakim; segments are flattened in sequence. Translator
footnotes are stripped. Stored base64-gzipped per tractate like the
Babylonian Talmud.
"""

import base64
import gzip
import html
import json
import re
import time
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"

TRACTATES = [
    "Berakhot", "Peah", "Demai", "Kilayim", "Sheviit", "Terumot", "Maasrot",
    "Maaser Sheni", "Challah", "Orlah", "Bikkurim",
    "Shabbat", "Eruvin", "Pesachim", "Shekalim", "Yoma", "Sukkah", "Beitzah",
    "Rosh Hashanah", "Taanit", "Megillah", "Moed Katan", "Chagigah",
    "Yevamot", "Ketubot", "Nedarim", "Nazir", "Sotah", "Gittin", "Kiddushin",
    "Bava Kamma", "Bava Metzia", "Bava Batra", "Sanhedrin", "Makkot",
    "Shevuot", "Avodah Zarah", "Horayot",
    "Niddah",
]


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": "holy-shelf-build/1.0"})
    with urllib.request.urlopen(req, timeout=180) as response:
        return json.loads(response.read().decode("utf-8"))


def strip_html(text):
    text = re.sub(r'<i class="footnote">.*?</i>', "", text or "", flags=re.S)
    text = re.sub(r'<sup class="footnote-marker">.*?</sup>', "", text, flags=re.S)
    text = re.sub(r"<br\s*/?>", " ", text)
    text = re.sub(r"<[^>]+>", "", text)
    return re.sub(r"\s+", " ", html.unescape(text)).strip()


def flatten(node):
    if isinstance(node, str):
        yield node
    elif isinstance(node, list):
        for child in node:
            yield from flatten(child)


def build(lang, prefix, header):
    total_ch = total_segs = total_bytes = 0
    for tractate in TRACTATES:
        code = tractate.upper().replace(" ", "_")
        slug = tractate.lower().replace(" ", "-")
        url = ("https://www.sefaria.org/api/v3/texts/Jerusalem%20Talmud%20"
               + urllib.parse.quote(tractate) + "?version=" + lang)
        ver = fetch(url)["versions"][0]
        assert "Guggenheimer" in ver["versionTitle"], (tractate, ver["versionTitle"])
        lines = [header]
        chapters = 0
        for ci, chapter in enumerate(ver["text"], 1):
            verse = 0
            for segment in flatten(chapter):
                text = strip_html(segment)
                if not text:
                    continue
                verse += 1
                lines.append(f"{code} {ci}:{verse} {text}")
            if verse:
                chapters += 1
        path = DATA / f"{prefix}-{slug}.b64.txt"
        blob = base64.encodebytes(gzip.compress(
            ("\n".join(lines) + "\n").encode("utf-8"), 9))
        path.write_bytes(blob)
        total_ch += chapters
        total_segs += len(lines) - 1
        total_bytes += path.stat().st_size
        print(f"{path.name}: chapters={chapters} segs={len(lines)-1} "
              f"bytes={path.stat().st_size}")
        time.sleep(0.15)
    print(f"{prefix}: tractates={len(TRACTATES)} chapters={total_ch} "
          f"segs={total_segs} bytes={total_bytes}")


if __name__ == "__main__":
    DATA.mkdir(parents=True, exist_ok=True)
    build("english", "yerushalmi-en",
          "# Jerusalem Talmud, English translation and commentary by Heinrich W.\n"
          "# Guggenheimer (De Gruyter, 1999-2015), CC BY, via Sefaria\n"
          "# (sefaria.org). Chapters are perakim; translator footnotes stripped.")
    build("hebrew", "yerushalmi-he",
          "# Jerusalem Talmud, Hebrew edition by Heinrich W. Guggenheimer\n"
          "# (De Gruyter, 1999-2015), CC BY, via Sefaria (sefaria.org).\n"
          "# Chapters are perakim.")
    print("done")
