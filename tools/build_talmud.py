#!/usr/bin/env python3
"""Build Babylonian Talmud data for Holy Shelf, one file per tractate.

Source: Sefaria (sefaria.org), William Davidson Edition — English with
commentary by Rabbi Adin Even-Israel Steinsaltz and the Aramaic/Hebrew
original, both CC BY-NC. Chapters are dapim (pages); the a and b sides
are merged in sequence, each side's first segment prefixed [2a]/[2b].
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
    "Berakhot", "Shabbat", "Eruvin", "Pesachim", "Yoma", "Sukkah", "Beitzah",
    "Rosh Hashanah", "Taanit", "Megillah", "Moed Katan", "Chagigah",
    "Yevamot", "Ketubot", "Nedarim", "Nazir", "Sotah", "Gittin", "Kiddushin",
    "Bava Kamma", "Bava Metzia", "Bava Batra", "Sanhedrin", "Makkot",
    "Shevuot", "Avodah Zarah", "Horayot",
    "Zevachim", "Menachot", "Chullin", "Bekhorot", "Arakhin", "Temurah",
    "Keritot", "Meilah", "Tamid", "Niddah",
]


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": "holy-shelf-build/1.0"})
    with urllib.request.urlopen(req, timeout=180) as response:
        return json.loads(response.read().decode("utf-8"))


def strip_html(text):
    text = re.sub(r"<br\s*/?>", " ", text or "")
    text = re.sub(r"<[^>]+>", "", text)
    return re.sub(r"\s+", " ", html.unescape(text)).strip()


def build(lang, version, prefix, header):
    total_dapim = total_segs = total_bytes = 0
    for tractate in TRACTATES:
        code = tractate.upper().replace(" ", "_")
        slug = tractate.lower().replace(" ", "-")
        url = ("https://www.sefaria.org/api/v3/texts/"
               + urllib.parse.quote(tractate)
               + "?version=" + urllib.parse.quote(version))
        ver = fetch(url)["versions"][0]
        assert "Davidson" in ver["versionTitle"], (tractate, ver["versionTitle"])
        rows = []
        for side_index, side in enumerate(ver["text"]):
            if isinstance(side, str):
                side = [side]
            daf = side_index // 2 + 1
            letter = "a" if side_index % 2 == 0 else "b"
            verse = sum(1 for r in rows if r[1] == daf)
            for segment in side:
                text = strip_html(segment)
                if not text:
                    continue
                verse += 1
                if verse == 1 or (letter == "b" and
                                  not any(r[2].startswith(f"[{daf}b]")
                                          for r in rows if r[1] == daf)):
                    text = f"[{daf}{letter}] " + text
                rows.append((code, daf, text))
        # Renumber verses sequentially per daf.
        counters, lines = {}, [header]
        for code_, daf, text in rows:
            counters[daf] = counters.get(daf, 0) + 1
            lines.append(f"{code_} {daf}:{counters[daf]} {text}")
        # Stored base64-gzipped: the full text is ~63 MB plain, and the
        # reader decompresses per tractate on demand.
        path = DATA / f"{prefix}-{slug}.b64.txt"
        blob = base64.encodebytes(gzip.compress(
            ("\n".join(lines) + "\n").encode("utf-8"), 9))
        path.write_bytes(blob)
        total_dapim += len(counters)
        total_segs += len(rows)
        total_bytes += path.stat().st_size
        print(f"{path.name}: dapim={len(counters)} segs={len(rows)} "
              f"bytes={path.stat().st_size}")
        time.sleep(0.15)
    print(f"{prefix}: tractates={len(TRACTATES)} dapim={total_dapim} "
          f"segs={total_segs} bytes={total_bytes}")


if __name__ == "__main__":
    DATA.mkdir(parents=True, exist_ok=True)
    build("english", "english|William Davidson Edition - English",
          "talmud-en",
          "# Babylonian Talmud, English William Davidson Edition with commentary\n"
          "# by Rabbi Adin Even-Israel Steinsaltz, CC BY-NC, via Sefaria\n"
          "# (sefaria.org). Chapters are dapim; [2a]/[2b] mark page sides.")
    build("hebrew", "hebrew|William Davidson Edition - Aramaic",
          "talmud-he",
          "# Babylonian Talmud, Hebrew/Aramaic original, William Davidson\n"
          "# Edition, CC BY-NC, via Sefaria (sefaria.org). Chapters are dapim;\n"
          "# [2a]/[2b] mark page sides.")
    print("done")
