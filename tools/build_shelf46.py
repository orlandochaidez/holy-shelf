#!/usr/bin/env python3
"""Shelf 46: Hermetica — Mead, Thrice-Greatest Hermes vols 1-2. OCR via IA."""
import html
import re
from pathlib import Path

SRC = Path.home() / "workspace/holy-shelf-src/shelf46"
OUT = Path.home() / "workspace/holy-shelf/data"

def paras(fname):
    text = (SRC / fname).read_text(encoding="utf-8", errors="replace")
    m = re.search(r"<pre>(.*?)</pre>", text, re.S)
    if m:
        text = html.unescape(m.group(1))
    ps = []
    for p in re.split(r"\n\s*\n", text):
        p = re.sub(r"\s+", " ", p).strip()
        if len(p) > 60 and "Digitized by" not in p:
            ps.append(p)
    return ps

def write(code, ps, fname, header):
    rows = [f"{code} {i // 25 + 1}:{i % 25 + 1} {p}" for i, p in enumerate(ps)]
    (OUT / fname).write_text(header + "\n".join(rows) + "\n", encoding="utf-8")
    print(code, len(rows))

write("HERMES1", paras("hermes1.txt"), "hermetica-mead-1.txt",
      "# Thrice-Greatest Hermes vol. 1, trans. G.R.S. Mead (1906). PD. OCR via IA.\n")
write("HERMES2", paras("hermes2.txt"), "hermetica-mead-2.txt",
      "# Thrice-Greatest Hermes vol. 2, trans. G.R.S. Mead (1906). PD. OCR via IA.\n")
