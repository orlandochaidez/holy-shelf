#!/usr/bin/env python3
"""Build Hindu, Taoist, and Mishnah shelf data for Holy Shelf.

Sources (see SOURCES.md): Project Gutenberg #2388 (Bhagavad Gita, Arnold),
#3283 (Upanishads, Paramananda), #216 (Tao Te Ching, Legge), #59709
(Chuang Tzu, Giles) — all public domain in the USA — and the Mishnah via
Sefaria: English William Davidson / Steinsaltz edition (CC BY-NC, with
fallbacks noted per tractate) and Hebrew Romm Vilna 1913 (public domain).
"""

import html
import json
import re
import time
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
ROMAN = {"I": 1, "V": 5, "X": 10, "L": 50, "C": 100}


def roman(s):
    total, prev = 0, 0
    for ch in reversed(s):
        val = ROMAN[ch]
        total += -val if val < prev else val
        prev = max(prev, val)
    return total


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
    print(f"{name}: books={len({b for b, *_ in rows})} "
          f"chapters={len({(b, c) for b, c, _v, _t in rows})} verses={len(rows)}")


# ------------------------------------------------------------------ Gita
def build_gita():
    text = gutenberg(2388)
    rows, chapter, verse = [], 0, 0
    for para in paragraphs(text):
        if para == f"{chapter + 1}.":
            chapter, verse = chapter + 1, 0
            continue
        head = re.match(r"^CHAPTER ([IVX]+)$", para)
        if head:
            chapter, verse = roman(head.group(1)), 0
            continue
        if chapter:
            verse += 1
            rows.append(("GITA", chapter, verse, para))
    assert chapter == 18, chapter
    write("hindu-bhagavad-gita-arnold.txt",
          "# Bhagavad Gita (The Song Celestial), verse translation by Sir Edwin\n"
          "# Arnold (1885). Public domain in the USA. Via Project Gutenberg\n"
          "# eBook #2388. Stanzas are numbered as verses.",
          rows)


# -------------------------------------------------------------- Upanishads
def build_upanishads():
    text = gutenberg(3283)
    rows = []
    # Each Upanishad: intro heading, then the text heading again.
    sections = [("ISAU", "Isa-Upanishad"), ("KATHA", "Katha-Upanishad"),
                ("KENA", "Kena-Upanishad")]
    starts = []
    for code, title in sections:
        first = text.index(title)
        starts.append((text.index(title, first + len(title)), code))
    starts.sort()
    for i, (start, code) in enumerate(starts):
        end = starts[i + 1][0] if i + 1 < len(starts) else len(text)
        # Back up to include only from the text heading; intro of the next
        # section sits before its second heading, so trim at its first
        # heading occurrence after this section's verses end is handled by
        # stopping at the next section's intro heading below.
        chunk = text[start:end]
        if i + 1 < len(starts):
            nxt_title = sections[i + 1][1] if False else None
        chapter, verse, expect = 1, 0, 1
        paras = paragraphs(chunk)
        for j, para in enumerate(paras):
            if re.match(r"^Part (First|Second|Third|Fourth|Fifth|Sixth)$", para):
                if verse:
                    chapter += 1
                verse, expect = 0, 1
                continue
            if re.fullmatch(r"[IVX]+", para) and roman(para) == 1 and expect > 1:
                chapter += 1
                verse, expect = 0, 1
            if re.fullmatch(r"[IVX]+", para) and roman(para) == expect:
                # Translation verse is the next paragraph; commentary after
                # it is omitted.
                if j + 1 < len(paras):
                    verse = expect
                    rows.append((code, chapter, verse, paras[j + 1]))
                    expect += 1
                continue
            if para == "Peace Chant" and j + 1 < len(paras):
                rows.append((code, chapter, 0, paras[j + 1]))
    counts = {c: len([r for r in rows if r[0] == c]) for c, _ in sections}
    print("upanishad verse counts:", counts)
    assert counts["ISAU"] >= 18 and counts["KATHA"] >= 100 and counts["KENA"] >= 30
    write("hindu-upanishads-paramananda.txt",
          "# Isa, Katha, and Kena Upanishads, translated by Swami Paramananda\n"
          "# (1919). Public domain in the USA. Via Project Gutenberg eBook\n"
          "# #3283. Translation verses only; the translator's commentary and\n"
          "# introductions are omitted. Peace chants are verse 0.",
          rows)


# ------------------------------------------------------------ Tao Te Ching
def build_tao():
    text = gutenberg(216)
    rows, chapter, verse = [], 0, 0
    for para in paragraphs(text):
        if para == f"{chapter + 1}.":
            chapter, verse = chapter + 1, 0
            continue
        if para.startswith("PART "):
            continue
        if verse == 0 and chapter:
            verse = 1
            rows.append(("TAO", chapter, verse, re.sub(r"^1\.\s+", "", para)))
            continue
        head = re.match(r"^(?:Ch\. )?(\d+)\.\s+(?:1\.\s+)?(.*)$", para, re.S)
        if head and int(head.group(1)) == chapter + 1:
            chapter, verse = int(head.group(1)), 1
            rows.append(("TAO", chapter, verse, head.group(2)))
            continue
        m = re.match(r"^(\d+)\.\s+(.*)$", para, re.S)
        if chapter and m and int(m.group(1)) == verse + 1:
            verse += 1
            rows.append(("TAO", chapter, verse, m.group(2)))
        elif chapter and rows:
            b, c, v, t = rows[-1]
            rows[-1] = (b, c, v, t + " " + para)
    assert chapter == 81, chapter
    write("taoist-tao-te-ching-legge.txt",
          "# Tao Te Ching (The Tao Teh King), translated by James Legge (1891,\n"
          "# Sacred Books of the East vol. XXXIX). Public domain in the USA.\n"
          "# Via Project Gutenberg eBook #216.",
          rows)


# -------------------------------------------------------------- Chuang Tzu
def build_chuang():
    text = gutenberg(59709)
    text = text[text.index("CHAPTER I."):]
    rows, chapter, verse = [], 0, 0
    for para in paragraphs(text):
        if para == f"{chapter + 1}.":
            chapter, verse = chapter + 1, 0
            continue
        head = re.match(r"^CHAPTER ([IVX]+)\.$", para)
        if head:
            chapter, verse = roman(head.group(1)), 0
            continue
        if not chapter or para.startswith("[Illustration"):
            continue
        if verse == 0 and para.isupper() and len(para) < 80:
            verse += 1
            rows.append(("CHUANG", chapter, verse, para.title()))
            continue
        if para.startswith("_Argument_"):
            continue
        para = re.sub(r"\[\d+\]", "", para).replace("_", "")
        verse += 1
        rows.append(("CHUANG", chapter, verse, para))
    assert chapter == 33, chapter
    write("taoist-chuang-tzu-giles.txt",
          "# Chuang Tzu (Zhuangzi), translated by Herbert A. Giles (1889).\n"
          "# Public domain in the USA. Via Project Gutenberg eBook #59709.\n"
          "# Translator arguments and footnote markers omitted; paragraphs\n"
          "# are numbered as verses.",
          rows)


# ----------------------------------------------------------------- Mishnah
TRACTATES = [
    "Berakhot", "Peah", "Demai", "Kilayim", "Sheviit", "Terumot", "Maasrot",
    "Maaser Sheni", "Challah", "Orlah", "Bikkurim",
    "Shabbat", "Eruvin", "Pesachim", "Shekalim", "Yoma", "Sukkah", "Beitzah",
    "Rosh Hashanah", "Taanit", "Megillah", "Moed Katan", "Chagigah",
    "Yevamot", "Ketubot", "Nedarim", "Nazir", "Sotah", "Gittin", "Kiddushin",
    "Bava Kamma", "Bava Metzia", "Bava Batra", "Sanhedrin", "Makkot",
    "Shevuot", "Eduyot", "Avodah Zarah", "Avot", "Horayot",
    "Zevachim", "Menachot", "Chullin", "Bekhorot", "Arakhin", "Temurah",
    "Keritot", "Meilah", "Tamid", "Middot", "Kinnim",
    "Kelim", "Oholot", "Negaim", "Parah", "Taharot", "Mikvaot", "Niddah",
    "Makhshirin", "Zavim", "Tevul Yom", "Yadayim", "Oktzin",
]


def strip_html(text):
    text = re.sub(r"<br\s*/?>", " ", text)
    text = re.sub(r"<[^>]+>", "", text)
    return re.sub(r"\s+", " ", html.unescape(text)).strip()


def build_mishnah():
    for lang, version, fname, header in [
        ("english", "english|William Davidson Edition - English",
         "mishnah-english.txt",
         "# The Mishnah, English via Sefaria (sefaria.org). Mostly the William\n"
         "# Davidson Edition with commentary by Rabbi Adin Even-Israel\n"
         "# Steinsaltz, CC BY-NC; tractates without that edition use the\n"
         "# Sefaria default English version under its stated license\n"
         "# (CC BY or CC BY-NC). Non-commercial use with attribution."),
        ("hebrew", "hebrew|Mishnah, ed. Romm, Vilna 1913",
         "mishnah-hebrew.txt",
         "# The Mishnah, Hebrew text ed. Romm, Vilna 1913. Public domain.\n"
         "# Via Sefaria (sefaria.org)."),
    ]:
        rows, licenses = [], {}
        for tractate in TRACTATES:
            code = tractate.upper().replace(" ", "_")
            url = ("https://www.sefaria.org/api/v3/texts/Mishnah%20"
                   + urllib.parse.quote(tractate)
                   + "?version=" + urllib.parse.quote(version))
            data = json.loads(fetch(url))
            ver = data["versions"][0] if data.get("versions") else None
            if ver is None or (lang == "english" and "Davidson" not in ver["versionTitle"]):
                # Fall back to Sefaria's default English for this tractate.
                url = ("https://www.sefaria.org/api/v3/texts/Mishnah%20"
                       + urllib.parse.quote(tractate) + "?version=" + lang)
                ver = json.loads(fetch(url))["versions"][0]
            licenses.setdefault(ver["license"] + " / " + ver["versionTitle"],
                                []).append(tractate)
            for ci, chapter in enumerate(ver["text"], 1):
                if isinstance(chapter, str):
                    chapter = [chapter]
                for vi, mishnah in enumerate(chapter, 1):
                    text = strip_html(mishnah or "")
                    if text:
                        rows.append((code, ci, vi, text))
            time.sleep(0.15)
        print(lang, "licenses:", {k: len(v) for k, v in licenses.items()})
        for k, v in licenses.items():
            if "Davidson" not in k and "Romm" not in k:
                print("  fallback:", k, v)
        assert len({b for b, *_ in rows}) == 63
        write(fname, header, rows)


if __name__ == "__main__":
    DATA.mkdir(parents=True, exist_ok=True)
    build_gita()
    build_upanishads()
    build_tao()
    build_chuang()
    build_mishnah()
    print("done")
