#!/usr/bin/env python3
"""Rebuild the Holy Shelf meaning-search index (data/meaning/).

Pipeline: chunk primary EN/ES versions into ~200-word passages ->
embed with quantized all-MiniLM-L6-v2 ONNX (same model the browser runs
via Transformers.js) -> PCA 384->64 -> int8 -> gzip+base64 text parts
(push-files is UTF-8 only; each part < 2.5 MB).

Skips Talmud/Yerushalmi (standing search rule) and non-EN/ES versions;
one version per work per language (first listed in app.js).

Setup:  python3 -m venv venv && venv/bin/pip install onnxruntime "tokenizers==0.21.4" numpy
Model:  download Xenova/all-MiniLM-L6-v2 onnx/model_quantized.onnx +
        tokenizer.json from Hugging Face into <scratch>/model/
Run:    venv/bin/python tools/build_meaning_index.py [scratch-dir]
        (default scratch: ~/workspace/holy-shelf-src/meaning)
Embedding ~90k passages takes ~30 min on 2 CPU threads. After a rebuild,
bump app.js?v= in index.html and update MEANING_INDEX_MB in app.js if the
index size changed materially.
"""

import os, sys
SCRATCH = os.path.expanduser(sys.argv[1]) if len(sys.argv) > 1 else os.path.expanduser("~/workspace/holy-shelf-src/meaning")
os.makedirs(SCRATCH, exist_ok=True)

# ===== stage: chunk =====

import json, os, re, sys
ROOT = os.path.expanduser("~/workspace/holy-shelf")
TARGET = 200          # words per passage
MIN_TAIL = 60         # merge tail into previous if smaller

def load_works():
    import subprocess
    js = r'''
const fs=require("fs");const src=fs.readFileSync(process.argv[1],"utf8").split("\n");
const cut=src.findIndex(l=>l.startsWith("const COMING"));
eval(src.slice(0,cut).join("\n")+";globalThis.__W=WORKS;");
const out={};for(const[id,w]of Object.entries(__W)){out[id]={title:w.title,tradition:w.tradition,versions:{}};
for(const[vid,v]of Object.entries(w.versions)){out[id].versions[vid]={label:v.label,short:v.short,lang:v.lang,files:v.files||null,bookFiles:v.bookFiles?Object.values(v.bookFiles):null};
if(v.spanish)out[id].versions["spanish"]={label:v.spanish.label,short:v.spanish.short,lang:v.spanish.lang,files:v.spanish.files,nestedIn:vid};}}
console.log(JSON.stringify(out));'''
    out = subprocess.check_output(["node", "-e", js, os.path.join(ROOT, "app.js")])
    return json.loads(out)

def lang_cat(lang):
    lang = lang or ""
    if lang.startswith("English"): return "EN"
    if lang.startswith(("Spanish", "Español")): return "ES"
    return None

def rows_of(files):
    for f in files:
        p = os.path.join(ROOT, f)
        with open(p, encoding="utf-8", errors="replace") as fh:
            for line in fh:
                if not line.strip() or line[0] == "#": continue
                parts = line.rstrip("\n").split(" ", 2)
                if len(parts) < 3 or ":" not in parts[1]: continue
                ch, v = parts[1].split(":", 1)
                try: ch, v = int(ch), int(v)
                except ValueError: continue
                text = parts[2].strip()
                if text: yield parts[0], ch, v, text

def chunk_version(wid, vid, cat, files):
    chunks, cur, cur_words, start = [], [], 0, None
    def flush():
        nonlocal cur, cur_words, start
        if cur:
            text = " ".join(cur)
            chunks.append(dict(work=wid, version=vid, lang=cat, book=start[0],
                               chapter=start[1], verse=start[2],
                               snippet=text[:110], text=text, words=cur_words))
        cur, cur_words, start = [], 0, None
    last_key = None
    for book, ch, v, text in rows_of(files):
        # chapter boundary: flush if reasonably full
        if last_key and (book, ch) != last_key and cur_words >= TARGET * 0.55:
            flush()
        if start is None: start = (book, ch, v)
        # very long rows: split by sentences into <=TARGET pieces
        words = text.split()
        if len(words) > TARGET * 1.6:
            if cur_words >= MIN_TAIL: flush(); start = (book, ch, v)
            for i in range(0, len(words), TARGET):
                piece = " ".join(words[i:i+TARGET])
                if start is None: start = (book, ch, v)
                cur.append(piece); cur_words += len(piece.split())
                if cur_words >= TARGET: flush()
            last_key = (book, ch); continue
        cur.append(text); cur_words += len(words)
        if cur_words >= TARGET: flush()
        last_key = (book, ch)
    if cur and cur_words < MIN_TAIL and chunks and chunks[-1]["work"] == wid:
        # merge small tail into previous chunk of same version
        prev = chunks[-1]
        prev["text"] += " " + " ".join(cur); prev["words"] += cur_words
    else:
        flush()
    return chunks

def main():
    works = load_works()
    seen, all_chunks, stats = set(), [], []
    for wid, w in works.items():
        if wid in ("talmud", "yerushalmi"): continue
        for vid, v in w["versions"].items():
            cat = lang_cat(v.get("lang"))
            if not cat or (wid, cat) in seen: continue
            seen.add((wid, cat))
            files = v.get("files") or v.get("bookFiles") or []
            ch = chunk_version(wid, vid, cat, files)
            all_chunks += ch
            stats.append((wid, vid, cat, len(ch), sum(c["words"] for c in ch)))
            print(wid, vid, cat, len(ch), "chunks", stats[-1][4], "words", flush=True)
    with open(os.path.join(SCRATCH, "chunks.jsonl"), "w", encoding="utf-8") as fh:
        for c in all_chunks: fh.write(json.dumps(c, ensure_ascii=False) + "\n")
    json.dump(stats, open(os.path.join(SCRATCH, "chunk-stats.json"), "w"))
    print("TOTAL chunks", len(all_chunks), "words", sum(c["words"] for c in all_chunks),
          "versions", len(stats))

main()


# ===== stage: embed =====

import json, os, time, sys
import numpy as np
import onnxruntime as ort
from tokenizers import Tokenizer
BATCH = 128; MAXLEN = 192

def main(limit=None):
    chunks = [json.loads(l) for l in open(os.path.join(SCRATCH, "chunks.jsonl"), encoding="utf-8")]
    if limit: chunks = chunks[:limit]
    tok = Tokenizer.from_file(os.path.join(SCRATCH, "model/tokenizer.json"))
    tok.enable_truncation(max_length=MAXLEN)
    tok.enable_padding(pad_id=0, pad_token="[PAD]")
    so = ort.SessionOptions(); so.intra_op_num_threads = 2; so.inter_op_num_threads = 1
    sess = ort.InferenceSession(os.path.join(SCRATCH, "model/model_quantized.onnx"), so,
                                providers=["CPUExecutionProvider"])
    print("inputs", [(i.name, i.shape, i.type) for i in sess.get_inputs()], flush=True)
    order = sorted(range(len(chunks)), key=lambda i: len(chunks[i]["text"]))
    out = np.zeros((len(chunks), 384), dtype=np.float16)
    t0 = time.time()
    for s in range(0, len(order), BATCH):
        idx = order[s:s+BATCH]
        encs = tok.encode_batch([chunks[i]["text"] for i in idx])
        ids = np.array([e.ids for e in encs], dtype=np.int64)
        mask = np.array([e.attention_mask for e in encs], dtype=np.int64)
        feeds = {"input_ids": ids, "attention_mask": mask}
        names = {i.name for i in sess.get_inputs()}
        if "token_type_ids" in names:
            feeds["token_type_ids"] = np.zeros_like(ids)
        hidden = sess.run(None, feeds)[0]           # (b, seq, 384)
        m = mask[:, :, None].astype(np.float32)
        emb = (hidden * m).sum(1) / np.clip(m.sum(1), 1, None)
        emb /= np.linalg.norm(emb, axis=1, keepdims=True)
        for j, i in enumerate(idx): out[i] = emb[j].astype(np.float16)
        if s % (BATCH*50) == 0:
            done = s + len(idx); el = time.time() - t0
            print(f"{done}/{len(chunks)} {el:.0f}s eta {el/max(done,1)*(len(chunks)-done):.0f}s", flush=True)
    np.save(os.path.join(SCRATCH, "emb.npy"), out)
    print("done", out.shape, f"{time.time()-t0:.0f}s")

main()


# ===== stage: build_index =====

import base64, gzip, json, os
import numpy as np
OUT = os.path.expanduser("~/workspace/holy-shelf/data/meaning")
DIM = 96; PART_BYTES = 2_400_000

def b64gz(data: bytes) -> bytes:
    return base64.b64encode(gzip.compress(data, 9))

def write_parts(name, payload: bytes):
    enc = b64gz(payload)
    parts = []
    for i in range(0, len(enc), PART_BYTES):
        fn = f"{name}-{len(parts)}.b64.txt"
        with open(os.path.join(OUT, fn), "wb") as fh:
            fh.write(enc[i:i+PART_BYTES])
        parts.append("data/meaning/" + fn)
    return parts, len(enc)

def main():
    os.makedirs(OUT, exist_ok=True)
    chunks = [json.loads(l) for l in open(os.path.join(SCRATCH, "chunks.jsonl"), encoding="utf-8")]
    emb = np.load(os.path.join(SCRATCH, "emb.npy")).astype(np.float32)
    assert len(chunks) == emb.shape[0], (len(chunks), emb.shape)
    # Per-language centering: the English-trained model puts Spanish text in
    # its own cluster; subtracting each language's mean makes scores
    # comparable and improves ranking in both languages.
    langs = [c["lang"] for c in chunks]
    mean_en = emb[[i for i, l in enumerate(langs) if l == "EN"]].mean(0)
    mean_es = emb[[i for i, l in enumerate(langs) if l == "ES"]].mean(0)
    X = emb.copy()
    for i, l in enumerate(langs):
        X[i] -= mean_en if l == "EN" else mean_es
    X /= np.clip(np.linalg.norm(X, axis=1, keepdims=True), 1e-9, None)
    # PCA via covariance eigendecomposition (384x384, fast)
    cov = (X.T @ X) / len(X)
    vals, vecs = np.linalg.eigh(cov)
    comp = vecs[:, ::-1][:, :DIM].T.copy()          # (64,384)
    var = vals[::-1]
    print(f"PCA{DIM} variance kept: {var[:DIM].sum()/var.sum():.3f}")
    proj = X @ comp.T
    proj /= np.clip(np.linalg.norm(proj, axis=1, keepdims=True), 1e-9, None)
    q = np.clip(np.round(proj * 127), -127, 127).astype(np.int8)
    np.save(os.path.join(SCRATCH, "proj.npy"), proj.astype(np.float16))
    # metadata
    versions, books = [], []
    v_idx, b_idx = {}, {}
    meta = {"versions": versions, "books": books, "v": [], "b": [], "c": [], "verse": [], "s": []}
    for c in chunks:
        vk = (c["work"], c["version"], c["lang"])
        if vk not in v_idx: v_idx[vk] = len(versions); versions.append(list(vk))
        if c["book"] not in b_idx: b_idx[c["book"]] = len(books); books.append(c["book"])
        meta["v"].append(v_idx[vk]); meta["b"].append(b_idx[c["book"]])
        meta["c"].append(c["chapter"]); meta["verse"].append(c["verse"])
        meta["s"].append(c["snippet"][:80])
    meta_bytes = json.dumps(meta, ensure_ascii=False, separators=(",", ":")).encode()
    meta_parts, meta_enc = write_parts("meta", meta_bytes)
    pca_bytes = np.concatenate([mean_en, mean_es, comp.ravel()]).astype(np.float32).tobytes()
    pca_parts, pca_enc = write_parts("pca", pca_bytes)
    assert len(pca_parts) == 1
    os.rename(os.path.join(OUT, "pca-0.b64.txt"), os.path.join(OUT, "pca.b64.txt"))
    vec_parts, vec_enc = write_parts("vec", q.tobytes())
    manifest = {"dim": DIM, "count": len(chunks), "meta": meta_parts,
                "pca": "data/meaning/pca.b64.txt", "parts": vec_parts,
                "model": "Xenova/all-MiniLM-L6-v2", "built": "2026-12-22"}
    with open(os.path.join(OUT, "manifest.json"), "w") as fh:
        json.dump(manifest, fh, indent=1)
    total = meta_enc + pca_enc + vec_enc
    print(f"chunks {len(chunks)} versions {len(versions)} books {len(books)}")
    print(f"meta {meta_enc/1e6:.2f}MB pca {pca_enc/1e6:.2f}MB vec {vec_enc/1e6:.2f}MB "
          f"({len(vec_parts)} parts) TOTAL index {total/1e6:.2f}MB b64 text")
    for fn in sorted(os.listdir(OUT)):
        print(fn, os.path.getsize(os.path.join(OUT, fn)))

main()

