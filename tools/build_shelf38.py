#!/usr/bin/env python3
"""Shelf 38: Stoics — Epictetus Enchiridion (PG #45109) + Seneca Minor Dialogues (PG #64576)."""
import re
from pathlib import Path

SRC = Path.home() / "workspace/holy-shelf-src/shelf38"
OUT = Path.home() / "workspace/holy-shelf/data"

def paras(fname):
    text = (SRC / fname).read_text(encoding="utf-8", errors="replace")
    body = text[text.find("*** START OF THE PROJECT GUTENBERG"):
                text.find("*** END OF THE PROJECT GUTENBERG")]
    ps = []
    for p in re.split(r"\n\s*\n", body):
        p = re.sub(r"\s+", " ", p).strip()
        if len(p) > 50:
            ps.append(p)
    return ps

def write(code, ps, fname, header):
    rows = [f"{code} {i // 25 + 1}:{i % 25 + 1} {p}" for i, p in enumerate(ps)]
    (OUT / fname).write_text(header + "\n".join(rows) + "\n", encoding="utf-8")
    print(code, len(rows))

write("EPICTETUS", paras("enchiridion.txt"), "stoic-epictetus.txt",
      "# Epictetus, The Enchiridion, trans. Higginson. Public domain, PG #45109.\n")
write("SENECA", paras("seneca.txt"), "stoic-seneca.txt",
      "# Seneca, Minor Dialogues + On Clemency, trans. Stewart. Public domain, PG #64576.\n")
