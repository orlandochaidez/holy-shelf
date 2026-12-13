#!/usr/bin/env python3
"""Shelf 28: Douay-Rheims Bible, Challoner revision (PG #8300, public domain)."""
import re
from pathlib import Path

text = (Path.home() / "workspace/holy-shelf-src/shelf28/dr.txt").read_text(
    encoding="utf-8", errors="replace")
start = text.find("Genesis Chapter 1")
end = text.find("*** END OF THE PROJECT GUTENBERG")
body = text[start:end]

CODES = {
    "Genesis": "GEN", "Exodus": "EXO", "Leviticus": "LEV", "Numbers": "NUM",
    "Deuteronomy": "DEU", "Josue": "JOS", "Judges": "JDG", "Ruth": "RUT",
    "1 Kings": "1SA", "2 Kings": "2SA", "3 Kings": "1KI", "4 Kings": "2KI",
    "1 Paralipomenon": "1CH", "2 Paralipomenon": "2CH", "1 Esdras": "EZR",
    "2 Esdras": "NEH", "Tobias": "TOB", "Judith": "JDT", "Esther": "EST",
    "Job": "JOB", "Psalms": "PSA", "Proverbs": "PRO", "Ecclesiastes": "ECC",
    "Canticle of Canticles": "SNG", "Wisdom": "WIS", "Ecclesiasticus": "SIR",
    "Isaias": "ISA", "Jeremias": "JER", "Lamentations": "LAM", "Baruch": "BAR",
    "Ezechiel": "EZK", "Daniel": "DAN", "Osee": "HOS", "Joel": "JOL",
    "Amos": "AMO", "Abdias": "OBA", "Jonas": "JON", "Micheas": "MIC",
    "Nahum": "NAH", "Habacuc": "HAB", "Sophonias": "ZEP", "Aggeus": "HAG",
    "Zacharias": "ZEC", "Malachias": "MAL", "1 Machabees": "1MA",
    "2 Machabees": "2MA", "Matthew": "MAT", "Mark": "MRK", "Luke": "LUK",
    "John": "JHN", "Acts": "ACT", "Romans": "ROM", "1 Corinthians": "1CO",
    "2 Corinthians": "2CO", "Galatians": "GAL", "Ephesians": "EPH",
    "Philippians": "PHP", "Colossians": "COL", "1 Thessalonians": "1TH",
    "2 Thessalonians": "2TH", "1 Timothy": "1TI", "2 Timothy": "2TI",
    "Titus": "TIT", "Philemon": "PHM", "Hebrews": "HEB", "James": "JAS",
    "1 Peter": "1PE", "2 Peter": "2PE", "1 John": "1JN", "2 John": "2JN",
    "3 John": "3JN", "Jude": "JUD", "Apocalypse": "REV",
}

rows, book, seen = [], None, set()
for chunk in re.split(r"\n\s*\n", body):
    chunk = re.sub(r"\s+", " ", chunk).strip()
    m = re.match(r"^(.+?) Chapter (\d+)$", chunk)
    if m and m.group(1) in CODES:
        book = CODES[m.group(1)]
        seen.add(book)
        continue
    m = re.match(r"^(\d+):(\d+)\.\s+(.*)$", chunk)
    if m and book:
        rows.append(f"{book} {m.group(1)}:{m.group(2)} {m.group(3)}")

print(len(rows), len(seen), sorted(set(CODES.values()) - seen))
out = Path.home() / "workspace/holy-shelf/data"
header = ("# Douay-Rheims Bible, Challoner revision. Public domain.\n"
          "# Project Gutenberg #8300.\n")
third = len(rows) // 3
for i, part in enumerate([rows[:third], rows[third:2 * third], rows[2 * third:]], 1):
    (out / f"catholic-douay-rheims-{i}.txt").write_text(
        (header if i == 1 else "") + "\n".join(part) + "\n", encoding="utf-8")
