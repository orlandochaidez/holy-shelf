# Sources & licenses

Every text on The Holy Shelf is public domain or openly licensed. Ancient
texts may be free while a particular translation is copyrighted, so each
version below was checked before import. Modern translations (NIV, ESV, the
new JPS Tanakh, etc.) are **not** hosted without a license.

Retrieved 2026-12-10. Regenerate with `python3 tools/build_data.py`
(the script verifies book/chapter/verse counts and fails on mismatch).

| File | Text | Source | License / terms | Counts |
|---|---|---|---|---|
| `data/bible-kjv.txt` | King James (Authorized) Version, standardized text of 1769, protocanon only | eBible.org `eng-kjv2006_vpl.zip` | Public domain. Caveat: letters patent mean printing in the United Kingdom (or importing printed copies into the UK) needs permission. Text courtesy of eBible.org. | 66 books, 1,189 chapters, 31,102 verses |
| `data/bible-web-1.txt` + `data/bible-web-2.txt` | World English Bible, including deuterocanonical books | eBible.org `eng-web_vpl.zip` | Public domain. "World English Bible" is a trademark of eBible.org. Text courtesy of eBible.org. | 81 books, 1,402 chapters, 38,058 verses |
| `data/bible-asv.txt` | American Standard Version (1901) | eBible.org `eng-asv_vpl.zip` | Public domain. Text courtesy of eBible.org. | 66 books, 1,189 chapters, 31,102 verses |
| `data/tanakh-jps1917.txt` | JPS TaNaKH 1917 (Jewish Publication Society) | eBible.org `engjps_vpl.zip` | Public domain. Text courtesy of eBible.org. | 39 books, 929 chapters, 23,145 verses |
| `data/tanakh-hebrew-wlc-1.txt` + `data/tanakh-hebrew-wlc-2.txt` | Westminster Leningrad Codex Hebrew text | eBible.org `hboWLC_vpl.zip` | Public domain. Text courtesy of eBible.org. (Lemma/morphology data in the source archive is CC BY-SA; this site uses the text only.) | 39 books, 929 chapters, 23,213 verses |
| `data/quran-arabic-uthmani.txt` | Qur'an, Arabic Uthmani text | Tanzil Project via AlQuran Cloud API (`quran-uthmani`) | CC BY 3.0, verbatim copy. Attribution: Tanzil Project (https://tanzil.net). **Changing the Arabic text is not allowed.** The notice is kept in the data file header and in the reader. | 114 surahs, 6,236 ayahs |
| `data/quran-pickthall.txt` | Qur'an English translation, Mohammed Marmaduke William Pickthall (1930) | Tanzil Project via AlQuran Cloud API (`en.pickthall`) | Non-commercial use with credit, per Tanzil translation terms; the 1930 translation itself is out of copyright in most jurisdictions. Credited in the data file header and in the reader. | 114 surahs, 6,236 ayahs |

## Transformations

- Two texts larger than GitHub's upload limit are stored as two part files
  each, split at a verse boundary; the reader joins them back together.
  Concatenating the parts reproduces the source file exactly.

- Bible and Tanakh verse-per-line files are copied from the eBible.org
  archives unchanged, except the Hebrew WLC file: 10 verses leak stripped
  markup fragments for large/suspended letters (for example in
  Deuteronomy 6:4). The markup is removed and the letters kept.
- Qur'an texts were converted from AlQuran Cloud JSON to the same
  verse-per-line format (`Qnnn 1:verse text`) without changing the words.
  A leading byte-order mark in the API response was stripped.
- No text is edited, abridged, or censored. Chapter/verse numbering follows
  each source; Hebrew and English numbering sometimes differ (for example
  Malachi 3:23–24 in Hebrew is Malachi 4:5–6 in English), which the reader
  notes where relevant.

## Planned shelves — rights notes

- **Mishnah & Talmud:** Sefaria's library. Classical texts are public
  domain; Sefaria translations are generally CC BY-SA, some modern
  translations CC BY-NC. Each version's license gets checked before import.
- **Buddhist canon:** Dhammapada, Pali Canon suttas, Heart/Diamond Sutras —
  only public-domain or openly licensed translations.
- **Rastafari:** Kebra Nagast, Holy Piby, The Promised Key, Haile Selassie
  speeches — full text only where rights are clear, link out where not.

## Buddhist Shelf

- **Dhammapada** — translated from Pali by F. Max Müller, *Sacred Books of
  the East* vol. X (1881). Public domain. Via Project Gutenberg eBook #2017.
  Traditional continuous verse numbering 1–423; pairs Müller printed together
  (e.g. "58, 59.") appear under both numbers.
- **Diamond Sutra** — translated from the Chinese of Kumarajiva by William
  Gemmell (1912). Public domain in the USA. Via Project Gutenberg eBook
  #64623. Translator footnotes omitted; paragraphs numbered as verses.
  Chapters 3 and 4 carry a combined label in the source and are shown as
  chapter 3.

## Rastafari Shelf

- **Kebra Nagast** — translated from the Ethiopic by E. A. Wallis Budge
  (1922), *The Queen of Sheba and Her Only Son Menyelek*. Public domain in
  the USA. Text from Internet Archive OCR of the 1922 edition; spacing and
  hyphenation cleaned, wording unedited. Paragraphs numbered as verses;
  each chapter heading is verse 1 of its chapter. OCR imperfections may
  remain.
- **Holy Piby** — Robert Athlyi Rogers (Newark, January 1924). Public domain
  in the USA. Via Project Gutenberg eBook #61962. Original spelling and
  verse numbering preserved, including the source's two chapters numbered
  14, shown here in sequence as chapters 14 and 15 of the second book.

Both shelves are rebuilt by `tools/build_shelf2.py`.

## Hindu Shelf

- **Bhagavad Gita** — verse translation by Sir Edwin Arnold (1885),
  *The Song Celestial*. Public domain in the USA. Via Project Gutenberg
  eBook #2388. Stanzas numbered as verses.
- **Upanishads** — Isa, Katha, and Kena, translated by Swami Paramananda
  (1919). Public domain in the USA. Via Project Gutenberg eBook #3283.
  Translation verses only; commentary and introductions omitted.

## Taoist Shelf

- **Tao Te Ching** — translated by James Legge (Sacred Books of the East
  vol. XXXIX, 1891). Public domain in the USA. Via Project Gutenberg
  eBook #216.
- **Chuang Tzu** — translated by Herbert A. Giles (1889). Public domain in
  the USA. Via Project Gutenberg eBook #59709. Translator arguments and
  footnote markers omitted; paragraphs numbered as verses.

## The Mishnah

All 63 tractates, via Sefaria (sefaria.org):

- **English** — William Davidson Edition with commentary by Rabbi Adin
  Even-Israel Steinsaltz, CC BY-NC (38 tractates); Mishnah Yomit by
  Dr. Joshua Kulp, CC BY (25 tractates). Non-commercial use with
  attribution. Split into two part files for upload size.
- **Hebrew** — ed. Romm, Vilna 1913. Public domain.

These shelves are rebuilt by `tools/build_shelf3.py`.

## The Talmud

Babylonian Talmud, all 37 tractates, via Sefaria (sefaria.org), William
Davidson Edition: English with commentary by Rabbi Adin Even-Israel
Steinsaltz and the Hebrew/Aramaic original, both CC BY-NC. Chapters are
dapim (pages); the a and b sides are merged in sequence with [2a]/[2b]
markers. Stored base64-gzipped per tractate (~63 MB plain) and loaded
one tractate at a time. Rebuilt by `tools/build_talmud.py`.

## Jerusalem Talmud

All 39 tractates via Sefaria (sefaria.org), edition and translation by
Heinrich W. Guggenheimer (De Gruyter, 1999–2015), CC BY, English and
Hebrew. Chapters are perakim; translator footnotes stripped. Stored
base64-gzipped per tractate, loaded one at a time. Rebuilt by
`tools/build_yerushalmi.py`.

## Latter-day Saint and Baha'i shelves

Book of Mormon (1830), Project Gutenberg eBook #17, public domain in
the USA; 15 books, 6,598 verses as parsed. Kitab-i-Aqdas (190
paragraphs) and The Hidden Words (71 Arabic + 82 Persian), authorized
English translations, Copyright (c) Baha'i International Community,
reproduced under its blanket permission for non-commercial use with
the copyright notice attached and text unmodified, via Project
Gutenberg eBooks #16523 and #16941. Rebuilt by `tools/build_shelf4.py`.

## Sikh shelf

Japji (Mul Mantar + 38 pauris + closing slok), Rahiras and Sohila
from the Guru Granth Sahib, translated by Max Arthur Macauliffe,
The Sikh Religion vol. 1 (Oxford, 1909), public domain, via
Wikisource; translator footnotes omitted. The full Granth's modern
English translations remain in copyright, so the shelf starts with
the daily prayers. Rebuilt by `tools/build_shelf5.py`.

## Confucian and Enoch shelves

Analects translated by James Legge, Project Gutenberg #3330, public
domain; 20 books. 1 Enoch translated by R. H. Charles (1917),
Project Gutenberg #77935, public domain. Rebuilt by
`tools/build_shelf6.py`.

## Ancient batch

Poetic Edda translated by Henry Adams Bellows (1923), PG #73533;
Egyptian Book of the Dead translated by Renouf/Naville (1904),
PG #69566; Old Babylonian Gilgamesh translated by Jastrow & Clay,
PG #11000. All public domain in the USA. Rebuilt by
`tools/build_shelf7.py`.

## Spanish

Interface available in English and Spanish (EN/ES toggle). Bible in
Spanish: Reina-Valera 1909, public domain, via eBible.org
(spaRV1909), split into two part files. Future shelves: check for a
public-domain Spanish version before adding.

## Newer batch

Kybalion (1908) PG #14209; Science and Health (Eddy) PG #3458;
Meditations (Long) PG #2680; Secret Doctrine vol. 1 (Blavatsky
1888) PG #54488; Urantia Book (1955), copyright held invalid by US
courts, text via Internet Archive EPUB. Rebuilt by
`tools/build_shelf8.py`.

## Dead Sea Scrolls (pilot)

Community Rule (1QS) column 1: Hebrew transcription via ETCBC dss
dataset (Abegg), CC BY-NC 4.0; English is the Holy Shelf's own
translation from the Hebrew (AI-assisted), brackets = restored.
War Scroll (1QM) complete, same method and sources as 1QS.
Thanksgiving Hymns (1QHa) complete, same method and sources.
Damascus Document (CD) complete, same method and sources.
Pesharim (1QpHab, 4Q169, 4Q171, 4Q161) complete, same method and sources.
Temple Scroll (11Q19) complete, same method and sources.
Songs of the Sabbath Sacrifice (4Q400-407), Melchizedek (11Q13), Copper Scroll (3Q15): Hebrew from ETCBC dss dataset directly, same method.

## Shelf 9 (2026-12-11)
- Vendidad (Avesta), Darmesteter 1880/1895, public domain, OCR via Internet Archive (Holy-Books Book3-Vendidad).
- I Ching, Legge 1882, public domain; text via PlayfulProcess recursive-iching (CC BY-SA 4.0 curation).
- Popol Vuh, Spence 1908 retelling, Project Gutenberg #56550, public domain in the USA.

## Shelf 10 (2026-12-11)
- Kojiki selections, Chamberlain 1882, public domain, OCR via Internet Archive.
- Jaina Sutras, Jacobi 1884/1895 (SBE XXII & XLV), public domain, OCR via Internet Archive.
- Rigveda, Griffith 1896, public domain, text via Wikisource.

## Shelf 11 (2026-12-11)
- Mahabharata, Ganguli 1883-1896, public domain, sacred-texts scan via Internet Archive; lazy per-parva.
- Ramayana, Griffith 1870-1874, Project Gutenberg #24869, public domain in the USA.

## Shelf 12 (2026-12-11)
- Prose Edda, Anderson 1879, Project Gutenberg #18947, public domain.
- Book of Jubilees, Charles 1917, public domain in the USA, OCR via Internet Archive.
- Pistis Sophia, Horner 1924, Project Gutenberg #76266, public domain in the USA.

## Shelf 13 (2026-12-11)
- Atharvaveda, Whitney 1905, public domain in the USA, OCR via Internet Archive.
- Yasna & Gathas, Mills 1887 (SBE XXXI), public domain, OCR via Internet Archive.

## Shelf 14 (2026-12-11)
- White Yajurveda, Griffith 1899, public domain, OCR via Internet Archive.
- Samaveda, Griffith 1893, public domain, OCR via Internet Archive.

## Shelf 15 (2026-12-11)
- Buddhist Legends (Dhammapada Commentary), Burlingame 1921, public domain in the USA, OCR via Internet Archive.

## Shelf 16 (2026-12-11)
- Lotus Sutra, Kern 1884 (SBE XXI), public domain, OCR via Internet Archive.

## Shelf 17 (2026-12-11)
- Sutta Nipata, Fausboll 1881 (SBE X), public domain, OCR via Internet Archive.

## Shelf 18 (2026-12-11)
- Buddhist Suttas, Rhys Davids 1881 (SBE XI), public domain, OCR via Internet Archive.

## Shelf 19 (2026-12-11)
- Jataka Tales vols. 1–2, Cowell ed. 1895, public domain, OCR via Internet Archive.

## Shelf 20 (2026-12-11)
- Questions of King Milinda, Rhys Davids 1890–94 (SBE XXXV–XXXVI), public domain, OCR via Internet Archive.

## Shelf 21 (2026-12-11)
- Buddhist Mahayana Texts (SBE XLIX, 1894), public domain, OCR via Internet Archive.

## Shelf 22 (2026-12-11)
- Vinaya Texts (SBE XIII, XVII, XX, 1881–85), public domain, OCR via Internet Archive.

## Shelf 23 (2026-12-12)
- Luther's Small Catechism, Smith translation, public domain (PG #1670).
- Scientology: summary card only (own words + links); Hubbard texts in copyright.

## Shelf 24 (2026-12-13)
- Martyrs Mirror, van Braght 1660, English 1886, public domain, OCR via Internet Archive.

## Shelf 25 (2026-12-13)
- Upanishads complete, Max Muller SBE I + XV, public domain, OCR via Internet Archive.

## Shelf 26 (2026-12-13)
- Ausbund (1564), German, public domain, OCR via Internet Archive.

## Shelf 27 (2026-12-13)
- Ginza Rabba: our English (AI-assisted) from Lidzbarski German 1925 (public domain), German included for compare. OCR via Internet Archive.

## Shelf 29 (2026-12-13)
- Paradise of the Holy Fathers, Budge 1907, public domain, OCR via Internet Archive.

## Shelf 30 (2026-12-13)
- The Sikh Religion, Macauliffe 6 vols (1909), public domain, OCR via Internet Archive.

## Shelf 31 (2026-12-13)
- Journal of George Fox, 2 vols, public domain (PG #75559/#75590).

## Shelf 32 (2026-12-13)
- Nihongi, Aston 2 vols (1896), public domain, OCR via Internet Archive.

## Shelf 33 (2026-12-13)
- Pilgrim's Progress, Bunyan 1678, public domain (PG #131).

## Shelf 34 (2026-12-13)
- Westminster Confession + Catechisms, 1732 ed., public domain, OCR via Internet Archive.

## Shelf 35 (2026-12-13)
- Book of Common Prayer 1662, public domain (PG #29622).

## Shelf 36 (2026-12-13)
- Wesley's Standard Sermons, public domain, OCR via Internet Archive.

## Shelf 37 (2026-12-13)
- Lucretius, On the Nature of Things (Leonard), public domain (PG #785).

## Shelf 38 (2026-12-13)
- Stoics: Epictetus Enchiridion (PG #45109) + Seneca Minor Dialogues (PG #64576), PD.

## Shelf 39 (2026-12-13)
- Confucian Four Books (Legge), public domain, OCR via Internet Archive.

## Shelf 40 (2026-12-13)
- Book of Odes / She King (Legge), public domain, OCR via Internet Archive.

## Shelf 41 (2026-12-13)
- Ellen G. White, Steps to Christ (1892), public domain, OCR via Internet Archive.

## Shelf 44 (2026-12-13)
- Doctrine and Covenants (1908 ed.), public domain, OCR via Internet Archive.

## Shelf 45 (2026-12-13)
- Paine, Age of Reason, public domain (PG #3743).

## Shelf 46 (2026-12-13)
- Hermetica (Mead vols 1-2), public domain, OCR via Internet Archive.

## Shelf 47 (2026-12-13)
- Bundahishn (West, SBE V), public domain, OCR via Internet Archive.

## Shelf 48 (2026-12-13)
- Swedenborg, Heaven and Hell, public domain, OCR via Internet Archive.

## Shelf 49 (2026-12-13)
- Baltimore Catechism explained (Kinkead), public domain, OCR via IA.

## Shelf 50 (2026-12-14)
- Spiritual Exercises of St. Ignatius, public domain, OCR via IA.

## Constitutions (2026-12-14)
- Own translation from Spanish autograph (1556) via IA obrascompletasde00igna OCR. 827 paras; batch 1 [1]-[150] shelved EN+ES.

## Spanish expansion batch 1 (2026-12-14)
- Ejercicios espirituales (original, 1833 ed.), Qur'an García Bravo 1907, Gita Roviralta 1910, Lucrecio Marchena 1791, Libro de Mormón 1886, Meditaciones Díaz de Miranda 1785, Enquiridión Brum 1669. All PD. Tao Montagne 1916 held (Mexico life+100 caveat).

## Spanish expansion batch 2 (2026-12-14)
- Torres Amat Bible, Westminster 1880, BCP 1864 (no Psalter), Wesley 1891, D&C Extractos 1887 (selections), Eddas 1856, Secret Doctrine 1895, Popol Vuh Ximénez. Kybalion 1929 held (Spain life+80 till 2029).

## Diamond Sutra Spanish (2026-12-14)
- Own translation from Gemmell 1912 English (PG #64623, PD), AI-assisted. 32 chapters, 95 verses.

## Lotus Sutra English cleanup (2026-12-14)
- Kern 1884 (SBE XXI, PD) clean text replacing OCR import that contained IA webpage junk, intro, and ads. Real 27 chapters, 1,603 paragraph-verses, ~95k words.

## Lotus Sutra Spanish (2026-12-14)
- Own translation from Kern 1884 English (PD), AI-assisted, 15 chunks. 27 chapters, 1,603 verses, ~98k words, split in 2 data files.

## Science and Health English repair (2026-12-14)
- Stripped 6,417 embedded marginal page:line numbers and rejoined 2,691 hyphenated line-break splits in PG #3458 text; verified Fruitage tail complete against PG (18:321 is final paragraph). Meta corrected to 18 chapters.

## Science and Health Spanish (2026-12-14)
- Own translation from Eddy PG #3458 English (repaired text), AI-assisted. 18 chapters, 4,078 rows, 4 data files.

## Hidden Words English repair + Spanish (2026-12-14)
- English rebuilt from PG #16941 body text (Shoghi Effendi; BIC blanket non-commercial permission, notice attached): previous import had all 153 counsels truncated from the Contents listing. Now 71 (Arabic) + 82 (Persian) full counsels, 8,114 words.
- Spanish: own translation from Shoghi Effendi English, AI-assisted, non-commercial. 153 verses.

## Small Catechism Spanish (2026-12-14)
- English rebuilt with real structure from PG #1670 (Smith, PD): 6 chief parts + 3 appendices, 177 rows; translator contact junk stripped. Spanish: own translation from Smith, AI-assisted.

## Sikh daily prayers Spanish (2026-12-14)
- Own translation from Macauliffe 1909 English (PD, via Wikisource), AI-assisted. Japji/Rahiras/Sohila, 56 rows. English cleaned same day: Wikisource nav junk in Rahiras/Sohila titles, embedded footnote numbers/text in Japji 1:8-1:13, HTML tails stripped.

## Gilgamesh Spanish (2026-12-14)
- English cleanup: removed 276 translator footnote/textual-note rows wrongly shelved as verses (real text = Pennsylvania 19 rows + Yale 25 rows; notes began at old 2:26, not 2:143). Inline [n] footnote refs stripped.
- Own Spanish translation from Jastrow & Clay (PG #11000, PD), AI-assisted. 44 rows.

## Kojiki selections Spanish (2026-12-14)
- Own translation from Chamberlain 1882 selections (Parts I-IV), AI-assisted. 96 rows. English IA HTML tail removed, OCR typos fixed.

## Holy Piby Spanish (2026-12-14)
- Own translation from Rogers 1924 English (PG #61962, PD), AI-assisted. 417 rows. English tail cleaned same day (dashed rule + transcriber notes removed).

## Kitab-i-Aqdas Spanish (2026-12-14)
- Own translation from authorized English (PG #16523), AI-assisted, non-commercial. 190 paragraphs. One garbled phrase in English para. 88 repaired ("hath appeared").

## Analects English cleanup (2026-12-14)
- Stripped Project Gutenberg license appended to ANALECTS 20:2 (~2,900 words); real ending restored. 486 rows, ~30,100 words.

## Analects Spanish (2026-12-14)
- Own translation from Legge English (PG #3330, PD), AI-assisted. 20 books, 486 rows, ~29,000 words. Legge name spellings kept.

## Kebra Nagast English cleanup (2026-12-14)
- Dropped one pure OCR-garbage row (KEBRA 117:11) from Budge 1922 text; no renumbering.

## Kebra Nagast Spanish (2026-12-14)
- Own translation from Budge 1922 English (PD), AI-assisted. 117 chapters, 914 rows, split at ch. 71.

## 1 Enoch Spanish (2026-12-14)
- Own translation from R. H. Charles 1917 English (PG #77935, PD), AI-assisted. 108 chapters, 563 rows.

## Steps to Christ rebuild + Spanish (2026-12-14)
- English was mojibake OCR; rebuilt from CCEL clean text (1892, public domain), 13 chapters, 305 rows. Spanish: own translation, AI-assisted.

## Jain Sutras rebuild (2026-12-14)
- Previous import contained ~34% Satapatha-Brahmana (wrong book) + ads/index. Rebuilt from proofed SBE XXII/XLV transcription (sacred-texts mirror), verified vs IA djvu of correct volumes. 94 chapters, 4,462 rows, split in 2 files. Rows renumbered.

## Popol Vuh (Spence) rebuild (2026-12-14)
- Previous file was intro-essay stub only. Rebuilt full PG #56550: 16 chapters (preface, intro, retelling Books I-IV, commentary), 104 rows. Rows renumbered.

## Milinda rebuild (2026-12-14)
- Removed 2 IA HTML dumps, indexes, catalogues, ads, 1,060 footnote rows. 25 real divisions, 2,264 rows, split in 2 files. Rows renumbered.

## Westminster rebuild (2026-12-14)
- Previous 1732 OCR unreadable (long-s). Rebuilt: Confession 33 ch/172 sections (Wikisource 1646 MS), Larger Catechism 196 Q (CCEL), Shorter 107 Q (CCEL). 510 rows. Rows renumbered.

## IA-HTML strip batch 1 (2026-12-14)
- Jataka: removed 2 IA HTML blocks, both indexes, colophon/library slip, bookseller stamp (604 rows). 4,802 rows, ~297k words.
- Buddhist Suttas: removed IA HTML block, index, Clarendon catalogue ads (785 rows); addenda kept. 1,870 rows, ~97k words.
- Mahayana Texts: removed 2 IA HTML blocks, 5 indexes (incl. 3 mid-file), SBE catalogue ads (890 rows); addenda kept. 2,405 rows, ~107k words.
- Entities decoded (letter&amp; = ā OCR repair, standalone &amp; = &); rows renumbered 40/chapter. No Spanish editions affected.

## IA-HTML strip batch 2 (2026-12-14)
- Buddhist Legends: removed IA HTML + Google Books boilerplate (3 vols), index, Warren memorial/catalogue/ads/library lists, and a duplicated copy of vv.33-166 mislabeled as vol.3 (file1 -541 rows, file2 -2,836 rows). Now 3,782 rows total, ~296k words, Dhammapada vv.33-423. Stories for vv.1-32 confirmed missing from the set; meta/source now say so.
- Yasna: removed IA HTML + Google boilerplate, index, library recall slip (325 rows); corrigenda kept. 2,437 rows, ~136k words.
- Entities decoded; rows renumbered. No Spanish editions affected.

## IA-HTML strip batch 3 (2026-12-14)
- Atharvaveda: removed IA HTML blocks (vol.2 block split across the two files), indexes/auxiliary matter, publisher ads (file1 -282 rows, file2 -464 rows). Now 12,242 rows total, ~617k words, Books I-XX continuous.
- Samaveda: removed IA HTML block, deity-list fragment, index, errata (336 rows). 2,873 rows, ~68k words.
- Yajurveda: removed IA HTML block, index/glossary, errata (694 rows). 3,911 rows, ~112k words.
- Entities decoded; rows renumbered. No Spanish editions affected. IA-HTML family (10 files) complete.

## Mahabharata nav-header strip batch 1 (2026-12-14)
- Parvas 1-6: removed sacred-texts page-header rows, translator footnote rows, print rows; stripped [paragraph continues] markers (text kept); rows renumbered within sections. Parva1 2,716->2,157; parva2 815->636; parva3 2,969->2,122; parva4 693->475; parva5 1,693->1,234; parva6 1,769->932.
- Section I missing from scan set in Books 5, 6, 12, 13, 14 (each starts at Section II); noted in app.js source line, not yet sourced. No Spanish Mahabharata edition exists.

## Mahabharata nav-header strip batches 2-3 (2026-12-14)
- Parvas 7-17 cleaned same method (parva18 already clean, untouched). Parva7 2,192->1,380; parva8 660->658; parva9 484->480; parva10 201->198; parva11 130->129; parva12 6,204->3,109 (1,201 headers + 1,889 footnotes); parva13 3,075->1,834; parva14 1,069->630; parva15 368->223; parva16 57->56; parva17 49->48. Bracketed [Section]/chapter-title rows kept as structure. All 18 parvas done.

## Vendidad English cleanup (2026-12-15)
- Darmesteter Vendidad cleaned before Spanish translation: embedded footnote numbers stripped (~965), 9 collapsed mega-rows (max 5,187 words; Fargards 2, 3, 7 nearly single rows) split at printed verse numbers, bibliography + IA HTML/script tail cut from final row. 454 rows/~44.8k words -> 867 rows/~42.9k words, max row 231 words, all 22 Fargards present. Rows renumbered sequentially within each Fargard.

## Vendidad Spanish (2026-12-15)
- Our Spanish translation from cleaned Darmesteter English: 867 rows, ~41k words, 22 Fargards, file data/zoroastrian-vendidad-spanish.txt. Conventions: Zaratustra, Mitra; Ahura Mazda/Angra Mainyu/Daevas/Druj kept; « » quotes.

## Pilgrim's Progress English cleanup (2026-12-15)
- Bunyan Part 1 verified complete (author's apology through conclusion poem, Celestial City gate). Stripped 3 Project Gutenberg header/note rows and 364 {n} section markers. 835 rows/~58k words -> 832 rows/~56k words, renumbered 25 per chapter (34 chapters).

## Pilgrim's Progress Spanish (2026-12-15)
- Our Spanish translation from cleaned Bunyan English (Part 1 complete): 832 rows, ~52.9k words, file data/baptist-pilgrims-progress-spanish.txt. Allegorical names translated via shared glossary (Cristiano, Evangelista, Fiel, Esperanzado, Apolión, Ciudad Celestial, Pantano del Desaliento, Feria de la Vanidad); « » quotes; scripture refs and speaker tags preserved.

## Index/ads/license tails strip (2026-12-17)
- Audit batch: apparatus tails (and sharp-boundary head junk) stripped from 24 files, rows renumbered preserving book codes/continuity; genuine matter kept (Griffith Ramayana appendix essay incl. Uttarakanda epitome as ch.494, Anderson Prose Edda appendix/notes/folktale, Stewart Seneca preface, Salomon Epictetus intro, Wesley closing hymn). Suttas verified already clean (1 stray contents row cut; addenda kept, ends mid-sentence in source).
- Secret Doctrine English relabeled: files are vol. 2 Anthropogenesis complete (was mislabeled vol. 1 Cosmogenesis; Cosmogenesis not shelved in English — Spanish edition is Cosmogenesis, independent PD text). Endnotes 1-1860 cut. Book of the Dead: 161 Renouf NOTES blocks + plate/dash caption rows cut (4,620->2,355 rows). Ramayana index/1,184 notes/license cut (4,096->2,553). Meditations appendix (Fronto correspondence/notes/glossary) cut. Fox Journal vol.2 front matter + register/bibliography/index/errata cut. Chuang Tzu index/errata/ads cut. Hermetica-2 boilerplate/duplicate opening/index/ads cut. Vinaya-2 garble/ISBN block + index/catalogue cut. Upanishads intros + SBE/Oxford ads cut both volumes. Sutta Nipata glossary/intro/index/catalogue cut, entities (ā) + soft-hyphens repaired. Nihongi intros/addenda/index cut (vol.2 last chronicle row pre-truncated in source). D&C-2 topical index/concordance cut; Manifesto complete in-row, no Official Declaration 2 in source. Ginza EN/DE intros + index/addenda cut (interleaved footnotes kept). Wesley-2 printed index cut. Pistis Sophia ref-list/index/PG license cut. Prose Edda 129 footnote rows + glossary/index/license cut. Seneca endnotes/index cut. Epictetus bibliography/footnotes/ad catalogue cut.
- Spanish editions unaffected: Meditations/Secret Doctrine/D&C/Wesley Spanish are independent PD texts, not row-parallel; Prose Edda has no Spanish edition.

## Mahabharata Section Is restored (2026-12-17)
- Section I of Books 5 (Udyoga), 6 (Bhishma), 12 (Santi), 13 (Anusasana), 14 (Aswamedha) was missing from the sacred-texts scan set (each book started at Section II). Sourced from Project Gutenberg #15475 (vol. 2: Books 5-6), #15476 (vol. 3: Book 12), #15477 (vol. 4: Books 13-14) — same Ganguli translation (1883-1896, PD), sacred-texts scan proofed at Distributed Proofing. Footnote markers stripped, paragraphs chunked to shelved row size, seams verified against shelved Section II in all five books. Inserted as chapter 1; existing chapters in those books renumbered +1 (Udyoga 198 ch., Bhishma 123, Santi 359, Anusasana 166, Aswamedha 91). Added: Udyoga 8 rows/~900 words, Bhishma 8/~824, Santi 11/~1,280, Anusasana 37/~2,642, Aswamedha 4/~469.

## Four Books rebuild (2026-12-17)
- Legge commentary interleaved + Chinese OCR garble (36-60% apparatus, 5,184 rows/~272k words) replaced with clean primary text only: Analects reused from shelved PG #3330 text (duplication noted in app.js), Great Learning + Doctrine of the Mean from sacred-texts Legge text, Mencius complete (7 books/14 parts/260 chapters) from Legge 1895 text. Chapters: 1-20 Analects books, 21 Great Learning, 22 Doctrine of the Mean, 23-36 Mencius book-parts. 2,023 rows/~108k words. Legge's commentary dropped, disclosed in source line.

## Wesley sermons rebuild (2026-12-17)
- Previous files were Sugden annotated-edition OCR containing only sermons XXVII-LIII (despite "44 standard sermons" blurb), with editor introductions/notes spliced into sermon text by two-column OCR mixing (Wesley-1 audit: 15-25% rows corrupted; Wesley-2 same defect beyond its stripped index tail). Rebuilt complete from CCEL Sermons on Several Occasions, First Series, 1872 edition text (public domain): all 53 sermons (44 standard + 9 additional, Salvation by Faith through On the Death of George Whitefield), chapter = sermon, verse = paragraph, editor footnotes omitted. 3,287 rows/~225k words -> 2,784 rows/~300k words. Spanish Wesley (Rodríguez 1891, sermons 1-52) is an independent PD edition, unaffected.

## Siddur v1 — Shabbat morning (2026-12-17)
- New work "Siddur — Shabbat Morning": Preparatory Prayers, Pesukei Dezimrah, Shema and Its Blessings, Amidah (Shacharit), Torah Reading, Musaf and Closing Prayers. 2,156 aligned rows per language (chapters 453/741/152/211/198/401).
- Source correction vs research: Sefaria's Metsudah Ashkenaz (CC BY) covers weekday + Kabbalat Shabbat/Maariv only — no Shabbat morning. The complete Metsudah Shabbat service on Sefaria is "Shabbat Siddur Sefard Linear" (Nusach Sefard), Hebrew + English by Avrohom Davis (Metsudah Publications, 1981), CC BY, via Sefaria-Export bulk JSON. Shelved honestly as Nusach Sefard.
- Linear phrase segments merged into sentence rows; 496 Davis footnotes and 88 commentary blocks stripped; 119 short stage directions kept as bracketed rows; seasonal inserts (e.g. Rosh Hashanah–Yom Kippur additions) kept bracketed as in source. 6 rows Hebrew-only in source (Mi Sheberach variants, Hymn of Glory) marked "[Hebrew only in source]" in English.
- Full siddur still to come: weekday services (Metsudah Ashkenaz CC BY covers them), Kabbalat Shabbat/Maariv, Mincha, festivals, blessings.

## Siddur expansion — Kabbalat Shabbat, weekday, blessings (2026-12-17)
- Rite consistency checked first: Nusach Sefard covers everything, no rite switch. Shabbat Eve/Mincha/blessings from "Shabbat Siddur Sefard Linear" (same source as v1 morning); weekday from Sefaria "Siddur Sefard" Metsudah Hebrew + Davis English (both CC BY, 1981). Metsudah Ashkenaz not needed.
- Added 4 books, HE+EN aligned: SHABBAT_EVE 773 rows/6 chapters (Candle Lighting, Song of Songs incl. short version, Kabbalat Shabbat, Shabbat Maariv, Shabbat at Home, Songs), SHABBAT_MINCHA 697/4 (Korbanot, Ashrei & Torah Reading, Amidah, seasonal Psalms & Pirkei Avot), WEEKDAY 1,105/6 (Upon Arising, Shacharit, Additional Prayers, Mincha, Maariv incl. Motzaei Shabbat + Sefirat HaOmer, Bedtime Shema), BLESSINGS 357/8 (Birkat Hamazon, concluding, before-eating, Sheva Berachot, marriage, Brit Milah, phenomenal sights, various). Total siddur now 5,088 rows/language.
- 577 footnotes + 188 commentary blocks stripped (nested-italic footnote fix), 334 short stage directions bracketed, seasonal inserts bracketed as in source. Omer daily count rows are Hebrew-only in source English (placeholder rows). Candle lighting shelved for Shabbat only (Yom Tov variants omitted with festivals).
- Still outstanding: festival services, Rosh Chodesh, Hallel, Havdalah/Motzaei Shabbat Maariv, Kiddush Levanah.

## Ejercicios espirituales — texto autógrafo (2026-12-17)
- Spanish original added to Spiritual Exercises (was English-only; English is IA OCR in synthetic 25-row chapters, untouched). Source: mercaba.org "Ejercicios espirituales — Texto autógrafo" (courtesy jesuitas.es), Ignatius d.1556, public domain. Complete [1]–[370]: Annotaciones, Principio y Fundamento, four Weeks, Contemplación para alcanzar amor, tres modos de orar, misterios, reglas (discernimiento, limosnas, escrúpulos, sentir con la Iglesia).
- Archaic autograph spelling kept (exercicios, rescibir, ánima, Christo). 380 rows (370 numbered paragraphs + 10 chapter title rows) / ~26.7k words, chapters = sections (1 Annotaciones, 2 Título/Principio, 3–6 Weeks, 7 modos de orar, 8 misterios, 9–10 reglas), book code IGNATIUS. Site credit/FINIS tail and week-heading artifacts stripped.

## Siddur finished — Erev Shabbat, Motzaei Shabbat/Havdalah, festivals (2026-12-17)
- Remaining Metsudah Nusach Sefard linear material shelved (same source/license as v1/v2, CC BY via Sefaria-Export): EREV_SHABBAT 374 rows/4 chapters (Psalm 107 & Yedid Nefesh, Ashrei, Amidah, Aleinu & Kaddish); MOTZAEI_SHABBAT 637/7 (Maariv, Amidah, Aleinu & Kaddish, Veyiten Lecha, Havdalah, songs, Kiddush Levanah); FESTIVALS 945/8 (Yom Tov candle lighting, Hallel, lulav & Ushpizin, Yom Tov evening Kiddush, Yom Tov Amidah, Yizkor, Yom Tov Musaf incl. Kedusha for Chol Hamoed/Birkas Kohanim/dew/rain, Counting the Omer).
- Appended to existing books: SHABBAT ch.7 Kiddush for Shabbat Day + ch.8 Songs for Shabbat Morning (+162 rows, now 2,318); SHABBAT_MINCHA ch.5 Songs for Seudah Shelishis (+27, now 724); WEEKDAY ch.7 Prayer Before Retiring at Night, the full Bedtime Shema from the linear source (+122, now 1,227); BLESSINGS ch.9 Eruvin (Tavshilin/Chatzeiros/Techumin) + ch.10 Service at a Circumcision (+72, now 429).
- 276 footnotes + 100 commentary blocks stripped, 229 short stage directions bracketed, seasonal inserts bracketed as in source. HE/EN row counts equal in every book; total siddur now 7,427 rows/language across 8 books (was 5,088/5). Default book still Kabbalat Shabbat.
- Still unshelved/empty in source: Pirkei Avos node is empty in the linear JSON (label row only, as before); no Rosh Chodesh Musaf text in either Metsudah source (Hallel + seasonal inserts cover Rosh Chodesh use); Song of Songs preface and Pesukei Dezimrah intro are commentary, stripped per convention; Siddur Sefard weekday-source duplicates (marriage/sheva/circumcision/eruv variants, short Birkat Hamazon) not duplicated.

## Jesuit works moved to Catholic + Imitation of Christ (2026-12-17)
- Spiritual Exercises and Constitutions of the Society of Jesus: tradition "Jesuit" → "Catholic" (the Society of Jesus is a Catholic religious order; titles/blurbs still name Ignatius/the Jesuits). Filter chips derive from traditions automatically; ES_TRAD gains Catholic → Católico.
- Bug fix in same pass: WORKS (and ES_WORKS) had a duplicate `catholic` key — Baltimore Catechism overwrote Douay-Rheims Bible, making the Catholic Bible unreachable. Baltimore renamed to key `baltimore` (cover color added); Douay-Rheims restored. Catholic tradition now 5 works: Douay-Rheims, Baltimore Catechism, Spiritual Exercises, Constitutions, Imitation of Christ.
- New work "The Imitation of Christ" (Thomas à Kempis, c. 1418–1427), Catholic, complete 4 books / 114 chapters (25+12+59+18), book codes KEMPIS1–4, chapters = Kempis chapters, rows = numbered paragraphs with bracketed chapter-title rows.
- English: Rev. William Benham translation (1874), public domain, Project Gutenberg #1653. 686 rows / ~59k words. Introductory note, contents, and footnotes (refs + notes) omitted; speaker lines (Voice of Christ/Disciple) merged into following paragraph.
- Spanish: P. Juan Eusebio Nieremberg, S.J. translation (Madrid, Saturnino Calleja, 1876), public domain — clean transcription via consagrarse.info chapter pages (IA 1876 djvu OCR was too dirty: dropped initial letters, Greek junk). 656 rows / ~52.6k words. Biblical-citation tails omitted; Book IV ch.1 scripture epigraph omitted. Paragraph numbering differs slightly between editions (EN 572 paras, ES 542), so rows are not 1:1 aligned.
- Upanishads en español (Isa/Katha/Kena): in-house Holy Shelf translation from Paramananda's English (1919, PG #3283), AI-assisted. 174 rows row-parallel with English (prefixes verified exact), clean Mexican Spanish, « » quotes, Sanskrit terms kept (Atman, Brahman, Prana, Purusha, Vidya/Avidya, Samsara). Two PG typos in English translated by intended meaning ("resected" = reflected, Katha 1:2; "great-soured" = great-souled, Katha 1:16); English left untouched. Muller principal Upanishads entry unchanged. app.js v167.

## Catholic classics — Confessions + Rule of Benedict (2026-12-17)
- New work "Confessions of St. Augustine" (c. 397–400), Catholic. English: E. B. Pusey translation, public domain, Project Gutenberg #3296 (not the #77585 abridgement). Complete 13 books, 475 rows (13 title + 462 paragraphs), ~111.8k words; chapters = books, verses = sequential paragraphs (PG Pusey has no section numbering).
- Spanish: Eugenio de Zeballos translation (Barcelona: Librería Religiosa, 1888), public domain, via Laico EPUB derived from the JCYL 1888 scan (CC0). IMPORTANT: the 1888 Zeballos edition contains ONLY Books I–X (verified in the scan; Cervantes Virtual likewise omits the last three books) — shelved honestly labeled "libros I–X". 833 rows, ~107.4k words, chapter headings bracketed inline, original section numbers retained in text, inconsistent accents left as in source. Books XI–XIII would need OCR from the 1783 Zeballos tomo III or another PD translation.
- New work "Rule of St. Benedict" (c. 530), Catholic. English: Rev. Boniface Verheyen, O.S.B. (1844–1923) translation, 1949 edition, public domain via CCEL (not Doyle 1948). Complete Prologue + 73 chapters, 352 rows, ~19.6k body words; shelf chapter 1 = Prologue, chapters 2–74 = Rule chapters 1–73 (Rule number in title rows); Chapter 4's 73 instruments one row each. CCEL front matter, scripture index, and added parenthetical scripture references stripped.
- Spanish: Regla del gran padre y patriarca San Benito, anonymous "nueva edición y versión" (Barcelona: V. Torras y J. Corominas, 1850), public domain, Internet Archive djvu OCR. Complete Prólogo + 73 capítulos, 357 rows, ~18.4k body words, 1850 orthography kept. Índice/aprobación/resumen/dedicatoria, daily-reading date headers, page numbers/running heads omitted; hyphenated breaks rejoined; mechanical OCR fixes only (disclosed in file header) — residual minor misreads may remain. Chapter 4: 72 instruments (edition combines EN 59+60), one supplied word bracketed [falso].
- Catholic tradition now 7 works. app.js v168.

## Clavijero — Historia antigua de México (2026-12-18)
- New work "History of Mexico — Clavijero" (Francisco Javier Clavijero, S.J., Storia antica del Messico, Cesena 1780–81), tradition Catholic (Jesuit author; shelved with the other Jesuit works). Complete 10 books + 9 critical dissertations = shelf chapters 1–19, book code CLAVIJERO, rows = paragraphs with bracketed title/heading rows. Catholic tradition now 8 works. app.js v169.
- Spanish: José Joaquín de Mora translation (Londres: R. Ackermann, 1826), public domain, Internet Archive djvu OCR (historiaantiguad01clav / historiaantiguad02clav). 2,238 rows / ~323k words across 2 files (Libros I–VII; VIII–X + Disertaciones I–IX). 1826 orthography kept (Megico, Hai, Hoi). Omitted: front matter/índice, tomo I Adiciones, genealogies after Libro X, Al lector to the Disertaciones, Ackermann catalogue, and 556 footnotes (~39k words). OCR garble fixed only in chapter title rows; body OCR errors remain (e.g. "apollarse"); Disertación IX heading lost in OCR, supplied in title row. Tables/catalogues are running-text rows.
- English: Charles Cullen translation from the Italian (London, 2nd edition 1807), public domain, Internet Archive djvu OCR (historyofmexicoc01clav / historyofmexicoc02clav). 2,933 rows / ~361k words across 2 files (Books I–VII incl. Montezuma/Cortés posterity appendix at end of ch. 7; VIII–X + Dissertations I–IX, introduction kept at head of ch. 11). Front matter and 428 footnote blocks omitted; ~1,072 systematic OCR garble tokens mechanically fixed, residual 18th-c. OCR errors remain throughout (disclosed in file headers). EN/ES rows are not 1:1 aligned (different editions/paragraphing); chapter-level alignment holds.

## Meaning search (semantic search) — 2026-12-18
- Search page gains an "Exact words / By meaning" toggle. Keyword search unchanged. Meaning mode runs a small embedding model in the visitor's browser (Transformers.js + Xenova/all-MiniLM-L6-v2 quantized ONNX, ~23 MB, lazy-loaded on first meaning search and cached; question never leaves the device) against a static passage index in `data/meaning/` (~12.4 MB base64 text, also lazy + cached). app.js v170.
- Index: 89,911 passages of ~200 words from 109 versions (one version per work per language, English + Spanish; ~20.8M words), PCA 384→96 with per-language centering, int8 quantized, gzip+base64 fragments. Talmud/Yerushalmi excluded, same as keyword search-all; Hebrew/Arabic/German versions not indexed. Model is English-trained: English questions work best, Spanish texts are included and Spanish questions work but weaker (multilingual model would be ~118 MB + 17 MB tokenizer — not phone-sane). Rebuild: `tools/build_meaning_index.py`.
- Bug fix in same pass: 9 Spanish versions were nested inside their English version object and unreachable in the UI (Kybalion, Secret Doctrine, Popol Vuh, Torres Amat Bible, Westminster, Book of Common Prayer, Wesley sermons, Lucretius, Doctrine & Covenants selections). Moved to top-level `spanish` versions; all 133 versions now reachable.

## Spiritual Exercises English rebuild — Mullan 1914 (2026-12-20)
- Replaced the old IA OCR English (1,042 rows, synthetic chapters, contents/footnotes shelved as verses) with Father Elder Mullan, S.J., translated from the Spanish autograph (New York: P.J. Kenedy & Sons, 1914), public domain, via CCEL (ccel.org/ccel/ignatius/exercises). 380 rows / ~28.1k words, same 10-chapter structure and book code IGNATIUS as the autograph Spanish; [1]–[370] aligned paragraph-for-paragraph (prefixes verified identical), so compare mode lines up.
- Mullan has no printed paragraph numbers; units mapped onto the standard numbering against the Spanish. Translator preface, approbations, Prayer of Father Diertins, footnotes (42), and General Index omitted; Mullan page cross-references kept where Spanish has paragraph refs. Two CCEL typos corrected and disclosed in file header ("lbidem"→"Ibidem" [298]; "GOOD ANY SOUND"→"GOOD AND SOUND" [184]). [31] examen diagram represented by bracketed note. app.js v173.

## Sutta Nipata English rebuild (2026-12-20)
- Replaced dirty Internet Archive OCR (synthetic 40-row chapters, truncated verse heads, garble) with Fausboll 1881 (SBE X pt. II, public domain) from the sacred-texts.com transcription. 1,401 rows / ~47.2k words; chapters = the five vaggas; bracketed sutta title rows; verses keep Fausboll's within-sutta numbering and continuous verse number in parentheses (1–1148, some combined). Translator headnote summaries, footnotes, introduction and index omitted. app.js v174.
- Sutta Nipata en español: in-house Holy Shelf translation from the rebuilt Fausboll English, AI-assisted, 1,400 rows row-parallel (prefixes verified exact), clean Mexican Spanish, « » quotes, Pali terms kept (Bhikkhu, Dhamma, Nibbâna, Bhagavat, Muni, Mâra, tanhâ, upadhi, samsâra). Source typos translated by sense; Fausboll's (1041) duplicate at Punnaka corrected to (1047) in both languages. app.js v175.

## Confesiones libros XI–XIII completados (2026-12-20)
- Spanish Confessions completed: Zeballos 1888 covers libros I–X only, and the classic Ribadeneyra translation reaches only Libro XI (Planeta 1993 pairs Ribadeneyra 1–11 with Ángel Custodio Vega 11–13, still in copyright), with no clean digital Ribadeneyra text available. Libros XI–XIII therefore translated in-house from Pusey's English, AI-assisted, clean Mexican Spanish (Tú), 139 rows / ~32k words row-parallel with the English paragraphs, appended to the Zeballos file (972 rows total). Voice difference vs Zeballos disclosed in file header and source line. app.js v176.

## Prose Edda English rebuild (2026-12-20, app.js v177)
Anderson (1879) PG #18947 rebuilt clean: Foreword, Gylfe's Fooling
(Gylfaginning) I-XVII + afterword, Brage's Talk I-IV + afterword, and
10 Extracts from the Poetical Diction (Skaldskaparmal). Previous shelved
file had Anderson's notes/appendices as chapters 22-36 and mega-rows.
Preface, introduction, notes, vocabulary omitted; footnotes stripped.
420 rows / ~38,015 words, 34 chapters. No Hattatal in Anderson.

## Prose Edda en español (2026-12-20, app.js v178)
In-house Spanish translation from Anderson (1879), AI-assisted, 6 chunks,
420 rows / ~37,926 words, row-parallel prefixes verified exact. Norse
names kept in Anderson's forms (Odin, Thor, Loke, Balder); asas/asynjes,
escaldo, kenning. File: data/norse-prose-edda-spanish.txt.

## Rigveda verse-splitting cleanup (2026-12-21, app.js v180)
Griffith (1896) via Wikisource split from 2,102 rows (615 mega-rows >200
words holding ~239k of ~304k words, embedded verse numbers) into 11,549
rows: 1,028 hymn chapters + 10,521 verse rows, max verse 71 words. Hymns
4.27 and 10.191 were merged into the preceding hymn behind Wikisource
navigation junk and are restored as their own chapters (chapters after
4.26 renumbered +1). Stripped: 9,430 embedded verse-number markers, 26
bracket footnote markers, navigation junk, one Griffith footnote block
shelved as a row at 4.27, footnote junk at 10.86.14. Restored from the
sacred-texts Griffith transcription: hymn 1.179 entire (was appendix note
only; vv. 3-4 in Griffith's Latin), 10.61.5-9 (vv. 5-8 Latin), 10.86.13
completion + 10.86.14; 10.86.16-17 passed over by Griffith, marked in
place. Token audit: every pre-cleanup word preserved except markers/junk
above. No Spanish Rigveda on shelf, so no desync. Meaning-search index
still holds pre-split passages until next rebuild.

- Buddhist Legends vv.1–32 restored 2026-12-21: Burlingame Part 1 (Harvard Oriental Series 28, Books 1–2 Yamaka/Appamada vaggas), IA buddhistlegends01budd djvu OCR; running heads/page numbers stripped, 1,000 rows / ~80k words prepended, 6 title-page OCR-garble rows at old head removed, all 4,776 rows renumbered 40/chapter (deep links shift; v.33 now at LEGENDS 26:1). Now complete Dhammapada vv.1–423.

## Book of Odes + Paradise of the Fathers cleanup (2026-12-22, app.js v182)
Odes rebuilt: shelved files were Legge's 1876 metrical version IA OCR —
3,395 rows / ~133k words with ~16% prolegomena, interleaved commentary,
OCR garble, and index tails (ODES ch. 110-136). Replaced with Legge's
Chinese Classics vol. IV prose translation, all 305 odes primary text
only (transcription via wengu.tartarie.com, modernized pinyin names):
1,444 rows (305 ode chapters, title row + 1,139 stanza rows) / ~56.7k
words. No Spanish Odes on shelf, no desync. Deep links shift (chapters
are now ode numbers).
Paradise: audit found index tails (~244 rows); deeper check found the
shelved "Volume I" was a duplicate scan of Volume II (both were the
Counsels, sayings 1-706 + index) and real Volume I was missing.
Volume I restored from IA ParadiseOfTheHolyFathersV1 (Budge 1907):
Life of St. Anthony + Histories of the Holy Men, 1,936 rows / ~192k
words, preface/introduction/contents omitted, running heads and Google
boilerplate stripped. Volume II cleaned in place: 15 boilerplate/title
rows + 127 index rows removed, 1,713 rows / ~175.5k words kept, word
audit confirms only boilerplate/index removed; renumbered 25/chapter.
No Spanish Paradise, no desync. Meaning-search index stale for both
until next rebuild.

## Meaning-search index rebuild (2026-12-22, app.js v183)
Full rebuild via tools/build_meaning_index.py (script fixed: WORKS cut
now finds the COMING array instead of a hardcoded line 710). Same
parameters: ~200-word passages, Xenova/all-MiniLM-L6-v2 quantized,
per-language centering, PCA 384->96 (71.4% variance), int8,
gzip+base64 fragments in data/meaning/. One version per work per
language; Talmud/Yerushalmi excluded; Hebrew/Arabic/German not
indexed. 90,177 passages / 111 versions / ~20.86M words (was 89,911 /
109 on 2026-12-18); index download 12.47MB b64 text (UI "~13 MB"
unchanged). Now includes Dec 20-22 texts: Mullan Exercises English,
Sutta Nipata clean EN + new ES, Confesiones XI-XIII, Prose Edda clean
EN + new ES, Rigveda verse-split, Buddhist Legends vv.1-32, Book of
Odes Legge prose, Paradise Vol I restored + Vol II cleaned. Test
queries verified hits in Rigveda (Agni), Legends (Cakkhupala),
Paradise Vol I (Anthony), Odes 1:1 (Guan-guan), Exercises,
Confessions XI (time). Spanish remains weaker (English-trained model),
disclosed in UI.

## Book of Jubilees English rebuilt (2026-12-22, app.js v184)
Shelved Charles text was IA OCR with footnotes, index and printer's
matter shelved as verses (chapters collapsed to 1-6, ending 6:1583).
Rebuilt from the sacred-texts.com transcription (Hare, redactor):
Prologue (1:0) + 50 chapters, 1,293 verse rows, ~51.7k words, primary
text only. Marginal A.M. dates kept inline; source verse-number typos
corrected by sequence (3:23, 13:13). Deep links shift. Rebuilt ahead
of in-house Spanish translation.

## Libro de los Jubileos en español (2026-12-22, app.js v185)
In-house Spanish, row-parallel to rebuilt Charles English: 1,293 rows,
~49.3k words, Prologue + 50 chapters. Clean Mexican Spanish, Spanish
biblical name forms, Mastema kept, A.M. dates/brackets/daggers kept.

## Libro egipcio de los muertos en español (2026-12-22, app.js v186)
In-house Spanish, row-parallel to Renouf & Naville English: 2,355 rows,
~59.3k words, 150 chapters (numbered to 186). Deceased's name
kept as N; god names hispanized (Tot, Neftis, Amon), Egyptian terms
(Amenta, Sebau, Tuat) kept. Clean Mexican Spanish.

## Libro de las Odas en español (2026-12-22, app.js v187)
In-house Spanish, row-parallel to Legge prose English: 1,444 rows,
~52.1k words, all 305 odes, title rows translated, pinyin names kept,
Cielo for Heaven. Clean Mexican Spanish. Also corrects Egyptian meta
back to 150 chapters (numbered to 186) from v186.

## Chuang Tzu English rebuilt (2026-12-22, app.js v188)
Shelved Giles text had translator footnotes interleaved as verses
(3,580 rows, ~107k words). Rebuilt from Project Gutenberg #59709:
33 chapters, 2,175 rows, ~85.3k words, primary text only; 1,005
footnote paragraphs, 28 chapter arguments, and the index omitted;
paragraphs broken by footnotes rejoined. Deep links shift. Rebuilt
ahead of in-house Spanish translation (no clean public-domain
Spanish edition found).

## Chuang Tzu en español (2026-12-22, app.js v189)
In-house Spanish, row-parallel to rebuilt Giles English: 2,175 rows,
~86.1k words, 33 chapters, split in two files. Clean Mexican Spanish;
Giles Wade-Giles names kept with diacritics, Confucio/Mencio, TAO kept
as in the English (never Dao, consistent with shelf Tao), Dios/Cielo/
Sabio, li kept. No clean public-domain Spanish edition found (modern
editions are in copyright or CC BY-NC-SA AI-assisted).

## Samaveda English rebuilt (2026-12-22, app.js v190)
Shelved Griffith text was IA OCR with preface and footnotes
interleaved as verses (2,876 rows, ~72.7k words, verses truncated).
Rebuilt from the sacred-texts transcription: 34 chapters (Part I
Books I-VI, Part II Books I-IX), 2,292 rows, ~42.5k words, 1,799
verses, primary text only; decade/hymn headings kept as rows. A few
source numbering quirks kept as printed. Deep links shift. Rebuilt
ahead of in-house Spanish translation (no clean public-domain
Spanish edition found).

## Samaveda en español (2026-12-22, app.js v191)
In-house Spanish, row-parallel to rebuilt Griffith English: 2,292
rows, ~44.3k words, 34 chapters, 1,799 verses, single file. Clean
Mexican Spanish; Griffith name forms kept (Agni, Indra, Soma,
Pavamana, Indu, Asvins), Dios/dioses, Cielo, Aurora, vacas. No clean
public-domain Spanish edition found. First Veda in Spanish on the
shelf. Meaning-search index stale for Samaveda ES + rebuilt English
until next rebuild.

## Yajurveda English rebuilt (2026-12-22, app.js v192)
Shelved Griffith text was IA OCR with contents, preface, introduction
and commentary interleaved as verses (3,914 rows, ~119.7k words, 98
synthetic chapters). Rebuilt from the sacred-texts transcription (via
Good Works Library mirror), primary text only: 40 books, 1,960 rows,
~62.7k words. Chapter = book, verse = row in sequence; Griffith passed
over some verses (e.g. Book 23 vv.20-31, dotted in source) and a few
source verse numbers are misprinted/merged, so row numbers may differ
from standard numbering in places. Deep links shift. Rebuilt ahead of
in-house Spanish translation (no clean public-domain Spanish edition
found; modern ones in copyright or AI-assisted).

## Yajurveda en español (2026-12-22, app.js v193)
In-house Spanish, row-parallel to rebuilt Griffith English: 1,960
rows, ~67.8k words, 40 books, single file (424KB). Clean Mexican
Spanish; Griffith name forms kept (Agni, Indra, Soma, Savitar, Pûshan,
Sûrya, Vâyu, Asvins, Prajâpati), Dios/los dioses, Cielo, el
Sacrificante, oblación, ¡Salve!. No clean public-domain Spanish edition
found. Second Veda in Spanish on the shelf. Meaning-search index stale
for Yajurveda ES + rebuilt English until next rebuild.

- Pistis Sophia English split Dec 22, 2026: 207 mega-rows (avg 472 words, synthetic 40-row chapters) rebuilt from PG #76266 Horner primary text — five documents as chapters, 1,426 paragraph/sentence-group rows, max 110 words, ~97.7k words conserved; introduction, indexes, footnote 114 omitted; manuscript page markers kept. Deep links shift.

- Pistis Sophia en español Dec 22, 2026: in-house translation from Horner 1924 (no clean public-domain Spanish edition; García Bazán 2007 in copyright), 1,426 rows / ~87.4k words row-parallel across the five documents, split in two files. Glossary: Pistis Sophia kept, eones, Tesoro de la Luz, Primer Misterio, Gobernantes, Caos, Jesús, María Magdalena; manuscript markers kept.

- Rigveda en español Dec 22, 2026 (app.js v196): in-house translation
  from Griffith 1896 (no clean public-domain Spanish edition found;
  modern ones in copyright or AI-assisted/CC BY-NC-SA selections),
  11,549 rows / ~307k words row-parallel to the verse-split English
  (1,028 hymns, 10,521 verses), split in five files. 45 translator
  chunks, prefixes verified exact. Griffith name forms kept per row;
  Dios/dioses, Cielo, Tierra, Aurora, Ley, Orden. Latin verses
  Griffith left untranslated (1.126.6-7, 1.179.3-4, 10.61.5-8)
  translated from the Latin and marked [en latín en Griffith:];
  10.86.16-17 passed over by Griffith, marked. Third Veda in Spanish
  on the shelf (after Samaveda, Yajurveda); Atharvaveda remains
  English-only. Meaning-search index stale for Rigveda ES until next
  rebuild.

## Atharvaveda English rebuilt — Dec 22, 2026 (app.js v197)
Shelved Whitney (1905) was IA OCR with front matter, contents and
critical commentary shelved as verses (12,245 rows / ~636k words).
Replaced with Griffith, Hymns of the Atharva-Veda (1895-96), primary
text only: 724 hymns, Books I-XX, 6,382 rows / ~150k words, chapter =
hymn in sequence. Griffith commentary/preface/indexes omitted; hymns
Griffith omitted (e.g. 2.20-23, 4.2, 7.3, 19.8) absent; Latin
Kuntapa hymns (20.127-136) kept as printed. Deep links shift.

## Atharvaveda en español — Dec 22, 2026 (app.js v198)
In-house Spanish, row-parallel to rebuilt Griffith English: 6,382
rows / ~158k words, 24 translator chunks, prefixes exact. Latin rows
translated from Griffith's Latin and marked [en latín en Griffith:].
All four Vedas now in Spanish on the shelf. Meaning-search index
stale for Atharvaveda EN+ES until next rebuild.

## Confucian Four Books en español — Dec 22, 2026 (app.js v199)
In-house Spanish, row-parallel to shelved Legge English (verified
clean primary text, rebuilt Dec 17): 2,023 rows / ~105k words, 17
translator chunks, prefixes exact. Scope: ch. 1-20 Analects (duplicates
separately shelved Analects/Analectas), 21 Great Learning, 22 Doctrine
of the Mean, 23-36 Mencius. No clean PD Spanish edition (Pérez Arroyo
1981 and Bergua in copyright). Glossary: Confucio, Mencio, el Maestro,
hombre superior (junzi), Cielo (Tian), benevolencia, rectitud, reglas
de la propiedad, piedad filial; Legge Wade-Giles names kept. Meaning-
search index stale for Four Books ES until next rebuild.

## The Zohar — Dec 23, 2026 (app.js v201)
New work, Judaism. English: Soncino translation by Harry Sperling,
Maurice Simon and Paul P. Levertoff (London, 1931–34, 5 vols),
digitized by Sefaria and marked public domain there (Sefaria
announced it entered the public domain Jan 1, 2025); via Sefaria API.
50 Torah portions, 10,851 paragraph rows / ~806k words, split in
11 files. The Soncino edition is not complete: it omits sections
(much of Ra'aya Meheimna and other later strata; ~397 of 1,703
Sefaria chapters empty), Matot and Eikev have no English, and
several Deuteronomy portions are absent from the source schema.
Idra Rabba, Idra Zuta, Shoftim and Ki Teitzei come from the Sefaria
Community Translation (CC0) and are partial. Footnotes stripped.
Second version: Idra Zuta complete in S. L. MacGregor Mathers,
The Kabbalah Unveiled (1887, from Knorr von Rosenroth's Latin),
public domain via Project Gutenberg #28369: 21 chapters, 745 rows /
~18.9k words. Mathers' Book of Concealed Mystery and Idra Rabba
not shelved — no clean PD transcription found (IA OCR garbled,
sacred-texts bot-walled). Rights note: some sources still list
Soncino as in copyright outside the US (life+70); shelved on
Sefaria's public-domain determination for a US site. Meaning-search
index stale for Zohar until next rebuild.

## Zohar missing chapters — Batch 1 (2026-12-23)

Inventory vs Sefaria structure: 474 wholly-missing chapters in portions/Idrot (~191k Aramaic/Hebrew words) + 76 Addenda simanim (~36k words); plan in scratch zohar-missing/PLAN.md (3 batches). Batch 1: Matot, Eikev, missing Vaetchanan/Shoftim/Ki Teitzei/Vayeilech/Ha'Azinu chapters, then missing chapters Bereshit through Behar — 2,013 rows, ~181k English words, translated for The Holy Shelf from the Aramaic/Hebrew (AI-assisted, Soncino-readable style, shared glossary), source text via Sefaria Vocalized Zohar. Files data/jewish-zohar-holyshelf-1..3.txt wired into the Soncino version; new books ZMATOT/ZEIKEV. Remaining: batch 2 (Nasso through Idra Zuta, incl. Pinchas Ra'aya Meheimna), batch 3 (Addenda). Meaning-search index stale for these rows until next rebuild.

## Zohar missing chapters — Batch 2 (2026-12-23)

Missing chapters Nasso, Idra Rabba, Beha'alotcha, Sh'lach, Korach, Chukat, Balak, Pinchas (incl. Ra'aya Meheimna) and Idra Zuta — 246 chapters, 1,466 rows, ~150k English words, translated for The Holy Shelf from the Aramaic/Hebrew (AI-assisted, Soncino-readable style, Batch 1 glossary), source text via Sefaria Vocalized Zohar. Files data/jewish-zohar-holyshelf-4..5.txt wired into the Soncino version. Remaining: batch 3 (Addenda Vols I–III, 76 simanim). Meaning-search index stale for these rows until next rebuild.

## Zohar missing chapters — Batch 3 final, Addenda (2026-12-23)

Addenda Volumes I–III complete — 80 simanim with source text (Vol. I siman 26 is empty in the Sefaria Vocalized Zohar source), 883 rows, ~77k English words, translated for The Holy Shelf from the Aramaic/Hebrew (AI-assisted, Soncino-readable style, Batch 1 glossary), source text via Sefaria Vocalized Zohar. This includes the 76 wholly-missing simanim from the inventory plus Vol. I simanim 5, 25, 30 and Vol. III siman 15, which had only partial Sefaria Community Translation English and were never shelved; those are translated here in full as Holy Shelf translation. File data/jewish-zohar-holyshelf-6.txt; new books ZADDENDA1/2/3. With batches 1–2, every wholly-missing chapter in the Sefaria Zohar structure is now shelved: Soncino 10,851 rows/~806k words + Holy Shelf translation 4,362 rows/~408k words = 15,213 rows/~1.21M words in the main version (Mathers Idra Zuta second version separate). Remaining honest caveats: within chapters Soncino did translate, paragraph segmentation may differ from the Aramaic source (partial-chapter differences were not counted as missing); translation is AI-assisted, faithful and Soncino-style, not scholarly-critical. Meaning-search index stale for these rows until next rebuild.

## Buddhist Suttas English rebuilt (Dec 23, 2026, app.js v205)
Shelved Rhys Davids (1881, SBE XI) was IA OCR with translator introductions, footnotes and addenda shelved as verses. Rebuilt primary text only from the sacred-texts.com transcription (BuddhaDust mirror): seven suttas in fifteen chapters, 1,336 rows / ~54.9k words. Deep links shift.

## Suttas en español (Dec 23, 2026, app.js v206)
In-house Spanish translation from Rhys Davids (1881), AI-assisted, row-parallel to rebuilt English: 1,336 rows / ~53.1k words, single file. No clean public-domain Spanish edition (Bosque Theravada © 2008–2010, Trotta 2022 in copyright).

## Sefer Yetzirah + Sefer ha-Bahir (Dec 24, 2026, app.js v207)
Kabbalah roots, Judaism tradition beside the Zohar.
- **Sefer Yetzirah** — English: Sefaria Community Translation (CC0) via Sefaria, complete 6 chapters / 48 mishnayot / ~2.9k words, translator footnotes stripped (primary text only). Kalisch 1877 on Sefaria is chapter 1 only; Westcott 1887 is paraphrastic. Hebrew: Warsaw 1884 edition, public domain, via Sefaria, aligned.
- **Sefer ha-Bahir** — No complete lawful English: Kaplan 1979 in copyright; Sefaria Community Translation (CC0) partial and offset (ends ~siman 88, variant notes shelved as simanim). English is our own translation from the Hebrew (Torat Emet text via Sefaria, public domain), AI-assisted, complete 200 simanim / ~27.2k words, shelf chapter = siman. Hebrew shelved aligned.

## Nag Hammadi Library — Batch 1 (Dec 24, 2026, app.js v208)
New work `naghammadi` (Gnostic tradition, beside Pistis Sophia); the old "Nag Hammadi — the basics" summary card removed, summary page kept at #/nag-hammadi and updated (it previously said no free English existed).
Rights: Robinson (1977/88) and Meyer (2007) translations in copyright; gnosis.org hosted with permission only. Shelved instead from English translations committed to the public domain by their translators (2024–25): Samuel Zinner, edited by Mark M. Mattison, Other Gospels Nag Hammadi Initiative (luminescence-llc.net; Secret Book of John via othergospels.com/john), and Mark M. Mattison's own public-domain translations (gospels.net) for the Gospels of Thomas, Philip and Truth. Zinner's Thomas drew scholarly criticism for interpretive additions, hence Mattison's Thomas.
Batch 1 = Codices I–II complete (Prayer of Paul, Secret Book of James, Gospel of Truth, Treatise on the Resurrection, Tripartite Tractate, Secret Book of John, Gospel of Thomas, Gospel of Philip, Hypostasis of the Archons, On the Origin of the World, Exegesis on the Soul, Book of Thomas the Contender) + Apocalypse of Adam (V,5) + Thunder, Perfect Mind (VI,2): 14 tractates, 1,571 rows, ~72.4k words, files data/gnostic-nag-hammadi-1..2.txt. Primary text only: introductions, symbols keys and translator notes omitted; section headings as bracketed rows; lacunae/editorial brackets and codex page numbers as printed. Thomas chapter = saying number (prologue = chapter 0). John = long version, Codex II with IV readings (Berlin/III short versions not shelved). Remaining codices III–XIII in batches 2–3, plan in scratch nag-hammadi/PLAN.md. Meaning-search index stale for these rows until next rebuild.

## Nag Hammadi Library — Batch 2 (Dec 24, 2026, app.js v209)
Codices III, V and VI added: Gospel of the Egyptians (III,2), Eugnostos the
Blessed (III,3), Sophia of Jesus Christ (III,4), Dialogue of the Savior
(III,5), Apocalypse of Paul (V,2), First Apocalypse of James (V,3), Second
Apocalypse of James (V,4), Acts of Peter and the Twelve Apostles (VI,1),
Authentic Logos (VI,3), Idea of Our Great Power (VI,4), Plato Republic
excerpt (VI,5), Discourse on the Eighth and Ninth (VI,6), Prayer of
Thanksgiving (VI,7), Asclepius / Perfect Discourse excerpt (VI,8):
14 tractates, 853 rows, ~33.1k words, file data/gnostic-nag-hammadi-3.txt.
Shelf total now 28 tractates, 2,424 rows, ~105.5k words; bookOrder now in
codex order (Apocalypse of Adam and Thunder moved to their codex places).
Same rights basis as Batch 1: Samuel Zinner translations committed to the
public domain, edited by Mark M. Mattison (luminescence-llc.net;
Plato excerpt via othergospels.com/plato, Zinner translation of the Coptic
Codex VI version rather than Jowett's Greek). Primary text only;
introductions, symbols keys and translator notes omitted.
Duplicates shelved once, noted: short Secret Book of John (III,1) and long
fragmentary copy (IV,1) not shelved (II,1 long version shelved Batch 1);
Egyptians from Codex III (IV,2 copy not shelved); Eugnostos from Codex III
(V,1 copy not shelved); Sophia of Jesus Christ from Codex III (Berlin
BG 8502 copy not shelved). First Apocalypse of James: Nag Hammadi Codex
V,3 column only of Zinner's public-domain synoptic translation (Codex
Tchacos 2 and P.Oxy. 5533 columns not shelved), footnote markers stripped.
Remaining: Batch 3, Codices VII–XIII. Meaning-search index stale for these
rows until next rebuild.

## Nag Hammadi Library — Batch 3, final (Dec 24, 2026, app.js v210)
Codices VII–XIII added: Paraphrase of Shem (VII,1), Second Discourse of
the Great Seth (VII,2), Apocalypse of Peter (VII,3), Teachings of Silvanus
(VII,4), Three Steles of Seth (VII,5), Zostrianos (VIII,1), Letter of Peter
to Philip (VIII,2), Melchizedek (IX,1), Thought of Norea (IX,2), Testimony
of Truth (IX,3), Marsanes (X,1), Interpretation of Knowledge (XI,1),
Valentinian Exposition with liturgical readings (XI,2), Allogenes (XI,3),
Hypsiphrone (XI,4), Sentences of Sextus (XII,1), Trimorphic Protennoia
(XIII,1): 17 tractates, 1,322 rows, ~66.5k words, file
data/gnostic-nag-hammadi-4.txt. Same rights basis: Samuel Zinner
translations committed to the public domain, edited by Mark M. Mattison
(luminescence-llc.net), PD dedication verified on each page. Primary text
only; introductions, symbols keys and translator notes omitted.
Duplicate fragments not shelved: Gospel of Truth fragment (XII,2,
duplicate of I,3), On the Origin of the World fragment (XIII,2, duplicate
of II,5 opening). Allogenes from Codex XI; Codex Tchacos copy and the
Lafayette College fragment (not Nag Hammadi) not shelved.
LIBRARY COMPLETE: 45 distinct tractates across all 13 codices (duplicate
witnesses shelved once), 3,746 rows, ~172k words. Meaning-search index
stale for these rows until next rebuild.

## Chaldean Oracles + Emerald Tablet (Dec 24, 2026, app.js v211)
Chaldean Oracles: The Chaldæan Oracles of Zoroaster, ed. W. Wynn Westcott
(Collectanea Hermetica VI, London, 1895), public domain; transcription via
hermeticcloud.com, checked against the Internet Archive scan
(w.-wynn-westcott-the-chaldaean-oracles-of-zoroaster-1895). Primary oracle
text only: preface, commentary, footnotes and source citations omitted;
Westcott's section headings kept as bracketed rows. 6 chapters (his
sections), oracles 1–199 complete plus 2 Oracles from Porphyry: 207 rows,
~4.9k words, file data/hermetic-chaldean-oracles.txt. Honest label: the
Oracles are fragments of a lost 2nd-century Greek poem surviving in
quotations by later Neoplatonists; the Zoroaster attribution is
traditional, not historical. Majercik's standard edition (1989) is in
copyright and was not used.
Emerald Tablet: Isaac Newton's English translation (c. 1680, Keynes MS 28,
King's College, Cambridge), public domain, original spelling kept, 13 rows
/ ~239 words, file data/hermetic-emerald-tablet-newton.txt; plus the
medieval Latin vulgate (Tabula Smaragdina), public domain, 14 rows / ~161
words, file data/hermetic-emerald-tablet-latin.txt. Earliest witness
Arabic, 8th–9th c.; Newton translated the Latin. Spanish stubs only.
Meaning-search index stale for these rows until next rebuild.

## Occult grimoires pack, Batch 1 (Dec 24, 2026, app.js v212)
The Book of the Law (Liber AL vel Legis), Aleister Crowley, received Cairo
8-10 April 1904; first published London 1909 in Thelema (the Holy Books)
vol. III, then The Equinox I(10) 1913. Public domain in the USA
(published before 1931; 95-year term from 1909/1913 long expired; any
URAA-restored term ran only to 2004/2008). Crowley died 1947; life+70
expired end of 2017 in UK/EU. Primary text only: Crowley's Comment and
later editorial matter omitted; reading follows 1909/1913 editions
(III:37 "fill me", not the 2013 O.T.O. correction). 3 chapters,
220 verses (66/79/75), ~5.9k words, file data/occult-book-of-law.txt.
New "Occult" tradition. Spanish stub only.
Meaning-search index stale for these rows until next rebuild.

## Occult pack, Batch 2 (Dec 24, 2026, app.js v213)
Eliphas Levi, Transcendental Magic, trans. Arthur Edward Waite (London,
1896), public domain. Complete primary text: Doctrine + Ritual, 22
chapters each, introductions and Nuctemeron supplement = 47 sections,
736 rows, ~126k words, files data/occult-levi-transcendental-magic-1/2.txt.
Waite preface/footnotes/illustrations/index omitted.
Heinrich Kramer, Malleus Maleficarum (1487), trans. Montague Summers
(London: John Rodker, 1928; Summers d.1948). Public domain in the USA
(95-year term expired end of 2023) and UK (life+70 expired end of 2018).
Complete: Bull of Innocent VIII, Parts I-III, Cologne Approbation;
82 chapters, 1,791 rows, ~208k words, files
data/occult-malleus-maleficarum-1/2/3.txt via Standard Ebooks text.
Summers introduction/footnotes omitted. Historical document; not endorsed.
John Dee, A True and Faithful Relation, ed. Meric Casaubon (London, 1659),
public domain; EEBO-TCP A37412 transcription, CC0. Selections: 18
actions/conferences, 1,681 rows, ~54k words, file
data/occult-dee-true-faithful-relation.txt. Most actions omitted.
Picatrix (Ghayat al-Hakim, 10th c.): English translation from the Arabic,
Celestia / 626 Labs, 2026, after Ritter's 1933 Arabic edition, CC BY 4.0
(https://celestia.626labs.dev/learn/picatrix). Draft translation,
AI-assisted, second-checked, not scholar-reviewed; 1,522 of 1,600
passages, 64 withheld + 14 gaps marked in place. 1,600 rows, ~128k words,
files data/occult-picatrix-1/2.txt. Modern scholarly English translations
(Attrell & Porreca 2019; Greer & Warnock 2011) are in copyright, not used.
Agrippa Three Books was not shelved in this batch.
Spanish stubs only for all four. Meaning-search index stale until rebuild.

## Testament of Solomon (Dec 24, 2026, app.js v214)
The Testament of Solomon, translated by F. C. Conybeare, Jewish Quarterly
Review 11 (October 1898), pp. 15-45, from the Greek text of the Paris
codex as printed by Fleck (Wissenschaftliche Reise, 1837). Public domain
(Conybeare d. 1924); proofread transcription via Wikisource
(The Testament of Solomon, djvu pages 15-45). Primary text only:
Conybeare's introductory remarks (pp. 1-14) and footnotes omitted.
Complete: 130 numbered sections = shelf chapters, 133 rows, ~12.5k words,
file data/jewish-testament-of-solomon-conybeare.txt. Pseudepigraphon:
not by Solomon; present form usually dated to the early centuries CE,
with Christian touches over older Jewish Solomon traditions. Spanish
stub only. Meaning-search index stale for these rows until next rebuild.

## Catholic mystics pack (Dec 24, 2026, app.js v215)
Seven works, Catholic tradition. Meaning-search index stale until rebuild.
- Teresa of Avila, The Interior Castle: English Benedictines of Stanbrook,
  rev. Benedict Zimmerman, 3rd ed. London 1921 (1st ed. 1912), public
  domain via CCEL (David Lewis never translated it; Peers 1946 in
  copyright, not used). Spanish Las Moradas original (1577), modernized
  spelling, public domain. Both complete: Prologue (ch. 0) + 27 chapters
  across seven Mansions + Epilogue (ch. 28); EN 463 rows/~64k words,
  ES 380 rows/~60k words, paragraph division differs. Files
  data/catholic-interior-castle-english.txt,
  data/catholic-castillo-interior-spanish.txt.
- John of the Cross, Dark Night of the Soul: English David Lewis,
  Zimmermann-corrected (London, 1908), public domain, transcription of
  IA scan darknightofsoul00sain, residual OCR errors possible. Spanish
  Noche oscura original, modernized orthography, public domain, not a
  critical edition. Both complete as transmitted: poem + Book I 14 chs +
  Book II 25 chs (shelf chs. 0-39); commentary unfinished, ends in
  stanza-3 exposition. EN 463 rows/~45k words, ES 529 rows/~45k words.
  Files data/catholic-dark-night-english.txt,
  data/catholic-noche-oscura-spanish.txt.
- The Cloud of Unknowing: Evelyn Underhill ed., MS Harl. 674, 2nd ed.
  London 1922, public domain via CCEL. Complete: Prayer/Prologue (ch. 0)
  + 75 chapters, 319 rows/~36k words. Epistle of Privy Counsel not in
  this edition, not shelved. File data/catholic-cloud-of-unknowing.txt.
- Julian of Norwich, Revelations of Divine Love: Grace Warrack ed.
  (London, 1901), MS Sloane 2499 Long Text, public domain, PG #52958.
  Complete 86 chapters, 587 rows/~54k words. File
  data/catholic-julian-revelations.txt.
- Catherine of Siena, The Dialogue: Algar Thorold translation, new and
  abridged edition (London, 1907; full 1896), public domain via CCEL.
  ABRIDGED as titled: 93 chapters, 359 rows/~82k words, omitting most
  of Treatise of Tears and Divine Providence proper (Italian 135-153)
  of the full 167 chapters. Files data/catholic-catherine-dialogue-1/2.txt.
- Meister Eckhart: C. de B. Evans vol. I (London, 1924), public domain
  via Internet Archive. SELECTIONS: 104 sermons + 19 tractates + Sayings
  + Liber Positionum, 1,582 rows/~235k words. Evans vol. II (1931) and
  Blakney (1941) in copyright, not used. OCR-derived, not fully
  proofread. Files data/catholic-eckhart-sermons-1/2/3/4.txt.
- Pseudo-Dionysius: John Parker, Works (Part I 1897, Part II 1899),
  public domain via CCEL. Complete Mystical Theology (5 chs), Celestial
  Hierarchy (15 chs), Divine Names (13 chs); 240 rows/~47k words.
  Letters/Liturgy/Ecclesiastical Hierarchy not shelved. File
  data/catholic-dionysius-works.txt.
Spanish stubs (ES_WORKS) for Cloud, Julian, Catherine, Eckhart,
Dionysius; Teresa and John shelved in Spanish original.
Remaining candidates: Philokalia (English in copyright), Aquinas Summa.

## Ancient Near East pack (Dec 24, 2026, app.js v216)
- Pyramid Texts: Samuel A. B. Mercer, vol. I (1952), public domain in
  the USA (no US registration/renewal found; Mercer d.1969, life+70
  jurisdictions may differ). Complete translation volume, Utterances
  1-714, 7,710 rows/~104k words. Faulkner/Allen in copyright, not used.
  Files data/egyptian-pyramid-texts-mercer-1/2.txt.
- Coffin Texts: James Henry Breasted selections (1912), PD USA.
  SELECTIONS ONLY (98 rows/~2k words); Faulkner complete in copyright.
  File data/egyptian-coffin-texts-breasted.txt.
- Book of Gates + Amduat: E. A. Wallis Budge, Egyptian Heaven and Hell
  vols. I-II (1905), PD USA, outdated and labeled. Gates 538 rows/~26k
  words; Amduat long+short 984 rows/~31k. Piankoff in copyright.
  Files data/egyptian-book-of-gates-budge.txt, egyptian-amduat-budge.txt.
- Enuma Elish: L. W. King, Seven Tablets of Creation (1902), PD.
  7 tablets, 743 rows/~6.4k words, lacunae marked. Heidel in copyright.
  File data/mesopotamian-enuma-elish-king.txt.
- Atrahasis: Clay (1922) + Luckenbill (1923) PD fragments only,
  270 rows/~2k words; no lawful complete translation (Lambert & Millard,
  Dalley in copyright). File data/mesopotamian-atrahasis-clay.txt.
- Baal Cycle: Holy Shelf translation (2026, AI-assisted) from Copenhagen
  Ugaritic Corpus transliteration (CC BY-NC 4.0), selections of KTU
  1.1-1.6, 74 rows/~6.8k words, gaps summarized in sequence. Published
  translations in copyright, not used.
  File data/canaanite-baal-cycle-holyshelf.txt.
- Descent of Inanna + Hymns to Inanna: ETCSL (Oxford), CC BY-NC-SA 3.0,
  complete; Descent 65 rows/~4.3k words, Hymns 137 rows/~9k (incl.
  Enheduana's Exaltation). Files data/mesopotamian-inanna-*.txt.
Spanish stubs (ES_WORKS) for all nine; tradition "Canaanite" added.

## Pseudepigrapha pack (Dec 24, 2026, v217)
- Testament of the Twelve Patriarchs: Charles, APOT II (1913), PD.
  12 testaments, 944 rows/~26.7k words, complete.
  File data/jewish-testament-twelve-patriarchs-charles.txt.
- 2 Enoch: Morfill trans., Charles ed. (1896), PD, MS A-based longer
  recension, 464 rows/~16.5k, chs 1-68 + Melchizedek fragment 69-73.
  File data/jewish-2-enoch-morfill.txt.
- Psalms of Solomon: Gray in Charles APOT II (1913), PD, 18 psalms,
  346 rows/~6.6k. File data/jewish-psalms-of-solomon-gray.txt.
- Sibylline Oracles: Lanchester in Charles APOT II (1913), PD.
  Charles prints only Fragments + Books III-V (not I-II, VI-VIII,
  XI-XIV); shelved complete as printed, 1,617 rows/~16.8k.
  File data/jewish-sibylline-oracles-lanchester.txt.
- Apocalypse of Abraham: Box (1918), PD, 32 chs, 216 rows/~8k,
  sentence verses. File data/jewish-apocalypse-of-abraham-box.txt.
- 3 Baruch: Hughes in Charles APOT II (1913), PD, Greek recension
  complete, 119 rows/~4k. File data/jewish-3-baruch-charles.txt.
- Joseph and Aseneth: Brooks (1918), PD, 29 chs, 299 rows/~13.3k,
  sentence verses. File data/jewish-joseph-and-aseneth-brooks.txt.
- Letter of Aristeas: Andrews in Charles APOT II (1913), PD via CCEL,
  322 sections, ~19.4k words.
  File data/jewish-letter-of-aristeas-andrews.txt.
- Testament of Job: Kohler (1897), PD, 12 chs, 325 rows/~8.6k.
  File data/jewish-testament-of-job.txt.
- Testament of Abraham: Craigie trans. of James's Greek, ANF IX
  (1896), PD via CCEL, both recensions, 430 rows/~11.4k.
  File data/jewish-testament-of-abraham.txt.
- Lives of the Prophets SKIPPED: Torrey 1946 rights conflicting
  (SBL sells reprint, permission credits); Hall 1887 is an inferior
  Syriac recension. Philo/Josephus = future mega-job.
Spanish stubs (ES_WORKS) for all ten.

## Greek philosophy pack (Dec 24, 2026, v218)
New tradition "Greek" (ES "Griego"). Spanish stubs (ES_WORKS) for all seven.
- Plato — Dialogues: Jowett (3rd ed. 1892), PD, via Project Gutenberg
  (#1656/#1657/#1658/#1600/#1497/#1572). Apology, Crito, Phaedo,
  Symposium, Republic (10 books), Timaeus complete, 5,413 rows/~216k
  words. Files data/greek-plato-jowett-1..4.txt.
- Aristotle — Nicomachean Ethics: Peters (1893), PD, Standard Ebooks
  CC0 transcription; 10 books/116 chapters, 1,613 rows/~91.5k words.
  Files data/greek-aristotle-ethics-peters-1..2.txt.
- Aristotle — Metaphysics: Ross (1908/2nd ed. 1928), PD in USA
  (pre-1931); Ross d.1971, life+70 jurisdictions may differ. MIT
  Internet Classics Archive; Book VII truncated ending restored from
  archive.org scan of Ross 1928. 14 books/142 chapters, 812 rows/
  ~111.7k words. Files data/greek-aristotle-metaphysics-ross-1..2.txt.
- Hesiod — Theogony + Works and Days: Evelyn-White (Loeb 1914), PD,
  PG #348. Complete; verse = first line of printed line range
  (sparse numbering by design). 173 rows/~18.7k words.
  File data/greek-hesiod-evelynwhite.txt.
- Homeric Hymns: Evelyn-White (1914), PD, PG #348. All 33 hymns,
  253 rows/~23.9k words. File data/greek-homeric-hymns-evelynwhite.txt.
- Orphic Hymns: Taylor (1792), PD. Proem + 86 hymns as Taylor prints
  (modern count 87; Hecate hymn in Taylor's proem). 925 rows/~11.9k.
  File data/greek-orphic-hymns-taylor.txt.
- Plotinus — Enneads: MacKenna (1917-1930), PD in USA (pre-1931).
  All 6 Enneads, 54/54 treatises, 4,880 rows/~303k words.
  Files data/greek-plotinus-mackenna-1..6.txt.
- Iamblichus — On the Mysteries: Taylor (1821), PD, PG #72815.
  Porphyry's Epistle (ch. 0) + Sections I-X complete, 428 rows/~58.8k.
  File data/greek-iamblichus-taylor.txt.
Remaining Greek candidates: more Plato (Laws, Phaedrus, Gorgias,
Parmenides), Aristotle Politics/Poetics, Proclus, Epictetus Discourses,
Marcus Aurelius already shelved (Stoicism), Presocratics fragments.

## Roman pack (Dec 24, 2026, v219)
- Boethius — Consolation of Philosophy: H. R. James (1897), PD,
  PG #14328. 5 books, 39 prose + 39 songs, 1,520 rows/~39.2k words.
  File data/roman-boethius-consolation.txt.
- Cicero — On the Nature of the Gods: Yonge (1853), PD, PG #14988.
  Books I-III complete, 446 rows/~53k words.
  File data/roman-cicero-nature-of-gods.txt.
- Cicero — On Divination: Yonge (1853), PD, IA scan
  treatisescicero00ciceuoft via cleaned transcription, spot-checked.
  Books I-II complete, 451 rows/~48.1k words.
  File data/roman-cicero-divination.txt.
- Virgil — Aeneid: Dryden (1697), PD, PG #228. 12 books,
  13,702 verse lines, 897 rows/~106.3k words.
  Files data/roman-virgil-aeneid-1..2.txt.
- Apuleius — Golden Ass: Adlington (1566/1639), PD, PG #1666.
  11 books complete incl. Cupid & Psyche + Isis initiation,
  244 rows/~78.9k words, Tudor spelling kept.
  File data/roman-apuleius-golden-ass.txt.
- Ovid — Metamorphoses: Riley prose (1851/1893), PD,
  PG #21765 + #26073. 15 books complete, 801 rows/~152.1k words.
  Files data/roman-ovid-metamorphoses-1..2.txt.

## More Egyptian pack (Dec 24, 2026, v220)
- Litany of Ra: Naville (1876), PD. 4 chapters, 75 forms complete,
  138 rows/~6.5k words. File data/egyptian-litany-of-ra-naville.txt.
- Book of Breathings: Budge (1898), PD, Kerasher papyrus complete,
  25 rows/~1.8k. File data/egyptian-book-of-breathing-budge.txt.
- Instruction of Ptahhotep: Gunn (1906), PD USA, 43 maxims complete,
  111 rows/~4.4k. File data/egyptian-ptahhotep-gunn.txt.
- Instruction of Amenemope: Budge (1924), PD USA, 30 chapters complete,
  561 rows/~6.9k. File data/egyptian-amenemope-budge.txt.
- Great Hymn to the Aten: Breasted (1912), PD USA, complete,
  152 rows/~1k. File data/egyptian-hymn-to-the-aten-breasted.txt.
- Shabaka Stone: Breasted (1901/1903), PD USA, preliminary consecutive
  translation, central lacuna marked, 36 rows/~1.4k.
  File data/egyptian-shabaka-stone-breasted.txt.
- Story of Sinuhe / Eloquent Peasant / Papyrus Westcar / Great Hymn to
  Osiris / Hymns to Amun / Hymn to the Nile: Erman, English by Blackman
  (1927), PD in the USA (Blackman d. 1956, life+70 may differ to end
  of 2026). Amun: Great Hymn complete + Leiden selections labeled.
  Files data/egyptian-{sinuhe,eloquent-peasant,westcar-papyrus,
  great-hymn-to-osiris,hymns-to-amun,hymn-to-the-nile}-erman*.txt.
- Skipped, no lawful translation exists: Book of Caverns, Book of the
  Earth, Books of Night and Day (first translations Frankfort 1933 /
  Piankoff 1942-54, in copyright; Budge never translated them).
  Greek Magical Papyri skipped (filter risk, per brief).

## Mesoamerican pack (v221, 2026-12-24)
- Florentine Codex (Selections): Sahagún, Historia general (1577), Spanish
  Bustamante 1829 / Kingsborough 1830, PD; own AI-assisted English rendering.
  Selections incl. Mictlan journey complete in substance, 83 rows/~8k words.
  File data/mesoamerican-florentine-codex-selections.txt. Anderson/Dibble
  (in copyright) not used.
- Legend of the Suns: Nahuatl 1558; own AI-assisted English following
  Paso y Troncoso Spanish (1903), PD. Cosmogonic core, 26 rows/~1.6k words.
  File data/mesoamerican-legend-of-the-suns.txt.
- Annals of Cuauhtitlan (Selections): Nahuatl c.1563-1570; own AI-assisted
  English following Galicia Chimalpopoca et al. Spanish (1885), PD.
  25 rows/~1.7k words. File data/mesoamerican-annals-of-cuauhtitlan-selections.txt.
- Books of Chilam Balam: Chumayel complete, Roys 1933 (US non-renewal PD
  claim via Sacred-Texts, non-commercial notice preserved in header;
  life+70 jurisdictions may differ), 558 rows/~27k words; Katun Chronicles,
  Brinton 1882, PG #20205, PD, 60 rows/~3.4k words. Files
  data/mesoamerican-chilam-balam-{chumayel-roys,chronicles-brinton}.txt.
- Rabinal Achí: Ziz K'iche' transcription 1850 + Brasseur de Bourbourg
  French 1862, PD; new English translation for the Holy Shelf from the
  French. Complete drama, 50 rows/~12.9k words.
  File data/mesoamerican-rabinal-achi.txt.
- Cantares Mexicanos: Brinton, Ancient Nahuatl Poetry (1887), PG #12219, PD.
  27 songs, 244 rows/~7.9k words.
  File data/mesoamerican-cantares-mexicanos-brinton.txt.
- Huehuetlahtolli: Olmos Spanish discourses in Bautista (1600/1601), PD.
  English own translation + Spanish original modernized, 68 rows each.
  Files data/mesoamerican-huehuetlahtolli-{english,spanish}.txt.
- Popol Vuh tradition renamed Maya -> Mesoamerican so the pack filters
  together. Skipped/no lawful text: full Florentine Codex English
  (Anderson/Dibble copyright), Garibay/León-Portilla Cantares (copyright),
  Codex Borgia/Dresden (pictorial).

## Esoteric pack (2026-12-24, app.js v222)
- Blavatsky, The Voice of the Silence (1889), complete, PD. File
  data/theosophy-voice-of-the-silence.txt.
- Blavatsky, Isis Unveiled (1877; 4th ed. 1878, Gutenberg #68705/#75871),
  PD, SELECTIONS 14 of 27 chapters complete. Files
  data/theosophy-isis-unveiled-{1..5}.txt.
- Steiner, Knowledge of the Higher Worlds, early English version complete:
  The Way of Initiation trans. Gysi 1910 (Gutenberg #39986) + Initiation
  and Its Results trans. Bax 1909, PD USA. Not the revised 1918 text.
  File data/anthroposophy-knowledge-higher-worlds.txt.
- Steiner, Theosophy (1904), trans. Shields 1910, PD USA, complete.
  File data/anthroposophy-theosophy.txt.
- Manly P. Hall, The Secret Teachings of All Ages (1928), PD USA
  (95-year term expired end of 2023; not renewed; author d.1990 life+70
  caveat), SELECTIONS 12 of 45 chapters, text only, no illustrations.
  Files data/occult-hall-secret-teachings-selections-{1,2}.txt.
- Mathers, The Kabbalah Unveiled (1887), PD, complete primary text of
  three Zohar books (overlaps shelved Zohar). Files
  data/occult-mathers-kabbalah-unveiled-{1,2}.txt. Golden Dawn theory/
  translation only; no ritual-procedure material shelved.
- Attar, Conference of the Birds, FitzGerald 1889 abridged verse, PD,
  complete as printed. File data/sufi-attar-conference-of-birds.txt.
- Rumi, Masnavi, Whinfield 1887/1898 abridged all six books, PD,
  complete as printed. Files data/sufi-rumi-masnavi-whinfield-{1,2}.txt.
- Ibn Arabi, Tarjuman al-Ashwaq, Nicholson 1911, PD, 61 odes + abridged
  author commentary. File data/sufi-ibn-arabi-tarjumanalashwaq.txt.
- Shiva Sutras (Vasugupta) and Vijnana Bhairava Tantra: own AI-assisted
  translations from PD Sanskrit (2026), complete; Singh/Reps in
  copyright, not used. Files data/hindu-shiva-sutras.txt,
  data/hindu-vijnana-bhairava.txt.
- New traditions Anthroposophy, Sufi. Skipped (in copyright US): Dion
  Fortune Mystical Qabalah 1935 (URAA-restored, PD US 2031), Gurdjieff
  (Beelzebub 1950), Alice Bailey corpus (except 1922-25 titles PD USA,
  future pick).

## Sephardic pack (2026-12-24, app.js v223)
- Saadia Gaon, Book of Beliefs and Opinions, SELECTIONS: Introduction
  complete trans. Zachary Kleiman "Saadia For All" (CC-BY-SA via Sefaria);
  Treatise I intro + ch.1 Sefaria Community Translation (CC0); rest own
  AI-assisted translation from Ibn Tibbon Hebrew (Leipzig 1864, PD).
  Rosenblatt 1948 (renewed 1976, in copyright) not used.
  File data/jewish-saadia-beliefs-opinions.txt.
- Bahya ibn Paquda, Duties of the Heart, near-complete: Rabbi Yosef
  Sebag translation (CC-BY via Sefaria) for Introduction + Gates 1, 4-10;
  gaps own AI-assisted translation from CC0 Hebrew. Hyamson not used
  (later volumes not clearly PD). Files
  data/jewish-bahya-duties-of-heart{,-2}.txt.
- Ibn Gabirol, Fountain of Life, SELECTIONS (Treatise I complete +
  V.39-43): own AI-assisted translation from PD Latin Fons Vitae
  (John of Spain/Gundissalinus, Baeumker ed. 1892-95). Wedeck 1962 not
  used. File data/jewish-ibngabirol-fountain-of-life.txt.
- Judah Halevi, The Kuzari, trans. Hirschfeld 1905, PD, complete
  Parts 1-5. Files data/jewish-halevi-kuzari-hirschfeld-{1,2}.txt.
- Maimonides, Guide for the Perplexed, trans. Friedlander 2nd ed. 1910,
  PD, complete (Gutenberg #73584). Files
  data/jewish-maimonides-guide-friedlander-{1..4}.txt.
- Cordovero, Pardes Rimonim, SELECTIONS (Gates 1-2 complete, Gate 3
  chs.1-4): Sefaria Community Translation CC0. File
  data/jewish-cordovero-pardes-rimonim.txt.
- Hayim Vital, Etz Chaim, SELECTIONS (Heichal Adam Kadmon Gates 1-2
  complete + Breaking of the Vessels ch.2): Sefaria Community
  Translation CC0. File data/jewish-vital-etz-chaim.txt.
- Joseph Caro, Shulchan Aruch, SELECTIONS (57 simanim, all 4 sections):
  Sefaria Community Translation CC0, except OC Siman 1 own AI-assisted
  translation from PD Hebrew. File data/jewish-caro-shulchan-aruch.txt.
- Me'am Lo'ez (Jacob Culi, 1730), SELECTIONS in original Ladino:
  Latin-letter transcription by Yehuda Sidi (2017) of Izmir 1864 ed. via
  eSefarad; transcriber glosses stripped. File
  data/jewish-meam-loez-ladino.txt.
- Ferrara Bible (1553), SELECTIONS in original Ladino from Amsterdam
  1661 reprint via Internet Archive, PD. File
  data/jewish-ferrara-bible-ladino.txt.

## Santa / Christmas pack (Dec 24, 2026, app.js v224)
- Golden Legend (Jacobus de Voragine, c. 1260), SELECTIONS (Advent,
  Nativity, Epiphany, Life of St. Nicholas, each complete): Caxton
  1483 Englished, Ellis Temple Classics ed. 1900, PD. File
  data/catholic-golden-legend-selections.txt.
- Alban Butler, Life of St. Nicholas (Dec. 6), Lives of the Saints
  1756-59, unabridged Duffy 1866 text, PD. Ancient Acts not separately
  shelved. File data/catholic-st-nicholas-butler.txt.
- Protoevangelium of James, complete 25 chapters: Walker trans.,
  Ante-Nicene Fathers vol. 8 (1886), PD via CCEL. Pseudepigraphon,
  2nd c., not canonical. File data/christian-protoevangelium-james.txt.
- Infancy Gospel of Thomas, First Greek Form complete 19 chapters:
  Walker trans., ANF vol. 8 (1886), PD. Second Greek/Latin forms not
  shelved. File data/christian-infancy-thomas.txt.
- Ephrem the Syrian, Nineteen Hymns on the Nativity: Morris (1847,
  Hymns I-XIII) + Johnston (XIV-XIX), NPNF Second Series vol. XIII
  (1898), PD. Wider modern cycle (~28 hymns) not claimed. File
  data/christian-ephrem-nativity-hymns.txt.
- A Visit from St. Nicholas (1823), complete 14 stanzas: text of
  Moore's Poems (1844), PD; Livingston attribution claim noted.
  File data/christian-visit-st-nicholas-moore.txt.
- Dickens, A Christmas Carol (1843), complete Preface + 5 staves:
  Project Gutenberg #46, PD. File
  data/christian-christmas-carol-dickens.txt.

## Jesus-era pack (Dec 24, 2026, app.js v226)
- Didache (16 chs. complete), 1 Clement (greeting + 65 chs.), Ignatius
  seven genuine letters (shorter Greek recension), Polycarp letter +
  Martyrdom: J. B. Lightfoot, The Apostolic Fathers (1891), PD.
  Files data/christian-didache.txt, christian-1-clement.txt,
  christian-ignatius-letters.txt, christian-polycarp.txt. Greetings are
  shelf ch. 0; Ignatius/Polycarp verses editorial sentence-splits.
- Shepherd of Hermas (Visions/Mandates/Similitudes complete), Epistle of
  Barnabas (21 chs., pseudepigraphal), Epistle to Diognetus (12 chs.,
  chs. 11-12 appendix): Ante-Nicene Christian Library vol. I (1870),
  Roberts-Donaldson (Hermas Similitudes Crombie), via PG #77576, PD.
  Files data/christian-shepherd-of-hermas.txt,
  christian-epistle-of-barnabas.txt, christian-diognetus.txt.
- Gospel of Peter (Akhmim fragment only): Robinson, ANF vol. IX (1896),
  PD. File data/christian-gospel-of-peter.txt.
- Gospel of Nicodemus (all six Greek/Latin forms, 86 shelf chs.) and
  Acts of Paul and Thecla (complete): Walker, ANF vol. VIII (1886), PD.
  Files data/christian-gospel-of-nicodemus.txt,
  christian-acts-paul-thecla.txt.
- Odes of Solomon (42 odes, Ode 2 lost): Harris 1909/1911, US PD, via
  Forgotten Books of Eden reprint spot-checked vs 1911/1920 scans.
  File data/christian-odes-of-solomon.txt.
- Justin Martyr (First Apology 68 chs. + appended imperial epistles,
  Second Apology 15 chs., Dialogue with Trypho 142 chs. complete as
  transmitted): Dods & Reith, ANF vol. I (1885), PD via CCEL.
  Files data/christian-justin-*.txt.
- Roman Witnesses (selections, each passage complete): Tacitus Annals
  15.44 Church & Brodribb 1876; Pliny Letters 10.96-97 Melmoth rev.
  Bosanquet PG #2811; Suetonius Claudius 25.4 / Nero 16.2 Thomson 1796
  rev. Forester PG #6400. All PD. File
  data/roman-witnesses-christians.txt.
- Josephus / Philo: future mega-job, not shelved in this pack.

## Aquinas Batch 1 — Summa Theologica, Prima Pars (Dec 24, 2026, app.js v227)
- Summa Theologica, Part I (Prima Pars), QQ. 1-119 complete with
  Aquinas's Prologue (shelf chapter 0): Fathers of the English Dominican
  Province translation (Benziger Brothers, American edition, 1911-1925),
  public domain in the USA, via Project Gutenberg eBook #17611 (produced
  by Sandra K. Perry for CCEL; corrections/supplementation by David
  McClamrock). 7,125 rows / ~496k words, 574 articles.
  Files data/catholic-summa-prima-pars-1..7.txt (split at Question
  boundaries). Shelf chapter = Question; article headings bracketed
  rows; verses are paragraphs keeping Objection / On the contrary /
  I answer that / Reply structure. Dedication, contents, editor's
  apparatus omitted. PG omits the "QUESTION 116" heading line (title
  "ON FATE" only) and prints Q.42 Art.4's bracket as Q.4; both handled
  from sequence and noted in file headers.
- BATCH 1 of a planned ~5-6: Prima Secundae (PG #17897), Secunda
  Secundae (PG #18755, may split), Tertia Pars (PG #19950), Supplement
  (CCEL) not shelved yet. Plan: ~/workspace/holy-shelf-src/aquinas/PLAN.md
  (scratch, not in repo). Spanish BAC rights murky — English first.

## Aquinas Batch 2 — Summa Theologica, Prima Secundae (Dec 25, 2026, app.js v228)
- Summa Theologica, Part I-II (Prima Secundae), QQ. 1-114 complete with
  Aquinas's Prologue to the Part (shelf chapter 0): Fathers of the
  English Dominican Province translation (Benziger Brothers, American
  edition, 1911-1925), public domain in the USA, via Project Gutenberg
  eBook #17897 (e-text prepared by Sandra K. Perry for CCEL; corrections
  and supplementation by David McClamrock). 7,371 rows / ~499k words,
  619 articles. Files data/catholic-summa-prima-secundae-1..7.txt
  (split at Question boundaries), book code SUMMA12 on the same `summa`
  card; card label updated to Batches 1-2.
- PG heading defects restored from sequence and noted in file headers:
  no "QUESTION 1" heading (title only); Q.23 Art.1 heading misprinted
  as a second "QUESTION 23"; Q.82 title ends "(Question 82)" instead of
  an article count; Q.38 title says Four Articles, text has five;
  bracket typos Q.2 Art.6 / Q.61 Art.2 / Q.109 Art.6 (ordinal word
  followed). Article counts validated against each Question's declared
  count for all 114 Questions.
- BATCHES 1-2 of a planned ~5-6 done: Secunda Secundae (PG #18755, may
  split), Tertia Pars (PG #19950), Supplement (CCEL) not shelved yet.
  Plan: ~/workspace/holy-shelf-src/aquinas/PLAN.md (scratch, not in
  repo). Spanish BAC rights murky — English first.

## Aquinas Batch 3 — Summa Theologica, Secunda Secundae (Dec 25, 2026, app.js v229)
- Summa Theologica, Part II-II (Secunda Secundae), QQ. 1-189 complete
  (this Part has no Prologue of its own): Fathers of the English
  Dominican Province translation (Benziger Brothers, American
  edition, 1911-1925), public domain in the USA, via Project Gutenberg
  eBook #18755 (produced by Sandra K. Perry for CCEL; corrections and
  supplementation by David McClamrock). 10,941 rows / ~722k words,
  917 articles — the biggest Part. Files
  data/catholic-summa-secunda-secundae-1..10.txt (split at Question
  boundaries), book code SUMMA22 on the same `summa` card; card label
  updated to Batches 1-3.
- PG heading defects restored from sequence and noted in file headers:
  no "QUESTION 183" heading (title only); Q.19's second "SIXTH
  ARTICLE" is Art. 7 and its printed SEVENTH is Art. 8; Q.24 Art. 6's
  heading has no bracket; Q.40 Art. 3's bracket reads "Q., 40";
  single-article QQ. 48/80/128/143 headings read "ARTICLE [II-II,
  Q. n, Art.]" with no number; Q.128/Q.143 titles have no article
  count; bracket typos Q.46/Q.87/Q.105/Q.146/Q.154/Q.163/Q.174/Q.181
  (ordinal word followed). Article counts validated against each
  Question's declared count for all 189 Questions.
- BATCHES 1-3 of a planned ~5-6 done: Tertia Pars (PG #19950) and
  Supplement (CCEL) not shelved yet. Plan:
  ~/workspace/holy-shelf-src/aquinas/PLAN.md (scratch, not in repo).
  Spanish BAC rights murky — English first.

## Aquinas Batch 4 — Summa Theologica, Tertia Pars (Dec 25, 2026, app.js v230)
- Summa Theologica, Part III (Tertia Pars), QQ. 1-90 complete with
  Aquinas's Prologue to the Part (shelf chapter 0): Fathers of the
  English Dominican Province translation (Benziger Brothers, American
  edition, 1911-1925), public domain in the USA, via Project Gutenberg
  eBook #19950 (produced by Sandra K. Perry; corrections and
  supplementation by David McClamrock). 6,741 rows / ~475k words,
  549 articles. Files data/catholic-summa-tertia-pars-1..7.txt (split
  at Question boundaries), book code SUMMA3 on the same `summa` card;
  card label updated to Batches 1-4. Aquinas died in 1274 leaving the
  Summa unfinished: this Part ends at Q. 90 (parts of Penance).
- PG heading defects restored from sequence and noted in file headers:
  Q.5 Art. 4 bracket reads "[II-II, Q. 5, Art. 4]"; Q.48 Art. 4
  bracket repeats Art. 3; Q.60 Art. 6 bracket repeats Art. 5; Q.89
  Art. 5 bracket reads "[III, Q. 86, Art. 5]" (ordinal word followed
  in each case); Q.50 title has no "(In Six Articles)" line. Article
  counts validated against each Question's declared count for all 90
  Questions.
- BATCHES 1-4 of a planned ~5-6 done: only the Supplement (QQ. 1-99 +
  appendices, CCEL, compiled from Aquinas's earlier commentary after
  his death) not shelved yet. Plan:
  ~/workspace/holy-shelf-src/aquinas/PLAN.md (scratch, not in repo).
  Spanish BAC rights murky — English first.

## Aquinas Final Batch — Summa Theologica, Supplement (Dec 25, 2026, app.js v231)
- Summa Theologica, Supplement to Part III, QQ. 1-99 complete with
  Appendices 1-2: Fathers of the English Dominican Province
  translation (Benziger Bros. edition, 1947, from the 1911-1925
  American edition), public domain in the USA, via the Christian
  Classics Ethereal Library (CCEL; produced by Sandra K. Perry).
  5,875 rows / ~388k words, 456 articles (446 Supplement + 10
  Appendices). Files data/catholic-summa-supplement-1..6.txt (split
  at Question boundaries), book code SUMMASUPP on the same `summa`
  card; card label updated to Complete. Editor's Note is shelf
  chapter 0; Appendix 1 (two questions compiled by Nicolai) is
  chapters 100-101; Appendix 2 (Two Articles on Purgatory) is
  chapter 102.
- The Supplement was compiled after Aquinas's death in 1274
  (probably by Fra Rainaldo da Piperno) from his earlier commentary
  on Book IV of Peter Lombard's Sentences, Aquinas having left
  Part III unfinished at Q. 90. Treatise headings are bracketed
  editorial rows at QQ. 1, 29, 34, 41, 69. Article counts validated
  against each Question's declared count for all 99 Questions and
  both Appendices — all match. Parser (scratch):
  ~/workspace/holy-shelf-src/aquinas/build_supplement.py.
- SUMMA COMPLETE: all five Parts shelved, 38,053 rows /
  ~2.58M words total. Plan: ~/workspace/holy-shelf-src/aquinas/PLAN.md
  (scratch, not in repo). Spanish BAC rights murky — English first.

## Corpus Hermeticum clean rebuild (2026-12-28, v232)
- Replaced the dirty Mead OCR import (hermetica-mead-1/2.txt:
  Google Books boilerplate, prefaces and commentary shelved as
  verses) with clean primary text under the same `hermetica`
  work key, retitled "Corpus Hermeticum", book code CORPUS
  (old HERMES1/HERMES2 deep links renumbered and no longer
  resolve to the same passages). Old data files left in repo,
  unreferenced.
- Text: Corpus Hermeticum I-XIV and XVI-XVIII (XV does not
  survive; XVII is a fragment) + Asclepius (The Perfect Sermon,
  sections I-XLI), trans. G.R.S. Mead, Thrice-Greatest Hermes
  vol. 2 (London: Theosophical Publishing Society, 1906),
  public domain (Mead d. 1933). Scott 1924 also PD but heavily
  emended/reordered; Mead primary-only extraction chosen.
  Transcription via the Gnostic Society Library (gnosis.org):
  text-only pages for I-XIII, vol. 2 full-text pages for
  XIV-XVIII and Asclepius with footnotes/page markers stripped.
- Structure: chapter = tractate (19 = Asclepius), verse =
  Mead's section number, continuation paragraphs joined into
  their section; XVII verses are its paragraphs. CH XVI
  section 5 numeral restored (dropped in transcription).
  304 rows / ~39.9k words, no section gaps in any tractate.
  Builder (scratch): ~/workspace/holy-shelf-src/corpus-hermeticum/build.py

## More Gnostic pack (2026-12-28, v233)
- Irenaeus, Against Heresies, Books I-V complete (1,676 rows /
  ~220.5k words), Roberts & Rambaut, ANF I (1885), PD, via
  Wikisource ANF transcription. Hippolytus, Refutation of All
  Heresies, Books I + IV-X complete as surviving (II-III lost;
  1,242 rows / ~109.6k words), MacMahon, ANF V (1886), PD.
  Both hostile sources for the schools they describe.
- Manichaean Texts (390 rows / ~32.5k words): Fihrist account
  of Mani, selections, own translation from Fluegel's German
  (1862, PD); Khuastuanift via Burkitt (1925, PD); Faustus
  blocks of Contra Faustum complete, Stothert/Newman (1887,
  PD). Kephalaia (Gardner 1995), Cologne Mani Codex
  (Cameron & Dewey 1979), Allberry Psalm-Book (1938, URAA-
  restored in US to 2033), Jackson 1932 (renewed to 2027)
  in copyright, not used.
- Mandaean Book of John selections (22/76 tractates, 258 rows
  / ~18k words), Mead 1924 PD from Lidzbarski 1915; shelf
  chapters renumbered 1-22, headings keep section numbers.
  Qolasta selections (18/103 prayers, 243 rows / ~3.8k words),
  own translation from Lidzbarski, Mandaeische Liturgien
  (1920, PD) + Mead Song of the Poor. Diwan Abatur and
  Scroll of Exalted Kingship skipped: only in-copyright
  translations (Drower 1950, Buckley 1993).
- Cathar Scriptures (151 rows): Interrogatio Johannis
  complete, M. R. James 1924 PD; Book of the Two Principles
  selections, own condensed translation from medieval Latin
  (Wakefield-Evans in copyright, not used).
- Valentinus, Basilides & Their Schools (164 rows):
  fragments via Clement (ANF II, PD), Mead 1900 PD, labelled
  Irenaeus/Hippolytus system summaries, Ptolemy Letter to
  Flora (Mead summary-translation), Heracleon selected
  fragments own paraphrase-translation from PD Greek in
  Origen. Hostile-source framing marked.
- Books of Jeu not attempted (ritual procedure, filter risk
  per grimoire precedent). Spanish title/blurb stubs only.
  Builders: ~/workspace/holy-shelf-src/gnostic2/ (a-d).

## Ethiopian pack (2026-12-28, v234)
- New tradition "Ethiopian Orthodox" (ES "Ortodoxo etíope"); Kebra
  Nagast stays on the Rastafari shelf. 9 works, 12 data files,
  2,952 rows / ~184k words. Spanish title/blurb stubs for all;
  meaning-search index stale for these rows until next rebuild.
- 1-3 Meqabyan complete (36+21+10 chapters, 1,385 verses):
  Audel Rouhi translation from the Ge'ez (Dec 2026), Open Ethiopian
  Bible, CC0 1.0; Beta masahft base LIT1819/LIT5840/LIT5839, EMML
  515 (EMML 652 for 2 Meq 20:1-21:3). Working translation pending
  independent Ge'ez review; uncertainty markers retained. No PD
  English existed before; Curtin 2018 and other modern copyrighted
  translations not used.
- Ascension of Isaiah complete, 11 chapters: R. H. Charles from the
  Ethiopic (1900), PD USA. 4 Baruch longer version complete,
  9 chapters: Kraft & Purintun in the Public Domain CATSS edition
  (Kraft, 15 Dec 1987), non-commercial use with header included in
  its entirety (reproduced in data file) — condition noted.
- Fetha Nagast selections (preface excerpt, I.1 Church, I.2 the
  81-book canon list, II.44 On Kings complete): own AI-assisted
  translation from Guidi's Italian (1899, PD). Tzadua/Strauss 1968
  in copyright, not used.
- Synaxarium selections: 39 complete days, 3 per month x 13 months,
  Budge, Book of the Saints of the Ethiopian Church (1928), PD USA;
  OCR cleaned, errors remain in proper names. Gadla Takla Haymanot
  selections: Preface + 27 complete chapters of 116, Budge (1906),
  PD. Gadla Lalibela standalone skipped (Perruchon 1892 French is
  PD, own translation possible later; Lalibela covered at Sane 12).
- Ethiopian Anaphoras selections: 5 of 14 (Apostles, Our Lord, Our
  Lady Mary abridged in Harden with omission notes, Chrysostom,
  Dioscorus), Harden (1928), PD USA; Basil excluded as Coptic
  translation. Ethiopic Didascalia selections: 6 of 43 chapters,
  Harden (1920), PD USA. Book of the Covenant / Sinodos skipped
  (no clean PD English from Ge'ez / partial only).
- Inscriptions of King Ezana: Greek Beja + Ge'ez Noba inscriptions,
  own rendering (AI-assisted, new wording) from published
  translations (Littmann 1913 PD); no modern translation reproduced;
  not a fresh translation direct from Greek/Ge'ez.

## Rastafari pack (2026-12-28, app.js v236)
- Garvey, Philosophy and Opinions selections: 19 complete pieces,
  vols. I (1923) + II (1925), ed. Amy Jacques Garvey, PD USA
  (pre-1930). "Look to Africa" coronation saying not in either
  volume; not fabricated, noted in header/blurb.
- UNIA Declaration of Rights of the Negro Peoples of the World
  (1920) complete as printed in vol. II (1925), PD USA.
- Haile Selassie speeches: selections + own summary only (1936
  League appeal, 1963 UN address, 1972 Addis Ababa UNSC).
  Selassie d.1975, speeches in copyright in many jurisdictions;
  brief famous excerpts only, no wholesale text.
- Pettersburg, Royal Parchment Scroll of Black Supremacy (1926)
  complete, PD USA (pre-1930).
- Howell, The Promised Key (c.1935, Howell d.1981, in copyright):
  own-words section summary only, brief quoted phrases; text not
  shelved.
- Ethiopianism scripture roots: KJV passages exact from shelf KJV
  (PD USA; UK Crown rights noted) + neutral bracketed notes.

## Soyga + Honorius history pack (2026-12-28, app.js v237)
- History/theory only; no ritual procedure reproduced for any work.
- Book of Soyga: own historical summary; Latin Aldaraia sive Soyga
  vocor (Sloane MS 8, Bodley MS 908) PD; Harkness 1994
  identification, Reeds 1998 table solution; Aries table
  regenerated by Reeds's rule, first rows match manuscripts.
- Sworn Book of Honorius: own historical summary; medieval Latin
  Liber juratus Honorii PD; Peterson 2016 translation in copyright,
  not reproduced.
- Petit Albert: own historical summary; French original c.1702-1706
  PD; no spell instructions.
- Shams al-Ma'arif: own historical summary/theory; Arabic attrib.
  al-Buni (d.1225) PD, printed greater compilation largely 17th c.;
  no complete PD English translation; modern translations not used;
  no summoning/talismanic procedure.

## Caribbean pack (2026-12-28, v238)
Haiti Vodou: Moreau de Saint-Méry 1797 via St. John 1884/89 PD rendering; Priyè Ginen brief selections (PD prayers/traditional phrases, own translations); Lwa profiles original summary; Bois Caïman earliest accounts Dalmas 1814/Métral 1818/Dumesle 1824 PD. Cuba: Orisha patakí retold from Ellis 1894/Dennett 1910/Frobenius 1913 PD; Ifá/Odù and Palo/Abakuá original summaries (Cabrera/Bascom in copyright, not reproduced; no ese Ifá verses — no PD English corpus). Jamaica summary from Beckwith 1929/Jekyll 1907/Dallas 1803 PD. Dominican 21 Divisiones, Trinidad, Espiritismo, Garifuna original summaries. Quimbois + Hearn 1890 PD quotes; Winti + Stedman 1796 PD quotes. No ritual procedure reproduced anywhere. Dominican Spanish draft held (unaccented) pending accent pass.

## Aboriginal Australian pack (2026-12-28, v239)
Public myths/history only; NO secret/sacred restricted ceremonial
or initiation knowledge reproduced anywhere, including Spencer &
Gillen's historically published restricted material (deliberately
omitted, omission noted in file). Colonial sources flagged as
colonial. Dreaming/Songlines, Rainbow Serpent, Wandjina, sky
ancestors (Baiame/Daramulum/Bunjil), Arnhem Land sisters public
outlines, Torres Strait Tagai: original Holy Shelf summaries
(2026, AI-assisted) of public teaching. Spencer & Gillen, Native
Tribes of Central Australia (1899) PD brief quotes + summary.
Early myths retold from Parker, Australian Legendary Tales
(1896) PD, Howitt, Mathews. Spanish stubs only.

## Canadian Indigenous pack (2026-12-28, v240)
Public myths/history only; no restricted ceremonial detail
reproduced (Midewiwin, Hamatsa/Wolf Ritual, angakkuq practice
named in public outline only, no procedure). Colonial sources
flagged as colonial. Haudenosaunee Sky Woman/Thanksgiving
Address and Great Law of Peace, Anishinaabe Seven Fires/
Nanabozho, Inuit Sedna/Raven (Rasmussen 1921/1929 paraphrase
only, Boas 1888 PD flagged), Haida Raven/crests/potlatch
(Swanton/Boas PD flagged), Northwest Coast Kwakwaka'wakw/
Nuu-chah-nulth/Tsimshian, Cree/Blackfoot Napi/Dene, Métis
stories, Wendigo northern outline: original Holy Shelf
summaries (2026, AI-assisted) of public teaching and history.
Spanish stubs only.

## Native American pack (2026-12-28, v241)
Public myths/history only; no restricted ceremonial detail
reproduced (Diné winter-season telling noted, Hopi/Pueblo kiva,
Lakota Seven Sacred Rites, Kuksu, Native American Church
roadman role named in public outline only, no procedure, no
peyote dosage/preparation). Colonial sources flagged.
Diné emergence/Changing Woman, Hopi/Pueblo/Zuni emergence,
Lakota White Buffalo Calf Woman/Black Elk, Ghost Dance/
Wovoka (Mooney 1896 PD flagged), Handsome Lake Code
(Parker 1913 PD, mediated, flagged), Cherokee/Apache,
California tribes (Chumash/Maidu/Miwok/Pomo/Modoc), Peyote &
Native American Church: original Holy Shelf summaries (2026,
AI-assisted) of public teaching and history. Spanish stubs only.

## Pacific / Polynesian pack (2026-12-28, v242)
8 works, original Holy Shelf summaries (AI-assisted) of public myths/history; no restricted ceremonial detail; colonial sources flagged in file headers: Kumulipo (Liliʻuokalani 1897 PD translation history; Beckwith 1951 noted, not reproduced), Pele & gods of Hawaiʻi, Tagaloa Samoa/Tonga, Māori Rangi/Papa/Māui, Taʻaroa Tahiti, Rapa Nui moai/rongorongo, John Frum Vanuatu, Melanesia ancestors/exchange. Spanish stubs only.

## Egermeier's Bible Story Book EN+ES (2026-12-28, v243)
Elsie E. Egermeier, Bible-Story Book (Gospel Trumpet Company,
Anderson, Indiana, 1922). Public domain in the USA (published
1922); later revised editions (1923 onward, copyright renewed)
are NOT used. Source: Internet Archive biblestorybook00eger OCR,
cleaned — preface/contents/picture captions/page numbers/running
heads removed; 233 stories in book order (Old Testament Parts
1-6, New Testament Parts 1-2), chapter = story, verse 0 =
[title — scripture reference], paragraph rows, 3,561 rows /
~211k words EN. OCR errors may remain. Spanish: Holy Shelf
in-house AI-assisted translation, clean Mexican Spanish,
kid-simple, row-parallel 3,561 rows / ~209k words.

## More Nordic pack (2026-12-28, v244)
6 works, Spanish stubs only. Kalevala complete 50 runos,
Crawford 1888 PD (Gutenberg #5186), 3,780 rows / ~143k words,
2 files. Volsunga Saga complete chs. 1-43, Morris & Magnússon
1870 PD (#1152), 860 rows / ~35k words. Hervarar Saga complete
chs. 1-16 + appendix, Kershaw 1921 PD USA (#33471), 372 rows /
~17k words. Beowulf complete Prelude + Fitts I-XLI, Gummere
1909 PD (#981), 602 rows / ~26k words. Heimskringla selections
only: 63 complete chapters (Ynglinga opening, Harald Fairhair,
Olaf Tryggvason, Olaf Haraldsson), Laing 1844 PD, 200 rows /
~23k words. Sámi Noaidi public-history outline: original Holy
Shelf summary (AI-assisted), no ritual procedure/restricted
detail, colonial sources flagged, 52 rows / ~3k words.
New traditions Finnish and Sámi; sagas/Beowulf/Heimskringla
under Norse.

## South American pack (2026-12-28, v245)
9 works under new South American tradition, Spanish stubs only,
original Holy Shelf summaries (AI-assisted) of public myths/history;
no ritual or ayahuasca procedure; colonial sources flagged in file
headers: Andean Traditions (Inca/Quechua/Aymara), Huarochirí
Manuscript & Garcilaso (modern translations incl. Salomon/Urioste
in copyright, described not reproduced; Garcilaso 1609 PD
described), Kogi/Arhuaco & Muisca, Mapuche, Guaraní, Amazonia,
Candomblé in Brazil, Umbanda & Brazilian Spiritism, Folk Saints
(Difunta Correa/Gauchito Gil/María Lionza). 621 rows / ~25.5k words.

## More Buddhist pack (2026-12-28, v246)
10 works, Spanish stubs only, 4,639 rows / ~154k words.
Tibetan Book of the Dead (Bardo Thodol), Dawa-Samdup rendering
ed. Evans-Wentz 1927, PD USA (pre-1930; Evans-Wentz d.1965
life+70 caveat), primary text only, Theosophical framing
labeled, 669 rows/~28.5k. Milarepa songs selections (22 songs),
Evans-Wentz 1928 PD USA, Chang 1962 not used, 277/~8.8k.
Platform Sutra of Huineng: Goddard's abridged reader's edition
(A Buddhist Bible 1st ed. 1932, copyright not renewed, PD USA)
based on Wong Mou-lam 1930, honestly labeled abridged, 458/~22.5k;
Humphreys revision and Yampolsky 1967 in copyright, not used.
Mumonkan/Gateless Gate complete 48 cases + Amban's Addition,
Senzaki & Reps 1934, US PD (copyright not renewed), 481/~8.3k.
Dogen selections: original AI-assisted summary (Genjokoan, Uji,
Zazengi), labeled not a translation — no PD English translation
exists; Nishijima/Tanahashi in copyright, not copied, 32/~1.9k.
Lalitavistara selections ch.1,6,7, Mitra 1881-86 PD (Mitra
covers ch.1-15 of 27), 70/~5.9k. Nagarjuna Mulamadhyamaka-
karika complete 27 ch./448 verses, original AI-assisted
translation from PD Sanskrit, labeled not scholarly, 475/~9.6k.
Shantideva Bodhicharyavatara selections, Barnett Path of Light
1909 PD USA (Barnett abridged), 54/~5.3k. Therigatha complete
73 poems/522 verses, Rhys Davids Psalms of the Sisters 1909 PD,
595/~16.4k. Udana (80) + Itivuttaka (112) complete, Bhikkhu
Sujato/SuttaCentral CC0 1.0 with attribution, 1,528/~47.4k;
Woodward 1935 not relied on. Heart Sutra and Pure Land
Sukhavati already shelved inside Buddhist Mahayana Texts
(SBE XLIX) — not duplicated; mahayana blurb updated to name them.

## New Year traditions pack (2026-12-28, v247)
11 works, new "New Year" tradition, ES stubs, 682 rows/~21,953 words.
Original Holy Shelf summaries (AI-assisted) of public history/practice:
Rosh Hashanah/Yom Kippur, Nowruz, Lunar New Year/Tet/Seollal,
Songkran/Thingyan, Diwali, Janus/Roman, Hogmanay, Watch Night,
Kwanzaa, Junkanoo, Babylonian Akitu. Robert Burns Auld Lang Syne
(1788) complete, public domain, inside Hogmanay. Kwanzaa: summary
only — Maulana Karenga's writings (1966 onward) in copyright, not
reproduced; Seven Principles named/glossed briefly.

## More Chinese pack (2026-12-28, v248)
9 works, new "Chinese" tradition, ES stubs, 1,910 rows/~113.6k words.
Journey to the West selections: Timothy Richard, A Mission to Heaven
(1913), PD USA, abridged/interpretive, labeled; Waley/Yu in copyright
not used, 397/~36.7k. Fengshen Yanyi original summary (no PD English),
71/~3.9k. Liaozhai selections: Herbert Giles, Strange Stories from a
Chinese Studio vol. I (1880) PD via Gutenberg #43627, 16 complete
tales incl. Painted Skin, 582/~30.0k. Liezi: Lionel Giles, Taoist
Teachings from the Book of Lieh Tzu (1912) PD USA (d.1958 caveat),
7 books entire, Yang Chu omitted by Giles, 217/~19.6k. Mozi/Xunzi/
Han Feizi original summary, 83/~2.9k; Mei Yi-pao 1929 US PD but
d.1997, only 2 brief attributed quotes; Liao/Watson in copyright.
Book of Documents & Book of Rites selections: Legge Shu King (SBE 3,
1879) + Li Ki (SBE 27-28, 1885) PD, 368/~14.0k, Four Books overlap
noted. Folk gods, festivals/ancestor worship, Falun Gong history:
original Holy Shelf summaries (AI-assisted), 64 rows each; Zhuan
Falun in copyright, summarized not reproduced, neutral framing.

## More Greek pack (2026-12-28, v249)
7 works, Greek tradition, ES stubs, 7,665 rows/~563k words.
Plato Laws/Phaedrus/Gorgias/Parmenides complete, Jowett PD via
Gutenberg #1750/#1636/#1672/#1687, 4,666/~217.9k. Aristotle Politics
complete (Jowett 1885 PD, cmadras text; MIT truncates, PG #6762 is
Ellis) + Poetics complete (Butcher 1895 PD, PG #1974), 705/~102.6k.
Proclus selections Taylor 1816 PD via PG #78800: Elements of Theology
complete 211 propositions, On Providence and Fate complete, Ten Doubts
and On the Subsistence of Evil extracts; Dodds 1933 in copyright not
used, 594/~68.2k. Epictetus Discourses complete, Long 1877 PD via
Standard Ebooks CC0, 95 discourses, Enchiridion not duplicated,
558/~118.4k. Presocratics: Fairbanks 1898 PG #78670 + Burnet 1908
PG #67097 for Leucippus/Democritus testimony; fragments/testimony/
spurious labelled, Democritus ethical fragments not included,
752/~51.7k. Eleusinian and Dionysian Mysteries: original Holy Shelf
public-history summaries (AI-assisted), inner rites secret/unknown,
no ritual detail reconstructed, 42/~2.5k + 48/~2.8k.

## Korean/Mongolian/Southeast Asian pack (2026-12-28, v250)
14 works under new Korean, Mongolian, Indonesian, and Filipino
traditions, Spanish stubs only, original Holy Shelf summaries
(AI-assisted) of public myths/history; no restricted ritual
procedure; colonial/missionary sources flagged in file headers:
Korean Origins (Dangun/Samguk Yusa), Mudang, Korean Buddhism/Won/
Cheondogyo, Tengri, Secret History of the Mongols (modern
translations in copyright, described not reproduced), Geser &
Jangar, Bali Hindu & Nyepi, Wayang & Kejawen, Toraja & Dayak,
Wali Songo, Bathala/Anito/Babaylan, Aswang folklore, Black
Nazarene & Filipino Catholicism, Lam-ang/Hudhud/Darangen epics.

## Cambodian pack (2026-12-28, v251)
6 works under new Cambodian tradition (ES Camboyano), Spanish stubs
only, 432 rows/~16.5k words, original Holy Shelf summaries
(AI-assisted) of public myths/history; no restricted ritual
procedure; colonial/French sources flagged in file headers:
Angkor Wat & the Bayon (incl. Churning of the Ocean of Milk),
Reamker — Khmer Ramayana/Lakhon Khol, Theravada & Pchum Ben,
Neak Ta/Apsara/Naga, Khmer New Year & Bon Om Touk,
Maha Ghosananda & Dhammayietra peace walks.

## Latin American Catholic pack (2026-12-28, v252)
8 works under new Latin American Catholic tradition (ES Católico
latinoamericano), Spanish title/blurb stubs, 571 rows/~29k words:
Our Lady of Guadalupe & Juan Diego (Nican Mopohua 1649 PD source
retold in own words; modern translations in copyright not copied;
contested claims labelled), Las Posadas, Semana Santa, Día de
Muertos deep dive, Santa Muerte history (neutral, descriptive, no
ritual instructions), Bartolomé de las Casas selections (1552 PD;
brief quotes from early English translation via Project Gutenberg
#20321, rest labelled summary; Black Legend debate neutral),
Óscar Romero & Liberation Theology (Gutiérrez 1971 summarized in
own words), Sor Juana poems (Spanish originals PD from Inundación
castálida 1689: Hombres necios complete + five sonnets; English
intro/glosses labelled summary). Other works original Holy Shelf
summaries (AI-assisted), neutral honest labels.

## Latin Church pack (2026-12-28, v253)
9 works under Catholic tradition, Spanish title/blurb stubs,
7,489 rows/~607k words:
Dante, Divine Comedy complete (Longfellow 1867 PD, Gutenberg #1004;
100 cantos/14,233 lines; blank verse, tercets slash-joined;
Purgatorio 26 Provençal kept as printed);
Augustine, City of God complete 22 books (Dods ed. 1871 PD,
Gutenberg #45304-45305; arguments/footnotes stripped);
Latin Hymns (Dies Irae, Stabat Mater, Pange Lingua, Te Deum,
Veni Creator, Salve Regina, Ave Maria; Latin PD + Irons 1848/
Caswall 1849/Neale/BCP 1662 English, alternating stanzas);
Hildegard, Scivias summary only (original summary, all 26 visions;
Hart & Bishop 1990 in copyright not used);
Anselm, Proslogion complete (Deane 1903 PD-US via CCEL;
Gaunilo excluded);
Abelard, Historia Calamitatum selections (Bellows 1922 PD-US,
Gutenberg #14268; Foreword + 8 chapters);
Bernard, On Loving God complete (1909 translation, van Allen,
PD-US via CCEL);
Gregory, Dialogues Book II selections (P. W. 1608/Gardner 1911
PD-US; Prologue + 13 of 38 chapters);
Carmina Burana selections (Symonds 1884 PD, Gutenberg #18044;
18 of 60 songs, Latin incipits, full O Fortuna; Orff noted).

## African traditional pack (2026-12-29, v254)
9 works under new African Traditional tradition (ES Tradicional
africano), Spanish title/blurb stubs only, 648 rows/~26.8k words,
original Holy Shelf summaries (AI-assisted) of public myths/history;
no restricted ritual or divination procedure; colonial/missionary
sources flagged in file headers; no sensationalism:
Yoruba Orisha (Olodumare, Ile-Ife, Eshu, Ogun, Shango, Oshun,
Yemoja, Obatala, iwa), Ifa public outline (16 principal odu/256
signs, no procedure, no ese verses invented; Yorubaland-proper
framing beside the Caribbean Ifa/Odu summary), Fon Vodun roots in
Benin (Mawu-Lisa, Dan, Sakpata, Hevioso, Gu, Dahomey/Ouidah,
Vodun Day), Igbo Odinani (Chukwu, chi, Ala, Nri/Eri, Achebe
described), Akan & Anansi (Nyame, Golden Stool, Anansi tales
retold in own words, adinkra, Caribbean Anancy), Dogon (Amma,
Nommo, Hogon, Sigui public outline; Sirius claim reported with
scholarly dispute, not as proven ancient astronomy), Zulu
(uNkulunkulu, amadlozi, izangoma outline, Shembe/Zionist, ubuntu),
San peoples (/Kaggen, eland, rock art, Bleek/Lloyd archive
flagged, trance dance public outline only), Maasai (Enkai,
gift of cattle, laibon, age-sets/moran, land pressure).

## Celtic/Slavic/Baltic pack (2026-12-29, v255)
9 works under new Celtic, Slavic and Baltic traditions (ES Celta,
Eslavo, Baltico), Spanish title/blurb stubs only, 648 rows/
~30.6k words, original Holy Shelf summaries
(AI-assisted) retelling public myths/history in own words;
public-domain translations (Guest Mabinogion, Dunn Tain, Malory)
described, brief excerpts only where attributed in file headers;
medieval chronicle, missionary and outsider sources (Caesar on
druids, Primary Chronicle pantheon, Prussian god lists) flagged;
modern revivals (druidry, Rodnovery, Romuva, Dievturiba) labelled
modern reconstruction; no ritual procedure:
Tain Bo Cuailnge (Medb, Brown Bull, Cu Chulainn, Fer Diad,
Morrigan, manuscripts), Mabinogion Four Branches (Pwyll, Branwen,
Manawydan, Math, Rhiannon, Blodeuwedd), Celtic saints/druids/
folklore (Brigid, Patrick, Columba, selkies, fire festivals),
Arthur/Merlin/Grail Celtic roots (Welsh sources, Geoffrey,
Chretien, Malory, Tennyson), Slavic gods (Perun, Veles, Mokosh,
980 pantheon, folk survival, Rodnovery), Slavic folklore
(domovoi, leshy, rusalka, Baba Yaga, Kupala, Maslenitsa, bylina),
Baltic gods (Dievas, Perkunas, Saule, Laima, sacred oaks,
zalcai), Latvian dainas/Lithuanian songs (Barons Cabinet,
sutartines, Singing Revolution), last pagan Europe (Lithuanian
grand dukes, 1387 baptism, Samogitia 1413, Romuva/Dievturiba).

## Japanese pack (2026-12-29, v256)
9 works under Shinto, Buddhism, and new Japanese and Ainu
traditions (ES Japones, Ainu, Sintoismo), Spanish title/blurb
stubs only, 648 rows/~36.7k words,
original Holy Shelf summaries (AI-assisted) retelling public
myths/history in own words. Kojiki selections, full Nihongi,
Lotus Sutra, Mumonkan and Dogen summary were already shelved
and are described, not duplicated. Ainu material is public
outline only; colonial and assimilation sources flagged, no
restricted ceremonial detail; no ritual procedure:
Shinto kami/Amaterasu/shrines (Izanagi, Izanami, cave myth,
torii, Ise, State Shinto, 1945 disestablishment), Nichiren
(Lotus, daimoku, Gohonzon, exiles, schools, Soka Gakkai
even-handed), Pure Land (Amida, Genshin, Honen, Shinran,
Tannisho, Jodo-shu/Jodo Shinshu), Japanese Zen masters (Eisai,
Ikkyu, Hakuin, Ryokan, tea/gardens/haiku, war reckoning),
Japanese festivals (Shogatsu, hanami, Gion Matsuri, Obon,
Shichi-Go-San, Omisoka), yokai (kappa, tengu, kitsune, yurei,
tsukumogami, Mizuki Shigeru), Ainu (kamuy, yukar, bear
ceremony public outline, 1899 Act, 2019 recognition, Upopoy),
Shugendo/Onmyodo (yamabushi, En no Gyoja, Dewa Sanzan, Kumano,
Abe no Seimei, Inari, Jizo), new religions (Tenrikyo, Omoto,
prewar suppression, Aum Shinrikyo honest history, secular
Japan today).

## Nation of Islam pack (2026-12-29, v257)
8 works under new Black American tradition (ES Afroamericano),
Spanish title/blurb stubs only, 576 rows/~32.7k words,
original Holy Shelf summaries (AI-assisted) of public history in
own words; in-copyright texts described, not reproduced.
Teachings attributed to adherents/leaders, criticisms to
critics/scholars; neutral, no preaching for or against:
NOI founding (Fard, Elijah Muhammad, Detroit/Chicago), Malcolm X
(prison, Harlem, 1964 break, Hajj, assassination), Farrakhan
(rebuilding, Million Man March, controversies attributed), NOI
teachings attributed (Yakub, Mother Plane, FOI/MGT, diet/bean
pie, Final Call), Moorish Science Temple (Noble Drew Ali, Circle
Seven Koran described), Five Percent Nation (Clarence 13X,
Supreme Mathematics described, hip-hop), Black Hebrew Israelites
(Crowdy, Commandment Keepers, Twelve Tribes chart attributed,
diversity), NOI after Elijah (Warith Deen Mohammed reforms,
split, community today).

## More African pack (2026-12-29, v258)
13 works, Spanish title/blurb stubs only, 936 rows/~44k words,
original Holy Shelf summaries (AI-assisted) of public history;
no restricted ritual procedure; colonial/missionary sources
flagged in file headers:
Timbuktu & Sankore manuscripts (Islam; Ahmed Baba, family
libraries, 1591 invasion, 2012 rescue), Sokoto Caliphate &
Usman dan Fodio (Islam; Nana Asma'u, Qadiriyya), Mouride &
Amadou Bamba (Sufi; Touba, Grand Magal public outline), Coptic
Christians (Orthodox; Alexandria, Desert Fathers, Chalcedon),
Nubian Christian kingdoms (Christianity; Faras, baqt, Aswan),
Kongo Catholic Kingdom (Catholic; Afonso I, Kimpa Vita, diaspora),
African Independent Churches (Christianity; Kimbangu, Shembe,
Aladura, Zionist), Shona Mwari & Great Zimbabwe, Oromo
Waaqeffanna & gadaa, Dinka & Nuer, Amazigh & Tuareg (African
Traditional), Beta Israel & Lemba (Judaism; Sigd, ngoma lungundu,
DNA reported with limits), Madagascar ancestors & famadihana
(African Traditional; public outline only).

## Dudeism + parody religions pack (2026-12-29, v259)
5 works under new Parody Religions tradition (ES Religiones
paródicas), Spanish title/blurb stubs only, 360 rows/~20.6k words,
original Holy Shelf summaries (AI-assisted); copyrighted film,
books and pamphlets described, not reproduced beyond brief famous
phrases; no ritual procedure; parody roots and sincere adherents
presented descriptively and even-handedly:
Dudeism — Church of the Latter-Day Dude (Oliver Benjamin, The Big
Lebowski described, Taoist/Epicurean roots claimed, abiding,
holidays, Lebowski Fest), Discordianism (Eris, Principia Discordia
rights noted, Chao/apple, popes/cabals, Operation Mindfuck),
Church of the SubGenius ('Bob' Dobbs, Slack, Conspiracy, devivals,
X-Day), Pastafarianism (Henderson's Kansas letter, Monster/pirates,
Loose Canon, colander headgear cases, recognition by jurisdiction),
Jediism (2001 census, Temple of the Jedi Order, sincere belief,
charity/trademark law by jurisdiction, May the Fourth).

## New Zealand pack (2026-12-29, v260)
7 works under new New Zealand tradition (ES Neozelandés), Spanish
title/blurb stubs only, 504 rows/~29.1k words, original Holy Shelf
summaries (AI-assisted); no restricted ritual procedure; colonial
sources flagged; claims/criticisms attributed; Māori Pacific pack
(Rangi/Papa/Māui) not duplicated:
Māori World — Tapu, Noa, Marae & Karakia (mana/whakapapa, marae,
pōwhiri public outline, tangihanga, Matariki, te Tiriti, revival),
Rātana — Te Haahi Rātana (1918 vision, healing, Rātana Pā, Labour
alliance), Ringatū — Te Kooti and the Upraised Hand (Chatham exile,
1868 escape, Saturday Sabbath, Tūhoe), Kīngitanga — the Māori King
Movement (1858, Waikato invasion/raupatu, Tāwhiao, Kuini Ngā Wai
Hono i te Pō 2024), Christianity & the Secular Majority (Marsden
1814, historic churches, secular schools, 2023 census approx.),
Destiny Church — Brian Tamaki (Pentecostal megachurch, Man Up,
parties, controversies attributed), Jedi, Pastafarians & the
Census (2001 Jedi census, Pastafarian weddings approved 2015,
colander licence cases; general Jediism/Pastafarianism shelved
separately in Parody Religions pack).

## Native Mexican pack (2026-12-29, v261)
9 works under new Native Mexican tradition (ES Indígena mexicano),
Spanish title/blurb stubs only, 648 rows/~28.4k words, original
Holy Shelf summaries (AI-assisted); public history, colonial
sources flagged, no peyote/mushroom procedure or dosage, no
restricted ritual procedure; Aztec/Maya Mesoamerican pack not
duplicated:
Zapotec & Mixtec — Oaxaca (Monte Albán, codices/Eight Deer,
ancestors, Day of the Dead roots, language revival), Purépecha
(Tzintzuntzan, Curicaueri, copper, Janitzio, Cherán), Wixárika
(Kauyumari Blue Deer, Tatewari, Wirikuta outline only, five sacred
sites, yarn/bead art), Rarámuri (Copper Canyon, rarajipari,
tesguino outline, missions, Onoruame), Yaqui (deer dance outline,
Pascua, deportation to Yucatán, return, water/sovereignty),
Mazatec (María Sabina, velada history outline only, Wasson
controversy, tourism), Tzeltal & Tzotzil — Chiapas Maya (Chamula,
cargo system, Zapatista country, Lacandon note), Otomí, Totonac,
Huastec & Seri (tenango, vanilla, El Tajín voladores, Teenek,
Comcaac), Afro-Mexicans (Costa Chica, Gaspar Yanga, Mascogos,
Danza de los Diablos, 2019 recognition/census).

## Southern hemisphere gaps pack (2026-12-30, v262)
7 works, Spanish title/blurb stubs only, 504 rows, original
Holy Shelf summaries (AI-assisted); public oral tradition and
history, colonial sources flagged, no restricted ritual or
iboga procedure; existing Pacific/South American/African packs
not duplicated:
Papua New Guinea — Sepik & Cargo Cults (Pacific; haus tambaran,
Asaro mudmen, wantok, cargo movements), Fiji, Tonga & the Cook
Islands (Pacific; Degei/Tangaloa, kava outline, Tongan monarchy,
Fiji Hindu indenture), Selk'nam & Tehuelche — Patagonia (South
American; Hain outline only, genocide, last speakers, revival),
Chewa Nyau & Gule Wamkulu — Malawi (African Traditional; masked
dancers, UNESCO), Buganda (African Traditional; kabaka, lubaale,
Kasubi, Namugongo martyrs, restoration), Bwiti — Gabon outline
(African Traditional; outline only, no iboga procedure, heritage
and ethics), Mauritius & Comoros (African Traditional; Shivaratri,
Cavadee, Creole Catholic/Muslim, Comoros Sunni/Sufi, Grand
Marriage).

## Central Asia / Silk Road pack (2026-12-30, v263)
9 works under new Central Asian, Himalayan, Southeast Asian, and
Siberian traditions plus Buddhism, Spanish title/blurb stubs
only, 648 rows, original Holy Shelf summaries (AI-assisted);
public history, colonial/state sources flagged, modern contested
claims attributed, no restricted ritual procedure; Mongolian,
Cambodian, Manichaean, Zoroastrian, Tibetan Book of the Dead and
Milarepa entries cross-referenced not duplicated:
Kazakh, Kyrgyz & the Manas Epic (steppe, manaschi, Nauryz, Soviet
famine), Timur, Samarkand & the Uzbeks (conquests honest,
Registan, Ulugbek, Naqshbandi), Uyghurs (Tarim oases, Kashgar,
muqam, modern Xinjiang attributed, diaspora), Silk Road
Religions (Church of the East/Xi'an stele, Sogdians, Buddhist
transmission, Dunhuang), Tibetan Buddhism (Bon, schools, Dalai
Lama, exile attributed), Bhutan & Nepal (Drukpa Kagyu, dzongs,
GNH attributed, Kumari outline, Lumbini), Thai & Lao Theravada
(wat, phi, Baci outline, forest monks), Myanmar & Vietnam (nats,
Shwedagon, Tam Giao, Mother Goddess, Cao Dai, Hoa Hao), Siberian
Peoples (Sakha olonkho/Yhyakh, Evenki, Chukchi, shamanism outline,
Soviet suppression, revival).

## Medieval pack (2026-12-30, v264)
9 works under new Medieval tradition plus Catholic, Orthodox and
Christianity, Spanish title/blurb stubs only, 648 rows, original
Holy Shelf summaries (AI-assisted); public history, medieval
chronicle/hagiographic/partisan sources flagged and weighed,
contested claims attributed; existing Cathar Scriptures entry
cross-referenced not duplicated:
Knights Templar, Hospitaller & Teutonic Orders (fall of Templars,
Malta, Baltic), The Crusades (Clermont to Acre, Saladin, 1204,
legacy honest), Joan of Arc (voices, Orléans, Rouen trial,
rehabilitation), Francis of Assisi & the Franciscans (poverty,
stigmata, Clare, Canticle), The Cathars (dualism, Albigensian
Crusade, Montségur, inquisition), Wycliffe, Hus & the Hussites
(Lollards, Constance, chalice, Žižka), Byzantine Orthodoxy (Hagia
Sophia, icons, 1054, hesychasm, 1453), The Desert Fathers &
Mothers (Anthony, Pachomius, ammas, sayings described),
Charlemagne, Bede & the Early Medieval Church (800, Alcuin,
Bede, missions and Saxon wars honest).

## Napoleon / Revolution pack (2026-12-31, v265)
8 works under new Revolutionary France tradition, Spanish
title/blurb stubs only, 576 rows, original Holy Shelf summaries
(AI-assisted); public history, revolutionary/Catholic/royalist
partisan sources flagged and weighed, contested claims attributed:
Dechristianization (Civil Constitution, refractory clergy, closures,
resistance), The Cult of Reason (Notre Dame Nov 1793, suppression),
The Cult of the Supreme Being (Robespierre, Rousseau, Festival
8 June 1794, Thermidor), The Revolutionary Calendar (Year I, months,
décade, metric time, abolition 1806), Napoleon's Concordat of 1801
(Pius VII, Organic Articles, coronation, to 1905), Napoleon,
Religion, Egypt & the Jews (beliefs attributed, Egypt 1798,
Notables, Grand Sanhedrin 1807, Infamous Decree honest), The War
in the Vendée (uprising, infernal columns, Nantes, tolls/memory
attributed), Laïcité (Ferry schools, 1905 law, Alsace-Moselle,
modern debates attributed).

## Occult Spanish batch 1 (2026-12-31, v267)
Holy Shelf Spanish translations (AI-assisted, row-parallel) of Soyga, Honorius, Petit Albert, Shams al-Ma'arif histories and Crowley's Book of the Law, from the shelved English.

## Occult Spanish (v268)
Holy Shelf Spanish translation (AI-assisted, row-parallel) of Dee's True and Faithful Relation selections, from Casaubon 1659 English. Latin/Enochian passages kept as in original.

## Occult Spanish (v269)
Holy Shelf Spanish translation (AI-assisted, row-parallel) of Eliphas Levi, Transcendental Magic, from Waite 1896 English.

## Occult Spanish (v270)
Holy Shelf Spanish translation (AI-assisted, row-parallel) of Picatrix from Celestia/626 Labs 2026 English draft (CC BY 4.0), withheld/gap markers kept.

## Occult Spanish (v271)
Holy Shelf Spanish translation (AI-assisted, row-parallel) of Manly P. Hall Secret Teachings selections (1928).

## Occult Spanish (v272)
Holy Shelf Spanish translation (AI-assisted, row-parallel) of Mathers Kabbalah Unveiled (1887).

## Occult Spanish (v273)
Holy Shelf Spanish translation (AI-assisted, row-parallel) of Malleus Maleficarum from Summers 1928 English. Historical document; claims not endorsed.

## Astrology pack (2026-12-31, v274)
9 works under new Astrology tradition, Spanish title/blurb stubs
only, 648 rows / ~35,724 words, original Holy
Shelf summaries (AI-assisted); neutral history, practitioners'
claims attributed, historians'/critics' assessments named, no
personal horoscope advice, no copyrighted text reproduced:
Babylonian Astrology (Enuma Anu Enlil, zodiac origin),
Hellenistic Astrology & Ptolemy's Tetrabiblos, Vedic Jyotish
(nakshatras, dashas), Chinese Astrology (animals, BaZi), Maya
Tzolk'in & Aztec Tonalpohualli, Egyptian Decans & Dendera,
Arabic & Medieval Astrology (Abu Ma'shar to Lilly), Nostradamus
(prophecies examined), Western Modern Astrology (signs, houses,
Theosophy revival, science debate).

## Esoteric Spanish (v275)
Shiva Sutras, Vijnana Bhairava, Voice of the Silence and Attar Conference of the Birds translated to clean Mexican Spanish, row-parallel, AI-assisted.

## Esoteric Spanish (v276)
Ibn Arabi Tarjuman al-Ashwaq (Nicholson 1911) translated to clean Mexican Spanish, row-parallel, AI-assisted.

## Esoteric Spanish (v277)
Steiner Theosophy (Shields 1910) translated to clean Mexican Spanish, row-parallel, AI-assisted.

## Esoteric Spanish (v278)
Steiner Knowledge of the Higher Worlds (Gysi 1910 + Bax 1909) translated to clean Mexican Spanish, row-parallel, AI-assisted.

## Esoteric Spanish (v279)
Rumi Masnavi (Whinfield 1898 abridged) translated to clean Mexican Spanish, row-parallel, AI-assisted.

## Esoteric Spanish (v280)
Blavatsky Isis Unveiled selections (1878) translated to clean Mexican Spanish, row-parallel, AI-assisted.
