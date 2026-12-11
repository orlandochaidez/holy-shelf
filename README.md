# The Holy Shelf

The holiest, dopest library on the internet: complete sacred texts from many
traditions, free to read, search, and compare side by side. Presented
neutrally and unedited — the good, the bad, and the ugly.

Live at **https://orlandochaidez.com/holy-shelf/** (GitHub Pages).

## On the shelf

- **The Bible** — King James Version, World English Bible (including the
  deuterocanonical books), American Standard Version. Full Old + New Testament.
- **Torah & Tanakh** — the five books of Torah, Prophets, and Writings in
  JPS 1917 English and in Hebrew (Westminster Leningrad Codex).
- **The Qur'an** — all 114 surahs in Arabic (Uthmani text) and Pickthall's
  1930 English translation.

- **Buddhist Shelf** — the Dhammapada (Müller, 1881; all 423 verses) and
  the Diamond Sutra (Gemmell, 1912; all 32 chapters).
- **Rastafari Shelf** — the Kebra Nagast (Budge, 1922; all 117 chapters)
  and the Holy Piby (Rogers, 1924; complete, original spelling).

Next shelves: Mishnah & Talmud, Hindu texts, Taoist texts, and more.

## Features

- Shelf home with version chips, continue-reading, random passage
- Reader with book/surah picker, chapter navigation, version switching
- Side-by-side version compare, verse by verse
- Full-text search across one version or every shelf
- Bookmarks (verse or chapter), saved on device
- Font size and light/dark theme, saved on device
- Hebrew and Arabic render right-to-left

## How it works

Static site, no build step, no server cost. Each text is one plain-text data
file in `data/`, one verse per line (`BOOK chapter:verse text`), loaded on
demand and parsed in the browser. `tools/build_data.py`, `tools/build_shelf2.py`, and `tools/build_shelf3.py`
re-download the sources and regenerate the data files with count
verification.

Sources, licenses, and attribution for every text are in
[SOURCES.md](SOURCES.md). Modern copyrighted translations are never hosted
without a license.
