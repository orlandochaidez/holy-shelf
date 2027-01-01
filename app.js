"use strict";
/* The Holy Shelf — static reader. Data files are one verse per line:
   BOOK chapter:verse text   (see SOURCES.md for sources and licenses) */

const BOOK_NAMES = {
  NOI:"Nation of Islam — Fard, Elijah Muhammad & the Founding",MALCOLMX:"Malcolm X — Minister, Break & Hajj",FARRAKHAN:"Louis Farrakhan & the Million Man March",NOITEACH:"Nation of Islam — Teachings, Attributed",MOORISH:"Moorish Science Temple — Noble Drew Ali",FIVEPERCENT:"Five Percent Nation — Clarence 13X & Hip-Hop",BLACKHEBREW:"Black Hebrew Israelites — A Diverse Movement",NOITODAY:"Nation of Islam After Elijah — Split & Today",
  KAMI:"Shinto — Kami, Amaterasu & the Shrines",NICHIREN:"Nichiren — The Lotus and Namu Myōhō Renge Kyō",PURELANDJP:"Pure Land — Hōnen, Shinran & the Nembutsu",ZENMASTERS:"Japanese Zen — Eisai, Hakuin, Ikkyū & Ryōkan",JPFESTIVALS:"Japanese Festivals — Shōgatsu, Obon & the Matsuri Year",YOKAI:"Yōkai — Japan's Spirits, Monsters & Ghost Stories",AINU:"Ainu — Kamuy, Yukar & the Northern People",SHUGENDO:"Shugendō & Onmyōdō — Mountain Ascetics and Yin-Yang Masters",JPNEWREL:"New Religions of Japan — Tenrikyo, Ōmoto & Beyond",
  INFERNO:"Dante — Inferno",PURGATORIO:"Dante — Purgatorio",PARADISO:"Dante — Paradiso",CITYGOD:"Augustine — City of God",LATINHYMNS:"Latin Hymns",SCIVIAS:"Hildegard — Scivias (Summary)",PROSLOGION:"Anselm — Proslogion",ABELARD:"Abelard — Historia Calamitatum (Selections)",BERNARD:"Bernard — On Loving God",GREGORY:"Gregory — Dialogues, Book II (Selections)",CARMINA:"Carmina Burana (Selections)",
  GUADALUPE:"Our Lady of Guadalupe & Juan Diego",POSADAS:"Las Posadas",SEMANASANTA:"Semana Santa",DIADEMUERTOS:"Día de Muertos",SANTAMUERTE:"Santa Muerte (History)",LASCASAS:"Las Casas — Destruction of the Indies (Selections)",ROMERO:"Óscar Romero & Liberation Theology",SORJUANA:"Sor Juana — Poems",
  "1NEPHI":"1 Nephi","2NEPHI":"2 Nephi",JACOB:"Jacob",ENOS:"Enos",JAROM:"Jarom",OMNI:"Omni",WORDS:"Words of Mormon",MOSIAH:"Mosiah",ALMA:"Alma",HELAMAN:"Helaman","3NEPHI":"3 Nephi","4NEPHI":"4 Nephi",MORMON:"Mormon",ETHER:"Ether",MORONI:"Moroni",AQDAS:"Kitáb-i-Aqdas",HIDDEN:"The Hidden Words",JAPJI:"Japji Sahib",RAHIRAS:"Rahiras Sahib",SOHILA:"Sohila Sahib",ANALECTS:"Analects",ENOCH:"1 Enoch",EDDA:"Poetic Edda",DEAD:"Book of the Dead",GILGAMESH:"Gilgamesh",KYBALION:"Kybalion","1QS":"Community Rule (1QS)","1QM":"War Scroll (1QM)","1QH":"Thanksgiving Hymns (1QH)",CD:"Damascus Document (CD)",PHAB:"Habakkuk Commentary (1QpHab)",PNAH:"Nahum Pesher (4Q169)",PPS:"Psalms Pesher (4Q171)",PISA:"Isaiah Pesher (4Q161)",TEMPLE:"Temple Scroll (11Q19)",SHIROT:"Songs of the Sabbath Sacrifice",MELCH:"Melchizedek (11Q13)",MESS521:"Messianic Apocalypse (4Q521)",SON246:"Son of God (4Q246)",FLOR174:"Florilegium (4Q174)",LUM504:"Words of the Luminaries (4Q504)",MOSES22:"Words of Moses (1Q22)",TEST175:"Testimonia (4Q175)",TARGJOB:"Targum of Job (11Q10)",INSTR418:"Instruction (4Q418)",SAGE511:"Songs of the Sage (4Q511)",NEWJER:"New Jerusalem (11Q18)",DEMONS11:"Songs to Disperse Demons (11Q11)",PARA1:"Paradise — Volume I",PARA2:"Paradise — Volume II",SIKH1:"Sikh Religion — Vol. I",SIKH2:"Sikh Religion — Vol. II",SIKH3:"Sikh Religion — Vol. III",SIKH4:"Sikh Religion — Vol. IV",SIKH5:"Sikh Religion — Vol. V",SIKH6:"Sikh Religion — Vol. VI",FOX1:"Fox Journal — Vol. I",FOX2:"Fox Journal — Vol. II",NIHON1:"Nihongi — Vol. I",NIHON2:"Nihongi — Vol. II",PILGRIM:"Pilgrim's Progress",WEST:"Westminster Standards",BCP:"Book of Common Prayer",WESLEY:"Wesley Sermons",LUCRETIUS:"On the Nature of Things",EPICTETUS:"Enchiridion",SENECA:"Seneca Dialogues",FOURBOOKS:"The Four Books",ODES:"Book of Odes",STEPS:"Steps to Christ",DC:"Doctrine and Covenants",PAINE:"Age of Reason",CORPUS:"Corpus Hermeticum",CHALDEAN:"Chaldean Oracles",EMERALD:"Emerald Tablet",LIBERAL:"Liber AL vel Legis",LEVI:"Transcendental Magic",MALLEUS:"Malleus Maleficarum",DEE:"True and Faithful Relation",PICATRIX:"Picatrix",BUNDAHISHN:"Bundahishn",SWEDENBORG:"Heaven and Hell",BALTIMORE:"Baltimore Catechism",KEMPIS1:"Imitation — Book I",KEMPIS2:"Imitation — Book II",KEMPIS3:"Imitation — Book III",KEMPIS4:"Imitation — Book IV",CONFESSIONS:"Confessions",BENEDICT:"Rule of St. Benedict",CLAVIJERO:"Historia antigua de México",CASTLE:"Interior Castle",DARKNIGHT:"Dark Night of the Soul",CLOUD:"Cloud of Unknowing",JULIAN:"Revelations of Divine Love",SIENA:"Dialogue of St. Catherine",ECKHART:"Meister Eckhart — Sermons & Tractates",MYSTTHEO:"Mystical Theology",CELESTIAL:"Celestial Hierarchy",DIVINENAMES:"Divine Names",IGNATIUS:"Spiritual Exercises",CONST:"Constitutions",AUSBUND:"Ausbund Hymns",GINZA:"Ginza Rabba",COPPER:"Copper Scroll (3Q15)",MMT:"Some Works of the Torah (4QMMT)",PSALMS11Q:"Psalms Scroll (11Q5)",SCIENCEHEALTH:"Science and Health",MEDITATIONS:"Meditations",SECRETDOCTRINE:"Secret Doctrine",URANTIA:"Urantia Book",VENDIDAD:"Vendidad",ICHING:"I Ching",POPOL:"Popol Vuh",KOJIKI:"Kojiki",JAIN:"Jain Sutras",RIGVEDA:"Rigveda",RAMAYANA:"Ramayana",PROSEEDDA:"Prose Edda",JUBILEES:"Book of Jubilees",PISTIS:"Pistis Sophia",NHPAUL:"Prayer of Paul (I,1)",NHJAMES:"Secret Book of James (I,2)",NHTRUTH:"Gospel of Truth (I,3)",NHRES:"Treatise on the Resurrection (I,4)",NHTRIP:"Tripartite Tractate (I,5)",NHJOHN:"Secret Book of John (II,1)",NHTHOMAS:"Gospel of Thomas (II,2)",NHPHILIP:"Gospel of Philip (II,3)",NHARCHONS:"Hypostasis of the Archons (II,4)",NHORIGIN:"On the Origin of the World (II,5)",NHEXEGESIS:"Exegesis on the Soul (II,6)",NHCONTENDER:"Book of Thomas the Contender (II,7)",NHEGYPTIANS:"Gospel of the Egyptians (III,2)",NHEUGNOSTOS:"Eugnostos the Blessed (III,3)",NHSOPHIAJC:"Sophia of Jesus Christ (III,4)",NHDIALOGUE:"Dialogue of the Savior (III,5)",NHAPOCPAUL:"Apocalypse of Paul (V,2)",NH1JAMES:"First Apocalypse of James (V,3)",NH2JAMES:"Second Apocalypse of James (V,4)",NHADAM:"Apocalypse of Adam (V,5)",NHACTSPETER:"Acts of Peter and the Twelve (VI,1)",NHTHUNDER:"Thunder, Perfect Mind (VI,2)",NHAUTHLOGOS:"Authentic Logos (VI,3)",NHGREATPOWER:"Idea of Our Great Power (VI,4)",NHPLATO:"Plato's Republic excerpt (VI,5)",NHEIGHTHNINTH:"Discourse on the Eighth and Ninth (VI,6)",NHTHANKSGIVING:"Prayer of Thanksgiving (VI,7)",NHASCLEPIUS:"Asclepius excerpt (VI,8)",NHSHEM:"Paraphrase of Shem (VII,1)",NHSETH:"Second Discourse of the Great Seth (VII,2)",NHAPOCPETER:"Apocalypse of Peter (VII,3)",NHSILVANUS:"Teachings of Silvanus (VII,4)",NHSTELES:"Three Steles of Seth (VII,5)",NHZOSTRIANOS:"Zostrianos (VIII,1)",NHPETERPHILIP:"Letter of Peter to Philip (VIII,2)",NHMELCHIZEDEK:"Melchizedek (IX,1)",NHNOREA:"Thought of Norea (IX,2)",NHTESTIMONY:"Testimony of Truth (IX,3)",NHMARSANES:"Marsanes (X,1)",NHINTERPKNOW:"Interpretation of Knowledge (XI,1)",NHVALENTINIAN:"Valentinian Exposition (XI,2)",NHALLOGENES:"Allogenes (XI,3)",NHHYPSIPHRONE:"Hypsiphrone (XI,4)",NHSEXTUS:"Sentences of Sextus (XII,1)",NHPROTENNOIA:"Trimorphic Protennoia (XIII,1)",YETZIRAH:"Sefer Yetzirah",BAHIR:"Sefer ha-Bahir",SOLOMONTEST:"Testament of Solomon",TREUBEN:"Testament of Reuben",TSIMEON:"Testament of Simeon",TLEVI:"Testament of Levi",TJUDAH:"Testament of Judah",TISSACHAR:"Testament of Issachar",TZEBULUN:"Testament of Zebulun",TDAN:"Testament of Dan",TNAPHTALI:"Testament of Naphtali",TGAD:"Testament of Gad",TASHER:"Testament of Asher",TJOSEPH:"Testament of Joseph",TBENJAMIN:"Testament of Benjamin",ENOCH2:"2 Enoch",PSALMSSOL:"Psalms of Solomon",SIBYLLINE:"Sibylline Oracles",APOCABRAHAM:"Apocalypse of Abraham",BARUCH3:"3 Baruch",JOSEPHASENETH:"Joseph and Aseneth",ARISTEAS:"Letter of Aristeas",TESTJOB:"Testament of Job",TESTABRAHAM:"Testament of Abraham",ZINTRODUCTION:"Zohar — Introduction",ZBERESHIT:"Zohar — Bereshit",ZNOACH:"Zohar — Noach",ZLECHLECHA:"Zohar — Lech Lecha",ZVAYERA:"Zohar — Vayera",ZCHAYEISARA:"Zohar — Chayei Sara",ZTOLDOT:"Zohar — Toldot",ZVAYETZEI:"Zohar — Vayetzei",ZVAYISHLACH:"Zohar — Vayishlach",ZVAYESHEV:"Zohar — Vayeshev",ZMIKETZ:"Zohar — Miketz",ZVAYIGASH:"Zohar — Vayigash",ZVAYECHI:"Zohar — Vayechi",ZSHEMOT:"Zohar — Shemot",ZVAERA:"Zohar — Vaera",ZBO:"Zohar — Bo",ZBESHALACH:"Zohar — Beshalach",ZYITRO:"Zohar — Yitro",ZMISHPATIM:"Zohar — Mishpatim",ZTERUMAH:"Zohar — Terumah",ZSIFRADITZNIUTA:"Zohar — Sifra DiTzniuta",ZTETZAVEH:"Zohar — Tetzaveh",ZKITISA:"Zohar — Ki Tisa",ZVAYAKHEL:"Zohar — Vayakhel",ZPEKUDEI:"Zohar — Pekudei",ZVAYIKRA:"Zohar — Vayikra",ZTZAV:"Zohar — Tzav",ZSHMINI:"Zohar — Shmini",ZTAZRIA:"Zohar — Tazria",ZMETZORA:"Zohar — Metzora",ZACHREIMOT:"Zohar — Achrei Mot",ZKEDOSHIM:"Zohar — Kedoshim",ZEMOR:"Zohar — Emor",ZBEHAR:"Zohar — Behar",ZBECHUKOTAI:"Zohar — Bechukotai",ZBAMIDBAR:"Zohar — Bamidbar",ZNASSO:"Zohar — Nasso",ZIDRARABBA:"Zohar — Idra Rabba",ZBEHAALOTCHA:"Zohar — Beha'alotcha",ZSHLACH:"Zohar — Sh'lach",ZKORACH:"Zohar — Korach",ZCHUKAT:"Zohar — Chukat",ZBALAK:"Zohar — Balak",ZPINCHAS:"Zohar — Pinchas",ZMATOT:"Zohar — Matot",ZVAETCHANAN:"Zohar — Vaetchanan",ZEIKEV:"Zohar — Eikev",ZSHOFTIM:"Zohar — Shoftim",ZKITEITZEI:"Zohar — Ki Teitzei",ZVAYEILECH:"Zohar — Vayeilech",ZHAAZINU:"Zohar — Ha'Azinu",ZIDRAZUTA:"Zohar — Idra Zuta",ZADDENDA1:"Zohar — Addenda Vol. I",ZADDENDA2:"Zohar — Addenda Vol. II",ZADDENDA3:"Zohar — Addenda Vol. III",PYRAMID:"Pyramid Texts",COFFIN:"Coffin Texts",GATES:"Book of Gates",AMDUAT:"Amduat",LITANYRA:"Litany of Ra",BREATHING:"Book of Breathings",PTAHHOTEP:"Instruction of Ptahhotep",AMENEMOPE:"Instruction of Amenemope",ATEN:"Great Hymn to the Aten",SHABAKA:"Shabaka Stone",SINUHE:"Story of Sinuhe",PEASANT:"Eloquent Peasant",WESTCAR:"Papyrus Westcar",OSIRISHYMN:"Great Hymn to Osiris",AMUNHYMNS:"Hymns to Amun",NILEHYMN:"Hymn to the Nile",ENUMA:"Enuma Elish",ATRAHASIS:"Atrahasis",BAAL:"Baal Cycle",INANNA:"Descent of Inanna",INANNAHYMNS:"Hymns to Inanna",APOLOGY:"Plato — Apology",CRITO:"Plato — Crito",PHAEDO:"Plato — Phaedo",SYMPOSIUM:"Plato — Symposium",REPUBLIC:"Plato — Republic",TIMAEUS:"Plato — Timaeus",ETHICS:"Nicomachean Ethics",METAPHYSICS:"Metaphysics",THEOGONY:"Theogony",WORKDAYS:"Works and Days",HOMERIC:"Homeric Hymns",ORPHIC:"Orphic Hymns",ENNEAD1:"Ennead I",ENNEAD2:"Ennead II",ENNEAD3:"Ennead III",ENNEAD4:"Ennead IV",ENNEAD5:"Ennead V",ENNEAD6:"Ennead VI",MYSTERIES:"On the Mysteries",BOETHIUS:"Consolation of Philosophy",NATDEORUM:"On the Nature of the Gods",DIVINATION:"On Divination",AENEID:"Aeneid",GOLDENASS:"The Golden Ass",METAMORPH:"Metamorphoses",FLORENTINE:"Florentine Codex (Selections)",SUNS:"Legend of the Suns",ANNALS:"Annals of Cuauhtitlan (Selections)",CHILAM:"Books of Chilam Balam",RABINAL:"Rabinal Achí",CANTARES:"Cantares Mexicanos",HUEHUE:"Huehuetlahtolli",VOICE:"The Voice of the Silence",ISIS:"Isis Unveiled (Selections)",HIGHERWORLDS:"Knowledge of the Higher Worlds",STEINERTHEO:"Theosophy (Steiner)",SECRETTEACH:"Secret Teachings of All Ages (Selections)",KABUNVEILED:"The Kabbalah Unveiled",BIRDS:"Conference of the Birds",MASNAVI:"The Masnavi",TARJUMAN:"Tarjuman al-Ashwaq",SHIVASUTRAS:"Shiva Sutras",BHAIRAVA:"Vijnana Bhairava Tantra",ATHARVA:"Atharvaveda",YASNA:"Yasna & Gathas",YAJUR:"Yajurveda",SAMA:"Samaveda",LEGENDS:"Buddhist Legends",LOTUS:"Lotus Sutra",SUTTANIPATA:"Sutta Nipata",SUTTAS:"Buddhist Suttas",JATAKA:"Jataka Tales",MILINDA:"Questions of King Milinda",MAHAYANA:"Buddhist Mahayana Texts",VINAYA:"Vinaya Texts",CATECHISM:"Luther's Small Catechism",MARTYRS:"Martyrs Mirror",UPAN1:"Upanishads — Part I",UPAN2:"Upanishads — Part II",PARVA1:"Book 1: Adi Parva",PARVA2:"Book 2: Sabha Parva",PARVA3:"Book 3: Vana Parva",PARVA4:"Book 4: Virata Parva",PARVA5:"Book 5: Udyoga Parva",PARVA6:"Book 6: Bhishma Parva",PARVA7:"Book 7: Drona Parva",PARVA8:"Book 8: Karna Parva",PARVA9:"Book 9: Shalya Parva",PARVA10:"Book 10: Sauptika Parva",PARVA11:"Book 11: Stri Parva",PARVA12:"Book 12: Santi Parva",PARVA13:"Book 13: Anusasana Parva",PARVA14:"Book 14: Aswamedha Parva",PARVA15:"Book 15: Asramavasika Parva",PARVA16:"Book 16: Mausala Parva",PARVA17:"Book 17: Mahaprasthanika Parva",PARVA18:"Book 18: Svargarohanika Parva",
  MEQABYAN1:"1 Meqabyan",MEQABYAN2:"2 Meqabyan",MEQABYAN3:"3 Meqabyan",ASCISAIAH:"Ascension of Isaiah",BARUCH4:"4 Baruch",FETHANAGAST:"Fetha Nagast (Selections)",SYNAXARIUM:"Ethiopian Synaxarium (Selections)",GADLA:"Life of Takla Haymanot (Selections)",ANAPHORA:"Ethiopian Anaphoras (Selections)",DIDETH:"Ethiopic Didascalia (Selections)",EZANA:"Inscriptions of King Ezana",GARVEY:"Philosophy and Opinions of Marcus Garvey (Selections)",UNIA:"UNIA Declaration of Rights (1920)",SELASSIE:"Haile Selassie — Speeches (Selections & Summary)",PARCHMENT:"Royal Parchment Scroll of Black Supremacy",PROMISEDKEY:"The Promised Key (Summary)",ETHROOTS:"Ethiopianism — Scripture Roots",SOYGA:"Book of Soyga (History & Tables)",HONORIUS:"Sworn Book of Honorius (History)",PETITALBERT:"Petit Albert (History)",SHAMS:"Shams al-Ma'arif (History & Theory)",MOREAU:"Moreau de Saint-Méry on the Vaudoux (1797)",PRIYE:"Priyè Ginen (Selections)",LWA:"The Lwa — Profiles",CAIMAN:"Bois Caïman, 1791",PATAKI:"Orisha Patakí",IFAODU:"Ifá and the Odù",PALOABK:"Palo Monte & Abakuá",JAMTRAD:"Jamaican Traditions",DOM21:"Las 21 Divisiones & Gagá",TRINIDAD:"Trinidad Orisha & Spiritual Baptists",ESPIRITISMO:"Puerto Rican Espiritismo",QUIMBOIS:"Quimbois (Hearn 1890)",WINTI:"Winti of Suriname",GARIFUNA:"Garifuna Dügü",DREAMING:"The Dreaming & Songlines",RAINBOW:"The Rainbow Serpent",WANDJINA:"The Wandjina",SKYFATHERS:"Sky Ancestors of the South-East",ARNHEM:"Arnhem Land Sisters",TAGAI:"Tagai of the Torres Strait",SPENCERGILLEN:"Spencer & Gillen (1899)",AUSMYTHS:"Early Australian Myths",SKYWOMAN:"Sky Woman & Turtle Island",GREATLAW:"The Great Law of Peace",SEVENFIRES:"Seven Fires & Nanabozho",SEDNA:"Sedna, Raven & the Northern World",HAIDARAVEN:"Haida Raven",NWCOAST:"Northwest Coast Peoples",NAPI:"Cree, Blackfoot & Dene Stories",METIS:"Métis Stories",WENDIGO:"The Wendigo",DINE:"Diné Creation — Emergence & Changing Woman", HOPI:"Hopi, Pueblo & Zuni Emergence", LAKOTA:"Lakota — White Buffalo Calf Woman", GHOSTDANCE:"The Ghost Dance & Wovoka", HANDSOME:"The Code of Handsome Lake", CHERAPACHE:"Cherokee & Apache Stories", CALTRIBES:"California Tribes — Creation Cycles", PEYOTE:"Peyote & the Native American Church",KUMULIPO:"The Kumulipo",HAWAII:"Pele & the Gods of Hawaiʻi",TAGALOA:"Tagaloa — Samoa & Tonga",MAORI:"Māori — Rangi, Papa & Māui",TAAROA:"Taʻaroa — Tahiti",RAPANUI:"Rapa Nui — Moai & Rongorongo",JOHNFUM:"John Frum — Vanuatu",MELANESIA:"Melanesia — Ancestors & Exchange",EGERMEIER:"Egermeier's Bible Story Book",KALEVALA:"Kalevala",VOLSUNGA:"Volsunga Saga",HERVARAR:"Hervarar Saga",BEOWULF:"Beowulf",HEIMSKRINGLA:"Heimskringla (Selections)",SAMI:"Sámi Noaidi — Public History",ANDEAN:"Andean Traditions",HUAROCHIRI:"Huarochirí Manuscript & Garcilaso",KOGI:"Kogi, Arhuaco & Muisca",MAPUCHE:"Mapuche — People of the Land",GUARANI:"Guaraní — Ñande Ru",AMAZONIA:"Amazonia — Forest Peoples",CANDOMBLE:"Candomblé in Brazil",UMBANDA:"Umbanda & Brazilian Spiritism",FOLKSAINTS:"Folk Saints of South America",
  ROSHHASHANAH:"Rosh Hashanah & Yom Kippur",NOWRUZ:"Nowruz — Persian New Year",LUNARNY:"Lunar New Year — Spring Festival, Tết & Seollal",SONGKRAN:"Songkran & Thingyan — Water New Year",DIWALI:"Diwali — Festival of Lights",JANUS:"Janus & the Roman New Year",HOGMANAY:"Hogmanay & Auld Lang Syne",WATCHNIGHT:"Watch Night & Freedom's Eve",KWANZAA:"Kwanzaa — Seven Principles (Summary)",JUNKANOO:"Junkanoo — Bahamas New Year Parade",AKITU:"Akitu — Babylonian New Year",
  LAWS:"Plato — Laws",PHAEDRUS:"Plato — Phaedrus",GORGIAS:"Plato — Gorgias",PARMENIDES:"Plato — Parmenides",POLITICS:"Aristotle — Politics",POETICS:"Aristotle — Poetics",PROCLUS:"Proclus",DISCOURSES:"Epictetus — Discourses",PRESOCRATICS:"The Presocratics",ELEUSIS:"Eleusinian Mysteries",DIONYSOS:"Dionysian Mysteries",
  JOURNEYWEST:"Journey to the West (Selections)",FENGSHEN:"Fengshen Yanyi — Investiture of the Gods (Summary)",LIAOZHAI:"Liaozhai — Strange Tales (Selections)",LIEZI:"Liezi — Taoist Teachings (Selections)",MOZIHANFEI:"Mozi, Xunzi & Han Feizi (Summary)",SHUJINGLIJI:"Book of Documents & Book of Rites (Selections)",FOLKGODS:"Chinese Folk Gods — Eight Immortals, Mazu & Guan Yu",CNFESTIVALS:"Chinese Festivals & Ancestor Worship",FALUNGONG:"Falun Gong — History (Summary)",
  BARDO:"Bardo Thodol",MILAREPA:"Songs of Milarepa (Selections)",PLATFORM:"Platform Sutra",MUMONKAN:"Mumonkan",DOGEN:"Dogen Selections",LALITA:"Lalitavistara",NAGARJUNA:"Mulamadhyamakakarika",SHANTIDEVA:"Bodhicharyavatara",THERIGATHA:"Therigatha",UDANA:"Udana",ITIVUTTAKA:"Itivuttaka",
  IREN:"Against Heresies",HIPREF:"Refutation of All Heresies",MANIFIHRIST:"Fihrist — Account of Mani (Selections)",MANIKHUA:"Khuastuanift — Hearers' Confession",MANIFAUSTUS:"Faustus in Augustine's Contra Faustum",JOHN:"Book of John (Selections)",QOLASTA:"Qolasta (Selections)",OXFORD:"Oxford Collection — Song of the Poor",INTERROG:"Interrogatio Johannis (Secret Supper)",TWOPRINC:"Book of the Two Principles (Selections)",VALENT:"Valentinus — Fragments",BASILIDES:"Basilides — Fragments",PTOLEMY:"Ptolemy — Letter to Flora",HERACLEON:"Heracleon — Fragments",
  GEN:"Genesis","2MA":"2 Machabees","1MA":"1 Machabees",EXO:"Exodus",LEV:"Leviticus",NUM:"Numbers",DEU:"Deuteronomy",
  JOS:"Joshua",JDG:"Judges",RUT:"Ruth","1SA":"1 Samuel","2SA":"2 Samuel",
  "1KI":"1 Kings","2KI":"2 Kings","1CH":"1 Chronicles","2CH":"2 Chronicles",
  EZR:"Ezra",NEH:"Nehemiah",EST:"Esther",JOB:"Job",PSA:"Psalms",PRO:"Proverbs",
  ECC:"Ecclesiastes",SOL:"Song of Solomon",ISA:"Isaiah",JER:"Jeremiah",
  LAM:"Lamentations",EZE:"Ezekiel",DAN:"Daniel",HOS:"Hosea",JOE:"Joel",
  AMO:"Amos",OBA:"Obadiah",JON:"Jonah",MIC:"Micah",NAH:"Nahum",HAB:"Habakkuk",
  ZEP:"Zephaniah",HAG:"Haggai",ZEC:"Zechariah",MAL:"Malachi",
  TOB:"Tobit",JDT:"Judith",ESG:"Esther (Greek)",WIS:"Wisdom of Solomon",
  SIR:"Sirach",BAR:"Baruch","1MA":"1 Maccabees","2MA":"2 Maccabees",
  "1ES":"1 Esdras",PRM:"Prayer of Manasseh",PSX:"Psalm 151","3MA":"3 Maccabees",
  "4ES":"2 Esdras","4MA":"4 Maccabees",DNG:"Daniel (Greek)",
  MAT:"Matthew",MAR:"Mark",LUK:"Luke",JOH:"John",ACT:"Acts",ROM:"Romans",
  "1CO":"1 Corinthians","2CO":"2 Corinthians",GAL:"Galatians",EPH:"Ephesians",
  PHI:"Philippians",COL:"Colossians","1TH":"1 Thessalonians","2TH":"2 Thessalonians",
  "1TI":"1 Timothy","2TI":"2 Timothy",TIT:"Titus",PHM:"Philemon",HEB:"Hebrews",
  DHP:"Dhammapada",DIAMOND:"Diamond Sutra",KEBRA:"Kebra Nagast",
  PREFACE:"Preface",ATHLYI:"Book 1 · Athlyi",AGGREGATION:"Book 2 · Aggregation",
  APOSTLES:"Book 3 · Facts of the Apostles",PRECAUTION:"Book 4 · Precaution",
  GITA:"Bhagavad Gita",ISAU:"Isa Upanishad",KATHA:"Katha Upanishad",KENA:"Kena Upanishad",
  TAO:"Tao Te Ching",CHUANG:"Chuang Tzu",
  BERAKHOT:"Mishnah Berakhot", PEAH:"Mishnah Peah", DEMAI:"Mishnah Demai", KILAYIM:"Mishnah Kilayim", SHEVIIT:"Mishnah Sheviit", TERUMOT:"Mishnah Terumot", MAASROT:"Mishnah Maasrot", MAASER_SHENI:"Mishnah Maaser Sheni", CHALLAH:"Mishnah Challah", ORLAH:"Mishnah Orlah", BIKKURIM:"Mishnah Bikkurim", SHABBAT:"Mishnah Shabbat", ERUVIN:"Mishnah Eruvin", PESACHIM:"Mishnah Pesachim", SHEKALIM:"Mishnah Shekalim", YOMA:"Mishnah Yoma", SUKKAH:"Mishnah Sukkah", BEITZAH:"Mishnah Beitzah", ROSH_HASHANAH:"Mishnah Rosh Hashanah", TAANIT:"Mishnah Taanit", MEGILLAH:"Mishnah Megillah", MOED_KATAN:"Mishnah Moed Katan", CHAGIGAH:"Mishnah Chagigah", YEVAMOT:"Mishnah Yevamot", KETUBOT:"Mishnah Ketubot", NEDARIM:"Mishnah Nedarim", NAZIR:"Mishnah Nazir", SOTAH:"Mishnah Sotah", GITTIN:"Mishnah Gittin", KIDDUSHIN:"Mishnah Kiddushin", BAVA_KAMMA:"Mishnah Bava Kamma", BAVA_METZIA:"Mishnah Bava Metzia", BAVA_BATRA:"Mishnah Bava Batra", SANHEDRIN:"Mishnah Sanhedrin", MAKKOT:"Mishnah Makkot", SHEVUOT:"Mishnah Shevuot", EDUYOT:"Mishnah Eduyot", AVODAH_ZARAH:"Mishnah Avodah Zarah", AVOT:"Mishnah Avot", HORAYOT:"Mishnah Horayot", ZEVACHIM:"Mishnah Zevachim", MENACHOT:"Mishnah Menachot", CHULLIN:"Mishnah Chullin", BEKHOROT:"Mishnah Bekhorot", ARAKHIN:"Mishnah Arakhin", TEMURAH:"Mishnah Temurah", KERITOT:"Mishnah Keritot", MEILAH:"Mishnah Meilah", TAMID:"Mishnah Tamid", MIDDOT:"Mishnah Middot", KINNIM:"Mishnah Kinnim", KELIM:"Mishnah Kelim", OHOLOT:"Mishnah Oholot", NEGAIM:"Mishnah Negaim", PARAH:"Mishnah Parah", TAHAROT:"Mishnah Taharot", MIKVAOT:"Mishnah Mikvaot", NIDDAH:"Mishnah Niddah", MAKHSHIRIN:"Mishnah Makhshirin", ZAVIM:"Mishnah Zavim", TEVUL_YOM:"Mishnah Tevul Yom", YADAYIM:"Mishnah Yadayim", OKTZIN:"Mishnah Oktzin",
  JAM:"James","1PE":"1 Peter","2PE":"2 Peter","1JO":"1 John","2JO":"2 John",
  "3JO":"3 John",JUD:"Jude",REV:"Revelation",
  GUIDE1:"Guide — Part I",GUIDE2:"Guide — Part II",GUIDE3:"Guide — Part III",KUZARI:"The Kuzari",DUTIES:"Duties of the Heart",SAADIA:"Beliefs and Opinions",FOUNTAIN:"Fountain of Life",PARDES:"Pardes Rimonim",ETZCHAIM:"Etz Chaim",SHULCHAN:"Shulchan Aruch (Selections)",MEAMLOEZ:"Me'am Lo'ez (Selections)",FERRARA:"Ferrara Bible (Selections)",GOLDLEGEND:"Golden Legend (Selections)",NICHOLAS:"Life of St. Nicholas",PROTOJAMES:"Protoevangelium of James",INFANCYTHOMAS:"Infancy Gospel of Thomas",EPHREMNAT:"Hymns on the Nativity",STNICHOLASPOEM:"A Visit from St. Nicholas",CAROL:"A Christmas Carol",
  DIDACHE:"Didache",CLEMENT1:"1 Clement",IGNEF:"Ignatius to the Ephesians",IGNMAG:"Ignatius to the Magnesians",IGNTRA:"Ignatius to the Trallians",IGNROM:"Ignatius to the Romans",IGNPHI:"Ignatius to the Philadelphians",IGNSMY:"Ignatius to the Smyrnaeans",IGNPOL:"Ignatius to Polycarp",POLYCARP:"Polycarp to the Philippians",POLYMART:"Martyrdom of Polycarp",HERMASVIS:"Hermas — Visions",HERMASMAN:"Hermas — Commandments",HERMASSIM:"Hermas — Similitudes",BARNABAS:"Epistle of Barnabas",DIOGNETUS:"Epistle to Diognetus",GOSPETER:"Gospel of Peter",NICODEMUS:"Gospel of Nicodemus",THECLA:"Acts of Paul and Thecla",ODESOL:"Odes of Solomon",JUSTIN1APOL:"First Apology",JUSTIN2APOL:"Second Apology",JUSTINDIAL:"Dialogue with Trypho",TACITUS:"Tacitus — Annals 15.44",PLINY:"Pliny — Letters 10.96-97",SUETONIUS:"Suetonius — Claudius & Nero",SUMMA1:"Prima Pars (Part I, QQ. 1–119)",SUMMA12:"Prima Secundae (Part I-II, QQ. 1–114)",SUMMA22:"Secunda Secundae (Part II-II, QQ. 1–189)",SUMMA3:"Tertia Pars (Part III, QQ. 1–90)",SUMMASUPP:"Supplement (QQ. 1–99 + Appendices)",DANGUN:"Korean Origins — Dangun",MUDANG:"Mudang — Korean Shamanism",KOREAREL:"Korean Religions",TENGRI:"Tengri — Eternal Blue Sky",SECRETHIST:"Secret History of the Mongols",GESER:"Geser & Jangar Epics",BALIHINDU:"Bali Hindu & Nyepi",WAYANG:"Wayang & Kejawen",TORAJA:"Toraja & Dayak",WALISONGO:"Wali Songo",BATHALA:"Bathala, Anito & Babaylan",ASWANG:"Aswang & Filipino Folklore",NAZARENE:"Black Nazarene",LAMANG:"Philippine Epics",ANGKOR:"Angkor Wat & the Bayon",REAMKER:"Reamker — the Khmer Ramayana",KHMERBUDDHA:"Theravada Buddhism & Pchum Ben in Cambodia",NEAKTA:"Neak Ta, Apsara & Naga — Khmer Spirit World",KHMERNY:"Khmer New Year & Bon Om Touk",GHOSANANDA:"Maha Ghosananda & the Dhammayietra Peace Walks",YORUBA:"Yoruba Orisha — Olodumare & the Orishas",IFA:"Ifá — Yoruba Divination & Wisdom",FONVODUN:"Fon Vodun — Roots in Benin",IGBO:"Igbo Odinani — Chukwu, Chi & Ala",AKAN:"Akan & Anansi — Nyame and the Spider Tales",DOGON:"Dogon — Amma, the Nommo & the Cliffs",ZULU:"Zulu — uNkulunkulu & the Ancestors",SAN:"San Peoples — /Kaggen & the Rock Art",MAASAI:"Maasai — Enkai & the Gift of Cattle",TIMBUKTU:"Timbuktu & the Sankore Manuscripts",SOKOTO:"Sokoto Caliphate & Usman dan Fodio",MOURIDE:"Mouride — Amadou Bamba & Touba",COPTIC:"Coptic Christians of Egypt",NUBIAN:"Nubian Christian Kingdoms",KONGO:"Kongo Catholic Kingdom",AIC:"African Independent Churches — Kimbangu, Shembe, Aladura",SHONA:"Shona — Mwari & Great Zimbabwe",OROMO:"Oromo — Waaqeffanna & the Gadaa",DINKANUER:"Dinka & Nuer — Cattle and the Divine",BERBER:"Amazigh & Tuareg — Berber North Africa",BETAISRAEL:"Beta Israel & Lemba — Jewish Africa",MADAGASCAR:"Madagascar — Ancestors & Famadihana",DUDEISM:"Dudeism — Church of the Latter-Day Dude",DISCORDIA:"Discordianism — Eris and the Principia Discordia",SUBGENIUS:"Church of the SubGenius — 'Bob', Slack, and the Conspiracy",PASTAFARIAN:"Pastafarianism — Church of the Flying Spaghetti Monster",JEDIISM:"Jediism — The Force Beyond the Films",MAORIWORLD:"Māori World — Tapu, Noa, Marae & Karakia",RATANA:"Rātana — Te Haahi Rātana",RINGATU:"Ringatū — Te Kooti and the Upraised Hand",KINGITANGA:"Kīngitanga — the Māori King Movement",NZFAITH:"Christianity & the Secular Majority in New Zealand",DESTINYNZ:"Destiny Church — Brian Tamaki & the Megachurch",NZJEDI:"Jedi, Pastafarians & the Census in New Zealand",ZAPOTEC:"Zapotec & Mixtec — Oaxaca",PUREPECHA:"Purépecha — The Empire the Mexica Could Not Conquer",WIXARIKA:"Wixárika — Blue Deer & Wirikuta",RARAMURI:"Rarámuri — The Running People",YAQUI:"Yaqui — Deer Dance & the River",MAZATEC:"Mazatec — María Sabina & the Sierra",CHIAPAS:"Tzeltal & Tzotzil — Chiapas Maya",OTOMI:"Otomí, Totonac, Huastec & Seri",AFROMEX:"Afro-Mexicans — Costa Chica & Mascogos",PNG:"Papua New Guinea — Sepik & Cargo Cults",FIJITONGA:"Fiji, Tonga & the Cook Islands",SELKNAM:"Selk'nam & Tehuelche — Patagonia",NYAU:"Chewa Nyau & Gule Wamkulu — Malawi",BUGANDA:"Buganda — Kabaka, Lubaale & Kasubi",BWITI:"Bwiti — Gabon (Outline)",MAURITIUS:"Mauritius & Comoros — Indian Ocean Faiths",MANAS:"Kazakh, Kyrgyz & the Manas Epic",TIMUR:"Timur, Samarkand & the Uzbeks",UYGHUR:"Uyghurs — Tarim Oases & Kashgar",SILKROAD:"Silk Road Religions",TIBETAN:"Tibetan Buddhism — Bon, Schools & Exile",HIMALAYA:"Bhutan & Nepal — Himalayan Faiths",THAILAO:"Thai & Lao Theravada",BURMAVIET:"Myanmar & Vietnam — Nats, Ancestors & New Faiths",SIBERIAN:"Siberian Peoples — Sakha, Evenki & Chukchi",TEMPLARS:"Knights Templar, Hospitaller & Teutonic Orders",CRUSADES:"The Crusades",JOANARC:"Joan of Arc",FRANCIS:"Francis of Assisi & the Franciscans",CATHARSDEEP:"The Cathars — Heresy & Crusade in Languedoc",HUSSITES:"Wycliffe, Hus & the Hussites",BYZANTINE:"Byzantine Orthodoxy",DESERTFATHERS:"The Desert Fathers & Mothers",CHARLEMAGNE:"Charlemagne, Bede & the Early Medieval Church",DECHRISTIAN:"Dechristianization — Revolution Against the Church",CULTREASON:"The Cult of Reason",CULTSUPREME:"The Cult of the Supreme Being",REVCALENDAR:"The Revolutionary Calendar",CONCORDAT:"Napoleon's Concordat of 1801",NAPOLEONREL:"Napoleon, Religion, Egypt & the Jews",VENDEE:"The War in the Vendée",LAICITE:"Laïcité — Secular France and Its Roots",BABYLONASTRO:"Babylonian Astrology — Enuma Anu Enlil & the Birth of the Zodiac",TETRABIBLOS:"Hellenistic Astrology & Ptolemy's Tetrabiblos",JYOTISH:"Vedic Jyotish — Nakshatras & Dashas",CHINESEASTRO:"Chinese Astrology — Zodiac Animals & BaZi",MESOCALENDAR:"Maya Tzolk'in & Aztec Tonalpohualli",DECANS:"Egyptian Decans & the Dendera Zodiac",ABUMASHAR:"Arabic & Medieval Astrology — Abu Ma'shar to Lilly",NOSTRADAMUS:"Nostradamus — The Prophecies Examined",WESTERNASTRO:"Western Modern Astrology — Signs, Houses & Revival",TAIN:"Táin Bó Cúailnge — The Cattle Raid of Cooley",MABINOGION:"The Mabinogion — Welsh Tales",CELTICSAINTS:"Celtic Saints, Druids & Folklore",ARTHUR:"Arthur, Merlin & the Grail — Celtic Roots",SLAVICGODS:"Slavic Gods — Perun, Veles & Mokosh",SLAVICFOLK:"Slavic Folklore & Festivals",BALTICGODS:"Baltic Gods — Dievas, Perkūnas & Saulė",DAINAS:"Latvian Dainas & Lithuanian Songs",LASTPAGAN:"Last Pagan Europe — Lithuania & the Old Faith",
};
const HEBREW_NAMES = {
  GEN:"בראשית",EXO:"שמות",LEV:"ויקרא",NUM:"במדבר",DEU:"דברים",JOS:"יהושע",
  JDG:"שופטים","1SA":"שמואל א","2SA":"שמואל ב","1KI":"מלכים א","2KI":"מלכים ב",
  ISA:"ישעיהו",JER:"ירמיהו",EZE:"יחזקאל",HOS:"הושע",JOE:"יואל",AMO:"עמוס",
  OBA:"עובדיה",JON:"יונה",MIC:"מיכה",NAH:"נחום",HAB:"חבקוק",ZEP:"צפניה",
  HAG:"חגי",ZEC:"זכריה",MAL:"מלאכי",PSA:"תהלים",PRO:"משלי",JOB:"איוב",
  SOL:"שיר השירים",RUT:"רות",LAM:"איכה",ECC:"קהלת",EST:"אסתר",DAN:"דניאל",
  EZR:"עזרא",NEH:"נחמיה","1CH":"דברי הימים א","2CH":"דברי הימים ב"
};
const TANAKH_ORDER = ["GEN","EXO","LEV","NUM","DEU","JOS","JDG","1SA","2SA","1KI","2KI",
  "ISA","JER","EZE","HOS","JOE","AMO","OBA","JON","MIC","NAH","HAB","ZEP","HAG","ZEC","MAL",
  "PSA","PRO","JOB","SOL","RUT","LAM","ECC","EST","DAN","EZR","NEH","1CH","2CH"];
const SURAH_NAMES = [["Al-Faatiha", "The Opening", "سُورَةُ ٱلْفَاتِحَةِ"], ["Al-Baqara", "The Cow", "سُورَةُ البَقَرَةِ"], ["Aal-i-Imraan", "The Family of Imraan", "سُورَةُ آلِ عِمۡرَانَ"], ["An-Nisaa", "The Women", "سُورَةُ النِّسَاءِ"], ["Al-Maaida", "The Table", "سُورَةُ المَائـِدَةِ"], ["Al-An'aam", "The Cattle", "سُورَةُ الأَنۡعَامِ"], ["Al-A'raaf", "The Heights", "سُورَةُ الأَعۡرَافِ"], ["Al-Anfaal", "The Spoils of War", "سُورَةُ الأَنفَالِ"], ["At-Tawba", "The Repentance", "سُورَةُ التَّوۡبَةِ"], ["Yunus", "Jonas", "سُورَةُ يُونُسَ"], ["Hud", "Hud", "سُورَةُ هُودٍ"], ["Yusuf", "Joseph", "سُورَةُ يُوسُفَ"], ["Ar-Ra'd", "The Thunder", "سُورَةُ الرَّعۡدِ"], ["Ibrahim", "Abraham", "سُورَةُ إِبۡرَاهِيمَ"], ["Al-Hijr", "The Rock", "سُورَةُ الحِجۡرِ"], ["An-Nahl", "The Bee", "سُورَةُ النَّحۡلِ"], ["Al-Israa", "The Night Journey", "سُورَةُ الإِسۡرَاءِ"], ["Al-Kahf", "The Cave", "سُورَةُ الكَهۡفِ"], ["Maryam", "Mary", "سُورَةُ مَرۡيَمَ"], ["Taa-Haa", "Taa-Haa", "سُورَةُ طه"], ["Al-Anbiyaa", "The Prophets", "سُورَةُ الأَنبِيَاءِ"], ["Al-Hajj", "The Pilgrimage", "سُورَةُ الحَجِّ"], ["Al-Muminoon", "The Believers", "سُورَةُ المُؤۡمِنُونَ"], ["An-Noor", "The Light", "سُورَةُ النُّورِ"], ["Al-Furqaan", "The Criterion", "سُورَةُ الفُرۡقَانِ"], ["Ash-Shu'araa", "The Poets", "سُورَةُ الشُّعَرَاءِ"], ["An-Naml", "The Ant", "سُورَةُ النَّمۡلِ"], ["Al-Qasas", "The Stories", "سُورَةُ القَصَصِ"], ["Al-Ankaboot", "The Spider", "سُورَةُ العَنكَبُوتِ"], ["Ar-Room", "The Romans", "سُورَةُ الرُّومِ"], ["Luqman", "Luqman", "سُورَةُ لُقۡمَانَ"], ["As-Sajda", "The Prostration", "سُورَةُ السَّجۡدَةِ"], ["Al-Ahzaab", "The Clans", "سُورَةُ الأَحۡزَابِ"], ["Saba", "Sheba", "سُورَةُ سَبَإٍ"], ["Faatir", "The Originator", "سُورَةُ فَاطِرٍ"], ["Yaseen", "Yaseen", "سُورَةُ يسٓ"], ["As-Saaffaat", "Those drawn up in Ranks", "سُورَةُ الصَّافَّاتِ"], ["Saad", "The letter Saad", "سُورَةُ صٓ"], ["Az-Zumar", "The Groups", "سُورَةُ الزُّمَرِ"], ["Ghafir", "The Forgiver", "سُورَةُ غَافِرٍ"], ["Fussilat", "Explained in detail", "سُورَةُ فُصِّلَتۡ"], ["Ash-Shura", "Consultation", "سُورَةُ الشُّورَىٰ"], ["Az-Zukhruf", "Ornaments of gold", "سُورَةُ الزُّخۡرُفِ"], ["Ad-Dukhaan", "The Smoke", "سُورَةُ الدُّخَانِ"], ["Al-Jaathiya", "Crouching", "سُورَةُ الجَاثِيَةِ"], ["Al-Ahqaf", "The Dunes", "سُورَةُ الأَحۡقَافِ"], ["Muhammad", "Muhammad", "سُورَةُ مُحَمَّدٍ"], ["Al-Fath", "The Victory", "سُورَةُ الفَتۡحِ"], ["Al-Hujuraat", "The Inner Apartments", "سُورَةُ الحُجُرَاتِ"], ["Qaaf", "The letter Qaaf", "سُورَةُ قٓ"], ["Adh-Dhaariyat", "The Winnowing Winds", "سُورَةُ الذَّارِيَاتِ"], ["At-Tur", "The Mount", "سُورَةُ الطُّورِ"], ["An-Najm", "The Star", "سُورَةُ النَّجۡمِ"], ["Al-Qamar", "The Moon", "سُورَةُ القَمَرِ"], ["Ar-Rahmaan", "The Beneficent", "سُورَةُ الرَّحۡمَٰن"], ["Al-Waaqia", "The Inevitable", "سُورَةُ الوَاقِعَةِ"], ["Al-Hadid", "The Iron", "سُورَةُ الحَدِيدِ"], ["Al-Mujaadila", "The Pleading Woman", "سُورَةُ المُجَادلَةِ"], ["Al-Hashr", "The Exile", "سُورَةُ الحَشۡرِ"], ["Al-Mumtahana", "She that is to be examined", "سُورَةُ المُمۡتَحنَةِ"], ["As-Saff", "The Ranks", "سُورَةُ الصَّفِّ"], ["Al-Jumu'a", "Friday", "سُورَةُ الجُمُعَةِ"], ["Al-Munaafiqoon", "The Hypocrites", "سُورَةُ المُنَافِقُونَ"], ["At-Taghaabun", "Mutual Disillusion", "سُورَةُ التَّغَابُنِ"], ["At-Talaaq", "Divorce", "سُورَةُ الطَّلَاقِ"], ["At-Tahrim", "The Prohibition", "سُورَةُ التَّحۡرِيمِ"], ["Al-Mulk", "The Sovereignty", "سُورَةُ المُلۡكِ"], ["Al-Qalam", "The Pen", "سُورَةُ القَلَمِ"], ["Al-Haaqqa", "The Reality", "سُورَةُ الحَاقَّةِ"], ["Al-Ma'aarij", "The Ascending Stairways", "سُورَةُ المَعَارِجِ"], ["Nooh", "Noah", "سُورَةُ نُوحٍ"], ["Al-Jinn", "The Jinn", "سُورَةُ الجِنِّ"], ["Al-Muzzammil", "The Enshrouded One", "سُورَةُ المُزَّمِّلِ"], ["Al-Muddaththir", "The Cloaked One", "سُورَةُ المُدَّثِّرِ"], ["Al-Qiyaama", "The Resurrection", "سُورَةُ القِيَامَةِ"], ["Al-Insaan", "Man", "سُورَةُ الإِنسَانِ"], ["Al-Mursalaat", "The Emissaries", "سُورَةُ المُرۡسَلَاتِ"], ["An-Naba", "The Announcement", "سُورَةُ النَّبَإِ"], ["An-Naazi'aat", "Those who drag forth", "سُورَةُ النَّازِعَاتِ"], ["Abasa", "He frowned", "سُورَةُ عَبَسَ"], ["At-Takwir", "The Overthrowing", "سُورَةُ التَّكۡوِيرِ"], ["Al-Infitaar", "The Cleaving", "سُورَةُ الانفِطَارِ"], ["Al-Mutaffifin", "Defrauding", "سُورَةُ المُطَفِّفِينَ"], ["Al-Inshiqaaq", "The Splitting Open", "سُورَةُ الانشِقَاقِ"], ["Al-Burooj", "The Constellations", "سُورَةُ البُرُوجِ"], ["At-Taariq", "The Morning Star", "سُورَةُ الطَّارِقِ"], ["Al-A'laa", "The Most High", "سُورَةُ الأَعۡلَىٰ"], ["Al-Ghaashiya", "The Overwhelming", "سُورَةُ الغَاشِيَةِ"], ["Al-Fajr", "The Dawn", "سُورَةُ الفَجۡرِ"], ["Al-Balad", "The City", "سُورَةُ البَلَدِ"], ["Ash-Shams", "The Sun", "سُورَةُ الشَّمۡسِ"], ["Al-Lail", "The Night", "سُورَةُ اللَّيۡلِ"], ["Ad-Dhuhaa", "The Morning Hours", "سُورَةُ الضُّحَىٰ"], ["Ash-Sharh", "The Consolation", "سُورَةُ الشَّرۡحِ"], ["At-Tin", "The Fig", "سُورَةُ التِّينِ"], ["Al-Alaq", "The Clot", "سُورَةُ العَلَقِ"], ["Al-Qadr", "The Power, Fate", "سُورَةُ القَدۡرِ"], ["Al-Bayyina", "The Evidence", "سُورَةُ البَيِّنَةِ"], ["Az-Zalzala", "The Earthquake", "سُورَةُ الزَّلۡزَلَةِ"], ["Al-Aadiyaat", "The Chargers", "سُورَةُ العَادِيَاتِ"], ["Al-Qaari'a", "The Calamity", "سُورَةُ القَارِعَةِ"], ["At-Takaathur", "Competition", "سُورَةُ التَّكَاثُرِ"], ["Al-Asr", "The Declining Day, Epoch", "سُورَةُ العَصۡرِ"], ["Al-Humaza", "The Traducer", "سُورَةُ الهُمَزَةِ"], ["Al-Fil", "The Elephant", "سُورَةُ الفِيلِ"], ["Quraish", "Quraysh", "سُورَةُ قُرَيۡشٍ"], ["Al-Maa'un", "Almsgiving", "سُورَةُ المَاعُونِ"], ["Al-Kawthar", "Abundance", "سُورَةُ الكَوۡثَرِ"], ["Al-Kaafiroon", "The Disbelievers", "سُورَةُ الكَافِرُونَ"], ["An-Nasr", "Divine Support", "سُورَةُ النَّصۡرِ"], ["Al-Masad", "The Palm Fibre", "سُورَةُ المَسَدِ"], ["Al-Ikhlaas", "Sincerity", "سُورَةُ الإِخۡلَاصِ"], ["Al-Falaq", "The Dawn", "سُورَةُ الفَلَقِ"], ["An-Naas", "Mankind", "سُورَةُ النَّاسِ"]];

const WORKS = {
  bible:{
    title:"The Bible", tradition:"Christianity", glyph:"Ω",
    blurb:"Old and New Testament, complete. The World English Bible shelf also carries the deuterocanonical books — Tobit, Maccabees, Sirach and friends.",
    meta:"66–81 books · 1,189–1,402 chapters",
    defaultBook:"GEN",
    versions:{
      kjv:{label:"King James Version",short:"KJV",files:["data/bible-kjv.txt"],lang:"English · 1611/1769",
        source:"King James (Authorized) Version, standardized text of 1769, protocanon only. Public domain (UK Crown-rights caveat for print in the United Kingdom). Text courtesy of eBible.org."},
      web:{label:"World English Bible",short:"WEB",files:["data/bible-web-1.txt","data/bible-web-2.txt"],lang:"English · modern",
        source:"World English Bible, including the deuterocanonical books. Public domain; “World English Bible” is a trademark of eBible.org. Text courtesy of eBible.org."},
      asv:{label:"American Standard Version",short:"ASV",files:["data/bible-asv.txt"],lang:"English · 1901",
        source:"American Standard Version (1901). Public domain. Text courtesy of eBible.org."},
      rv1909:{label:"Reina-Valera 1909",short:"RV1909",files:["data/bible-rv1909-1.txt","data/bible-rv1909-2.txt"],lang:"Español · 1909",
        source:"Reina-Valera 1909. Public domain. Text courtesy of eBible.org."}
    }
  },
  tanakh:{
    title:"Torah & Tanakh", tradition:"Judaism", glyph:"ת",
    blurb:"The five books of Torah first, then the Prophets and the Writings — the whole Tanakh in Hebrew and in the classic 1917 JPS English translation.",
    meta:"39 books · 929 chapters · Torah = first five",
    defaultBook:"GEN",
    versions:{
      jps1917:{label:"JPS 1917 English",short:"JPS 1917",files:["data/tanakh-jps1917.txt"],lang:"English · 1917",
        source:"JPS TaNaKH 1917, Jewish Publication Society. Public domain. Text courtesy of eBible.org. Chapter and verse numbering follows the English convention; the Hebrew numbering sometimes differs."},
      "hebrew-wlc":{label:"Hebrew — Westminster Leningrad Codex",short:"Hebrew",files:["data/tanakh-hebrew-wlc-1.txt","data/tanakh-hebrew-wlc-2.txt"],lang:"Biblical Hebrew",rtl:true,
        source:"Westminster Leningrad Codex Hebrew text. Public domain. Text courtesy of eBible.org. Chapter and verse numbering follows the Hebrew convention; the English numbering sometimes differs."}
    }
  },
  quran:{
    title:"The Qur'an", tradition:"Islam", glyph:"ق",
    blurb:"All 114 surahs in the Arabic Uthmani text and in Mohammed Marmaduke Pickthall's 1930 English translation.",
    meta:"114 surahs · 6,236 ayahs",
    defaultBook:"Q001",
    versions:{
      pickthall:{label:"Pickthall English",short:"Pickthall",files:["data/quran-pickthall.txt"],lang:"English · 1930",
        source:"English translation by Mohammed Marmaduke William Pickthall (1930), via the Tanzil Project and AlQuran Cloud, non-commercial use with credit."},
      arabic:{label:"Arabic — Uthmani",short:"Arabic",files:["data/quran-arabic-uthmani.txt"],lang:"Arabic",rtl:true,
        source:"Arabic Uthmani text from the Tanzil Project (tanzil.net), CC BY 3.0, copied verbatim via AlQuran Cloud. The Arabic text must not be changed; keep this attribution."},
      spanish:{label:"Español — García Bravo",short:"Español",files:["data/quran-spanish.txt"],lang:"Spanish · 1907",source:"El Corán, trad. Joaquín García Bravo (1907). Dominio público."}
    }
  },
  buddhist:{
    title:"Buddhist Shelf", tradition:"Buddhism", glyph:"☸",
    blurb:"The Dhammapada — 423 verses of the Buddha's teaching — and the Diamond Sutra, the Mahayana classic on emptiness and letting go.",
    meta:"2 texts · 423 Dhammapada verses · 32 Diamond Sutra chapters",
    defaultBook:"DHP",
    versions:{
      dhammapada:{label:"Dhammapada — Müller",short:"Dhammapada",files:["data/buddhist-dhammapada-muller.txt"],lang:"English · 1881",
        source:"Dhammapada, translated from Pali by F. Max Müller (Sacred Books of the East vol. X, 1881). Public domain, via Project Gutenberg eBook #2017. Verse numbering is the traditional continuous 1–423; verse pairs Müller printed together appear under both numbers."},
      spanish:{label:"Dhammapada — Español (nuestro)",short:"Dhammapada ES",files:["data/buddhist-dhammapada-spanish.txt"],lang:"Spanish",source:"Traducción del Estante Sagrado desde el inglés de Müller (1881), asistida por IA."},
      diamond:{label:"Diamond Sutra — Gemmell",short:"Diamond Sutra",files:["data/buddhist-diamond-sutra-gemmell.txt"],lang:"English · 1912",
        source:"The Diamond Sutra (Chin-Kang-Ching), translated from the Chinese of Kumarajiva by William Gemmell (1912). Public domain in the USA, via Project Gutenberg eBook #64623. Translator footnotes omitted; paragraphs are numbered as verses. Chapters 3 and 4 are labelled together in the source."},
      diamondSpanish:{label:"Sutra del Diamante — Español (nuestro)",short:"Diamante ES",files:["data/buddhist-diamond-sutra-spanish.txt"],lang:"Spanish",source:"Traducción del Estante Sagrado desde el inglés de Gemmell (1912), asistida por IA."}
    }
  },
  rasta:{
    title:"Rastafari Shelf", tradition:"Rastafari", glyph:"✡",
    blurb:"The Kebra Nagast — Ethiopia's Glory of Kings, Solomon, the Queen of Sheba, and the Ark's journey to Aksum — and the Holy Piby, the Black Man's Bible that helped spark the movement.",
    meta:"2 texts · 117 Kebra Nagast chapters · Holy Piby complete · Español",
    defaultBook:"KEBRA",
    versions:{
      kebra:{label:"Kebra Nagast — Budge",short:"Kebra Nagast",files:["data/rasta-kebra-nagast.txt"],lang:"English · 1922",
        source:"Kebra Nagast (The Glory of Kings), translated from the Ethiopic by E. A. Wallis Budge (1922). Public domain in the USA. Text from Internet Archive OCR of the 1922 edition; spacing and hyphenation cleaned, wording unedited. Paragraphs are numbered as verses and each chapter heading is verse 1."},
      kebraSpanish:{label:"Kebra Nagast — Español (nuestro)",short:"Kebra ES",lang:"Spanish",files:["data/rasta-kebra-nagast-spanish-1.txt","data/rasta-kebra-nagast-spanish-2.txt"],source:"Traducción del Estante Sagrado desde el inglés de Budge (1922), asistida por IA."},
      piby:{label:"Holy Piby — Rogers",short:"Holy Piby",files:["data/rasta-holy-piby.txt"],lang:"English · 1924",
        source:"The Holy Piby by Robert Athlyi Rogers (Newark, January 1924). Public domain in the USA, via Project Gutenberg eBook #61962. Original spelling and verse numbering preserved, including the source's two chapters numbered 14 (shown here in sequence)."},
      pibySpanish:{label:"Holy Piby — Español (nuestro)",short:"Piby ES",lang:"Spanish",files:["data/rasta-holy-piby-spanish.txt"],source:"Traducción del Estante Sagrado desde el inglés de Rogers (1924), asistida por IA."}
    }
  },
  hindu:{
    title:"Hindu Shelf", tradition:"Hinduism", glyph:"🕉",
    blurb:"The Bhagavad Gita — Krishna's counsel to Arjuna on the battlefield — and three of the great Upanishads: Isa, Katha, and Kena.",
    meta:"Gita 18 chapters · 3 Upanishads · English + Español",
    defaultBook:"GITA",
    versions:{
      gita:{label:"Bhagavad Gita — Arnold",short:"Bhagavad Gita",files:["data/hindu-bhagavad-gita-arnold.txt"],lang:"English verse · 1885",
        source:"Bhagavad Gita (The Song Celestial), verse translation by Sir Edwin Arnold (1885). Public domain in the USA, via Project Gutenberg eBook #2388. Stanzas are numbered as verses."},
      upanishads:{label:"Upanishads — Paramananda",short:"Upanishads",files:["data/hindu-upanishads-paramananda.txt"],lang:"English · 1919",
        source:"Isa, Katha, and Kena Upanishads, translated by Swami Paramananda (1919). Public domain in the USA, via Project Gutenberg eBook #3283. Translation verses only; the translator's commentary and introductions are omitted."},
      upanishadsSpanish:{label:"Upanishads — Español (nuestro)",short:"Upanishads ES",lang:"Spanish",files:["data/hindu-upanishads-spanish.txt"],source:"Traducción del Estante Sagrado desde el inglés de Paramananda, asistida por IA."},
      spanish:{label:"Bhagavad Gita — Español",short:"Gita ES",files:["data/hindu-spanish.txt"],lang:"Spanish · 1910",source:"Bhagavad Gita, trad. José Roviralta Borrell (1910). Dominio público."}
    }
  },
  taoist:{
    title:"Taoist Shelf", tradition:"Taoism", glyph:"☯",
    blurb:"The Tao Te Ching — 81 short chapters on the Way — and Chuang Tzu, the wild, funny, profound stories of the other great Taoist sage.",
    meta:"Tao Te Ching 81 chapters · Chuang Tzu 33 chapters · English + Español",
    defaultBook:"TAO",
    versions:{
      tao:{label:"Tao Te Ching — Legge",short:"Tao Te Ching",files:["data/taoist-tao-te-ching-legge.txt"],lang:"English · 1891",
        source:"Tao Te Ching (The Tao Teh King), translated by James Legge (Sacred Books of the East vol. XXXIX, 1891). Public domain in the USA, via Project Gutenberg eBook #216."},
      spanish:{label:"Tao Te Ching — Español",short:"Tao ES",files:["data/taoist-spanish.txt"],lang:"Spanish · 1916",source:"Tao Te Ching, trad. Edmundo Montagne (1916). Dominio público en EE. UU."},
      chuang:{label:"Chuang Tzu — Giles",short:"Chuang Tzu",files:["data/taoist-chuang-tzu-giles.txt"],lang:"English · 1889",
        source:"Chuang Tzu (Zhuangzi), translated by Herbert A. Giles (1889). Public domain in the USA, via Project Gutenberg eBook #59709. Rebuilt Dec 22, 2026: translator arguments, footnotes, and index omitted; paragraphs broken by footnotes rejoined and numbered as verses."},
      chuangSpanish:{label:"Chuang Tzu — Español (nuestro)",short:"Chuang Tzu ES",lang:"Spanish",files:["data/taoist-chuang-tzu-spanish-1.txt","data/taoist-chuang-tzu-spanish-2.txt"],source:"Traducción del Estante Sagrado desde el inglés de Herbert A. Giles, asistida por IA. Nombres en la romanización Wade-Giles de Giles; TAO se conserva como en el inglés."}
    }
  },
  mishnah:{
    title:"The Mishnah", tradition:"Judaism", glyph:"מ",
    blurb:"All 63 tractates of the Mishnah — the first great code of Jewish oral law, compiled around 200 CE — in English with commentary and in the Hebrew original.",
    meta:"63 tractates · 525 chapters · English + Hebrew",
    defaultBook:"BERAKHOT",
    versions:{
      english:{label:"English — Steinsaltz / Kulp",short:"English",files:["data/mishnah-english-1.txt","data/mishnah-english-2.txt"],lang:"English",
        source:"English Mishnah via Sefaria (sefaria.org): the William Davidson Edition with commentary by Rabbi Adin Even-Israel Steinsaltz (CC BY-NC) for 38 tractates, and Mishnah Yomit by Dr. Joshua Kulp (CC BY) for the other 25. Non-commercial use with attribution."},
      hebrew:{label:"Hebrew — Romm Vilna 1913",short:"Hebrew",files:["data/mishnah-hebrew.txt"],lang:"Hebrew",rtl:true,
        source:"Hebrew Mishnah, ed. Romm, Vilna 1913. Public domain, via Sefaria (sefaria.org)."}
    }
  },
  talmud:{
    title:"The Talmud", tradition:"Judaism", glyph:"📜",
    blurb:"The Babylonian Talmud complete — 37 tractates, 2,684 pages of law, argument, stories, and debate built around the Mishnah. English with Steinsaltz commentary, and the Hebrew/Aramaic original. Tractates load one at a time.",
    meta:"37 tractates · 2,684 dapim · English + Hebrew/Aramaic",
    defaultBook:"BERAKHOT",
    versions:{
      english:{label:"English — Steinsaltz",short:"English",lang:"English",bookOrder:["BERAKHOT", "SHABBAT", "ERUVIN", "PESACHIM", "YOMA", "SUKKAH", "BEITZAH", "ROSH_HASHANAH", "TAANIT", "MEGILLAH", "MOED_KATAN", "CHAGIGAH", "YEVAMOT", "KETUBOT", "NEDARIM", "NAZIR", "SOTAH", "GITTIN", "KIDDUSHIN", "BAVA_KAMMA", "BAVA_METZIA", "BAVA_BATRA", "SANHEDRIN", "MAKKOT", "SHEVUOT", "AVODAH_ZARAH", "HORAYOT", "ZEVACHIM", "MENACHOT", "CHULLIN", "BEKHOROT", "ARAKHIN", "TEMURAH", "KERITOT", "MEILAH", "TAMID", "NIDDAH"],
        bookFiles:{BERAKHOT:"data/talmud-en-berakhot.b64.txt", SHABBAT:"data/talmud-en-shabbat.b64.txt", ERUVIN:"data/talmud-en-eruvin.b64.txt", PESACHIM:"data/talmud-en-pesachim.b64.txt", YOMA:"data/talmud-en-yoma.b64.txt", SUKKAH:"data/talmud-en-sukkah.b64.txt", BEITZAH:"data/talmud-en-beitzah.b64.txt", ROSH_HASHANAH:"data/talmud-en-rosh-hashanah.b64.txt", TAANIT:"data/talmud-en-taanit.b64.txt", MEGILLAH:"data/talmud-en-megillah.b64.txt", MOED_KATAN:"data/talmud-en-moed-katan.b64.txt", CHAGIGAH:"data/talmud-en-chagigah.b64.txt", YEVAMOT:"data/talmud-en-yevamot.b64.txt", KETUBOT:"data/talmud-en-ketubot.b64.txt", NEDARIM:"data/talmud-en-nedarim.b64.txt", NAZIR:"data/talmud-en-nazir.b64.txt", SOTAH:"data/talmud-en-sotah.b64.txt", GITTIN:"data/talmud-en-gittin.b64.txt", KIDDUSHIN:"data/talmud-en-kiddushin.b64.txt", BAVA_KAMMA:"data/talmud-en-bava-kamma.b64.txt", BAVA_METZIA:"data/talmud-en-bava-metzia.b64.txt", BAVA_BATRA:"data/talmud-en-bava-batra.b64.txt", SANHEDRIN:"data/talmud-en-sanhedrin.b64.txt", MAKKOT:"data/talmud-en-makkot.b64.txt", SHEVUOT:"data/talmud-en-shevuot.b64.txt", AVODAH_ZARAH:"data/talmud-en-avodah-zarah.b64.txt", HORAYOT:"data/talmud-en-horayot.b64.txt", ZEVACHIM:"data/talmud-en-zevachim.b64.txt", MENACHOT:"data/talmud-en-menachot.b64.txt", CHULLIN:"data/talmud-en-chullin.b64.txt", BEKHOROT:"data/talmud-en-bekhorot.b64.txt", ARAKHIN:"data/talmud-en-arakhin.b64.txt", TEMURAH:"data/talmud-en-temurah.b64.txt", KERITOT:"data/talmud-en-keritot.b64.txt", MEILAH:"data/talmud-en-meilah.b64.txt", TAMID:"data/talmud-en-tamid.b64.txt", NIDDAH:"data/talmud-en-niddah.b64.txt"},
        source:"Babylonian Talmud, William Davidson Edition, English with commentary by Rabbi Adin Even-Israel Steinsaltz, CC BY-NC, via Sefaria (sefaria.org). Chapters are dapim (pages); [2a]/[2b] mark the two sides. Non-commercial use with attribution."},
      hebrew:{label:"Hebrew/Aramaic — Davidson",short:"Hebrew",lang:"Hebrew / Aramaic",rtl:true,bookOrder:["BERAKHOT", "SHABBAT", "ERUVIN", "PESACHIM", "YOMA", "SUKKAH", "BEITZAH", "ROSH_HASHANAH", "TAANIT", "MEGILLAH", "MOED_KATAN", "CHAGIGAH", "YEVAMOT", "KETUBOT", "NEDARIM", "NAZIR", "SOTAH", "GITTIN", "KIDDUSHIN", "BAVA_KAMMA", "BAVA_METZIA", "BAVA_BATRA", "SANHEDRIN", "MAKKOT", "SHEVUOT", "AVODAH_ZARAH", "HORAYOT", "ZEVACHIM", "MENACHOT", "CHULLIN", "BEKHOROT", "ARAKHIN", "TEMURAH", "KERITOT", "MEILAH", "TAMID", "NIDDAH"],
        bookFiles:{BERAKHOT:"data/talmud-he-berakhot.b64.txt", SHABBAT:"data/talmud-he-shabbat.b64.txt", ERUVIN:"data/talmud-he-eruvin.b64.txt", PESACHIM:"data/talmud-he-pesachim.b64.txt", YOMA:"data/talmud-he-yoma.b64.txt", SUKKAH:"data/talmud-he-sukkah.b64.txt", BEITZAH:"data/talmud-he-beitzah.b64.txt", ROSH_HASHANAH:"data/talmud-he-rosh-hashanah.b64.txt", TAANIT:"data/talmud-he-taanit.b64.txt", MEGILLAH:"data/talmud-he-megillah.b64.txt", MOED_KATAN:"data/talmud-he-moed-katan.b64.txt", CHAGIGAH:"data/talmud-he-chagigah.b64.txt", YEVAMOT:"data/talmud-he-yevamot.b64.txt", KETUBOT:"data/talmud-he-ketubot.b64.txt", NEDARIM:"data/talmud-he-nedarim.b64.txt", NAZIR:"data/talmud-he-nazir.b64.txt", SOTAH:"data/talmud-he-sotah.b64.txt", GITTIN:"data/talmud-he-gittin.b64.txt", KIDDUSHIN:"data/talmud-he-kiddushin.b64.txt", BAVA_KAMMA:"data/talmud-he-bava-kamma.b64.txt", BAVA_METZIA:"data/talmud-he-bava-metzia.b64.txt", BAVA_BATRA:"data/talmud-he-bava-batra.b64.txt", SANHEDRIN:"data/talmud-he-sanhedrin.b64.txt", MAKKOT:"data/talmud-he-makkot.b64.txt", SHEVUOT:"data/talmud-he-shevuot.b64.txt", AVODAH_ZARAH:"data/talmud-he-avodah-zarah.b64.txt", HORAYOT:"data/talmud-he-horayot.b64.txt", ZEVACHIM:"data/talmud-he-zevachim.b64.txt", MENACHOT:"data/talmud-he-menachot.b64.txt", CHULLIN:"data/talmud-he-chullin.b64.txt", BEKHOROT:"data/talmud-he-bekhorot.b64.txt", ARAKHIN:"data/talmud-he-arakhin.b64.txt", TEMURAH:"data/talmud-he-temurah.b64.txt", KERITOT:"data/talmud-he-keritot.b64.txt", MEILAH:"data/talmud-he-meilah.b64.txt", TAMID:"data/talmud-he-tamid.b64.txt", NIDDAH:"data/talmud-he-niddah.b64.txt"},
        source:"Babylonian Talmud, Hebrew/Aramaic original, William Davidson Edition, CC BY-NC, via Sefaria (sefaria.org). Chapters are dapim (pages); [2a]/[2b] mark the two sides."}
    }
  },
  siddur:{
    title:"Siddur", tradition:"Judaism", glyph:"🕯",
    blurb:"The complete prayer book, Nusach Sefard — Erev Shabbat Mincha through Kabbalat Shabbat, Shabbat morning and Mincha, Motzaei Shabbat Maariv and Havdalah, weekday Shacharit/Mincha/Maariv, festivals with Hallel and Yom Tov Musaf, and blessings including Birkat Hamazon — in Hebrew and English.",
    meta:"Shabbat + weekday + festivals + blessings · Hebrew + English",
    defaultBook:"SHABBAT_EVE",
    versions:{
      english:{label:"English — Metsudah (Davis)",short:"English",lang:"English",
        bookOrder:["EREV_SHABBAT","SHABBAT_EVE","SHABBAT","SHABBAT_MINCHA","MOTZAEI_SHABBAT","WEEKDAY","FESTIVALS","BLESSINGS"],
        files:["data/siddur-erev-shabbat-english.txt","data/siddur-shabbat-eve-english.txt","data/siddur-shabbat-english.txt","data/siddur-shabbat-mincha-english.txt","data/siddur-motzaei-shabbat-english.txt","data/siddur-weekday-english.txt","data/siddur-festivals-english.txt","data/siddur-blessings-english.txt"],
        source:"Nusach Sefard throughout. English: The Metsudah Siddur, translation by Avrohom Davis (Metsudah Publications, 1981), CC BY, via Sefaria (sefaria.org). Shabbat, festivals and blessings from the linear Shabbat siddur; weekday from Siddur Sefard. Segments merged into sentence rows; commentary and footnotes stripped, short stage directions kept in brackets. Books are service groups, chapters are service sections."},
      hebrew:{label:"Hebrew — Metsudah",short:"Hebrew",lang:"Hebrew",rtl:true,
        bookOrder:["EREV_SHABBAT","SHABBAT_EVE","SHABBAT","SHABBAT_MINCHA","MOTZAEI_SHABBAT","WEEKDAY","FESTIVALS","BLESSINGS"],
        files:["data/siddur-erev-shabbat-hebrew.txt","data/siddur-shabbat-eve-hebrew.txt","data/siddur-shabbat-hebrew.txt","data/siddur-shabbat-mincha-hebrew.txt","data/siddur-motzaei-shabbat-hebrew.txt","data/siddur-weekday-hebrew.txt","data/siddur-festivals-hebrew.txt","data/siddur-blessings-hebrew.txt"],
        source:"Nusach Sefard throughout. Hebrew: The Metsudah Siddur (Metsudah Publications, 1981), CC BY, via Sefaria (sefaria.org). Shabbat, festivals and blessings from the linear Shabbat siddur; weekday from Siddur Sefard. Segments merged into sentence rows aligned with the English; stage directions in brackets. Books are service groups, chapters are service sections."}
    }
  },
  yerushalmi:{
    title:"Jerusalem Talmud", tradition:"Judaism", glyph:"🏛",
    blurb:"The Yerushalmi — the earlier, smaller Talmud from the Land of Israel, finished around 400 CE. Same Mishnah, different rabbis, and it covers the farming tractates the Babylonian skips. Tractates load one at a time.",
    meta:"39 tractates · English + Hebrew",
    defaultBook:"BERAKHOT",
    versions:{
      english:{label:"English — Guggenheimer",short:"English",lang:"English",bookOrder:["BERAKHOT", "PEAH", "DEMAI", "KILAYIM", "SHEVIIT", "TERUMOT", "MAASROT", "MAASER_SHENI", "CHALLAH", "ORLAH", "BIKKURIM", "SHABBAT", "ERUVIN", "PESACHIM", "SHEKALIM", "YOMA", "SUKKAH", "BEITZAH", "ROSH_HASHANAH", "TAANIT", "MEGILLAH", "MOED_KATAN", "CHAGIGAH", "YEVAMOT", "KETUBOT", "NEDARIM", "NAZIR", "SOTAH", "GITTIN", "KIDDUSHIN", "BAVA_KAMMA", "BAVA_METZIA", "BAVA_BATRA", "SANHEDRIN", "MAKKOT", "SHEVUOT", "AVODAH_ZARAH", "HORAYOT", "NIDDAH"],
        bookFiles:{BERAKHOT:"data/yerushalmi-en-berakhot.b64.txt", PEAH:"data/yerushalmi-en-peah.b64.txt", DEMAI:"data/yerushalmi-en-demai.b64.txt", KILAYIM:"data/yerushalmi-en-kilayim.b64.txt", SHEVIIT:"data/yerushalmi-en-sheviit.b64.txt", TERUMOT:"data/yerushalmi-en-terumot.b64.txt", MAASROT:"data/yerushalmi-en-maasrot.b64.txt", MAASER_SHENI:"data/yerushalmi-en-maaser-sheni.b64.txt", CHALLAH:"data/yerushalmi-en-challah.b64.txt", ORLAH:"data/yerushalmi-en-orlah.b64.txt", BIKKURIM:"data/yerushalmi-en-bikkurim.b64.txt", SHABBAT:"data/yerushalmi-en-shabbat.b64.txt", ERUVIN:"data/yerushalmi-en-eruvin.b64.txt", PESACHIM:"data/yerushalmi-en-pesachim.b64.txt", SHEKALIM:"data/yerushalmi-en-shekalim.b64.txt", YOMA:"data/yerushalmi-en-yoma.b64.txt", SUKKAH:"data/yerushalmi-en-sukkah.b64.txt", BEITZAH:"data/yerushalmi-en-beitzah.b64.txt", ROSH_HASHANAH:"data/yerushalmi-en-rosh-hashanah.b64.txt", TAANIT:"data/yerushalmi-en-taanit.b64.txt", MEGILLAH:"data/yerushalmi-en-megillah.b64.txt", MOED_KATAN:"data/yerushalmi-en-moed-katan.b64.txt", CHAGIGAH:"data/yerushalmi-en-chagigah.b64.txt", YEVAMOT:"data/yerushalmi-en-yevamot.b64.txt", KETUBOT:"data/yerushalmi-en-ketubot.b64.txt", NEDARIM:"data/yerushalmi-en-nedarim.b64.txt", NAZIR:"data/yerushalmi-en-nazir.b64.txt", SOTAH:"data/yerushalmi-en-sotah.b64.txt", GITTIN:"data/yerushalmi-en-gittin.b64.txt", KIDDUSHIN:"data/yerushalmi-en-kiddushin.b64.txt", BAVA_KAMMA:"data/yerushalmi-en-bava-kamma.b64.txt", BAVA_METZIA:"data/yerushalmi-en-bava-metzia.b64.txt", BAVA_BATRA:"data/yerushalmi-en-bava-batra.b64.txt", SANHEDRIN:"data/yerushalmi-en-sanhedrin.b64.txt", MAKKOT:"data/yerushalmi-en-makkot.b64.txt", SHEVUOT:"data/yerushalmi-en-shevuot.b64.txt", AVODAH_ZARAH:"data/yerushalmi-en-avodah-zarah.b64.txt", HORAYOT:"data/yerushalmi-en-horayot.b64.txt", NIDDAH:"data/yerushalmi-en-niddah.b64.txt"},
        source:"Jerusalem Talmud, translation and commentary by Heinrich W. Guggenheimer (De Gruyter, 1999–2015), CC BY, via Sefaria (sefaria.org). Chapters are perakim; translator footnotes stripped."},
      hebrew:{label:"Hebrew — Guggenheimer",short:"Hebrew",lang:"Hebrew / Aramaic",rtl:true,bookOrder:["BERAKHOT", "PEAH", "DEMAI", "KILAYIM", "SHEVIIT", "TERUMOT", "MAASROT", "MAASER_SHENI", "CHALLAH", "ORLAH", "BIKKURIM", "SHABBAT", "ERUVIN", "PESACHIM", "SHEKALIM", "YOMA", "SUKKAH", "BEITZAH", "ROSH_HASHANAH", "TAANIT", "MEGILLAH", "MOED_KATAN", "CHAGIGAH", "YEVAMOT", "KETUBOT", "NEDARIM", "NAZIR", "SOTAH", "GITTIN", "KIDDUSHIN", "BAVA_KAMMA", "BAVA_METZIA", "BAVA_BATRA", "SANHEDRIN", "MAKKOT", "SHEVUOT", "AVODAH_ZARAH", "HORAYOT", "NIDDAH"],
        bookFiles:{BERAKHOT:"data/yerushalmi-he-berakhot.b64.txt", PEAH:"data/yerushalmi-he-peah.b64.txt", DEMAI:"data/yerushalmi-he-demai.b64.txt", KILAYIM:"data/yerushalmi-he-kilayim.b64.txt", SHEVIIT:"data/yerushalmi-he-sheviit.b64.txt", TERUMOT:"data/yerushalmi-he-terumot.b64.txt", MAASROT:"data/yerushalmi-he-maasrot.b64.txt", MAASER_SHENI:"data/yerushalmi-he-maaser-sheni.b64.txt", CHALLAH:"data/yerushalmi-he-challah.b64.txt", ORLAH:"data/yerushalmi-he-orlah.b64.txt", BIKKURIM:"data/yerushalmi-he-bikkurim.b64.txt", SHABBAT:"data/yerushalmi-he-shabbat.b64.txt", ERUVIN:"data/yerushalmi-he-eruvin.b64.txt", PESACHIM:"data/yerushalmi-he-pesachim.b64.txt", SHEKALIM:"data/yerushalmi-he-shekalim.b64.txt", YOMA:"data/yerushalmi-he-yoma.b64.txt", SUKKAH:"data/yerushalmi-he-sukkah.b64.txt", BEITZAH:"data/yerushalmi-he-beitzah.b64.txt", ROSH_HASHANAH:"data/yerushalmi-he-rosh-hashanah.b64.txt", TAANIT:"data/yerushalmi-he-taanit.b64.txt", MEGILLAH:"data/yerushalmi-he-megillah.b64.txt", MOED_KATAN:"data/yerushalmi-he-moed-katan.b64.txt", CHAGIGAH:"data/yerushalmi-he-chagigah.b64.txt", YEVAMOT:"data/yerushalmi-he-yevamot.b64.txt", KETUBOT:"data/yerushalmi-he-ketubot.b64.txt", NEDARIM:"data/yerushalmi-he-nedarim.b64.txt", NAZIR:"data/yerushalmi-he-nazir.b64.txt", SOTAH:"data/yerushalmi-he-sotah.b64.txt", GITTIN:"data/yerushalmi-he-gittin.b64.txt", KIDDUSHIN:"data/yerushalmi-he-kiddushin.b64.txt", BAVA_KAMMA:"data/yerushalmi-he-bava-kamma.b64.txt", BAVA_METZIA:"data/yerushalmi-he-bava-metzia.b64.txt", BAVA_BATRA:"data/yerushalmi-he-bava-batra.b64.txt", SANHEDRIN:"data/yerushalmi-he-sanhedrin.b64.txt", MAKKOT:"data/yerushalmi-he-makkot.b64.txt", SHEVUOT:"data/yerushalmi-he-shevuot.b64.txt", AVODAH_ZARAH:"data/yerushalmi-he-avodah-zarah.b64.txt", HORAYOT:"data/yerushalmi-he-horayot.b64.txt", NIDDAH:"data/yerushalmi-he-niddah.b64.txt"},
        source:"Jerusalem Talmud, Hebrew edition by Heinrich W. Guggenheimer (De Gruyter, 1999–2015), CC BY, via Sefaria (sefaria.org). Chapters are perakim."}
    }
  },
  lds:{
    title:"Book of Mormon", tradition:"Latter-day Saints", glyph:"🕍",
    blurb:"Another testament of Jesus Christ, published by Joseph Smith in 1830 — the record of ancient peoples in the Americas, complete with all fifteen books.",
    meta:"15 books · 239 chapters · English",
    defaultBook:"1NEPHI",
    versions:{
      bom:{label:"Book of Mormon (1830)",short:"Book of Mormon",lang:"English",
        files:["data/lds-book-of-mormon.txt"],
        source:"The Book of Mormon (1830), Project Gutenberg eBook #17, public domain in the USA."},
      spanish:{label:"El Libro de Mormón (1886)",short:"Español",lang:"Spanish",files:["data/lds-spanish.txt"],source:"Primera edición completa en español (1886). Dominio público."}
    }
  },
  bahai:{
    title:"Bahá'í Shelf", tradition:"Bahá'í Faith", glyph:"✶",
    blurb:"Bahá'u'lláh's book of laws, the Kitáb-i-Aqdas, and The Hidden Words — 153 short counsels from the Arabic and Persian.",
    meta:"Kitáb-i-Aqdas · Hidden Words · English + Español",
    defaultBook:"AQDAS",
    versions:{
      aqdas:{label:"Kitáb-i-Aqdas",short:"Aqdas",lang:"English",
        files:["data/bahai-kitab-i-aqdas.txt"],
        source:"The Kitáb-i-Aqdas, authorized English translation. Copyright © Bahá'í International Community; reproduced under its blanket non-commercial permission with this notice attached, text unmodified. Via Project Gutenberg #16523."},
      aqdasSpanish:{label:"Kitáb-i-Aqdas — Español (nuestro)",short:"Aqdas ES",lang:"Spanish",files:["data/bahai-kitab-i-aqdas-spanish.txt"],source:"Traducción del Estante Sagrado desde la traducción autorizada al inglés, asistida por IA. Sin fines comerciales."},
      hidden:{label:"The Hidden Words",short:"Hidden Words",lang:"English",
        files:["data/bahai-hidden-words.txt"],
        source:"The Hidden Words of Bahá'u'lláh, translated by Shoghi Effendi. Copyright © Bahá'í International Community; reproduced under its blanket non-commercial permission with this notice attached, text unmodified. Via Project Gutenberg #16941. Chapter 1 from the Arabic, chapter 2 from the Persian."},
      hiddenSpanish:{label:"Las Palabras Ocultas — Español (nuestro)",short:"Palabras ES",lang:"Spanish",files:["data/bahai-hidden-words-spanish.txt"],source:"Traducción del Estante Sagrado desde el inglés de Shoghi Effendi, asistida por IA. Sin fines comerciales."}
    }
  },
  sikh:{
    title:"Sikh Shelf", tradition:"Sikhism", glyph:"☬",
    blurb:"The daily prayers — Japji, Rahiras, Sohila — plus Macauliffe's complete six-volume Sikh Religion: the Gurus, their writings, and the Granth.",
    meta:"Daily prayers + 6 volumes · English + Español",
    defaultBook:"JAPJI",
    versions:{
      macauliffe:{label:"English — Macauliffe (1909)",short:"Macauliffe",lang:"English",
        files:["data/sikh-daily-prayers-macauliffe.txt"],
        source:"Japji, Rahiras and Sohila from the Guru Granth Sahib, translated by Max Arthur Macauliffe, The Sikh Religion vol. 1 (Oxford, 1909), public domain, via Wikisource. Translator footnotes omitted."},
      spanish:{label:"Oraciones diarias — Español (nuestro)",short:"ES",lang:"Spanish",files:["data/sikh-daily-prayers-spanish.txt"],source:"Traducción del Estante Sagrado desde el inglés de Macauliffe (1909), asistida por IA."},
      complete:{label:"The Sikh Religion — all 6 volumes",short:"6 volumes",lang:"English",
        files:["data/sikh-macauliffe-vol1.txt","data/sikh-macauliffe-vol2.txt","data/sikh-macauliffe-vol3.txt","data/sikh-macauliffe-vol4.txt","data/sikh-macauliffe-vol5.txt","data/sikh-macauliffe-vol6.txt"],
        source:"The Sikh Religion: Its Gurus, Sacred Writings and Authors, by Max Arthur Macauliffe (1909), all six volumes, public domain. OCR via Internet Archive."}
    }
  },
  confucian:{
    title:"The Analects", tradition:"Confucianism", glyph:"🏮",
    blurb:"The sayings of Confucius and his disciples, compiled over centuries — how to learn, lead, and be a person of complete virtue.",
    meta:"20 books · English + Español",
    defaultBook:"ANALECTS",
    versions:{
      legge:{label:"English — Legge",short:"Legge",lang:"English",
        files:["data/confucian-analects-legge.txt"],
        source:"The Analects of Confucius, translated by James Legge (Chinese Classics vol. 1), Project Gutenberg eBook #3330, public domain in the USA. Chapter = book, verse = chapter."},
      spanish:{label:"Analectas — Español (nuestro)",short:"Analectas ES",lang:"Spanish",
        files:["data/confucian-analects-spanish.txt"],
        source:"Traducción del Estante Sagrado desde el inglés de Legge, asistida por IA."}
    }
  },
  enoch:{
    title:"Book of Enoch", tradition:"Ancient", glyph:"👁",
    blurb:"1 Enoch — the Watchers, the journeys through heaven, and the judgment to come. Quoted in Jude, kept whole only in Ethiopia, older than the New Testament.",
    meta:"108 chapters · English + Español",
    defaultBook:"ENOCH",
    versions:{
      charles:{label:"English — Charles (1917)",short:"Charles",lang:"English",
        files:["data/ancient-1-enoch-charles.txt"],
        source:"The Book of Enoch (1 Enoch), translated by R. H. Charles (1917), Project Gutenberg eBook #77935, public domain in the USA."},
      spanish:{label:"1 Enoc — Español (nuestro)",short:"Enoc ES",lang:"Spanish",files:["data/ancient-1-enoch-spanish.txt"],source:"Traducción del Estante Sagrado desde el inglés de R. H. Charles (1917), asistida por IA."}
    }
  },
  norse:{
    title:"Poetic Edda", tradition:"Norse", glyph:"⚡",
    blurb:"The Old Norse poems of gods and heroes — Odin's wisdom, Thor's hammer, Loki's wrangling, and Ragnarok, the fate of the gods.",
    meta:"Poems of gods & heroes · English",
    defaultBook:"EDDA",
    versions:{
      bellows:{label:"English — Bellows (1923)",short:"Bellows",lang:"English",
        files:["data/norse-poetic-edda-bellows.txt"],
        source:"The Poetic Edda, translated by Henry Adams Bellows (1923), Project Gutenberg eBook #73533, public domain in the USA. Chapter = poem, verse = stanza; introductions and notes omitted."},
      spanish:{label:"Español — Los Eddas (1856)",short:"Español",files:["data/norse-poetic-edda-spanish.txt"],lang:"Spanish",source:"Los Eddas, trad. Ángel de los Ríos (1856). Dominio público."}
    }
  },
  egyptian:{
    title:"Egyptian Book of the Dead", tradition:"Egyptian", glyph:"𓂀",
    blurb:"The spells for coming forth by day — hymns, passwords, and the weighing of the heart before Osiris, buried with the dead for three thousand years.",
    meta:"150 chapters · English + Español",
    defaultBook:"DEAD",
    versions:{
      renouf:{label:"English — Renouf & Naville",short:"Renouf",lang:"English",
        files:["data/egyptian-book-of-the-dead-renouf.txt"],
        source:"The Egyptian Book of the Dead, translated by P. Le Page Renouf, completed by E. Naville (1904), Project Gutenberg eBook #69566, public domain in the USA."},
      spanish:{label:"Libro de los muertos — Español (nuestro)",short:"Muertos ES",lang:"Spanish",files:["data/egyptian-book-of-the-dead-spanish.txt"],source:"Traducción del Estante Sagrado desde el inglés de Renouf y Naville (1904), asistida por IA."}
    }
  },
  mesopotamian:{
    title:"Epic of Gilgamesh", tradition:"Mesopotamian", glyph:"🏺",
    blurb:"The oldest epic on Earth — Gilgamesh and Enkidu, the cedar forest, and the search for life that does not end, in its Old Babylonian version.",
    meta:"Pennsylvania & Yale tablets · English + Español",
    defaultBook:"GILGAMESH",
    versions:{
      jastrow:{label:"English — Jastrow & Clay",short:"Jastrow",lang:"English",
        files:["data/mesopotamian-gilgamesh-jastrow.txt"],
        source:"An Old Babylonian Version of the Gilgamesh Epic, translated by Morris Jastrow Jr. and Albert T. Clay, Project Gutenberg eBook #11000, public domain in the USA. Translator footnotes omitted."},
      spanish:{label:"Gilgamesh — Español (nuestro)",short:"ES",lang:"Spanish",files:["data/mesopotamian-gilgamesh-spanish.txt"],source:"Traducción del Estante Sagrado desde el inglés de Jastrow y Clay, asistida por IA."}
    }
  },
  hermetic:{title:"The Kybalion",tradition:"Hermetic",glyph:"🔱",
    blurb:"Hermetic principles from 1908 — mentalism, correspondence, vibration: as above, so below.",
    meta:"15 chapters · English",defaultBook:"KYBALION",
    versions:{kybalion:{label:"English — Three Initiates (1908)",short:"Kybalion",lang:"English",
      files:["data/hermetic-kybalion.txt"],
      source:"The Kybalion (1908), Project Gutenberg eBook #14209, public domain in the USA."},spanish:{label:"Español",short:"ES",lang:"Spanish",files:["data/hermetic-kybalion-spanish.txt"],source:"El Kybalión, trad. Climent Terrer (1929). Dominio público en EE. UU."}}},
  christianscience:{title:"Science and Health",tradition:"Christian Science",glyph:"🕊",
    blurb:"Mary Baker Eddy's key to the Scriptures — the founding text of Christian Science, complete with glossary.",
    meta:"18 chapters · English + Español",defaultBook:"SCIENCEHEALTH",
    versions:{eddy:{label:"English — Mary Baker Eddy",short:"Eddy",lang:"English",
      files:["data/christian-science-science-and-health.txt"],
      source:"Science and Health with Key to the Scriptures, by Mary Baker Eddy, Project Gutenberg eBook #3458, public domain in the USA."},
      spanish:{label:"Ciencia y Salud — Español (nuestro)",short:"ES",lang:"Spanish",files:["data/christian-science-spanish-1.txt","data/christian-science-spanish-2.txt","data/christian-science-spanish-3.txt","data/christian-science-spanish-4.txt"],source:"Traducción del Estante Sagrado desde el inglés de Mary Baker Eddy, asistida por IA."}}},
  urantia:{title:"The Urantia Book",tradition:"Urantia",glyph:"🌌",
    blurb:"2,000 pages of cosmic lore from 1955 — the universe, its beings, and the life of Jesus, paper by paper.",
    meta:"196 papers + Foreword · English",defaultBook:"URANTIA",
    versions:{urantia:{label:"English — 1955 text",short:"Urantia",lang:"English",
      files:["data/urantia-book-1.txt","data/urantia-book-2.txt"],
      source:"The Urantia Book (1955). Copyright held invalid by US courts (Michael Foundation v. Urantia Foundation, 9th Cir. 2003); text via Internet Archive. Chapter 1 = Foreword, then Papers 1–196."}}},
  theosophy:{title:"The Secret Doctrine",tradition:"Theosophy",glyph:"👁‍🗨",
    blurb:"Blavatsky's synthesis of science, religion and philosophy — English volume 2, Anthropogenesis, built on the Stanzas of Dzyan; Spanish edition is Cosmogenesis.",
    meta:"Vol. 2 EN · Cosmogénesis ES",defaultBook:"SECRETDOCTRINE",
    versions:{blavatsky:{label:"English — Blavatsky (1888)",short:"Blavatsky",lang:"English",
      files:["data/theosophy-secret-doctrine-vol1-1.txt","data/theosophy-secret-doctrine-vol1-2.txt"],
      source:"The Secret Doctrine vol. 2 (Anthropogenesis), by H. P. Blavatsky (1888), Project Gutenberg text, public domain in the USA. (Was mislabeled vol. 1 Cosmogenesis; Cosmogenesis is not shelved in English. Endnotes stripped 2026-12-17.)"},spanish:{label:"Español",short:"ES",lang:"Spanish",files:["data/theosophy-secret-doctrine-spanish-1.txt","data/theosophy-secret-doctrine-spanish-2.txt"],source:"La Doctrina Secreta, Madrid 1895 — Cosmogénesis (vol. I inglés). Dominio público."}}},
  stoic:{title:"Meditations",tradition:"Stoicism",glyph:"🏛",
    blurb:"Marcus Aurelius writing to himself on duty, mortality, and living according to nature — an emperor's private notebook.",
    meta:"12 books · English",defaultBook:"MEDITATIONS",
    versions:{long:{label:"English — George Long (1862)",short:"Long",lang:"English",
      files:["data/stoic-meditations-long.txt"],
      source:"Meditations of Marcus Aurelius, translated by George Long (1862), Project Gutenberg eBook #2680, public domain in the USA."},spanish:{label:"Español — Díaz de Miranda",short:"ES",lang:"Spanish",files:["data/stoic-meditations-spanish.txt"],source:"Marco Aurelio, Meditaciones, trad. Jacinto Díaz de Miranda (1785). Dominio público."}}},
  zoroastrian:{title:"The Avesta",tradition:"Zoroastrianism",glyph:"🔥",
    blurb:"The Vendidad complete — Ahura Mazda's law against the demons: the sixteen lands, purity, dogs, and the dead.",
    meta:"22 Fargards · English + Español",defaultBook:"VENDIDAD",
    versions:{darmesteter:{label:"English — Darmesteter (1895)",short:"Darmesteter",lang:"English",
      files:["data/zoroastrian-vendidad-darmesteter.txt"],
      source:"The Vendidad, translated by James Darmesteter (Sacred Books of the East, 1880/1895), public domain. OCR via Internet Archive; synopses and footnotes omitted."},spanish:{label:"Vendidad — Español (nuestro)",short:"Vendidad ES",lang:"Spanish",files:["data/zoroastrian-vendidad-spanish.txt"],source:"Traducción del Estante Sagrado desde el inglés de James Darmesteter (1880/1895), asistida por IA."}}},
  iching:{title:"I Ching",tradition:"Confucianism",glyph:"☯",
    blurb:"The Book of Changes — all 64 hexagrams, judgment and line statements, the oldest oracle in continuous use.",
    meta:"64 hexagrams · English",defaultBook:"ICHING",
    versions:{legge:{label:"English — James Legge (1882)",short:"Legge",lang:"English",
      files:["data/confucian-i-ching-legge.txt"],
      source:"The Yi King, translated by James Legge (Sacred Books of the East XVI, 1882), public domain. Text via PlayfulProcess recursive-iching curation (CC BY-SA 4.0)."},spanish:{label:"Español (nuestro)",short:"ES",lang:"Spanish",files:["data/confucian-i-ching-spanish.txt"],source:"Traducción del Estante Sagrado desde el inglés de Legge (1882), asistida por IA."}}},
  maya:{title:"Popol Vuh",tradition:"Mesoamerican",glyph:"🌽",
    blurb:"The Maya creation epic — the Hero Twins, the lords of Xibalba, and the making of the maize people.",
    meta:"English retelling",defaultBook:"POPOL",
    versions:{spence:{label:"English — Lewis Spence (1908)",short:"Spence",lang:"English",
      files:["data/maya-popol-vuh-spence.txt"],
      source:"The Popol Vuh: mythic and heroic sagas of the Kiches, retold by Lewis Spence (1908), Project Gutenberg #56550, public domain in the USA. A retelling/study, not a literal translation."},spanish:{label:"Español",short:"ES",lang:"Spanish",files:["data/maya-popol-vuh-spanish.txt"],source:"Popol Vuh, trad. Ximénez (ca. 1701). Dominio público."}}},
  shinto:{title:"Kojiki",tradition:"Shinto",glyph:"⛩",
    blurb:"Japan's oldest chronicles — the Kojiki (Izanagi, Izanami, Amaterasu) and the full Nihongi.",
    meta:"Kojiki + Nihongi · English + Español",defaultBook:"KOJIKI",
    versions:{chamberlain:{label:"English — Chamberlain (1882)",short:"Chamberlain",lang:"English",
      files:["data/shinto-kojiki-chamberlain.txt"],
      source:"The Kojiki, translated by Basil Hall Chamberlain (1882), selections Parts I-IV, public domain. OCR via Internet Archive."},
      spanish:{label:"Kojiki — Español (nuestro, selecciones)",short:"Kojiki ES",lang:"Spanish",files:["data/shinto-kojiki-spanish.txt"],source:"Traducción del Estante Sagrado desde el inglés de Chamberlain (1882), selecciones, asistida por IA."},
      nihongi:{label:"Nihongi — Aston (1896)",short:"Nihongi",lang:"English",
      files:["data/shinto-nihongi-vol1.txt","data/shinto-nihongi-vol2.txt"],
      source:"Nihongi: Chronicles of Japan from the Earliest Times to A.D. 697, translated by W. G. Aston (1896), both volumes, public domain. OCR via Internet Archive."}}},
  jain:{title:"Jain Sutras",tradition:"Jainism",glyph:"🪷",
    blurb:"The sermons of Mahavira — non-violence toward every living thing, carried to its furthest conclusion.",
    meta:"4 sutras · 94 chapters · English",defaultBook:"JAIN",
    versions:{jacobi:{label:"English — Hermann Jacobi",short:"Jacobi",lang:"English",
      files:["data/jain-sutras-jacobi-1.txt","data/jain-sutras-jacobi-2.txt"],
      source:"Jaina Sutras, translated by Hermann Jacobi (Sacred Books of the East XXII & XLV, 1884/1895), public domain. Proofed transcription; rebuilt Dec 14, 2026 (previous import contained the Satapatha-Brahmana by mistake)."}}},
  rigveda:{title:"Rigveda",tradition:"Hinduism",glyph:"🕉",
    blurb:"The oldest hymns of India — over a thousand songs to Agni, Indra, Soma and the dawn, three thousand years old.",
    meta:"1,028 hymns · English + Español",defaultBook:"RIGVEDA",
    versions:{griffith:{label:"English — Ralph Griffith (1896)",short:"Griffith",lang:"English",
      files:["data/hindu-rigveda-griffith.txt"],
      source:"The Hymns of the Rigveda, translated by Ralph T. H. Griffith (1896), public domain. Text via Wikisource, verse-split Dec 21, 2026 (10,521 verses); hymns 4.27 and 10.191 restored as their own chapters; Griffith's Latin verses at 1.179 and 10.61 restored from the sacred-texts transcription; 10.86.16-17 passed over by Griffith and marked."},
      rigvedaSpanish:{label:"Rigveda — Español (nuestro)",short:"Rigveda ES",lang:"Spanish",files:["data/hindu-rigveda-spanish-1.txt","data/hindu-rigveda-spanish-2.txt","data/hindu-rigveda-spanish-3.txt","data/hindu-rigveda-spanish-4.txt","data/hindu-rigveda-spanish-5.txt"],source:"Traducción del Estante Sagrado desde el inglés de Ralph T. H. Griffith (1896), asistida por IA. Fila por fila paralelo al inglés: 1,028 himnos, 10,521 versos. Nombres en las formas de Griffith (Agni, Indra, Soma, Asvins, Maruts, Purusa); Dios/dioses, Cielo, Tierra, Aurora, Ley, Orden. Los versos que Griffith dejó en latín (1.126, 1.179, 10.61) se tradujeron del latín y van marcados; 10.86.16-17 pasados por alto por Griffith. Tercer Veda en español en el estante."}}},
  mahabharata:{title:"Mahabharata",tradition:"Hinduism",glyph:"🏹",
    blurb:"The longest epic ever written — the Pandavas, the dice game, the Gita, and the war at Kurukshetra, all 18 books.",
    meta:"18 books · English",defaultBook:"PARVA1",
    versions:{ganguli:{label:"English — K. M. Ganguli",short:"Ganguli",lang:"English",
      bookOrder:["PARVA1", "PARVA2", "PARVA3", "PARVA4", "PARVA5", "PARVA6", "PARVA7", "PARVA8", "PARVA9", "PARVA10", "PARVA11", "PARVA12", "PARVA13", "PARVA14", "PARVA15", "PARVA16", "PARVA17", "PARVA18"],bookFiles:{PARVA1:"data/hindu-mahabharata-parva1.txt",PARVA2:"data/hindu-mahabharata-parva2.txt",PARVA3:"data/hindu-mahabharata-parva3.txt",PARVA4:"data/hindu-mahabharata-parva4.txt",PARVA5:"data/hindu-mahabharata-parva5.txt",PARVA6:"data/hindu-mahabharata-parva6.txt",PARVA7:"data/hindu-mahabharata-parva7.txt",PARVA8:"data/hindu-mahabharata-parva8.txt",PARVA9:"data/hindu-mahabharata-parva9.txt",PARVA10:"data/hindu-mahabharata-parva10.txt",PARVA11:"data/hindu-mahabharata-parva11.txt",PARVA12:"data/hindu-mahabharata-parva12.txt",PARVA13:"data/hindu-mahabharata-parva13.txt",PARVA14:"data/hindu-mahabharata-parva14.txt",PARVA15:"data/hindu-mahabharata-parva15.txt",PARVA16:"data/hindu-mahabharata-parva16.txt",PARVA17:"data/hindu-mahabharata-parva17.txt",PARVA18:"data/hindu-mahabharata-parva18.txt"},
      source:"Mahabharata, translated by Kisari Mohan Ganguli (1883-1896), public domain. Scanned at sacred-texts.com; sacred-texts page headers and translator footnotes stripped 2026-12-14. Section I of Books 5, 6, 12, 13, 14 restored 2026-12-17 from Project Gutenberg #15475-15477 (same Ganguli translation); chapters in those books renumbered +1. Books load one at a time."}}},
  ramayana:{title:"Ramayana",tradition:"Hinduism",glyph:"🪔",
    blurb:"Rama's exile, Sita's abduction, Hanuman's leap, and the war for Lanka — in Griffith's English verse.",
    meta:"493 cantos · English verse",defaultBook:"RAMAYANA",
    versions:{griffith:{label:"English verse — Griffith (1870-74)",short:"Griffith",lang:"English",
      files:["data/hindu-ramayana-griffith.txt"],
      source:"The Ramayan of Valmiki, translated by Ralph T. H. Griffith (1870-1874), Project Gutenberg #24869, public domain in the USA. Books I-VI."}}},
  proseedda:{title:"Prose Edda",tradition:"Norse",glyph:"⚡",
    blurb:"Snorri's handbook of Norse myth — Gylfi's fooling, the making of the world, and why the sea is salt.",
    meta:"34 chapters · English + Español",defaultBook:"PROSEEDDA",
    versions:{anderson:{label:"English — R. B. Anderson (1879)",short:"Anderson",lang:"English",
      files:["data/norse-prose-edda-anderson.txt"],
      source:"The Younger Edda, translated by Rasmus B. Anderson (1879), Project Gutenberg #18947, public domain. Foreword, Gylfaginning, Brage’s Talk, and Skaldskaparmal extracts; Anderson’s notes and vocabulary omitted. No Hattatal in Anderson."},
      spanish:{label:"Edda prosaica — Español (nuestro)",short:"Edda ES",lang:"Spanish",
      files:["data/norse-prose-edda-spanish.txt"],
      source:"Traducción del Estante Sagrado desde el inglés de Rasmus B. Anderson (1879), asistida por IA."}}},
  jubilees:{title:"Book of Jubilees",tradition:"Ancient",glyph:"🕊",
    blurb:"Genesis retold by an angel of the presence — creation to Exodus on a 364-day calendar, kept whole in Ethiopia.",
    meta:"50 chapters · English + Español",defaultBook:"JUBILEES",
    versions:{charles:{label:"English — R. H. Charles (1917)",short:"Charles",lang:"English",
      files:["data/ancient-jubilees-charles.txt"],
      source:"The Book of Jubilees, translated from the Ethiopic by R. H. Charles (1917), public domain in the USA. Primary text only: Prologue + 50 chapters; introduction, footnotes and indexes omitted. Sacred-texts.com transcription."},
      spanish:{label:"Libro de los Jubileos — Español (nuestro)",short:"Jubileos ES",lang:"Spanish",files:["data/ancient-jubilees-spanish.txt"],source:"Traducción del Estante Sagrado desde el inglés de R. H. Charles (1917), asistida por IA."}}},
  gnostic:{title:"Pistis Sophia",tradition:"Gnostic",glyph:"📜",
    blurb:"The great Gnostic gospel — the risen Jesus teaching the mysteries, and Sophia's fall and repentances.",
    meta:"Five documents · English + Español",defaultBook:"PISTIS",
    versions:{horner:{label:"English — George Horner (1924)",short:"Horner",lang:"English",
      files:["data/gnostic-pistis-sophia-horner.txt"],
      source:"Pistis Sophia, literally translated from the Coptic by George Horner (1924), Project Gutenberg #76266, public domain in the USA. Primary text only: the five documents of the manuscript, chapter = document, verses split from Horner's long paragraphs Dec 22, 2026; introduction, indexes and footnote omitted."},
      spanish:{label:"Pistis Sophia — Español (nuestro)",short:"Pistis ES",lang:"Spanish",files:["data/gnostic-pistis-sophia-spanish-1.txt","data/gnostic-pistis-sophia-spanish-2.txt"],source:"Traducción del Estante Sagrado desde el inglés de George Horner (1924), asistida por IA."}}},
  naghammadi:{title:"Nag Hammadi Library",tradition:"Gnostic",glyph:"🏺",
    blurb:"The buried Gnostic scriptures of Egypt — Thomas's 114 sayings, Philip, Truth, the Secret Book of John, Thunder, Perfect Mind. Complete: all 13 codices.",
    meta:"45 tractates · Codices I–XIII complete · English",defaultBook:"NHTHOMAS",
    versions:{zinner:{label:"English — Zinner / Mattison (public domain)",short:"Zinner+",lang:"English",
      bookOrder:["NHPAUL","NHJAMES","NHTRUTH","NHRES","NHTRIP","NHJOHN","NHTHOMAS","NHPHILIP","NHARCHONS","NHORIGIN","NHEXEGESIS","NHCONTENDER","NHEGYPTIANS","NHEUGNOSTOS","NHSOPHIAJC","NHDIALOGUE","NHAPOCPAUL","NH1JAMES","NH2JAMES","NHADAM","NHACTSPETER","NHTHUNDER","NHAUTHLOGOS","NHGREATPOWER","NHPLATO","NHEIGHTHNINTH","NHTHANKSGIVING","NHASCLEPIUS","NHSHEM","NHSETH","NHAPOCPETER","NHSILVANUS","NHSTELES","NHZOSTRIANOS","NHPETERPHILIP","NHMELCHIZEDEK","NHNOREA","NHTESTIMONY","NHMARSANES","NHINTERPKNOW","NHVALENTINIAN","NHALLOGENES","NHHYPSIPHRONE","NHSEXTUS","NHPROTENNOIA"],
      files:["data/gnostic-nag-hammadi-1.txt","data/gnostic-nag-hammadi-2.txt","data/gnostic-nag-hammadi-3.txt","data/gnostic-nag-hammadi-4.txt"],
      source:"Nag Hammadi Library, complete (Batches 1–3, Dec 24, 2026): Codices I and II complete (Prayer of Paul, Secret Book of James, Gospel of Truth, Treatise on the Resurrection, Tripartite Tractate, Secret Book of John, Gospel of Thomas, Gospel of Philip, Hypostasis of the Archons, On the Origin of the World, Exegesis on the Soul, Book of Thomas the Contender); Codex III (Gospel of the Egyptians, Eugnostos the Blessed, Sophia of Jesus Christ, Dialogue of the Savior — the short Secret Book of John III,1 not shelved, long version at II,1); Codex V (Apocalypse of Paul, First and Second Apocalypse of James, Apocalypse of Adam — Eugnostos V,1 duplicate of III,3); Codex VI complete (Acts of Peter and the Twelve Apostles, Thunder Perfect Mind, Authentic Logos, Idea of Our Great Power, Plato Republic excerpt, Discourse on the Eighth and Ninth, Prayer of Thanksgiving, Asclepius excerpt). English translations committed to the public domain by their translators: Samuel Zinner, edited by Mark M. Mattison, for the Other Gospels Nag Hammadi Initiative (luminescence-llc.net / othergospels.com), and Mark M. Mattison for the Gospels of Thomas, Philip and Truth (gospels.net). The older Robinson and Meyer translations remain in copyright and are not used. Primary text only: introductions, symbols keys and translator notes omitted; section headings kept as bracketed rows; [ ] = lacuna, ( ) = editorial insertion, bracketed numbers = Coptic codex pages. Gospel of Thomas: chapter = saying number, prologue = chapter 0. Secret Book of John: long version, Codex II with Codex IV readings. Duplicate witnesses shelved once: Egyptians, Eugnostos and Sophia of Jesus Christ from Codex III (Codex IV / V / Berlin BG 8502 copies not shelved). First Apocalypse of James: Nag Hammadi Codex V,3 column of Zinner synoptic translation (Codex Tchacos and P.Oxy. 5533 columns not shelved). Plato excerpt: Zinner translation of the Coptic Codex VI version, not the Greek. Batch 3 adds Codices VII–XIII: Paraphrase of Shem, Second Discourse of the Great Seth, Apocalypse of Peter, Teachings of Silvanus, Three Steles of Seth (VII); Zostrianos, Letter of Peter to Philip (VIII); Melchizedek, Thought of Norea, Testimony of Truth (IX); Marsanes (X); Interpretation of Knowledge, Valentinian Exposition with its liturgical readings, Allogenes, Hypsiphrone (XI); Sentences of Sextus (XII,1); Trimorphic Protennoia (XIII,1). Duplicate fragments not shelved: Gospel of Truth fragment XII,2 (duplicate of I,3) and On the Origin of the World fragment XIII,2 (duplicate of II,5 opening); Allogenes from Codex XI (Codex Tchacos copy and Lafayette College fragment not shelved). With duplicate witnesses shelved once, this is the complete library: 45 distinct tractates across all 13 codices."}}},
  atharvaveda:{title:"Atharvaveda",tradition:"Hinduism",glyph:"🕉",
    blurb:"The fourth Veda — spells, charms, healing hymns and love magic.",
    meta:"Books I–XX · 724 hymns · English + Español",defaultBook:"ATHARVA",
    versions:{griffith:{label:"English — Ralph T. H. Griffith (1895-96)",short:"Griffith",lang:"English",
      files:["data/hindu-atharvaveda-griffith-1.txt","data/hindu-atharvaveda-griffith-2.txt"],
      source:"Hymns of the Atharva-Veda, translated by Ralph T. H. Griffith (1895-96), public domain. Primary text only, rebuilt Dec 22, 2026, replacing the Whitney OCR (front matter and commentary shelved as verses): chapter = hymn in sequence, 724 hymns, Books I-XX; Griffith commentary, preface and indexes omitted; a few hymns Griffith omitted or left in Latin (Kuntapa section) as printed."},
      atharvaSpanish:{label:"Atharvaveda — Español (nuestro)",short:"Atharva ES",lang:"Spanish",files:["data/hindu-atharvaveda-spanish-1.txt","data/hindu-atharvaveda-spanish-2.txt","data/hindu-atharvaveda-spanish-3.txt"],source:"Traducción del Estante Sagrado desde el inglés de Ralph T. H. Griffith (1895-96), asistida por IA. Los versos que Griffith dejó en latín se tradujeron del latín y van marcados. Con esto los cuatro Vedas están en español en el estante."}}},
  yasna:{title:"Yasna & Gathas",tradition:"Zoroastrianism",glyph:"🔥",
    blurb:"The chief liturgy of the Zarathushtrians, with the Gathas — Zarathushtra's own hymns.",
    meta:"English",defaultBook:"YASNA",
    versions:{mills:{label:"English — L. H. Mills (1887)",short:"Mills",lang:"English",
      files:["data/zoroastrian-yasna-mills.txt"],
      source:"The Zend-Avesta Part III, translated by L. H. Mills (1887), Sacred Books of the East XXXI, public domain. OCR via Internet Archive; cleaned Dec 14, 2026: IA HTML/Google boilerplate, index and library slip removed, rows renumbered."}}},
  yajurveda:{title:"Yajurveda",tradition:"Hinduism",glyph:"🕉",
    blurb:"The White Yajurveda — sacrificial formulas of the Vajasaneya Samhita, forty books.",
    meta:"40 books · English + Español",defaultBook:"YAJUR",
    versions:{griffith:{label:"English — R. T. H. Griffith (1899)",short:"Griffith",lang:"English",
      files:["data/hindu-yajurveda-griffith.txt"],
      source:"The Texts of the White Yajurveda, translated by Ralph T. H. Griffith (1899), public domain. Rebuilt Dec 22, 2026 from the sacred-texts transcription, primary text only (preface, contents and commentary omitted): 40 books, 1,960 rows. Chapter = book; Griffith passed over some verses (e.g. Book 23 vv.20-31) and a few source verse numbers are misprinted, so row numbers may differ from standard numbering in places."},
      yajurSpanish:{label:"Yajurveda — Español (nuestro)",short:"Yajurveda ES",lang:"Spanish",files:["data/hindu-yajurveda-spanish.txt"],source:"Traducción del Estante Sagrado desde el inglés de Ralph T. H. Griffith, asistida por IA. Nombres en las formas de Griffith (Agni, Indra, Soma, Savitar, Pûshan, Sûrya, Vâyu, Asvins, Prajâpati); Dios/los dioses, Cielo, el Sacrificante, oblación, ¡Salve! Segundo Veda en español en el estante."}}},
  samaveda:{title:"Samaveda",tradition:"Hinduism",glyph:"🕉",
    blurb:"The Veda of Holy Songs — hymns chanted at the Soma sacrifice, mostly from the Rigveda rearranged for singing.",
    meta:"English + Español",defaultBook:"SAMA",
    versions:{griffith:{label:"English — R. T. H. Griffith (1893)",short:"Griffith",lang:"English",
      files:["data/hindu-samaveda-griffith.txt"],
      source:"The Hymns of the Samaveda, translated by Ralph T. H. Griffith (1893), public domain. Rebuilt Dec 22, 2026 from the sacred-texts transcription, primary text only (preface and commentary omitted): 34 chapters, 1,799 verses; decade/hymn headings kept as rows."},
      samaSpanish:{label:"Samaveda — Español (nuestro)",short:"Samaveda ES",lang:"Spanish",files:["data/hindu-samaveda-spanish.txt"],source:"Traducción del Estante Sagrado desde el inglés de Ralph T. H. Griffith, asistida por IA. Nombres en las formas de Griffith (Agni, Indra, Soma, Pavamana, Indu, Asvins); Dios/dioses, Cielo, Aurora. Primer Veda en español en el estante."}}},
  legends:{title:"Buddhist Legends",tradition:"Buddhism",glyph:"📿",
    blurb:"The stories behind every Dhammapada verse — the Buddha, Mara, mustard seeds and murdered monks.",
    meta:"Dhammapada vv. 1–423 complete · English",defaultBook:"LEGENDS",
    versions:{burlingame:{label:"English — E. W. Burlingame (1921)",short:"Burlingame",lang:"English",
      files:["data/buddhist-legends-burlingame-1.txt","data/buddhist-legends-burlingame-2.txt"],
      source:"Buddhist Legends (Dhammapada Commentary), translated by Eugene Watson Burlingame (1921), Harvard Oriental Series vols. 28–30, public domain in the USA. OCR via Internet Archive. Complete vv.1–423: Books 1–2 (vv.1–32) restored Dec 21, 2026 from Part 1 (HOS 28); cleaned Dec 14, 2026: IA HTML/Google boilerplate, index, catalogue ads and a duplicated copy of vv.33–166 (mislabeled vol. 3) removed."}}},
  lotus:{title:"Lotus Sutra",tradition:"Buddhism",glyph:"🪷",
    blurb:"The white lotus of the true law — the burning house, the prodigal son, and Avalokiteshvara who hears the cries of the world.",
    meta:"27 chapters · English + Español",defaultBook:"LOTUS",
    versions:{kern:{label:"English — H. Kern (1884)",short:"Kern",lang:"English",
      files:["data/buddhist-lotus-sutra-kern.txt"],
      source:"The Saddharma-Pundarika, translated by H. Kern (1884), Sacred Books of the East XXI, public domain. Clean text, 27 chapters; paragraphs numbered as verses."},
      spanish:{label:"Sutra del Loto — Español (nuestro)",short:"Loto ES",lang:"Spanish",
      files:["data/buddhist-lotus-sutra-spanish-1.txt","data/buddhist-lotus-sutra-spanish-2.txt"],
      source:"Traducción del Estante Sagrado desde el inglés de Kern (1884), asistida por IA."}}},
  suttanipata:{title:"Sutta Nipata",tradition:"Buddhism",glyph:"☸",
    blurb:"Some of the oldest Buddhist poetry there is — the rhinoceros horn, the Metta Sutta's loving-kindness, seventy-two discourses.",
    meta:"5 vaggas · English + Español",defaultBook:"SUTTANIPATA",
    versions:{fausboll:{label:"English — V. Fausboll (1881)",short:"Fausboll",lang:"English",
      files:["data/buddhist-sutta-nipata-fausboll.txt"],
      source:"The Sutta-Nipata, translated by V. Fausboll (1881), Sacred Books of the East X, public domain. Rebuilt Dec 2026 from the sacred-texts.com transcription; translator headnotes and footnotes omitted."},
      spanish:{label:"Sutta Nipata — Español (nuestro)",short:"Sutta Nipata ES",lang:"Spanish",
      files:["data/buddhist-sutta-nipata-spanish.txt"],
      source:"Traducción del Estante Sagrado desde el inglés de Fausboll (1881), asistida por IA."}}},
  suttas:{title:"Buddhist Suttas",tradition:"Buddhism",glyph:"🕯",
    blurb:"The first sermon that set the wheel rolling, and the Buddha's last days and passing.",
    meta:"7 suttas · English + Español",defaultBook:"SUTTAS",
    versions:{rhysdavids:{label:"English — T. W. Rhys Davids (1881)",short:"Rhys Davids",lang:"English",
      files:["data/buddhist-suttas-rhysdavids.txt"],
      source:"Buddhist Suttas, translated by T. W. Rhys Davids (1881), Sacred Books of the East XI, public domain. Rebuilt Dec 23, 2026 from the sacred-texts.com transcription; translator introductions, footnotes and addenda omitted, primary text only. Seven suttas in fifteen chapters."},
      spanish:{label:"Suttas — Español (nuestro)",short:"Suttas ES",lang:"Spanish",
      files:["data/buddhist-suttas-spanish.txt"],
      source:"Traducción del Estante Sagrado desde el inglés de Rhys Davids (1881), asistida por IA."}}},
  jataka:{title:"Jataka Tales",tradition:"Buddhism",glyph:"🐘",
    blurb:"Stories of the Buddha's former births — as a monkey king, a golden deer, a selfless hare.",
    meta:"Vols. 1–2 · English",defaultBook:"JATAKA",
    versions:{cowell:{label:"English — E. B. Cowell ed. (1895)",short:"Cowell",lang:"English",
      files:["data/buddhist-jataka-cowell.txt"],
      source:"The Jataka, edited by E. B. Cowell (1895), vols. 1–2, public domain. OCR via Internet Archive; cleaned Dec 14, 2026: IA HTML blocks and indexes removed, rows renumbered."}}},
  milinda:{title:"Questions of King Milinda",tradition:"Buddhism",glyph:"🦁",
    blurb:"A Greek king grills the monk Nagasena — if there's no soul, what gets reborn?",
    meta:"2 parts · 25 divisions · English",defaultBook:"MILINDA",
    versions:{rhysdavids:{label:"English — T. W. Rhys Davids (1890–94)",short:"Rhys Davids",lang:"English",
      files:["data/buddhist-milinda-rhysdavids-1.txt","data/buddhist-milinda-rhysdavids-2.txt"],
      source:"The Questions of King Milinda, translated by T. W. Rhys Davids (1890–1894), Sacred Books of the East XXXV–XXXVI, public domain. Rebuilt Dec 14, 2026: HTML dumps, indexes, catalogues and footnotes removed; dialogue Books I–VII only."}}},
  mahayana:{title:"Buddhist Mahayana Texts",tradition:"Buddhism",glyph:"🌏",
    blurb:"The Buddha-karita life of Buddha, the Pure Land sutras (Larger and Smaller Sukhavati-vyuha, Amitayur-dhyana), the Diamond Sutra, and the Heart Sutra in both recensions.",
    meta:"2 parts · English",defaultBook:"MAHAYANA",
    versions:{sbe:{label:"English — Sacred Books of the East (1894)",short:"SBE",lang:"English",
      files:["data/buddhist-mahayana-texts.txt"],
      source:"Buddhist Mahayana Texts, Sacred Books of the East XLIX (1894), public domain. OCR via Internet Archive; cleaned Dec 14, 2026: IA HTML blocks, indexes and catalogue ads removed, rows renumbered."}}},
  vinaya:{title:"Vinaya Texts",tradition:"Buddhism",glyph:"🧘",
    blurb:"The monastic rule — 227 rules for monks, and the stories of why each one exists.",
    meta:"3 parts · English",defaultBook:"VINAYA",
    versions:{sbe:{label:"English — Rhys Davids & Oldenberg (1881–85)",short:"SBE",lang:"English",
      files:["data/buddhist-vinaya-texts-1.txt","data/buddhist-vinaya-texts-2.txt"],
      source:"Vinaya Texts, translated by T. W. Rhys Davids and H. Oldenberg (1881–1885), Sacred Books of the East XIII, XVII, XX, public domain. OCR via Internet Archive."}}},
  lutheran:{title:"Luther's Small Catechism",tradition:"Lutheran",glyph:"✝",
    blurb:"Luther's little instruction book — Ten Commandments, Creed, Lord's Prayer, Baptism, Communion, in plain household words.",
    meta:"1529 · English + Español",defaultBook:"CATECHISM",
    versions:{smith:{label:"English — Robert E. Smith",short:"Smith",lang:"English",
      files:["data/lutheran-small-catechism.txt"],
      source:"Luther's Small Catechism (1529), translated by Robert E. Smith, placed in the public domain by the translator. Project Gutenberg #1670."},
      spanish:{label:"Catecismo Menor — Español (nuestro)",short:"ES",lang:"Spanish",files:["data/lutheran-small-catechism-spanish.txt"],source:"Traducción del Estante Sagrado desde el inglés de Robert E. Smith, asistida por IA."}}},
  amish:{title:"Martyrs Mirror",tradition:"Amish & Mennonite",glyph:"🕯",
    blurb:"The great Anabaptist book of martyrs — in Amish homes second only to the Bible itself.",
    meta:"1660 · English",defaultBook:"MARTYRS",
    versions:{english:{label:"English edition (1886)",short:"1886",lang:"English",
      files:["data/amish-martyrs-mirror-1.txt","data/amish-martyrs-mirror-2.txt","data/amish-martyrs-mirror-3.txt"],
      source:"The Bloody Theater, or Martyrs Mirror, by Thieleman J. van Braght (1660), English edition 1886, public domain. OCR via Internet Archive."}}},
  upanishads:{title:"The Upanishads",tradition:"Hinduism",glyph:"🏺",
    blurb:"The principal Upanishads complete — the forest teachings on the Self, in Max Muller's classic translation.",
    meta:"1879/1884 · English",defaultBook:"UPAN1",
    versions:{muller:{label:"English — Max Muller (SBE)",short:"Muller",lang:"English",
      files:["data/upanishads-muller-1.txt","data/upanishads-muller-2.txt"],
      source:"The Upanishads, translated by F. Max Muller, Sacred Books of the East vols. I (1879) and XV (1884), public domain. OCR via Internet Archive; commentary included."}}},
  ausbund:{title:"The Ausbund",tradition:"Amish & Mennonite",glyph:"🎵",
    blurb:"The Amish hymnal — songs written by Anabaptists in prison at Passau, sung slow with no instruments. Oldest hymnal still in use.",
    meta:"1564 · German",defaultBook:"AUSBUND",
    versions:{german:{label:"German (1564)",short:"German",lang:"German",
      files:["data/amish-ausbund.txt"],
      source:"Ausbund (1564), public domain. OCR via Internet Archive."}}},
  ginza:{title:"Ginza Rabba",tradition:"Mandaeism",glyph:"🌊",
    blurb:"The Great Treasure of the Mandaeans — John the Baptist's people. Our English from Lidzbarski's German.",
    meta:"1925 German · English",defaultBook:"GINZA",
    versions:{english:{label:"English — ours, from Lidzbarski",short:"English",lang:"English",
      files:["data/mandaean-ginza-english-1.txt","data/mandaean-ginza-english-2.txt"],
      source:"Ginza Rabba, translated by us (AI-assisted) from Mark Lidzbarski's German translation (1925, public domain). Introduction and footnotes included; [...] marks OCR-garbled spots in the source."},
      german:{label:"German — Lidzbarski (1925)",short:"German",lang:"German",
      files:["data/mandaean-ginza-german-1.txt","data/mandaean-ginza-german-2.txt"],
      source:"Ginza: Der Schatz oder das grosse Buch der Mandaer, translated by Mark Lidzbarski (1925), public domain. OCR via Internet Archive."}}},
  catholic:{title:"Douay-Rheims Bible",tradition:"Catholic",glyph:"⛪",
    blurb:"The Catholic Bible complete — 73 books including Tobit, Judith, Wisdom, and Maccabees.",
    meta:"73 books · English",defaultBook:"GEN",
    versions:{challoner:{label:"English — Challoner revision",short:"Douay-Rheims",lang:"English",
      files:["data/catholic-douay-rheims-1.txt","data/catholic-douay-rheims-2.txt","data/catholic-douay-rheims-3.txt"],
      source:"Douay-Rheims Bible, Challoner revision, public domain. Project Gutenberg #8300."},spanish:{label:"Español",short:"ES",lang:"Spanish",files:["data/catholic-spanish-1.txt","data/catholic-spanish-2.txt"],source:"Biblia Torres Amat (1823-25). Dominio público."}}},
  orthodox:{title:"Paradise of the Holy Fathers",tradition:"Orthodox",glyph:"☦",
    blurb:"The Desert Fathers — Anthony, Pachomius, and the monks of Egypt, in Budge's classic translation.",
    meta:"2 volumes · 1907 · English",defaultBook:"PARA1",
    versions:{budge:{label:"English — Budge (1907)",short:"Budge",lang:"English",
      files:["data/orthodox-paradise-fathers-1.txt","data/orthodox-paradise-fathers-2.txt"],
      source:"The Paradise, or Garden of the Holy Fathers, translated by E. A. Wallis Budge (1907), public domain. OCR via Internet Archive. Volume I: Life of St. Anthony and Histories of the Holy Men. Volume II: Counsels of the Holy Men. Primary text only; preface, introduction, and general index omitted."}}},
  quaker:{title:"Journal of George Fox",tradition:"Quaker",glyph:"🕊",
    blurb:"The founder of the Quakers tells his life — the Inner Light, prison, and walking cheerfully over the world.",
    meta:"1694 · English",defaultBook:"FOX1",
    versions:{english:{label:"English (1694)",short:"Journal",lang:"English",
      files:["data/quaker-fox-journal-vol1.txt","data/quaker-fox-journal-vol2.txt"],
      source:"The Journal of George Fox (1694), public domain. Project Gutenberg #75559 and #75590."}}},
  baptist:{title:"The Pilgrim's Progress",tradition:"Baptist",glyph:"🎒",
    blurb:"John Bunyan's allegory — Christian flees the City of Destruction for the Celestial City. The Baptist classic.",
    meta:"1678 · English + Español",defaultBook:"PILGRIM",
    versions:{english:{label:"English (1678)",short:"Bunyan",lang:"English",
      files:["data/baptist-pilgrims-progress.txt"],
      source:"The Pilgrim's Progress by John Bunyan (1678), public domain. Project Gutenberg #131."},
      spanish:{label:"El Progreso del Peregrino — Español (nuestro)",short:"Peregrino ES",lang:"Spanish",
      files:["data/baptist-pilgrims-progress-spanish.txt"],
      source:"Traducción del Estante Sagrado desde el inglés de John Bunyan (1678), asistida por IA."}}},
  presbyterian:{title:"Westminster Confession",tradition:"Presbyterian",glyph:"🔥",
    blurb:"The Presbyterian standards — Confession of Faith with the Larger and Shorter Catechisms, 'What is the chief end of man?'",
    meta:"1646 · English",defaultBook:"WEST",
    versions:{english:{label:"English — Confession + Catechisms",short:"Westminster",lang:"English",
      files:["data/presbyterian-westminster.txt"],
      source:"Westminster Confession of Faith (1646 manuscript text via Wikisource) with Larger and Shorter Catechisms (via CCEL), public domain. Proof-text lists omitted. Rebuilt Dec 14, 2026 (previous 1732 OCR was unreadable)."},spanish:{label:"Español",short:"ES",lang:"Spanish",files:["data/westminster-spanish.txt"],source:"Doctrinas y reglamentos presbiterianos (1880). Dominio público."}}},
  anglican:{title:"Book of Common Prayer",tradition:"Anglican",glyph:"⛪",
    blurb:"Cranmer's prayer book — the liturgy that shaped English itself, 'ashes to ashes, dust to dust.'",
    meta:"1662 · English",defaultBook:"BCP",
    versions:{english:{label:"English (1662)",short:"1662",lang:"English",
      files:["data/anglican-book-common-prayer-1.txt","data/anglican-book-common-prayer-2.txt"],
      source:"The Book of Common Prayer (1662) with the Scottish Liturgy, public domain. Project Gutenberg #29622."},spanish:{label:"Español",short:"ES",lang:"Spanish",files:["data/common-prayer-spanish.txt"],source:"Libro de Oración Común, trad. 1864. Sin salterio. Dominio público."}}},
  methodist:{title:"Wesley's Standard Sermons",tradition:"Methodist",glyph:"🔥",
    blurb:"John Wesley's 44 standard sermons plus nine more — the doctrinal heart of Methodism, preached in fields to thousands.",
    meta:"53 sermons · English",defaultBook:"WESLEY",
    versions:{english:{label:"English (1746-1771)",short:"Sermons",lang:"English",
      files:["data/methodist-wesley-sermons-1.txt","data/methodist-wesley-sermons-2.txt"],
      source:"Sermons on Several Occasions, First Series (53 sermons: the 44 standard + 9 additional), 1872 edition text via CCEL, public domain. Chapter = sermon. Editor footnotes omitted."},spanish:{label:"Español",short:"ES",lang:"Spanish",files:["data/wesley-spanish.txt"],source:"Sermones de Wesley 1-52, trad. Rodríguez (1891). Dominio público."}}},
  epicurean:{title:"On the Nature of Things",tradition:"Epicurean",glyph:"🌿",
    blurb:"Lucretius' poem of atoms and the void — don't fear death, don't fear the gods, enjoy simple pleasures with friends.",
    meta:"c. 55 BC · English",defaultBook:"LUCRETIUS",
    versions:{english:{label:"English (Leonard)",short:"Leonard",lang:"English",
      files:["data/epicurean-lucretius-1.txt","data/epicurean-lucretius-2.txt"],
      source:"Lucretius, On the Nature of Things, trans. William Ellery Leonard (1916), public domain. Project Gutenberg #785."},spanish:{label:"Español — Marchena",short:"ES",lang:"Spanish",files:["data/epicurean-spanish.txt"],source:"Lucrecio, De la naturaleza de las cosas, trad. José Marchena (1791). Dominio público."}}},
  stoic:{title:"The Stoics",tradition:"Stoic",glyph:"🏛",
    blurb:"Epictetus the slave and Seneca the senator — control what you can, accept what you can't, fear nothing.",
    meta:"1st c. AD · English",defaultBook:"EPICTETUS",
    bookOrder:["EPICTETUS","SENECA"],
    versions:{english:{label:"English",short:"EN",lang:"English",
      files:["data/stoic-epictetus.txt","data/stoic-seneca.txt"],
      source:"Epictetus, Enchiridion (Higginson, PG #45109); Seneca, Minor Dialogues (Stewart, PG #64576). Public domain."},spanish:{label:"Español — Enquiridión",short:"ES",lang:"Spanish",files:["data/stoic-spanish.txt"],source:"Epicteto, Enquiridión, trad. Antonio Brum (1669). Dominio público. Solo Epicteto."}}},
  confucian:{title:"Confucian Four Books",tradition:"Confucian",glyph:"儒",
    blurb:"Analects, Great Learning, Doctrine of the Mean, and Mencius — the core curriculum of China for 700 years.",
    meta:"Legge · English + Español",defaultBook:"FOURBOOKS",
    versions:{english:{label:"English (Legge)",short:"Legge",lang:"English",
      files:["data/confucian-four-books-1.txt","data/confucian-four-books-2.txt"],
      source:"The Four Books, trans. James Legge (1861-1895), public domain. Primary text only; Legge's commentary omitted. Analects portion duplicates the separately shelved Analects (PG #3330). Ch. 1-20 Analects, 21 Great Learning, 22 Doctrine of the Mean, 23-36 Mencius."},
      spanish:{label:"Cuatro Libros — Español (nuestro)",short:"Cuatro Libros ES",lang:"Spanish",
      files:["data/confucian-four-books-spanish-1.txt","data/confucian-four-books-spanish-2.txt"],
      source:"Traducción del Estante Sagrado desde el inglés de James Legge, asistida por IA. Cap. 1-20 Analectas, 21 Gran Enseñanza, 22 Doctrina del Medio, 23-36 Mencio. La porción de las Analectas duplica las Analectas ya en el estante. Nombres en la romanización Wade-Giles de Legge; hombre superior = junzi, Cielo = Tian."}}},
  odes:{title:"Book of Odes",tradition:"Confucian",glyph:"詩",
    blurb:"305 ancient Chinese songs — love, war, harvest, and kings — collected by Confucius' tradition as the oldest poetry in China.",
    meta:"305 odes · Legge · English + Español",defaultBook:"ODES",
    versions:{english:{label:"English (Legge)",short:"Legge",lang:"English",
      files:["data/confucian-book-of-odes-1.txt","data/confucian-book-of-odes-2.txt"],
      source:"The Book of Odes (Shih King), trans. James Legge, Chinese Classics vol. IV, public domain. All 305 odes, primary text only; Legge's prolegomena, commentary, and indexes omitted. Transcription with modernized (pinyin) romanization of names."},
      spanish:{label:"Libro de las Odas — Español (nuestro)",short:"Odas ES",lang:"Spanish",files:["data/confucian-book-of-odes-spanish.txt"],source:"Traducción del Estante Sagrado desde el inglés de James Legge, asistida por IA."}}},
  adventist:{title:"Steps to Christ",tradition:"Seventh-day Adventist",glyph:"🌅",
    blurb:"Ellen G. White's best-loved book — the Adventist path to Jesus, Sabbath-keepers who expect His soon return.",
    meta:"13 chapters · English + Español",defaultBook:"STEPS",
    versions:{english:{label:"English (1892)",short:"1892",lang:"English",
      files:["data/adventist-steps-to-christ.txt"],
      source:"Ellen G. White, Steps to Christ (1892), public domain. Clean text via CCEL."},
      spanish:{label:"El Camino a Cristo — Español (nuestro)",short:"ES",lang:"Spanish",files:["data/adventist-steps-to-christ-spanish.txt"],source:"Traducción del Estante Sagrado desde el inglés de Ellen G. White (1892), asistida por IA."}}},
  doctrinecovenants:{title:"Doctrine and Covenants",tradition:"Latter-day Saint",glyph:"📜",
    blurb:"Joseph Smith's revelations for building Zion — the open canon of the Latter-day Saints.",
    meta:"1835 · English",defaultBook:"DC",
    versions:{english:{label:"English (1908 ed.)",short:"1908",lang:"English",
      files:["data/mormon-doctrine-covenants-1.txt","data/mormon-doctrine-covenants-2.txt"],
      source:"The Doctrine and Covenants (1908 edition), public domain. OCR via Internet Archive."},spanish:{label:"Español",short:"ES",lang:"Spanish",files:["data/doctrine-covenants-spanish.txt"],source:"Extractos (México, 1887) — selecciones. Dominio público."}}},
  deist:{title:"The Age of Reason",tradition:"Deist",glyph:"💡",
    blurb:"Thomas Paine's bombshell — 'my own mind is my own church.' The book that made America argue about religion.",
    meta:"1794 · English",defaultBook:"PAINE",
    versions:{english:{label:"English (1794)",short:"1794",lang:"English",
      files:["data/deist-paine-age-reason-1.txt","data/deist-paine-age-reason-2.txt"],
      source:"Thomas Paine, The Age of Reason (1794), public domain. Project Gutenberg #3743."},spanish:{label:"Español (nuestro)",short:"ES",lang:"Spanish",files:["data/deist-paine-age-reason-spanish-1.txt","data/deist-paine-age-reason-spanish-2.txt"],source:"Traducción del Estante Sagrado, asistida por IA."}}},
  hermetica:{title:"Corpus Hermeticum",tradition:"Hermetic",glyph:"☿",
    blurb:"The 17 Greek tractates of Hermes Trismegistus — Poemandres, The Key, the Secret Sermon — plus the Asclepius. Egyptian-Greek gnosis that electrified the Renaissance.",
    meta:"17 tractates + Asclepius · Mead · English",defaultBook:"CORPUS",
    versions:{english:{label:"English (Mead 1906)",short:"Mead",lang:"English",
      files:["data/hermetic-corpus-hermeticum-mead.txt"],
      source:"Corpus Hermeticum I–XIV and XVI–XVIII (XV does not survive) and Asclepius (The Perfect Sermon), trans. G.R.S. Mead, Thrice-Greatest Hermes vol. 2 (London, 1906), public domain. Primary text only — Mead's commentary and footnotes omitted. Chapters are tractates (19 = Asclepius), verses are Mead's section numbers. Rebuilt clean 2026-12-28, replacing the old OCR import; old HERMES1/HERMES2 links renumbered."}}},
  chaldean:{title:"Chaldean Oracles",tradition:"Hermetic",glyph:"🔥",
    blurb:"Fragments of a lost Greek poem of fire and theurgy — quoted as divine revelation by the Neoplatonists, father of Western esotericism.",
    meta:"199 oracles · Westcott · English",defaultBook:"CHALDEAN",
    versions:{english:{label:"English (Westcott 1895)",short:"Westcott",lang:"English",
      files:["data/hermetic-chaldean-oracles.txt"],
      source:"The Chaldæan Oracles of Zoroaster, ed. W. Wynn Westcott (Collectanea Hermetica VI, 1895), public domain. Fragments only — the poem survives in quotations; the Zoroaster attribution is traditional, not historical. Preface, commentary and citations omitted."}}},
  emerald:{title:"The Emerald Tablet",tradition:"Hermetic",glyph:"💚",
    blurb:"A dozen cryptic lines credited to Hermes Trismegistus — 'as above, so below' — the founding text of alchemy, translated by Isaac Newton himself.",
    meta:"Newton · English + Latin",defaultBook:"EMERALD",
    versions:{english:{label:"English (Newton, c. 1680)",short:"Newton",lang:"English",
      files:["data/hermetic-emerald-tablet-newton.txt"],
      source:"Isaac Newton's translation (Keynes MS 28, King's College, Cambridge), public domain, original spelling kept. Earliest witness Arabic, 8th–9th c.; Newton translated the medieval Latin vulgate."},
    latin:{label:"Latin (Tabula Smaragdina)",short:"Latin",lang:"Latin",
      files:["data/hermetic-emerald-tablet-latin.txt"],
      source:"The medieval Latin vulgate of the Emerald Tablet, public domain."}}},
  bookoflaw:{title:"The Book of the Law",tradition:"Occult",glyph:"⭐",
    blurb:"Crowley's Liber AL vel Legis (1904) — 'Do what thou wilt shall be the whole of the Law.' The founding text of Thelema, in three chapters voiced by Nuit, Hadit and Ra-Hoor-Khuit.",
    meta:"220 verses · 1909 · English + Español",defaultBook:"LIBERAL",
    versions:{english:{label:"English (1909)",short:"1909",lang:"English",
      files:["data/occult-book-of-law.txt"],
      source:"Aleister Crowley, Liber AL vel Legis (received Cairo, April 1904; first published London 1909, then The Equinox I(10), 1913). Public domain in the USA (published before 1931). Primary text only — Crowley's Comment and later editorial matter omitted; reading follows the 1909/1913 editions."},bookoflawSpanish:{label:"El Libro de la Ley — Español (nuestro)",short:"Ley ES",lang:"Spanish",files:["data/occult-book-of-law-spanish.txt"],source:"Traducción del Estante Sagrado desde el inglés de Crowley (1909), asistida por IA."}}},
  levi:{title:"Transcendental Magic",tradition:"Occult",glyph:"🔮",
    blurb:"Eliphas Levi's Dogme et rituel de la haute magie (1854-56) — the book that reinvented Western occultism: tarot, Baphomet, and the doctrine and ritual of high magic.",
    meta:"Waite 1896 · English + Español",defaultBook:"LEVI",
    versions:{english:{label:"English (Waite 1896)",short:"Waite",lang:"English",
      files:["data/occult-levi-transcendental-magic-1.txt","data/occult-levi-transcendental-magic-2.txt"],
      source:"Eliphas Levi, Transcendental Magic: Its Doctrine and Ritual, trans. Arthur Edward Waite (London, 1896), public domain. Complete primary text: Doctrine and Ritual, 22 chapters each, plus introductions and the Nuctemeron supplement (47 sections). Waite's preface, footnotes, illustrations and index omitted."},leviSpanish:{label:"Magia trascendental — Español (nuestro)",short:"Lévi ES",lang:"Spanish",files:["data/occult-levi-transcendental-magic-spanish-1.txt","data/occult-levi-transcendental-magic-spanish-2.txt"],source:"Traducción del Estante Sagrado desde el inglés de Waite (1896), asistida por IA."}}},
  malleus:{title:"Malleus Maleficarum",tradition:"Occult",glyph:"⚖️",
    blurb:"The 1487 witch-hunter's manual by Heinrich Kramer — the primary source behind centuries of witch trials, shelved as history, not endorsement.",
    meta:"Summers 1928 · English + Español",defaultBook:"MALLEUS",
    versions:{english:{label:"English (Summers 1928)",short:"Summers",lang:"English",
      files:["data/occult-malleus-maleficarum-1.txt","data/occult-malleus-maleficarum-2.txt","data/occult-malleus-maleficarum-3.txt"],
      source:"Heinrich Kramer, Malleus Maleficarum (1487), trans. Montague Summers (London, 1928). Public domain in the USA (1928 publication, 95-year term expired end of 2023; Summers d.1948). Complete: Bull of Innocent VIII, all three Parts, Cologne Approbation. Summers's introduction and footnotes omitted. A historical document of persecution; its claims are not endorsed."},malleusSpanish:{label:"Malleus Maleficarum — Español (nuestro)",short:"Malleus ES",lang:"Spanish",files:["data/occult-malleus-maleficarum-spanish-1.txt","data/occult-malleus-maleficarum-spanish-2.txt","data/occult-malleus-maleficarum-spanish-3.txt"],source:"Traducción del Estante Sagrado desde el inglés de Summers (1928), asistida por IA."}}},
  dee:{title:"Dee's True and Faithful Relation",tradition:"Occult",glyph:"🔭",
    blurb:"John Dee's spirit conferences with Edward Kelley (1583-1607), printed by Casaubon in 1659 — the Elizabethan magus's own record, in selections.",
    meta:"Casaubon 1659 · selections · English + Español",defaultBook:"DEE",
    versions:{english:{label:"English (Casaubon 1659, selections)",short:"Casaubon",lang:"English",
      files:["data/occult-dee-true-faithful-relation.txt"],
      source:"John Dee, A True and Faithful Relation of What Passed for Many Yeers Between Dr. John Dee and Some Spirits, ed. Meric Casaubon (London, 1659), public domain; EEBO-TCP transcription (CC0). Selections: 18 actions/conferences in book order, about a fifth of the whole; most of Casaubon's preface and the majority of dated actions omitted, marginal notes stripped. 17th-century spelling kept."},deeSpanish:{label:"Relación verdadera y fiel — Español (nuestro)",short:"Dee ES",lang:"Spanish",files:["data/occult-dee-true-faithful-relation-spanish.txt"],source:"Traducción del Estante Sagrado desde el inglés de Casaubon (1659), asistida por IA."}}},
  picatrix:{title:"Picatrix",tradition:"Occult",glyph:"🌙",
    blurb:"The Ghayat al-Hakim (10th-century al-Andalus) — the great Arabic compendium of astral magic behind the Latin Picatrix, in an openly licensed draft translation.",
    meta:"Celestia 2026 · draft · English + Español",defaultBook:"PICATRIX",
    versions:{english:{label:"English (Celestia 2026, CC BY, draft)",short:"Celestia",lang:"English",
      files:["data/occult-picatrix-1.txt","data/occult-picatrix-2.txt"],
      source:"Ghayat al-Hakim (Picatrix). English translation from the Arabic, Celestia / 626 Labs, 2026, after the Arabic text in H. Ritter's edition (Leipzig, 1933), CC BY 4.0. A draft translation: AI-assisted, checked against the Arabic by a second reviewer, not yet scholar-reviewed. 1,522 of 1,600 passages translated; 64 withheld and 14 untranslated gaps are marked in place. Preface + Books I-IV."},picatrixSpanish:{label:"Picatrix — Español (nuestro)",short:"Picatrix ES",lang:"Spanish",files:["data/occult-picatrix-spanish-1.txt","data/occult-picatrix-spanish-2.txt"],source:"Traducción del Estante Sagrado desde el inglés de Celestia / 626 Labs (2026, CC BY 4.0, borrador), asistida por IA."}}},
  soyga:{title:"Book of Soyga (History & Tables)",tradition:"Occult",glyph:"🔢",
    blurb:"John Dee's lost grimoire of thirty-six 36x36 letter tables — unsolved for 400 years until cryptographer Jim Reeds found the generating rule in 1998. History, the Aries table, and the solution.",
    meta:"16th c. Latin · history & tables · English + Español",defaultBook:"SOYGA",
    versions:{english:{label:"English (Holy Shelf historical summary)",short:"History",lang:"English",
      files:["data/occult-book-of-soyga-history.txt"],
      source:"Historical summary by Holy Shelf (2026), not a translation of the full Latin treatise (Aldaraia sive Soyga vocor, British Library Sloane MS 8 and Bodleian Bodley MS 908, public domain). Based on Deborah Harkness's 1994 identification and Jim Reeds's 1998 solution of the tables; the Aries table is regenerated by Reeds's published rule. No ritual procedure reproduced."},soygaSpanish:{label:"Libro de Soyga — Español (nuestro)",short:"Soyga ES",lang:"Spanish",files:["data/occult-book-of-soyga-history-spanish.txt"],source:"Traducción del Estante Sagrado desde el resumen histórico en inglés del Estante Sagrado, asistida por IA."}}},
  honorius:{title:"Sworn Book of Honorius (History)",tradition:"Occult",glyph:"📜",
    blurb:"The Liber juratus Honorii — the oath-bound medieval grimoire whose Seal of God passed through John Dee into all later ceremonial magic. History and structure, no ritual instructions.",
    meta:"13th-14th c. Latin · history · English + Español",defaultBook:"HONORIUS",
    versions:{english:{label:"English (Holy Shelf historical summary)",short:"History",lang:"English",
      files:["data/occult-sworn-book-honorius-history.txt"],
      source:"Historical summary by Holy Shelf (2026), not a translation. The medieval Latin Liber juratus Honorii is public domain; Joseph H. Peterson's English translation (Ibis Press, 2016) is in copyright and not reproduced. No ritual procedure reproduced."},honoriusSpanish:{label:"Libro Jurado de Honorio — Español (nuestro)",short:"Honorio ES",lang:"Spanish",files:["data/occult-sworn-book-honorius-history-spanish.txt"],source:"Traducción del Estante Sagrado desde el resumen histórico en inglés del Estante Sagrado, asistida por IA."}}},
  petitalbert:{title:"Petit Albert — Small Albert (History)",tradition:"Occult",glyph:"🕯️",
    blurb:"The peddlers' grimoire of 18th-century France, falsely credited to Albertus Magnus: folk magic, remedies, the Hand of Glory, and 400,000 copies a year. History, no spell instructions.",
    meta:"c.1706 French · history · English + Español",defaultBook:"PETITALBERT",
    versions:{english:{label:"English (Holy Shelf historical summary)",short:"History",lang:"English",
      files:["data/occult-petit-albert-history.txt"],
      source:"Historical summary by Holy Shelf (2026), not a translation. Secrets merveilleux de la magie naturelle et cabalistique du Petit Albert (Lyon, c.1702-1706) is public domain. No practical spell instructions reproduced."},petitalbertSpanish:{label:"Petit Albert — Español (nuestro)",short:"Petit Albert ES",lang:"Spanish",files:["data/occult-petit-albert-history-spanish.txt"],source:"Traducción del Estante Sagrado desde el resumen histórico en inglés del Estante Sagrado, asistida por IA."}}},
  shams:{title:"Shams al-Ma'arif — Sun of Knowledge (History & Theory)",tradition:"Occult",glyph:"☀️",
    blurb:"Ahmad al-Buni's science of letters: Arabic letter values, the ninety-nine Beautiful Names, and magic squares — the most famous and feared book of Islamic occultism, in history and theory.",
    meta:"attrib. al-Buni d.1225 · history & theory · English + Español",defaultBook:"SHAMS",
    versions:{english:{label:"English (Holy Shelf historical summary)",short:"History",lang:"English",
      files:["data/occult-shams-al-maarif-history.txt"],
      source:"Historical summary by Holy Shelf (2026), not a translation. The Arabic Shams al-ma'arif attributed to Ahmad al-Buni (d.1225) is public domain; no complete public-domain English translation exists and modern translations are in copyright and not reproduced. The printed greater compilation is largely a 17th-century expansion, as labelled in the text. No summoning or talismanic procedure reproduced."},shamsSpanish:{label:"Shams al-Ma'arif — Español (nuestro)",short:"Shams ES",lang:"Spanish",files:["data/occult-shams-al-maarif-history-spanish.txt"],source:"Traducción del Estante Sagrado desde el resumen histórico en inglés del Estante Sagrado, asistida por IA."}}},
  moreau1797:{title:"Moreau de Saint-Méry on the Vaudoux (1797)",tradition:"Caribbean",glyph:"🐍",
    blurb:"The earliest long printed description of Haitian Vodou: the serpent god, the King and Queen, petitions for freedom, healing and love — a colonial outsider's account, honestly flagged.",
    meta:"1797 selections · St. John 1884 · English",defaultBook:"MOREAU",
    versions:{english:{label:"English (St. John 1884 rendering)",short:"1797",lang:"English",
      files:["data/haiti-vodou-moreau-1797.txt"],
      source:"Moreau de Saint-Méry, Description de Saint-Domingue (1797-98), in Sir Spenser St. John's public-domain English rendering (Hayti, or the Black Republic, 1884/1889), lightly modernized. A hostile colonial outsider account, flagged as such. No ritual procedure reproduced."}}},
  priyeginen:{title:"Priyè Ginen — The Guinea Prayers (Selections)",tradition:"Caribbean",glyph:"🙏",
    blurb:"The great opening prayer of Vodou services, in brief selections: God first, then the saints, the lwa and the ancestors of Ginen. Oral liturgy that varies by house — a reading selection, not a service order.",
    meta:"Oral liturgy · selections · Kreyòl/French/English",defaultBook:"PRIYE",
    versions:{english:{label:"Selections (Kreyòl/French + English)",short:"Selections",lang:"English",
      files:["data/haiti-vodou-priye-ginen.txt"],
      source:"Brief selections: traditional public-domain Catholic prayers and short traditional Kreyòl/French liturgical phrases with Holy Shelf translations (2026, AI-assisted). Not a complete liturgy; living houses' working versions not copied."}}},
  lwa:{title:"The Lwa — Profiles of the Spirits",tradition:"Caribbean",glyph:"🌈",
    blurb:"Legba at the gate, Danbala the serpent, the Ezilis in sweetness and fierceness, Ogou of iron, Baron Samedi laughing in the graveyard. An original summary of Vodou's spirits under Bondye.",
    meta:"Holy Shelf summary · English",defaultBook:"LWA",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/haiti-vodou-lwa-profiles.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted); no modern book copied. Public-domain anchors: Moreau 1797, St. John 1884/89, Ellis 1891, Johnston 1910. Saint correspondences are common, not rules; practice varies by house."}}},
  boiscaiman:{title:"Bois Caïman, 1791 — The Oath and Boukman's Prayer",tradition:"Caribbean",glyph:"🔥",
    blurb:"The night oath tradition holds as the spark of the Haitian Revolution, from the earliest accounts (1814–1824), with Boukman's prayer in Kreyòl and English — and an honest note on what the record does and doesn't prove.",
    meta:"1814–1824 accounts · Kreyòl/English",defaultBook:"CAIMAN",
    versions:{english:{label:"Earliest accounts + prayer",short:"1791",lang:"English",
      files:["data/haiti-vodou-bois-caiman-1791.txt"],
      source:"Dalmas (1814), Métral (1818) and Dumesle, Voyage dans le nord d'Hayti (1824), all public domain; Boukman's prayer in Dumesle's Kreyòl with modern Kreyòl and Holy Shelf English translation. No participant account survives; contested points labelled."}}},
  pataki:{title:"Orisha Patakí — Stories of the Orishas",tradition:"Caribbean",glyph:"🪘",
    blurb:"Creation at Ife, Yemayá mother of the orishas, Changó who did not die, Elegguá's bargain for the sixteen palm nuts — early-recorded tellings retold plainly, with the road from Yorubaland to Cuba.",
    meta:"Retold from PD sources · English",defaultBook:"PATAKI",
    versions:{english:{label:"English (retold, PD sources)",short:"Patakí",lang:"English",
      files:["data/cuban-orisha-pataki-selections.txt"],
      source:"Retellings in new plain English from public-domain sources: Ellis (1894), Dennett (1910), Frobenius (1913). Cabrera, Bascom and other modern works are in copyright and not reproduced. No ritual procedure reproduced."}}},
  ifaodu:{title:"Ifá and the Odù — the Sixteen Signs",tradition:"Caribbean",glyph:"🌴",
    blurb:"The 256 odù and the stories they carry: the sixteen principal signs, the broken calabash of Ife, and Ifá's Cuban lineages. The verses themselves stay with the babalawos — and the file says why.",
    meta:"Summary · English",defaultBook:"IFAODU",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/cuban-ifa-odu-selections.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) from public-domain sources (Dennett 1910, Ellis 1894). No public-domain English corpus of ese Ifá verses exists; none invented, no divination procedure reproduced."}}},
  paloabakua:{title:"Palo Monte & Abakuá",tradition:"Caribbean",glyph:"🐆",
    blurb:"Cuba's Kongo and Cross River traditions: the nganga and the ramas, the leopard society founded in Regla in 1836, and Sikán, who first heard the voice.",
    meta:"History summary · English",defaultBook:"PALOABK",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/cuban-palo-abakua-history.txt"],
      source:"Original Holy Shelf summary of historical facts (2026, AI-assisted). No firmas, chants, initiation or ritual procedure reproduced."}}},
  jamaicatrad:{title:"Jamaica: Myal, Revival, Kumina & the Maroons",tradition:"Caribbean",glyph:"🥁",
    blurb:"Healing Myal, feared Obeah, Revival Zion and Pukkumina, Kongo Kumina of St Thomas, the duppy and the nine-night, and Queen Nanny's Maroons — Jamaica's African religions in their own names.",
    meta:"Summary from PD sources · English",defaultBook:"JAMTRAD",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/caribbean-jamaica-traditions.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) grounded in public-domain sources: Beckwith, Black Roadways (1929), Jekyll (1907), Dallas (1803). No ritual procedure reproduced; Maroon inner practice not described."}}},
  divisiones21:{title:"Las 21 Divisiones & Gagá",tradition:"Caribbean",glyph:"🕯️",
    blurb:"The Twenty-One Divisions of misterios served with saints, palo drums and salves, and the Holy Week gagá bands of the bateyes — the Dominican Republic's oldest continuous religion.",
    meta:"Summary · English",defaultBook:"DOM21",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/caribbean-dominican-21-divisiones-gaga.txt"],
      source:"Original Holy Shelf summary of settled facts (2026, AI-assisted); no public-domain scripture exists and classic ethnographies are in copyright. Practice varies by house and region. No ritual procedure reproduced."}}},
  trinidadorisha:{title:"Trinidad Orisha & Spiritual Baptists",tradition:"Caribbean",glyph:"🥁",
    blurb:"Yoruba orisha feasts and the Shouter Baptists' mourning journeys — two overlapping Afro-Trinidadian faiths, summarised.",
    meta:"Summary · English",defaultBook:"TRINIDAD",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/caribbean-trinidad-orisha-spiritual-baptist.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted); modern ethnographies are in copyright and not reproduced. No ritual procedure reproduced."}}},
  espiritismo:{title:"Puerto Rican Espiritismo",tradition:"Caribbean",glyph:"🤍",
    blurb:"Kardec's Spiritism on the island: the mesa blanca, its centros and mediums, from the 1860s to the diaspora.",
    meta:"Summary · English",defaultBook:"ESPIRITISMO",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/caribbean-puerto-rico-espiritismo.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted); Kardec's works (1857-68) are public domain, modern ethnographies in copyright and not reproduced."}}},
  quimbois:{title:"Quimbois of Martinique & Guadeloupe",tradition:"Caribbean",glyph:"🌿",
    blurb:"Healers, night beings, and the quimboiseur beside the Catholic church, with Lafcadio Hearn's 1890 testimony.",
    meta:"Summary + Hearn 1890 · English",defaultBook:"QUIMBOIS",
    versions:{english:{label:"English (summary + Hearn 1890)",short:"Hearn",lang:"English",
      files:["data/caribbean-martinique-quimbois-hearn.txt"],
      source:"Holy Shelf summary with brief verbatim quotations from Lafcadio Hearn, Two Years in the French West Indies (1890), public domain. No spell procedure reproduced."}}},
  winti:{title:"Winti of Suriname",tradition:"Caribbean",glyph:"🌬️",
    blurb:"Anana and the spirits of earth, water, forest, and sky — with Stedman's 1796 account of the winty-play.",
    meta:"Summary + Stedman 1796 · English",defaultBook:"WINTI",
    versions:{english:{label:"English (summary + Stedman 1796)",short:"Stedman",lang:"English",
      files:["data/caribbean-suriname-winti-stedman.txt"],
      source:"Holy Shelf summary with brief verbatim quotations from John Gabriel Stedman, Narrative of a Five Years' Expedition against the Revolted Negroes of Surinam (1796), public domain. No ritual procedure reproduced."}}},
  garifuna:{title:"The Garifuna Dügü",tradition:"Caribbean",glyph:"🛶",
    blurb:"The Garínagu and their ancestors: the buyei, the gubida, and the great multi-day dügü of healing and homecoming.",
    meta:"Summary · English",defaultBook:"GARIFUNA",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/caribbean-garifuna-dugu.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted); modern ethnographies are in copyright and not reproduced. No ritual procedure reproduced."}}},
  dreaming:{title:"The Dreaming & Songlines",tradition:"Aboriginal Australian",glyph:"🎵",
    blurb:"Tjukurrpa and the sung maps of Country: ancestral beings, law and land in one living order, among the oldest continuous religions on Earth — public teaching only.",
    meta:"Holy Shelf summary · English",defaultBook:"DREAMING",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/australia-dreaming-songlines.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public teaching; no secret/sacred restricted knowledge reproduced. Colonial sources flagged where used."}}},
  rainbowserpent:{title:"The Rainbow Serpent",tradition:"Aboriginal Australian",glyph:"🌈",
    blurb:"The great serpent of water and creation under many regional names — Ngalyod, Witj and more — and why 'Rainbow Serpent' itself is an outsider's umbrella term.",
    meta:"Holy Shelf summary · English",defaultBook:"RAINBOW",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/australia-rainbow-serpent.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths; no restricted ceremonial detail reproduced."}}},
  wandjina:{title:"The Wandjina of the Kimberley",tradition:"Aboriginal Australian",glyph:"☁️",
    blurb:"Rain and cloud ancestors painted on Kimberley rock shelters, repainted by their custodians — Worrorra, Ngarinyin and Wunambal Gaambera Country.",
    meta:"Holy Shelf summary · English",defaultBook:"WANDJINA",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/australia-wandjina.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public material; Grey 1841 colonial record flagged; no restricted detail reproduced."}}},
  skyfathers:{title:"Baiame, Daramulum & Bunjil — Sky Ancestors",tradition:"Aboriginal Australian",glyph:"🦅",
    blurb:"South-eastern sky ancestors and the colonial 'high god' debate: Baiame, Daramulum, Bunjil the eagle, and the Altjira misconception.",
    meta:"Holy Shelf summary · English",defaultBook:"SKYFATHERS",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/australia-sky-fathers.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted); Howitt 1904 public domain, colonial framing flagged; no restricted initiation detail reproduced."}}},
  arnhemsisters:{title:"Arnhem Land: The Djanggawul & Wawalag Sisters",tradition:"Aboriginal Australian",glyph:"🌊",
    blurb:"Yolngu creation sisters in their public outlines — the Djanggawul who shaped the land, the Wawalag sisters and Witj the serpent. Deeper layers are restricted and omitted.",
    meta:"Public outlines · English",defaultBook:"ARNHEM",
    versions:{english:{label:"English (public outlines)",short:"Summary",lang:"English",
      files:["data/australia-arnhem-sisters.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public versions only; restricted ceremonial knowledge deliberately omitted."}}},
  tagai:{title:"Tagai — Hero of the Torres Strait",tradition:"Aboriginal Australian",glyph:"⭐",
    blurb:"The Torres Strait Islander star hero whose constellation orders sea, season and garden, with Malu, Bomai and the Zugub ancestors.",
    meta:"Holy Shelf summary · English",defaultBook:"TAGAI",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/australia-tagai.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted); Haddon Cambridge Expedition 1898-99 public domain, colonial context flagged; no restricted detail reproduced."}}},
  spencergillen:{title:"Spencer & Gillen (1899) — Public Material",tradition:"Aboriginal Australian",glyph:"📖",
    blurb:"The famous Central Australian ethnography and the word Alcheringa — its influence, its colonial limits, and why its restricted material is not reproduced here.",
    meta:"1899 selections + summary · English",defaultBook:"SPENCERGILLEN",
    versions:{english:{label:"English (summary + 1899 quotes)",short:"1899",lang:"English",
      files:["data/australia-spencer-gillen-1899.txt"],
      source:"Holy Shelf summary with brief quotations from Spencer & Gillen, The Native Tribes of Central Australia (1899), public domain. Colonial source, flagged; secret/sacred restricted material published historically is deliberately not reproduced."}}},
  ausmyths:{title:"Early Australian Myths (Parker 1896)",tradition:"Aboriginal Australian",glyph:"🌙",
    blurb:"Public myths retold from K. Langloh Parker's Australian Legendary Tales and contemporaries: bunyip, moon, Pleiades, flood and the origin of death.",
    meta:"Retold from PD sources · English",defaultBook:"AUSMYTHS",
    versions:{english:{label:"English (retold, PD sources)",short:"Myths",lang:"English",
      files:["data/australia-early-myths-parker.txt"],
      source:"Retellings in new plain English from public-domain sources: Parker, Australian Legendary Tales (1896), Howitt and Mathews; colonial-era collection flagged, source given per chapter."}}},
  skywoman:{title:"Sky Woman & Turtle Island — Haudenosaunee",tradition:"Canadian Indigenous",glyph:"🐢",
    blurb:"Sky Woman falls to the waters, the animals build Turtle Island, and the Thanksgiving Address gives thanks to all of creation — public outline.",
    meta:"Holy Shelf summary · English",defaultBook:"SKYWOMAN",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/canada-haudenosaunee-sky-woman.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public Haudenosaunee teaching; no restricted ceremonial detail reproduced. Colonial sources flagged where used."}}},
  greatlaw:{title:"The Great Law of Peace",tradition:"Canadian Indigenous",glyph:"🕊️",
    blurb:"The Peacemaker, Hiawatha and Jigonhsasee bury the weapons under the Tree of Peace — the Haudenosaunee Confederacy and its wampum constitution.",
    meta:"Holy Shelf summary · English",defaultBook:"GREATLAW",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/canada-great-law-of-peace.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; no verbatim recitation text or restricted detail reproduced."}}},
  sevenfires:{title:"Seven Fires & Nanabozho — Anishinaabe",tradition:"Canadian Indigenous",glyph:"🔥",
    blurb:"The Seven Fires prophecy and migration west, Nanabozho the trickster-creator, and the Three Fires peoples — public outline only.",
    meta:"Holy Shelf summary · English",defaultBook:"SEVENFIRES",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/canada-anishinaabe-seven-fires.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public outlines; Midewiwin mentioned publicly only, no restricted detail reproduced."}}},
  sedna:{title:"Sedna, Raven & the Northern World — Inuit",tradition:"Canadian Indigenous",glyph:"🌊",
    blurb:"Sedna the sea mother whose fingers became the sea mammals, Raven the creator, and Inuit cosmology from Rasmussen to Nunavut.",
    meta:"Holy Shelf summary · English",defaultBook:"SEDNA",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/canada-inuit-sedna-raven.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted); Rasmussen and Boas early sources flagged as colonial-era records; no ritual procedure reproduced."}}},
  haidaraven:{title:"Haida Raven — Stealing the Light",tradition:"Canadian Indigenous",glyph:"🐦‍⬛",
    blurb:"Raven steals the light, crests carry hereditary rights, and the potlatch survives its 1884–1951 ban — Haida Gwaii public traditions.",
    meta:"Holy Shelf summary · English",defaultBook:"HAIDARAVEN",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/canada-haida-raven.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; Swanton/Boas public-domain sources flagged as colonial-era."}}},
  nwcoast:{title:"Northwest Coast — Kwakwaka'wakw, Nuu-chah-nulth, Tsimshian",tradition:"Canadian Indigenous",glyph:"🛶",
    blurb:"Transformer, Salmon People, big houses and crests — public outlines of the Northwest Coast peoples, suppression and return.",
    meta:"Holy Shelf summary · English",defaultBook:"NWCOAST",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/canada-northwest-coast.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public outlines; no restricted winter ceremonial detail reproduced; early ethnographies flagged."}}},
  napi:{title:"Cree, Blackfoot & Dene Stories",tradition:"Canadian Indigenous",glyph:"🦬",
    blurb:"Wisahkecahk, Napi the Old Man, Yamoria and the earth-diver — Plains and northern public tales, treaties and survival.",
    meta:"Holy Shelf summary · English",defaultBook:"NAPI",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/canada-cree-blackfoot-dene.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public tales and history; no restricted ceremonial detail reproduced."}}},
  metis:{title:"Métis Stories — Michif, Rougarou & Red River",tradition:"Canadian Indigenous",glyph:"🎻",
    blurb:"A people born of the fur trade: Michif language, Riel and Red River, rougarou and Ti-Jean tales, fiddle culture and revival.",
    meta:"Holy Shelf summary · English",defaultBook:"METIS",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/canada-metis-stories.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history and folklore; no modern text reproduced."}}},
  wendigo:{title:"The Wendigo — Northern Algonquian Traditions",tradition:"Canadian Indigenous",glyph:"❄️",
    blurb:"Wiindigoo in its real northern context — winter, hunger, greed and community law — not the pop-culture monster.",
    meta:"Holy Shelf summary · English",defaultBook:"WENDIGO",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/canada-wendigo-northern.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted), respectful public outline; colonial and missionary framing flagged; no sensational detail."}}},
  dinecreation:{title:"Diné Creation — Emergence & Changing Woman",tradition:"Native American",glyph:"🦅",
    blurb:"Emergence through the worlds, Changing Woman and the Hero Twins, the four sacred mountains and hózhó — public outline.",
    meta:"Holy Shelf summary · English",defaultBook:"DINE",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/native-dine-creation.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ceremonial detail reproduced. Colonial sources flagged where used."}}},
  hopi:{title:"Hopi, Pueblo & Zuni Emergence",tradition:"Native American",glyph:"🌽",
    blurb:"Spider Woman, Maasaw, clan migrations and katsinam in public outline, the 1680 Pueblo Revolt, and sovereign Pueblo nations today.",
    meta:"Holy Shelf summary · English",defaultBook:"HOPI",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/native-hopi-pueblo-emergence.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ceremonial detail reproduced. Colonial sources flagged where used."}}},
  lakota:{title:"Lakota — White Buffalo Calf Woman",tradition:"Native American",glyph:"🦬",
    blurb:"The White Buffalo Calf Woman and the sacred pipe, the Seven Sacred Rites in public outline, Black Elk, and buffalo return.",
    meta:"Holy Shelf summary · English",defaultBook:"LAKOTA",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/native-lakota-white-buffalo.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ceremonial detail reproduced. Colonial sources flagged where used."}}},
  ghostdance:{title:"The Ghost Dance & Wovoka",tradition:"Native American",glyph:"🕊️",
    blurb:"Wovoka's 1889 vision, the dance's spread, Wounded Knee 1890, suppression and legacy — Mooney 1896 flagged.",
    meta:"Holy Shelf summary · English",defaultBook:"GHOSTDANCE",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/native-ghost-dance.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ceremonial detail reproduced. Colonial sources flagged where used."}}},
  handsomelake:{title:"The Code of Handsome Lake",tradition:"Native American",glyph:"🌲",
    blurb:"The Seneca prophet's 1799 visions and the Gaiwiio — temperance, family, land — and the Longhouse religion today.",
    meta:"Holy Shelf summary · English",defaultBook:"HANDSOME",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/native-handsome-lake-code.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ceremonial detail reproduced. Colonial sources flagged where used."}}},
  cherokeeapache:{title:"Cherokee & Apache Stories",tradition:"Native American",glyph:"⭐",
    blurb:"Cherokee water-beetle creation, Selu and Sequoyah, Trail of Tears; Apache White Painted Woman, Geronimo, nations today.",
    meta:"Holy Shelf summary · English",defaultBook:"CHERAPACHE",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/native-cherokee-apache.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ceremonial detail reproduced. Colonial sources flagged where used."}}},
  californiatribes:{title:"California Tribes — Creation Cycles",tradition:"Native American",glyph:"🌉",
    blurb:"Chumash, Maidu, Miwok, Pomo and Modoc beginnings, Kuksu in public outline, missions and genocide, survival and revival.",
    meta:"Holy Shelf summary · English",defaultBook:"CALTRIBES",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/native-california-tribes.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ceremonial detail reproduced. Colonial sources flagged where used."}}},
  peyotechurch:{title:"Peyote & the Native American Church",tradition:"Native American",glyph:"🌵",
    blurb:"Deep history, Quanah Parker, the Church founded 1918, legal battles to the 1994 amendments, conservation today.",
    meta:"Holy Shelf summary · English",defaultBook:"PEYOTE",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/native-peyote-church.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ceremonial detail reproduced. Colonial sources flagged where used."}}},
  kalevala:{title:"Kalevala",tradition:"Finnish",glyph:"🎵",
    blurb:"Finland's epic — Väinämöinen sings the world into order, Ilmarinen forges the sampo, Lemminkäinen courts death.",
    meta:"50 runos complete · English",defaultBook:"KALEVALA",
    versions:{crawford:{label:"English — Crawford (1888)",short:"Crawford",lang:"English",
      files:["data/nordic-kalevala-crawford-1.txt","data/nordic-kalevala-crawford-2.txt"],
      source:"Kalevala, compiled by Elias Lönnrot from Finnish/Karelian oral poetry, translated by John Martin Crawford (1888), public domain, Project Gutenberg #5186. Complete 50 runos; chapter = runo, verse = six verse lines."}}},
  volsunga:{title:"Volsunga Saga",tradition:"Norse",glyph:"🐉",
    blurb:"Sigurd, Fafnir the dragon, Brynhild, and the curse of Andvari's gold — the Norse root of the Nibelung legend.",
    meta:"43 chapters complete · English",defaultBook:"VOLSUNGA",
    versions:{morris:{label:"English — Morris & Magnússon (1870)",short:"Morris",lang:"English",
      files:["data/nordic-volsunga-morris.txt"],
      source:"Volsunga Saga, translated by William Morris and Eiríkr Magnússon (1870), public domain, Project Gutenberg #1152. Complete chapters 1-43, primary text only."}}},
  hervarar:{title:"Hervarar Saga",tradition:"Norse",glyph:"🗡️",
    blurb:"Hervör wakes her father in the grave-mound to claim Tyrfing, the cursed dwarf-forged sword.",
    meta:"Complete · English",defaultBook:"HERVARAR",
    versions:{kershaw:{label:"English — Kershaw (1921)",short:"Kershaw",lang:"English",
      files:["data/nordic-hervarar.txt"],
      source:"Hervarar Saga ok Heiðreks, translated by Nora Kershaw (1921), public domain in the USA, Project Gutenberg #33471. Chapters 1-16 plus appendix as chapter 17, primary text only."}}},
  beowulf:{title:"Beowulf",tradition:"Norse",glyph:"🛡️",
    blurb:"The Anglo-Saxon epic of Danes and Geats — Grendel, his mother, and the dragon, in alliterative verse.",
    meta:"Complete poem · English",defaultBook:"BEOWULF",
    versions:{gummere:{label:"English verse — Gummere (1909)",short:"Gummere",lang:"English",
      files:["data/nordic-beowulf-gummere.txt"],
      source:"Beowulf, translated by Francis Barton Gummere (1909), public domain, Project Gutenberg #981. Prelude and Fitts I-XLI complete; chapter = fitt."}}},
  heimskringla:{title:"Heimskringla (Selections)",tradition:"Norse",glyph:"👑",
    blurb:"Snorri's kings of Norway — Odin and the Ynglings, Harald Fairhair, and the Christianization under the Olafs.",
    meta:"Selections · English",defaultBook:"HEIMSKRINGLA",
    versions:{laing:{label:"English — Laing (1844)",short:"Laing",lang:"English",
      files:["data/nordic-heimskringla-laing.txt"],
      source:"Heimskringla by Snorri Sturluson, translated by Samuel Laing (1844), public domain. Selections only: 63 complete chapters from Ynglinga Saga and the sagas of Harald Fairhair, Olaf Tryggvason, and Olaf Haraldsson, listed in the file header."}}},
  saminoaidi:{title:"Sámi Noaidi — Public History",tradition:"Sámi",glyph:"🦌",
    blurb:"Sámi shamans, sieidi sacred places, drums and joik — suppression under missionaries and revival today.",
    meta:"Holy Shelf summary · English",defaultBook:"SAMI",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/nordic-sami-noaidi.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; no ritual procedure or restricted detail. Colonial sources flagged."}}},
  kumulipo:{title:"The Kumulipo — Hawaiʻi Creation Chant",tradition:"Pacific",glyph:"🌌",
    blurb:"Sixteen wā from pō to ao — cosmos, gods, and humans in one genealogy; Liliʻuokalani 1897.",
    meta:"Holy Shelf summary · English",defaultBook:"KUMULIPO",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/pacific-kumulipo.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ceremonial detail reproduced. Colonial sources flagged where used."}}},
  hawaiigods:{title:"Pele & the Gods of Hawaiʻi",tradition:"Pacific",glyph:"🌋",
    blurb:"Pele, Kāne, Kū, Lono and Kanaloa, the kapu system, heiau and hula, and revival.",
    meta:"Holy Shelf summary · English",defaultBook:"HAWAII",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/pacific-hawaii-gods.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ceremonial detail reproduced. Colonial sources flagged where used."}}},
  tagaloa:{title:"Tagaloa — Samoa & Tonga",tradition:"Pacific",glyph:"🌊",
    blurb:"Tagaloa creation, chiefs and genealogy, faʻa Samoa, lotu, and the Tongan monarchy.",
    meta:"Holy Shelf summary · English",defaultBook:"TAGALOA",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/pacific-samoa-tonga.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ceremonial detail reproduced. Colonial sources flagged where used."}}},
  maori:{title:"Māori — Rangi, Papa & Māui",tradition:"Pacific",glyph:"🪝",
    blurb:"Sky father and earth mother parted, Māui fishes up islands, whakapapa, Te Tiriti, revival.",
    meta:"Holy Shelf summary · English",defaultBook:"MAORI",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/pacific-maori.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ceremonial detail reproduced. Colonial sources flagged where used."}}},
  taaroa:{title:"Taʻaroa — Tahiti",tradition:"Pacific",glyph:"🐚",
    blurb:"Taʻaroa in the shell creates the world; ʻOro, marae, ʻarioi, Pomare and missionaries.",
    meta:"Holy Shelf summary · English",defaultBook:"TAAROA",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/pacific-tahiti.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ceremonial detail reproduced. Colonial sources flagged where used."}}},
  rapanui:{title:"Rapa Nui — Moai & Rongorongo",tradition:"Pacific",glyph:"🗿",
    blurb:"Hotu Matuʻa, the moai, undeciphered rongorongo, birdman, slave raids, and revival.",
    meta:"Holy Shelf summary · English",defaultBook:"RAPANUI",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/pacific-rapa-nui.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ceremonial detail reproduced. Colonial sources flagged where used."}}},
  johnfrum:{title:"John Frum — Vanuatu",tradition:"Pacific",glyph:"✈️",
    blurb:"Tanna, kastom, WWII, the John Frum movement, cargo-cult label critique, independence.",
    meta:"Holy Shelf summary · English",defaultBook:"JOHNFUM",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/pacific-john-frum.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ceremonial detail reproduced. Colonial sources flagged where used."}}},
  melanesia:{title:"Melanesia — Ancestors & Exchange",tradition:"Pacific",glyph:"🐚",
    blurb:"PNG and Melanesia: ancestors, big-men, kula and moka exchange, missions and kastom revival.",
    meta:"Holy Shelf summary · English",defaultBook:"MELANESIA",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/pacific-melanesia.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ceremonial detail reproduced. Colonial sources flagged where used."}}},
  andean:{title:"Andean Traditions — Inca, Quechua & Aymara",tradition:"South American",glyph:"☀️",
    blurb:"Inti, Viracocha, Pachamama, Apu mountain spirits, Inti Raymi, quipu and ayni — living Andean heritage.",
    meta:"Holy Shelf summary · English",defaultBook:"ANDEAN",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/south-american-andean.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no ritual or ayahuasca procedure reproduced. Colonial sources flagged where used."}}},
  huarochiri:{title:"Huarochirí Manuscript & Garcilaso",tradition:"South American",glyph:"🦊",
    blurb:"Quechua myths written c.1600 — Pariacaca, Chaupiñamca, Cuniraya — and Garcilaso's Royal Commentaries, described.",
    meta:"Holy Shelf summary · English",defaultBook:"HUAROCHIRI",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/south-american-huarochiri.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no ritual or ayahuasca procedure reproduced. Colonial sources flagged where used."}}},
  kogimuisca:{title:"Kogi, Arhuaco & Muisca",tradition:"South American",glyph:"🏔️",
    blurb:"Sierra Nevada Mamos, Aluna and the younger-brother warning; Muisca Bachué, Bochica and El Dorado.",
    meta:"Holy Shelf summary · English",defaultBook:"KOGI",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/south-american-kogi-muisca.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no ritual or ayahuasca procedure reproduced. Colonial sources flagged where used."}}},
  mapuche:{title:"Mapuche — People of the Land",tradition:"South American",glyph:"🌿",
    blurb:"Ngenechen, machi, the kultrún cosmos, nguillatún, the Arauco War, and language revival in Chile and Argentina.",
    meta:"Holy Shelf summary · English",defaultBook:"MAPUCHE",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/south-american-mapuche.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no ritual or ayahuasca procedure reproduced. Colonial sources flagged where used."}}},
  guarani:{title:"Guaraní — Ñande Ru & the Land Without Evil",tradition:"South American",glyph:"🌙",
    blurb:"Ñande Ru, Tupã, Pombero folklore, the search for Yvy Marae'ÿ, Jesuit missions, and a living national language.",
    meta:"Holy Shelf summary · English",defaultBook:"GUARANI",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/south-american-guarani.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no ritual or ayahuasca procedure reproduced. Colonial sources flagged where used."}}},
  amazonia:{title:"Amazonia — Forest Peoples & Songs",tradition:"South American",glyph:"🌳",
    blurb:"Yanomami, Shipibo-Konibo icaros as songs, Asháninka, forest spirits, and the defense of the river world.",
    meta:"Holy Shelf summary · English",defaultBook:"AMAZONIA",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/south-american-amazonia.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no ritual or ayahuasca procedure reproduced. Colonial sources flagged where used."}}},
  candomble:{title:"Candomblé in Brazil",tradition:"South American",glyph:"🌊",
    blurb:"Ketu, Angola and Jêje nations, terreiros, orixás, syncretism, persecution, recognition, and Iemanjá's festival.",
    meta:"Holy Shelf summary · English",defaultBook:"CANDOMBLE",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/south-american-candomble.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no ritual or ayahuasca procedure reproduced. Colonial sources flagged where used."}}},
  umbandaspiritism:{title:"Umbanda & Brazilian Spiritism",tradition:"South American",glyph:"🕯️",
    blurb:"Caboclos and pretos-velhos, Zélio Fernandino 1908, Kardec in Brazil, Chico Xavier, Santo Daime outline.",
    meta:"Holy Shelf summary · English",defaultBook:"UMBANDA",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/south-american-umbanda-spiritism.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no ritual or ayahuasca procedure reproduced. Colonial sources flagged where used."}}},
  folksaints:{title:"Folk Saints — Difunta Correa, Gauchito Gil, María Lionza",tradition:"South American",glyph:"🛣️",
    blurb:"Roadside shrines and folk Catholic devotion in Argentina and Venezuela.",
    meta:"Holy Shelf summary · English",defaultBook:"FOLKSAINTS",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/south-american-folk-saints.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no ritual or ayahuasca procedure reproduced. Colonial sources flagged where used."}}},
  bardothodol:{title:"The Tibetan Book of the Dead (Bardo Thodol)",tradition:"Buddhism",glyph:"🕯️",
    blurb:"The Bardo Thodol, 'liberation by hearing in the intermediate state': instructions read to the dying and dead through the Clear Light, the peaceful and wrathful deities of the fourteen days, and the Sidpa Bardo of seeking rebirth, with the appendix paths of good wishes. Primary text only, in Lama Kazi Dawa-Samdup's rendering as edited by W. Y. Evans-Wentz (1927) — the historic first English version, whose editor coined the English title and framed it through Theosophy in his omitted introduction; later translations differ.",
    meta:"Tibetan Buddhism · Bardo Thodol · Evans-Wentz / Dawa-Samdup, 1927 · primary text, introduction and notes omitted",defaultBook:"BARDO",
    versions:{evanswentz1927:{label:"Evans-Wentz / Dawa-Samdup (1927)",short:"Evans-Wentz 1927",lang:"English",
      files:["data/buddhist-bardo-thodol.txt"],
      source:"Internet Archive TheTibetanBookOfTheDead_20160730 (Summum e-book of the edited translation from the first edition, Oxford University Press 1927), cross-checked against the 1927 scan tibetanbookofdea0000unse_w2j5. Public domain in the USA (pre-1930); Evans-Wentz died 1965, life-plus-70 caveat. Introduction, commentary and footnotes stripped."}}},
  milarepa:{title:"Milarepa: Songs and Hymns (Selections)",tradition:"Buddhism",glyph:"🏔️",
    blurb:"Selections — twenty-two songs and hymns from Tibet's Great Yogi Milarepa, the Jetsun-Kahbum biography, in Lama Kazi Dawa-Samdup's rendering as edited by W. Y. Evans-Wentz (1928): the Hymn of Firm Resolution, the Five Comforts, songs to his aunt and sister, the song to the Geshe, the Dakinis' hymn and his final testament, with songs by Marpa and Dagmema as the biography gives them. Not the whole biography and not the complete Hundred Thousand Songs; introduction and footnotes omitted.",
    meta:"Tibetan Buddhism · Jetsun-Kahbum selections · Evans-Wentz / Dawa-Samdup, 1928 · 22 songs",defaultBook:"MILAREPA",
    versions:{evanswentz1928:{label:"Evans-Wentz / Dawa-Samdup (1928), selections",short:"Evans-Wentz 1928",lang:"English",
      files:["data/buddhist-milarepa-songs.txt"],
      source:"Internet Archive dli.ministry.06735, OCR of Tibet's Great Yogi Milarepa first edition (Oxford University Press, 1928). Public domain in the USA (pre-1930); Evans-Wentz died 1965, life-plus-70 caveat. Selections only; 1951 second-edition matter and Chang 1962 not used; introduction, annotations and footnotes stripped."}}},
  platformsutra:{title:"The Platform Sutra of Huineng",tradition:"Buddhism",glyph:"🪷",
    blurb:"The life and sermons of Huineng, Sixth Patriarch of Chan: the illiterate firewood-seller whose verse outshone the senior monk's, the midnight transmission of robe and bowl, and the teaching of sudden awakening — see your own nature and you are Buddha. The only Chinese work honored with the name 'sutra.' This is Dwight Goddard's abridged reader's edition (1932), based on Wong Mou-lam's first English translation (1930) — edited and shortened, not the complete text.",
    meta:"9 chapters, abridged · Wong Mou-lam 1930, ed. Goddard 1932 · English",defaultBook:"PLATFORM",
    versions:{english:{label:"English (Wong Mou-lam 1930, abridged by Goddard 1932)",short:"Wong–Goddard 1932",lang:"English",
      files:["data/buddhist-platform-sutra-wong-goddard.txt"],
      source:"Sutra of the Sixth Patriarch, in Dwight Goddard (ed.), A Buddhist Bible, first edition (Thetford, Vermont, 1932), pp. 214-316: 'Based Upon Wong Mou-lam's Translation, Edited and Interpreted.' Wong Mou-lam's translation was first published at Shanghai in 1930 (Yu Ching Press); Wong died in 1934 and the 1930 publication is public domain. Goddard's 1932 first edition is public domain in the United States because its copyright was not renewed. Honest label: Goddard edited, interpreted and abridged Wong into nine chapters (the received Zongbao text has ten), cutting repetitious passages — a reader's edition, not Wong's complete or unaltered text; no clean scan of the 1930 original was located, and the Humphreys revision (1944/1952) and Yampolsky (1967) are in copyright and were not used. Goddard's preface and editor's notes omitted; paragraphs numbered as verses. Etext via the Internet Sacred Text Archive."}}},
  mumonkan:{title:"The Gateless Gate (Mumonkan)",tradition:"Buddhism",glyph:"🚪",
    blurb:"Forty-eight Zen koans gathered by Wumen Huikai in 1228, each with his own sharp comment and verse — beginning with Joshu's 'Mu' to the question whether a dog has Buddha-nature, and including Nansen cutting the cat and the sound of one hand's ancestors. A 49th case, Amban's Addition, closes the book. Senzaki and Reps' plain-spoken 1934 translation, the one that carried Zen to the Beat generation.",
    meta:"48 cases + Amban's Addition · Senzaki & Reps 1934 · English",defaultBook:"MUMONKAN",
    versions:{english:{label:"English (Senzaki & Reps 1934)",short:"Senzaki–Reps 1934",lang:"English",
      files:["data/buddhist-mumonkan-senzaki-reps.txt"],
      source:"The Gateless Gate by Ekai, called Mu-mon (Wumen Huikai, compiled 1228), translated by Nyogen Senzaki and Paul Reps (Los Angeles: John Murray, 1934). Public domain in the United States because the 1934 copyright (registered 29 January 1934) was not renewed in 1961-62, as tagged by English Wikisource and the Internet Sacred Text Archive; Blyth's and later translations are in copyright and were not used. All 48 cases with Mumon's comment and verse, plus the 49th, Amban's Addition (1246); Mumon's preface and afterword are not in the 1934 translation. The 1934 edition swaps cases 37 and 38 against the Chinese order and uses Japanese names (Joshu = Zhaozhou); kept as printed. Etext: English Wikisource."}}},
  dogen:{title:"Dogen — Selections (Summary)",tradition:"Buddhism",glyph:"🌕",
    blurb:"Dogen (1200-1253), founder of Japanese Soto Zen, in three essential writings: Genjokoan, where studying the self is forgetting the self; Uji, where being itself is time; and the Zazengi, his instructions for seated meditation. No public-domain English translation of Dogen exists, so this shelf holds an honest summary in our own words — clearly labeled, not a translation and not Dogen's wording.",
    meta:"Genjokoan · Uji · Zazengi · AI-assisted summary, not a translation · English",defaultBook:"DOGEN",
    versions:{english:{label:"English (AI-assisted summary — not a translation)",short:"Summary",lang:"English",
      files:["data/buddhist-dogen-selections-summary.txt"],
      source:"Original AI-assisted summary, written for this shelf, of Dogen's Genjokoan (1233) and Uji (1240) from the Shobogenzo and of his Zazengi instructions (Fukanzazengi, 1227, and the Zazengi fascicle). There is no public-domain English translation of Dogen: Nishijima & Cross (1994-99), Tanahashi (2010), Waddell & Abe (2002) and Masunaga (1958) are all in copyright and none was copied. The Japanese originals are public domain. This is a summary in our own words, not a translation; each chapter opens by saying so."}}},
  lalitavistara:{title:"Lalitavistara (Selections)",tradition:"Buddhism",glyph:"🪷",
    blurb:"The Mahayana life of the Buddha in its most ornate telling: the gods ask for the story, the Bodhisattva descends from Tushita into Maya's womb, and the child is born at Lumbini and takes his seven steps. Selections from chapters 1, 6, and 7 in Rajendralala Mitra's 1881-86 translation — Mitra translated only chapters 1-15 of 27, and this is a further selection, not the complete sutra.",
    meta:"Mahayana sutra · selections, ch. 1, 6, 7 · Mitra trans. 1881-86 (public domain)",defaultBook:"LALITA",
    versions:{mitra1881:{label:"Mitra 1881-86 (selections)",short:"Mitra",lang:"English",
      files:["data/buddhist-lalitavistara-mitra.txt"],
      source:"Rajendralala Mitra, trans., The Lalita-vistara, or Memoirs of the Early Life of Sakya Sinha, Bibliotheca Indica (Asiatic Society of Bengal, Calcutta, 1881-1886). Public domain. Mitra covers chapters 1-15 only; selections here are chapters 1, 6, 7 in part. Notes and summaries omitted."}}},
  nagarjuna:{title:"Nagarjuna: Root Verses on the Middle Way",tradition:"Buddhism",glyph:"☸️",
    blurb:"All 27 chapters of the Mulamadhyamakakarika, the founding text of Madhyamaka: causation, motion, the self, the four noble truths, and nirvana examined and found empty of own-being — and emptiness itself defended as the middle path. A new AI-assisted translation from the public-domain Sanskrit, honestly labeled; not a scholarly edition.",
    meta:"Madhyamaka · complete, 27 chapters, 448 verses · AI-assisted translation from Sanskrit",defaultBook:"NAGARJUNA",
    versions:{"ai-sanskrit":{label:"AI-assisted from Sanskrit",short:"AI/Sanskrit",lang:"English",
      files:["data/buddhist-nagarjuna.txt"],
      source:"Original AI-assisted English translation made for Holy Shelf from the public-domain Sanskrit verses (2nd-3rd c. CE), verse order checked against the GRETIL e-text. Not the Garfield or Siderits translations (in copyright). Chapter 3 verse 7 included as in GRETIL; some editions omit it."}}},
  shantideva:{title:"Shantideva: The Way of the Bodhisattva (Selections)",tradition:"Buddhism",glyph:"🌕",
    blurb:"The great Mahayana poem of the bodhisattva path: praise and taking of the Thought of Enlightenment, patience that refuses anger, strength that refuses despair, and wisdom that sees all as void. Selections from chapters 1, 3, 6, 7, and 9 in L. D. Barnett's 1909 prose version — Barnett himself rendered only a little over half the poem, so this is not the complete Bodhicharyavatara.",
    meta:"Mahayana poem · selections, ch. 1, 3, 6, 7, 9 · Barnett trans. 1909 (public domain, abridged)",defaultBook:"SHANTIDEVA",
    versions:{barnett1909:{label:"Barnett 1909 (selections)",short:"Barnett",lang:"English",
      files:["data/buddhist-shantideva-barnett.txt"],
      source:"L. D. Barnett, trans., The Path of Light (Wisdom of the East, 1909), public domain in the US. Barnett's prose version is abridged (a little over half the verses; no chapter 10); selections here are chapters 1, 3, 6 in part, 7 in part, and 9. Paragraph rows are editorial, not verse numbers."}}},
  therigatha:{title:"Therigatha — Psalms of the Sisters",tradition:"Buddhism",glyph:"🪷",
    blurb:"Verses of the first Buddhist nuns — 73 poems of freedom, grief, joy and awakening, in their own voices.",
    meta:"73 poems · 522 verses · English",defaultBook:"THERIGATHA",
    versions:{rhysdavids:{label:"Therigatha — Rhys Davids",short:"Therigatha",lang:"English · 1909",
      files:["data/buddhist-therigatha-rhysdavids.txt"],
      source:"Therigatha (Psalms of the Sisters), translated from Pali by C. A. F. Rhys Davids (Pali Text Society, 1909). Public domain (published 1909; translator died 1942). Text via the Celebration of Women Writers edition, University of Pennsylvania, cross-checked against Internet Archive. Primary poems only: introduction, commentary prose, footnotes and the Samyutta-Nikaya appendix stripped; sister names kept as headings. Chapter = poem (1–73); traditional verse number in parentheses."}}},
  udana:{title:"Udana & Itivuttaka",tradition:"Buddhism",glyph:"☸️",
    blurb:"The Buddha's heartfelt sayings and 'so it was said' teachings — 192 short discourses from the Khuddaka Nikaya.",
    meta:"80 Udana + 112 Itivuttaka discourses · English",defaultBook:"UDANA",
    versions:{sujato:{label:"Udana & Itivuttaka — Sujato",short:"Udana",lang:"English",
      files:["data/buddhist-udana-sujato.txt", "data/buddhist-itivuttaka-sujato.txt"],
      source:"Udana (Heartfelt Sayings) and Itivuttaka (So It Was Said), translated from Pali by Bhikkhu Sujato, published by SuttaCentral and dedicated to the public domain under CC0 1.0 (bilara-data, published branch). Attribution: Bhikkhu Sujato / SuttaCentral. Text unaltered except joining SuttaCentral segments into paragraphs. Chapter = discourse in traditional order; heading gives the traditional reference and title."}}},
  dangun:{title:"Korean Origins — Dangun & Samguk Yusa",tradition:"Korean",glyph:"🐻",
    blurb:"The bear-woman Ungnyeo, Dangun founding Gojoseon, Three Kingdoms myths, and Iryeon's Samguk Yusa.",
    meta:"Holy Shelf summary · English",defaultBook:"DANGUN",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/korea-dangun-samguk.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ritual procedure reproduced. Colonial sources flagged where used."}}},
  mudang:{title:"Mudang — Korean Shamanism",tradition:"Korean",glyph:"🥁",
    blurb:"Mudang shamans, gut in public outline, Sanshin, Dokkaebi and Gumiho, suppression and revival.",
    meta:"Holy Shelf summary · English",defaultBook:"MUDANG",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/korea-mudang.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ritual procedure reproduced. Colonial sources flagged where used."}}},
  koreanreligions:{title:"Korean Buddhism, Won & Cheondogyo",tradition:"Korean",glyph:"🪷",
    blurb:"Seon Buddhism, Won Buddhism, Donghak/Cheondogyo, Daejonggyo, and Korea's plural religious landscape.",
    meta:"Holy Shelf summary · English",defaultBook:"KOREAREL",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/korea-religions.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ritual procedure reproduced. Colonial sources flagged where used."}}},
  tengri:{title:"Tengri — Eternal Blue Sky",tradition:"Mongolian",glyph:"🐎",
    blurb:"Tengri, ovoo, Burkhan Khaldun, Chinggis as sacred ancestor, purges and post-1990 revival.",
    meta:"Holy Shelf summary · English",defaultBook:"TENGRI",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/mongolia-tengri.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ritual procedure reproduced. Colonial sources flagged where used."}}},
  secrethistory:{title:"Secret History of the Mongols",tradition:"Mongolian",glyph:"📜",
    blurb:"Alan Qo'a, Temujin's rise, 1206 unification, the yasa, and how the text survived in Chinese transcription.",
    meta:"Holy Shelf summary · English",defaultBook:"SECRETHIST",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/mongolia-secret-history.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ritual procedure reproduced. Colonial sources flagged where used."}}},
  geser:{title:"Geser & Jangar — Steppe Epics",tradition:"Mongolian",glyph:"🏹",
    blurb:"Geser across Tibet, Mongolia and Buryatia, Kalmyk Jangar, oral epic singers, suppression and revival.",
    meta:"Holy Shelf summary · English",defaultBook:"GESER",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/mongolia-geser.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ritual procedure reproduced. Colonial sources flagged where used."}}},
  balihindu:{title:"Bali Hindu & Nyepi",tradition:"Indonesian",glyph:"🌺",
    blurb:"Agama Hindu Dharma, subak water temples, Galungan, Nyepi's day of silence, and living Balinese practice.",
    meta:"Holy Shelf summary · English",defaultBook:"BALIHINDU",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/indonesia-bali.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ritual procedure reproduced. Colonial sources flagged where used."}}},
  wayang:{title:"Wayang & Kejawen — Java",tradition:"Indonesian",glyph:"🎭",
    blurb:"Shadow puppets, the dalang, Ramayana and Mahabharata kakawin, Semar, Kejawen and Sunda Wiwitan.",
    meta:"Holy Shelf summary · English",defaultBook:"WAYANG",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/indonesia-wayang.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ritual procedure reproduced. Colonial sources flagged where used."}}},
  toraja:{title:"Toraja & Dayak Traditions",tradition:"Indonesian",glyph:"🏠",
    blurb:"Aluk Todolo, tongkonan houses, Dayak Kaharingan, longhouses, colonial missions and revival.",
    meta:"Holy Shelf summary · English",defaultBook:"TORAJA",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/indonesia-toraja-dayak.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ritual procedure reproduced. Colonial sources flagged where used."}}},
  walisongo:{title:"Wali Songo — Islam Comes to Java",tradition:"Indonesian",glyph:"🕌",
    blurb:"The nine saints, Sunan Kalijaga, wayang as da'wah, pesantren, and how Java became Muslim.",
    meta:"Holy Shelf summary · English",defaultBook:"WALISONGO",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/indonesia-wali-songo.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ritual procedure reproduced. Colonial sources flagged where used."}}},
  bathala:{title:"Bathala, Anito & Babaylan",tradition:"Filipino",glyph:"🌴",
    blurb:"Precolonial Philippine religion: Bathala, anito, diwata, babaylan priestesses, colonial suppression, revival.",
    meta:"Holy Shelf summary · English",defaultBook:"BATHALA",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/philippines-bathala.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ritual procedure reproduced. Colonial sources flagged where used."}}},
  aswang:{title:"Aswang & Filipino Folklore",tradition:"Filipino",glyph:"🦇",
    blurb:"Aswang, manananggal, tikbalang, kapre and duwende — folklore, belief, colonial accounts, pop culture.",
    meta:"Holy Shelf summary · English",defaultBook:"ASWANG",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/philippines-aswang.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ritual procedure reproduced. Colonial sources flagged where used."}}},
  nazarene:{title:"Black Nazarene & Filipino Catholicism",tradition:"Filipino",glyph:"✝️",
    blurb:"Quiapo's Traslacion, Santo Niño and Sinulog, Simbang Gabi, Iglesia ni Cristo, Aglipayan, Rizalista.",
    meta:"Holy Shelf summary · English",defaultBook:"NAZARENE",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/philippines-nazarene.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ritual procedure reproduced. Colonial sources flagged where used."}}},
  lamang:{title:"Lam-ang, Hudhud & Darangen — Philippine Epics",tradition:"Filipino",glyph:"🎶",
    blurb:"Biag ni Lam-ang, Ifugao Hudhud chant, Maranao Darangen, and oral epic transmission.",
    meta:"Holy Shelf summary · English",defaultBook:"LAMANG",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/philippines-epics.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ritual procedure reproduced. Colonial sources flagged where used."}}},
  dante:{title:"Dante — The Divine Comedy",tradition:"Catholic",glyph:"🔥",
    blurb:"Inferno, Purgatorio, and Paradiso complete in Longfellow's translation: 100 cantos, 14,233 lines, Virgil through Hell and Purgatory, Beatrice through Paradise.",
    meta:"Complete · Longfellow translation",defaultBook:"INFERNO",
    versions:{english:{label:"English (Longfellow)",short:"Longfellow",lang:"English",
      files:["data/dante-inferno-longfellow.txt","data/dante-purgatorio-longfellow.txt","data/dante-paradiso-longfellow.txt"],
      source:"Dante Alighieri, Divine Comedy, translated by Henry Wadsworth Longfellow (1867), public domain via Project Gutenberg #1004. Longfellow renders the terza rima in unrhymed blank verse; tercets grouped with slashes. Arnaut Daniel's Provençal speech in Purgatorio 26 kept as printed."}}},
  cityofgod:{title:"Augustine — The City of God",tradition:"Catholic",glyph:"🏙️",
    blurb:"All 22 books complete: Rome's fall, pagan gods, two cities, and the end of history, in the Dods translation.",
    meta:"Complete · Dods translation",defaultBook:"CITYGOD",
    versions:{english:{label:"English (Dods)",short:"Dods",lang:"English",
      files:["data/augustine-city-of-god-1.txt","data/augustine-city-of-god-2.txt","data/augustine-city-of-god-3.txt","data/augustine-city-of-god-4.txt","data/augustine-city-of-god-5.txt","data/augustine-city-of-god-6.txt"],
      source:"Augustine of Hippo, City of God, Marcus Dods edition (T. & T. Clark, 1871; Books IV/XVII/XVIII trans. George Wilson, V-VIII trans. J. J. Smith), public domain via Project Gutenberg #45304-45305. Editorial arguments and footnotes stripped; chapter titles kept as bracketed rows."}}},
  latinhymns:{title:"Latin Hymns — Dies Irae, Stabat Mater & More",tradition:"Catholic",glyph:"🎵",
    blurb:"Dies Irae, Stabat Mater, Aquinas's Pange Lingua, Te Deum, Veni Creator, Salve Regina, and Ave Maria, Latin with public-domain English translations stanza by stanza.",
    meta:"Latin + English translations",defaultBook:"LATINHYMNS",
    versions:{english:{label:"Latin with English (Irons, Caswall, Neale, BCP)",short:"Latin + English",lang:"Latin · English",
      files:["data/latinhymns.txt"],
      source:"Medieval Latin hymns, public domain. English: Irons 1848 (Dies Irae), Caswall Lyra Catholica 1849 (Stabat Mater, Veni Creator), Caswall/Neale (Pange Lingua), Book of Common Prayer 1662 (Te Deum), traditional (Salve Regina, Ave Maria). Latin and English stanzas alternate."}}},
  hildegard:{title:"Hildegard of Bingen — Scivias (Summary)",tradition:"Catholic",glyph:"🌿",
    blurb:"All 26 visions of the Scivias summarized in original words: the cosmic egg, the tower of virtues, and the symphony of heaven. A summary, not a translation.",
    meta:"Holy Shelf summary · English",defaultBook:"SCIVIAS",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/hildegard-scivias.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of Hildegard of Bingen, Scivias (c. 1151). The standard English translation (Hart & Bishop, 1990) is in copyright and was not used; the Latin text (Migne) is public domain. Labelled summary throughout."}}},
  anselm:{title:"Anselm — Proslogion",tradition:"Catholic",glyph:"🧠",
    blurb:"Faith seeking understanding: the complete Proslogion, including the famous ontological argument of Chapter II, in the Deane translation.",
    meta:"Complete · Deane translation",defaultBook:"PROSLOGION",
    versions:{english:{label:"English (Deane)",short:"Deane",lang:"English",
      files:["data/anselm-proslogion.txt"],
      source:"Anselm of Canterbury, Proslogion (1077-78), translated by Sidney Norton Deane (Open Court, 1903), public domain in the USA via CCEL. Preface and Chapters I-XXVI complete; Gaunilo's reply and Anselm's response not included."}}},
  abelard:{title:"Abelard — Historia Calamitatum (Selections)",tradition:"Catholic",glyph:"💔",
    blurb:"The story of his misfortunes: Héloïse, the secret marriage, the castration, and the monasteries, in selections from the Bellows translation.",
    meta:"Selections · Bellows translation",defaultBook:"ABELARD",
    versions:{english:{label:"English (Bellows, selections)",short:"Selections",lang:"English",
      files:["data/abelard.txt"],
      source:"Peter Abelard, Historia Calamitatum (c. 1132), translated by Henry Adams Bellows (1922), public domain in the USA via Project Gutenberg #14268. Foreword and Chapters I, II, VI, VII, VIII, IX, XI, XV complete; other chapters omitted and documented in the file header."}}},
  bernard:{title:"Bernard of Clairvaux — On Loving God",tradition:"Catholic",glyph:"❤️",
    blurb:"Complete: why God is to be loved and how much — immeasurably — through the four degrees of love, in the 1909 translation.",
    meta:"Complete · 1909 translation",defaultBook:"BERNARD",
    versions:{english:{label:"English (1909)",short:"1909",lang:"English",
      files:["data/bernard.txt"],
      source:"Bernard of Clairvaux, De diligendo Deo (c. 1128), English translation published 1909 (identified as William Harman van Allen), public domain in the USA via CCEL. Dedication and Chapters I-XV complete."}}},
  gregory:{title:"Gregory the Great — Dialogues, Book II (Selections)",tradition:"Catholic",glyph:"🕊️",
    blurb:"The Life of St. Benedict: the poisoned glass, Maurus walking on water, Scholastica's storm, and the whole world in a single ray of light.",
    meta:"Selections · Gardner edition",defaultBook:"GREGORY",
    versions:{english:{label:"English (Gardner, selections)",short:"Selections",lang:"English",
      files:["data/gregory-dialogues.txt"],
      source:"Gregory the Great, Dialogues Book II (Life of St. Benedict, c. 593), P. W. translation (Paris, 1608) re-edited by Edmund G. Gardner (1911), public domain in the USA. Prologue and 13 of 38 chapters complete; omitted chapters documented in the file header."}}},
  carmina:{title:"Carmina Burana — Medieval Latin Songs (Selections)",tradition:"Catholic",glyph:"🍷",
    blurb:"O Fortuna and the wandering scholars: 18 songs of wine, women, spring, and satire in Symonds' 1884 English versions, with Latin incipits.",
    meta:"Selections · Symonds translation",defaultBook:"CARMINA",
    versions:{english:{label:"English (Symonds, selections)",short:"Selections",lang:"English · Latin incipits",
      files:["data/carmina-burana.txt"],
      source:"Carmina Burana (Benediktbeuern manuscript, c. 1230), selections translated by John Addington Symonds, Wine, Women, and Song (1884), public domain via Project Gutenberg #18044. 18 of Symonds' 60 songs complete as printed; Latin given by incipit (full O Fortuna included). Carl Orff's 1936 setting noted, not reproduced."}}},
  guadalupe:{title:"Our Lady of Guadalupe & Juan Diego",tradition:"Latin American Catholic",glyph:"🌹",
    blurb:"Tepeyac, the tilma image, and the Nican Mopohua account retold; the basilica, December 12 feast, canonization, and scholarly debate in neutral outline.",
    meta:"Holy Shelf summary · English",defaultBook:"GUADALUPE",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/latam-guadalupe.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) retelling the 1649 Nahuatl Nican Mopohua (public-domain source) in own words; modern translations in copyright not copied. Contested claims labelled."}}},
  posadas:{title:"Las Posadas — Seeking Lodging",tradition:"Latin American Catholic",glyph:"⭐",
    blurb:"Nine nights, December 16-24: Mary and Joseph seek lodging door to door, the letanía, piñatas, pastorelas, and neighborhood hosting.",
    meta:"Holy Shelf summary · English",defaultBook:"POSADAS",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/latam-posadas.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history and practice; descriptive only."}}},
  semanasanta:{title:"Semana Santa — Holy Week in Latin America",tradition:"Latin American Catholic",glyph:"✝️",
    blurb:"Palm Sunday to Easter: Antigua alfombras, brotherhood processions, altars of repose, Good Friday Via Crucis, and the Iztapalapa Passion play.",
    meta:"Holy Shelf summary · English",defaultBook:"SEMANASANTA",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/latam-semana-santa.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history and practice; descriptive only."}}},
  diademuertos:{title:"Día de Muertos — Days of the Dead",tradition:"Latin American Catholic",glyph:"🌼",
    blurb:"All Saints and All Souls with ofrendas, cempasúchil, pan de muerto, calaveras, cemetery vigils, and regional forms from Mixquic to Guatemala's giant kites.",
    meta:"Holy Shelf summary · English",defaultBook:"DIADEMUERTOS",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/latam-dia-de-muertos.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history and practice; origins debate presented neutrally."}}},
  santamuerte:{title:"Santa Muerte — Folk Devotion (History)",tradition:"Latin American Catholic",glyph:"💀",
    blurb:"The skeletal folk saint of Tepito and beyond: iconography, devotees' stated reasons, the Church's position, and media framing, presented neutrally.",
    meta:"Holy Shelf summary · English",defaultBook:"SANTAMUERTE",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/latam-santa-muerte.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted), neutral and descriptive; no ritual instructions reproduced."}}},
  lascasas:{title:"Bartolomé de las Casas — Destruction of the Indies (Selections)",tradition:"Latin American Catholic",glyph:"📜",
    blurb:"The Dominican defender of Indigenous peoples: selections from his 1552 Short Account in the early English translation, with summary framing and the Black Legend debate.",
    meta:"Selections + summary · English",defaultBook:"LASCASAS",
    versions:{english:{label:"English (Selections & Summary)",short:"Selections",lang:"English",
      files:["data/latam-las-casas.txt"],
      source:"Bartolomé de las Casas, Brevísima relación (1552), public domain; brief quoted selections from the early English translation tradition (Phillips 1656) via Project Gutenberg #20321, all other rows labelled summary paraphrase. His figures are his claims."}}},
  romero:{title:"Óscar Romero & Liberation Theology",tradition:"Latin American Catholic",glyph:"🕊️",
    blurb:"The archbishop assassinated at the altar in 1980, the preferential option for the poor, base communities, and Vatican responses, in neutral summary.",
    meta:"Holy Shelf summary · English",defaultBook:"ROMERO",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/latam-romero.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted); Gutiérrez (1971) summarized in own words, not copied; one brief sermon quote."}}},
  sorjuana:{title:"Sor Juana Inés de la Cruz — Poems",tradition:"Latin American Catholic",glyph:"✍️",
    blurb:"Hombres necios complete and five sonnets in the original Spanish, with an English introduction, glosses, and the Respuesta a Sor Filotea summarized.",
    meta:"Spanish poems · English intro",defaultBook:"SORJUANA",
    versions:{english:{label:"Español — poemas (con introducción en inglés)",short:"Poemas",lang:"Spanish · English intro",
      files:["data/latam-sor-juana.txt"],
      source:"Sor Juana Inés de la Cruz (1648-1695), poems public domain, text from Inundación castálida (1689) transcriptions; introduction, glosses and Respuesta summary are original Holy Shelf summaries (2026, AI-assisted), labelled."}}},
  angkorwat:{title:"Angkor Wat & the Bayon",tradition:"Cambodian",glyph:"🛕",
    blurb:"Suryavarman II's Vishnu temple-mountain, the Churning of the Ocean of Milk, Jayavarman VII's Bayon face towers, decline, restoration, and a living sacred site.",
    meta:"Holy Shelf summary · English",defaultBook:"ANGKOR",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/cambodia-angkor.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ritual procedure reproduced. Colonial sources flagged where used."}}},
  reamker:{title:"Reamker — the Khmer Ramayana",tradition:"Cambodian",glyph:"🏹",
    blurb:"Preah Ream, Neang Seda, Hanuman and Krong Reap in the Khmer telling, Lakhon Khol masked dance, temple murals, and revival.",
    meta:"Holy Shelf summary · English",defaultBook:"REAMKER",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/cambodia-reamker.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ritual procedure reproduced. Colonial sources flagged where used."}}},
  khmerbuddha:{title:"Theravada Buddhism & Pchum Ben in Cambodia",tradition:"Cambodian",glyph:"🪷",
    blurb:"Theravada wats and sangha, merit and karma in public outline, Pchum Ben for the ancestors, Khmer Rouge suppression, and revival.",
    meta:"Holy Shelf summary · English",defaultBook:"KHMERBUDDHA",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/cambodia-theravada.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ritual procedure reproduced. Colonial sources flagged where used."}}},
  neakta:{title:"Neak Ta, Apsara & Naga — Khmer Spirit World",tradition:"Cambodian",glyph:"🐍",
    blurb:"Guardian Neak Ta, Apsara dancers in stone and on stage, the Naga rainbow bridge, and a layered spirit world beside Buddhism.",
    meta:"Holy Shelf summary · English",defaultBook:"NEAKTA",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/cambodia-neakta.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ritual procedure reproduced. Colonial sources flagged where used."}}},
  khmernewyear:{title:"Khmer New Year & Bon Om Touk",tradition:"Cambodian",glyph:"🚣",
    blurb:"Chaul Chnam Thmey in April, the three days of Khmer New Year, and Bon Om Touk boat races as the Tonle Sap reverses.",
    meta:"Holy Shelf summary · English",defaultBook:"KHMERNY",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/cambodia-festivals.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ritual procedure reproduced. Colonial sources flagged where used."}}},
  ghosananda:{title:"Maha Ghosananda & the Dhammayietra Peace Walks",tradition:"Cambodian",glyph:"🕊️",
    blurb:"The monk who walked Cambodia back to peace: exile under the Khmer Rouge, refugee camps, Dhammayietra walks from 1992, and engaged Buddhism.",
    meta:"Holy Shelf summary · English",defaultBook:"GHOSANANDA",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/cambodia-ghosananda.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ritual procedure reproduced. Colonial sources flagged where used."}}},
  yorubaorisha:{title:"Yoruba Orisha — Olodumare & the Orishas",tradition:"African Traditional",glyph:"⚡",
    blurb:"Olodumare the supreme, creation at Ile-Ife, Eshu at the crossroads, Ogun, Shango, Oshun, Yemoja, Obatala, ancestors, and iwa — character as the heart of the teaching.",
    meta:"Holy Shelf summary · English",defaultBook:"YORUBA",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/africa-yoruba-orisha.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ritual or divination procedure reproduced. Colonial and missionary sources flagged where used."}}},
  ifa:{title:"Ifá — Yoruba Divination & Wisdom",tradition:"African Traditional",glyph:"📿",
    blurb:"Orunmila witness to destiny, the sixteen principal odu and 256 signs, babalawo and iyanifa training, proverbs and precedent — public outline only, no procedure, no invented verses.",
    meta:"Holy Shelf summary · English",defaultBook:"IFA",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/africa-ifa.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ritual or divination procedure reproduced. Colonial and missionary sources flagged where used."}}},
  fonvodun:{title:"Fon Vodun — Roots in Benin",tradition:"African Traditional",glyph:"🌈",
    blurb:"Mawu-Lisa, Dan the serpent, Sakpata, Hevioso and Gu, Dahomey and Ouidah, the road across the Atlantic to Haiti, Cuba and Brazil, and Vodun Day in Benin today.",
    meta:"Holy Shelf summary · English",defaultBook:"FONVODUN",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/africa-fon-vodun.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ritual or divination procedure reproduced. Colonial and missionary sources flagged where used."}}},
  igbo:{title:"Igbo Odinani — Chukwu, Chi & Ala",tradition:"African Traditional",glyph:"🌍",
    blurb:"Chukwu the supreme God, chi the personal spirit and destiny, Ala the earth and moral order, ancestors, Nri and Eri, kola nut, Achebe, and the Odinani revival.",
    meta:"Holy Shelf summary · English",defaultBook:"IGBO",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/africa-igbo.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ritual or divination procedure reproduced. Colonial and missionary sources flagged where used."}}},
  akan:{title:"Akan & Anansi — Nyame and the Spider Tales",tradition:"African Traditional",glyph:"🕷️",
    blurb:"Nyame the supreme God, abosom and Asase Yaa, the Golden Stool of Asante, Anansi buying the stories of the world, proverbs, adinkra, and Anansi in the Caribbean.",
    meta:"Holy Shelf summary · English",defaultBook:"AKAN",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/africa-akan-anansi.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ritual or divination procedure reproduced. Colonial and missionary sources flagged where used."}}},
  dogon:{title:"Dogon — Amma, the Nommo & the Cliffs",tradition:"African Traditional",glyph:"🏜️",
    blurb:"Amma the creator, the Nommo twins, the Hogon, masks and the Sigui festival in public outline, and the Sirius claim reported honestly with its scholarly dispute.",
    meta:"Holy Shelf summary · English",defaultBook:"DOGON",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/africa-dogon.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ritual or divination procedure reproduced. Colonial and missionary sources flagged where used."}}},
  zulu:{title:"Zulu — uNkulunkulu & the Ancestors",tradition:"African Traditional",glyph:"🛡️",
    blurb:"Creation from the reeds, amadlozi the ancestors, izangoma in public outline, Shaka and the kingdom, Shembe and Zionist churches, and ubuntu.",
    meta:"Holy Shelf summary · English",defaultBook:"ZULU",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/africa-zulu.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ritual or divination procedure reproduced. Colonial and missionary sources flagged where used."}}},
  san:{title:"San Peoples — /Kaggen & the Rock Art",tradition:"African Traditional",glyph:"🦌",
    blurb:"The San peoples of the Kalahari, click languages, /Kaggen the Mantis trickster-creator, the eland, rock art, the Bleek and Lloyd archive, dispossession and revival.",
    meta:"Holy Shelf summary · English",defaultBook:"SAN",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/africa-san.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ritual or divination procedure reproduced. Colonial and missionary sources flagged where used."}}},
  maasai:{title:"Maasai — Enkai & the Gift of Cattle",tradition:"African Traditional",glyph:"🐄",
    blurb:"Enkai the one God in black and red aspects, the gift of cattle, laibon prophets, age-sets and moran, Kilimanjaro and Ol Doinyo Lengai, land pressure and continuity.",
    meta:"Holy Shelf summary · English",defaultBook:"MAASAI",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/africa-maasai.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ritual or divination procedure reproduced. Colonial and missionary sources flagged where used."}}},
  tain:{title:"Táin Bó Cúailnge — The Cattle Raid of Cooley",tradition:"Celtic",glyph:"🐂",
    blurb:"Queen Medb raids Ulster for the Brown Bull, and the boy-hero Cú Chulainn holds the fords alone — Ireland's great epic, retold in own words with manuscripts and scribes explained.",
    meta:"Holy Shelf summary · English",defaultBook:"TAIN",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/celtic-tain.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history, retold in own words; public-domain translations (Guest, Dunn, Malory) described, brief excerpts only where attributed in the file header. Medieval chronicle, missionary and outsider sources flagged where used; no ritual procedure reproduced."}}},
  mabinogion:{title:"The Mabinogion — Welsh Tales",tradition:"Celtic",glyph:"🏰",
    blurb:"Pwyll, Branwen, Manawydan and Math: the Four Branches of Wales, with Rhiannon, Bendigeidfran, Lleu and Blodeuwedd, retold in own words from the medieval Welsh tales.",
    meta:"Holy Shelf summary · English",defaultBook:"MABINOGION",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/celtic-mabinogion.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history, retold in own words; public-domain translations (Guest, Dunn, Malory) described, brief excerpts only where attributed in the file header. Medieval chronicle, missionary and outsider sources flagged where used; no ritual procedure reproduced."}}},
  celticsaints:{title:"Celtic Saints, Druids & Folklore",tradition:"Celtic",glyph:"☘️",
    blurb:"Druids through outsider eyes, the Tuatha Dé Danann, Brigid, Patrick, Columba and Iona, selkies and second sight, the four fire festivals, and modern druidry honestly labelled.",
    meta:"Holy Shelf summary · English",defaultBook:"CELTICSAINTS",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/celtic-saints.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history, retold in own words; public-domain translations (Guest, Dunn, Malory) described, brief excerpts only where attributed in the file header. Medieval chronicle, missionary and outsider sources flagged where used; no ritual procedure reproduced."}}},
  arthur:{title:"Arthur, Merlin & the Grail — Celtic Roots",tradition:"Celtic",glyph:"⚔️",
    blurb:"Welsh Arthur and Myrddin the wild prophet, Geoffrey and Chrétien, the Grail quest, Morgan le Fay and Avalon, Malory and Tennyson — the legend's Celtic roots and growth.",
    meta:"Holy Shelf summary · English",defaultBook:"ARTHUR",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/celtic-arthur.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history, retold in own words; public-domain translations (Guest, Dunn, Malory) described, brief excerpts only where attributed in the file header. Medieval chronicle, missionary and outsider sources flagged where used; no ritual procedure reproduced."}}},
  slavicgods:{title:"Slavic Gods — Perun, Veles & Mokosh",tradition:"Slavic",glyph:"⚡",
    blurb:"Perun of the thunder, Veles of cattle and the underworld, Mokosh of earth and fate — what chronicles, idols and folk survival really show, and what is modern reconstruction.",
    meta:"Holy Shelf summary · English",defaultBook:"SLAVICGODS",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/slavic-gods.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history, retold in own words; public-domain translations (Guest, Dunn, Malory) described, brief excerpts only where attributed in the file header. Medieval chronicle, missionary and outsider sources flagged where used; no ritual procedure reproduced."}}},
  slavicfolk:{title:"Slavic Folklore & Festivals",tradition:"Slavic",glyph:"🔥",
    blurb:"Domovoi and leshy, rusalka and Baba Yaga, Koschei and the firebird, Kupala and Maslenitsa, Koliada and the ancestors, and Ilya Muromets of the byliny.",
    meta:"Holy Shelf summary · English",defaultBook:"SLAVICFOLK",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/slavic-folklore.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history, retold in own words; public-domain translations (Guest, Dunn, Malory) described, brief excerpts only where attributed in the file header. Medieval chronicle, missionary and outsider sources flagged where used; no ritual procedure reproduced."}}},
  balticgods:{title:"Baltic Gods — Dievas, Perkūnas & Saulė",tradition:"Baltic",glyph:"☀️",
    blurb:"Dievas the sky father, Perkūnas of thunder, Saulė the sun and Laima of fate, sacred oaks and grass snakes — Lithuanian, Latvian and Old Prussian traditions compared.",
    meta:"Holy Shelf summary · English",defaultBook:"BALTICGODS",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/baltic-gods.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history, retold in own words; public-domain translations (Guest, Dunn, Malory) described, brief excerpts only where attributed in the file header. Medieval chronicle, missionary and outsider sources flagged where used; no ritual procedure reproduced."}}},
  dainas:{title:"Latvian Dainas & Lithuanian Songs",tradition:"Baltic",glyph:"🎶",
    blurb:"Barons and his Cabinet of over a million song texts, sutartinės polyphony, song festivals and the Singing Revolution — a people's scripture carried in song.",
    meta:"Holy Shelf summary · English",defaultBook:"DAINAS",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/baltic-dainas.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history, retold in own words; public-domain translations (Guest, Dunn, Malory) described, brief excerpts only where attributed in the file header. Medieval chronicle, missionary and outsider sources flagged where used; no ritual procedure reproduced."}}},
  lastpagan:{title:"Last Pagan Europe — Lithuania & the Old Faith",tradition:"Baltic",glyph:"🌳",
    blurb:"Pagan grand dukes, crusading knights, Jogaila's baptism in 1387, Samogitia last in 1413, and the Romuva and Dievturība revivals honestly labelled as modern.",
    meta:"Holy Shelf summary · English",defaultBook:"LASTPAGAN",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/baltic-lastpagan.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history, retold in own words; public-domain translations (Guest, Dunn, Malory) described, brief excerpts only where attributed in the file header. Medieval chronicle, missionary and outsider sources flagged where used; no ritual procedure reproduced."}}},
  kami:{title:"Shinto — Kami, Amaterasu & the Shrines",tradition:"Shinto",glyph:"⛩️",
    blurb:"What kami are, Izanagi and Izanami, Amaterasu and the cave, shrines and torii, Ise and the imperial house, State Shinto and its end — beside the shelved Kojiki and Nihongi.",
    meta:"Holy Shelf summary · English",defaultBook:"KAMI",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/japanese-shinto-kami.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history, retold in own words; Kojiki, Nihongi, Lotus Sutra, Mumonkan and Dogen summary already shelved separately and described, not reproduced. Ainu material is public outline only with colonial and assimilation sources flagged; no restricted ceremonial detail or ritual procedure reproduced."}}},
  nichiren:{title:"Nichiren — The Lotus and Namu Myōhō Renge Kyō",tradition:"Buddhism",glyph:"🪷",
    blurb:"The Kamakura prophet of the Lotus Sutra: exile, the daimoku, the Gohonzon, schools after him, and modern movements from Soka Gakkai onward, told even-handedly.",
    meta:"Holy Shelf summary · English",defaultBook:"NICHIREN",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/japanese-nichiren.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history, retold in own words; Kojiki, Nihongi, Lotus Sutra, Mumonkan and Dogen summary already shelved separately and described, not reproduced. Ainu material is public outline only with colonial and assimilation sources flagged; no restricted ceremonial detail or ritual procedure reproduced."}}},
  purelandjp:{title:"Pure Land — Hōnen, Shinran & the Nembutsu",tradition:"Buddhism",glyph:"🌅",
    blurb:"Amida's vow, Genshin, Hōnen's exclusive nembutsu, Shinran and the Tannishō, Jōdo-shū and Jōdo Shinshū, other-power faith and temple life today.",
    meta:"Holy Shelf summary · English",defaultBook:"PURELANDJP",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/japanese-pureland.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history, retold in own words; Kojiki, Nihongi, Lotus Sutra, Mumonkan and Dogen summary already shelved separately and described, not reproduced. Ainu material is public outline only with colonial and assimilation sources flagged; no restricted ceremonial detail or ritual procedure reproduced."}}},
  zenmasters:{title:"Japanese Zen — Eisai, Hakuin, Ikkyū & Ryōkan",tradition:"Buddhism",glyph:"🍵",
    blurb:"Zen arrives with Eisai, flowers in tea and gardens, Ikkyū the eccentric, Hakuin's koan revival, Ryōkan the beggar-poet — beside the shelved Mumonkan and Dogen summary.",
    meta:"Holy Shelf summary · English",defaultBook:"ZENMASTERS",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/japanese-zen-masters.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history, retold in own words; Kojiki, Nihongi, Lotus Sutra, Mumonkan and Dogen summary already shelved separately and described, not reproduced. Ainu material is public outline only with colonial and assimilation sources flagged; no restricted ceremonial detail or ritual procedure reproduced."}}},
  jpfestivals:{title:"Japanese Festivals — Shōgatsu, Obon & the Matsuri Year",tradition:"Japanese",glyph:"🎆",
    blurb:"The festival year: Shōgatsu New Year, hanami, Gion Matsuri, Obon and the ancestors, Shichi-Go-San, Ōmisoka — seasons, shrines and family memory.",
    meta:"Holy Shelf summary · English",defaultBook:"JPFESTIVALS",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/japanese-festivals.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history, retold in own words; Kojiki, Nihongi, Lotus Sutra, Mumonkan and Dogen summary already shelved separately and described, not reproduced. Ainu material is public outline only with colonial and assimilation sources flagged; no restricted ceremonial detail or ritual procedure reproduced."}}},
  yokai:{title:"Yōkai — Japan's Spirits, Monsters & Ghost Stories",tradition:"Japanese",glyph:"👺",
    blurb:"Kappa and tengu, kitsune the fox, yūrei ghost stories, tsukumogami household spirits, Mizuki Shigeru and yōkai in anime, games and tourism.",
    meta:"Holy Shelf summary · English",defaultBook:"YOKAI",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/japanese-yokai.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history, retold in own words; Kojiki, Nihongi, Lotus Sutra, Mumonkan and Dogen summary already shelved separately and described, not reproduced. Ainu material is public outline only with colonial and assimilation sources flagged; no restricted ceremonial detail or ritual procedure reproduced."}}},
  ainu:{title:"Ainu — Kamuy, Yukar & the Northern People",tradition:"Ainu",glyph:"🦉",
    blurb:"The Indigenous people of Hokkaido: kamuy in all things, yukar epic songs, the bear ceremony in public outline, colonization and assimilation, revival and recognition.",
    meta:"Holy Shelf summary · English",defaultBook:"AINU",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/japanese-ainu.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history, retold in own words; Kojiki, Nihongi, Lotus Sutra, Mumonkan and Dogen summary already shelved separately and described, not reproduced. Ainu material is public outline only with colonial and assimilation sources flagged; no restricted ceremonial detail or ritual procedure reproduced."}}},
  shugendo:{title:"Shugendō & Onmyōdō — Mountain Ascetics and Yin-Yang Masters",tradition:"Japanese",glyph:"🏔️",
    blurb:"Yamabushi mountain ascetics, En no Gyōja, Dewa Sanzan and Kumano, Abe no Seimei and onmyōdō at court, Inari and Jizō roadside faith.",
    meta:"Holy Shelf summary · English",defaultBook:"SHUGENDO",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/japanese-shugendo.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history, retold in own words; Kojiki, Nihongi, Lotus Sutra, Mumonkan and Dogen summary already shelved separately and described, not reproduced. Ainu material is public outline only with colonial and assimilation sources flagged; no restricted ceremonial detail or ritual procedure reproduced."}}},
  jpnewreligions:{title:"New Religions of Japan — Tenrikyo, Ōmoto & Beyond",tradition:"Japanese",glyph:"🌸",
    blurb:"Tenrikyo and Nakayama Miki, Ōmoto, prewar suppression, postwar freedom, Aum Shinrikyo's honest history, and religion in secular Japan today.",
    meta:"Holy Shelf summary · English",defaultBook:"JPNEWREL",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/japanese-newreligions.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history, retold in own words; Kojiki, Nihongi, Lotus Sutra, Mumonkan and Dogen summary already shelved separately and described, not reproduced. Ainu material is public outline only with colonial and assimilation sources flagged; no restricted ceremonial detail or ritual procedure reproduced."}}},
  noifounding:{title:"Nation of Islam — Fard, Elijah Muhammad & the Founding",tradition:"Black American",glyph:"🌙",
    blurb:"Detroit 1930, W. D. Fard's mystery and disappearance, Elijah Muhammad's long leadership, temples, businesses and Muhammad Speaks — neutral history, teachings attributed.",
    meta:"Holy Shelf summary · English",defaultBook:"NOI",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/noi-founding.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history, retold in own words; in-copyright texts described, not reproduced. Teachings are attributed to adherents and leaders, criticisms to critics and scholars; presented descriptively, without preaching for or against any movement."}}},
  malcolmx:{title:"Malcolm X — Minister, Break & Hajj",tradition:"Black American",glyph:"✊",
    blurb:"Prison conversion, Harlem minister, the 1964 break, Hajj and Sunni turn, assassination in 1965, and a legacy larger than any one organization.",
    meta:"Holy Shelf summary · English",defaultBook:"MALCOLMX",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/noi-malcolm.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history, retold in own words; in-copyright texts described, not reproduced. Teachings are attributed to adherents and leaders, criticisms to critics and scholars; presented descriptively, without preaching for or against any movement."}}},
  farrakhan:{title:"Louis Farrakhan & the Million Man March",tradition:"Black American",glyph:"🎤",
    blurb:"Rebuilding the Nation of Islam after 1977, Savior's Day, the 1995 Million Man March, controversies attributed, and the movement today.",
    meta:"Holy Shelf summary · English",defaultBook:"FARRAKHAN",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/noi-farrakhan.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history, retold in own words; in-copyright texts described, not reproduced. Teachings are attributed to adherents and leaders, criticisms to critics and scholars; presented descriptively, without preaching for or against any movement."}}},
  noiteachings:{title:"Nation of Islam — Teachings, Attributed",tradition:"Black American",glyph:"📿",
    blurb:"Fard and Elijah in NOI teaching, the Yakub story as taught, Mother Plane, FOI and MGT, diet and bean pie, self-reliance — described, not preached.",
    meta:"Holy Shelf summary · English",defaultBook:"NOITEACH",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/noi-teachings.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history, retold in own words; in-copyright texts described, not reproduced. Teachings are attributed to adherents and leaders, criticisms to critics and scholars; presented descriptively, without preaching for or against any movement."}}},
  moorishscience:{title:"Moorish Science Temple — Noble Drew Ali",tradition:"Black American",glyph:"🕌",
    blurb:"Noble Drew Ali, Moorish identity and the fez, the Circle Seven Koran described, his 1929 death, splinters, and influence on later movements.",
    meta:"Holy Shelf summary · English",defaultBook:"MOORISH",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/noi-moorish.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history, retold in own words; in-copyright texts described, not reproduced. Teachings are attributed to adherents and leaders, criticisms to critics and scholars; presented descriptively, without preaching for or against any movement."}}},
  fivepercent:{title:"Five Percent Nation — Clarence 13X & Hip-Hop",tradition:"Black American",glyph:"5️⃣",
    blurb:"Clarence 13X Allah in 1964 Harlem, Supreme Mathematics described, Gods and Earths, and a deep imprint on hip-hop language and culture.",
    meta:"Holy Shelf summary · English",defaultBook:"FIVEPERCENT",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/noi-fivepercent.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history, retold in own words; in-copyright texts described, not reproduced. Teachings are attributed to adherents and leaders, criticisms to critics and scholars; presented descriptively, without preaching for or against any movement."}}},
  blackhebrew:{title:"Black Hebrew Israelites — A Diverse Movement",tradition:"Black American",glyph:"✡️",
    blurb:"Crowdy and the Commandment Keepers, the Twelve Tribes chart attributed, street camps, scholarly responses, and wide internal diversity today.",
    meta:"Holy Shelf summary · English",defaultBook:"BLACKHEBREW",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/noi-blackhebrew.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history, retold in own words; in-copyright texts described, not reproduced. Teachings are attributed to adherents and leaders, criticisms to critics and scholars; presented descriptively, without preaching for or against any movement."}}},
  noitoday:{title:"Nation of Islam After Elijah — Split & Today",tradition:"Black American",glyph:"📰",
    blurb:"Warith Deen Mohammed's reforms, the split, mosques and schools, prison ministry, the Final Call, and generational transition today.",
    meta:"Holy Shelf summary · English",defaultBook:"NOITODAY",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/noi-today.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history, retold in own words; in-copyright texts described, not reproduced. Teachings are attributed to adherents and leaders, criticisms to critics and scholars; presented descriptively, without preaching for or against any movement."}}},
  timbuktu:{title:"Timbuktu & the Sankore Manuscripts",tradition:"Islam",glyph:"📚",
    blurb:"The desert city of books: Sankore, Djingareyber and Sidi Yahya, Ahmed Baba, family manuscript libraries, the 1591 Moroccan invasion, and the 2012 rescue of the manuscripts.",
    meta:"Holy Shelf summary · English",defaultBook:"TIMBUKTU",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/africa-timbuktu.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ritual procedure reproduced. Colonial and missionary sources flagged where used."}}},
  sokoto:{title:"Sokoto Caliphate & Usman dan Fodio",tradition:"Islam",glyph:"🕌",
    blurb:"Usman dan Fodio, the 1804 hijra from Gobir, the caliphate of emirates, Nana Asma'u and women's scholarship, Qadiriyya poetry, and British conquest in 1903.",
    meta:"Holy Shelf summary · English",defaultBook:"SOKOTO",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/africa-sokoto.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ritual procedure reproduced. Colonial and missionary sources flagged where used."}}},
  mouride:{title:"Mouride — Amadou Bamba & Touba",tradition:"Sufi",glyph:"🌴",
    blurb:"Cheikh Amadou Bamba of Senegal, exiles under French rule, the holy city of Touba, the Grand Magal, dahiras, work and devotion, and the Mouride diaspora.",
    meta:"Holy Shelf summary · English",defaultBook:"MOURIDE",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/africa-mouride.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ritual procedure reproduced. Colonial and missionary sources flagged where used."}}},
  coptic:{title:"Coptic Christians of Egypt",tradition:"Orthodox",glyph:"☦️",
    blurb:"St Mark tradition, Alexandria's school, Antony and the Desert Fathers, the Chalcedon split, Coptic language and calendar, and the church in Egypt and diaspora today.",
    meta:"Holy Shelf summary · English",defaultBook:"COPTIC",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/africa-coptic.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ritual procedure reproduced. Colonial and missionary sources flagged where used."}}},
  nubian:{title:"Nubian Christian Kingdoms",tradition:"Christianity",glyph:"🏺",
    blurb:"Nobadia, Makuria and Alodia on the Nile, Faras cathedral murals, Old Nubian writings, the baqt treaty, Dongola, decline, and modern Nubians after Aswan.",
    meta:"Holy Shelf summary · English",defaultBook:"NUBIAN",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/africa-nubian.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ritual procedure reproduced. Colonial and missionary sources flagged where used."}}},
  kongo:{title:"Kongo Catholic Kingdom",tradition:"Catholic",glyph:"✝️",
    blurb:"Manikongo Afonso I and São Salvador, Nzambi and the bakulu ancestors, Kongo crosses, Dona Beatriz Kimpa Vita, the slave trade's devastation, and Kongo diaspora.",
    meta:"Holy Shelf summary · English",defaultBook:"KONGO",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/africa-kongo.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ritual procedure reproduced. Colonial and missionary sources flagged where used."}}},
  aic:{title:"African Independent Churches — Kimbangu, Shembe, Aladura",tradition:"Christianity",glyph:"🕊️",
    blurb:"Simon Kimbangu in Congo, Isaiah Shembe in South Africa, Aladura and Celestial churches in Nigeria, Zionist churches, healing and prophecy in public outline.",
    meta:"Holy Shelf summary · English",defaultBook:"AIC",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/africa-aic.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ritual procedure reproduced. Colonial and missionary sources flagged where used."}}},
  shona:{title:"Shona — Mwari & Great Zimbabwe",tradition:"African Traditional",glyph:"🪨",
    blurb:"Mwari of the Matobo shrines, the stone city of Great Zimbabwe and its soapstone birds, mhondoro mediums in public outline, Nehanda, and the colonial builders myth.",
    meta:"Holy Shelf summary · English",defaultBook:"SHONA",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/africa-shona.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ritual procedure reproduced. Colonial and missionary sources flagged where used."}}},
  oromo:{title:"Oromo — Waaqeffanna & the Gadaa",tradition:"African Traditional",glyph:"🌳",
    blurb:"Waaqa the creator, ayyaana and safuu, the gadaa age-grade system, qaallu and the Odaa tree, Irreecha thanksgiving, conquest and revival in Ethiopia and Kenya.",
    meta:"Holy Shelf summary · English",defaultBook:"OROMO",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/africa-oromo.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ritual procedure reproduced. Colonial and missionary sources flagged where used."}}},
  dinkanuer:{title:"Dinka & Nuer — Cattle and the Divine",tradition:"African Traditional",glyph:"🐂",
    blurb:"Nhialic and Kwoth, cattle and kinship in South Sudan, spearmasters and the prophet Ngundeng in public outline, missions, civil wars, and cattle camps today.",
    meta:"Holy Shelf summary · English",defaultBook:"DINKANUER",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/africa-dinka-nuer.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ritual procedure reproduced. Colonial and missionary sources flagged where used."}}},
  berber:{title:"Amazigh & Tuareg — Berber North Africa",tradition:"African Traditional",glyph:"🏜️",
    blurb:"Imazighen, Tamazight and Tifinagh script, the Kahina, marabout saints, Tuareg Kel Tamashek of the Sahara, and the Amazigh revival and official recognition.",
    meta:"Holy Shelf summary · English",defaultBook:"BERBER",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/africa-berber.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ritual procedure reproduced. Colonial and missionary sources flagged where used."}}},
  betaisrael:{title:"Beta Israel & Lemba — Jewish Africa",tradition:"Judaism",glyph:"✡️",
    blurb:"Ethiopian Jews, the Ge'ez Orit, kesim and the Sigd festival, Operations Moses and Solomon; and the Lemba of Zimbabwe, ngoma lungundu, and DNA studies read carefully.",
    meta:"Holy Shelf summary · English",defaultBook:"BETAISRAEL",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/africa-beta-israel.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ritual procedure reproduced. Colonial and missionary sources flagged where used."}}},
  madagascar:{title:"Madagascar — Ancestors & Famadihana",tradition:"African Traditional",glyph:"🌺",
    blurb:"Razana the ancestors and Zanahary, Merina and Betsileo tombs, famadihana the turning of the bones in respectful public outline, Vazimba memory, and faiths today.",
    meta:"Holy Shelf summary · English",defaultBook:"MADAGASCAR",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/africa-madagascar.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public myths and history; no restricted ritual procedure reproduced. Colonial and missionary sources flagged where used."}}},
  dudeism:{title:"Dudeism — Church of the Latter-Day Dude",tradition:"Parody Religions",glyph:"🎳",
    blurb:"Oliver Benjamin, The Big Lebowski, Taoist and Epicurean roots claimed, abiding and taking it easy, Dudely priests and holidays, Lebowski Fest, and parody meeting sincerity.",
    meta:"Holy Shelf summary · English",defaultBook:"DUDEISM",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/parody-dudeism.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted); copyrighted film, books and pamphlets described, not reproduced beyond brief famous phrases; no ritual procedure. Parody roots and sincere adherents presented descriptively and even-handedly, without endorsing or mocking any belief."}}},
  discordianism:{title:"Discordianism — Eris and the Principia Discordia",tradition:"Parody Religions",glyph:"🍎",
    blurb:"Eris goddess of discord, the Principia Discordia, order and disorder, the Chao and the golden apple, popes and cabals, Operation Mindfuck, and chaos culture.",
    meta:"Holy Shelf summary · English",defaultBook:"DISCORDIA",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/parody-discordianism.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted); copyrighted film, books and pamphlets described, not reproduced beyond brief famous phrases; no ritual procedure. Parody roots and sincere adherents presented descriptively and even-handedly, without endorsing or mocking any belief."}}},
  subgenius:{title:"Church of the SubGenius — 'Bob', Slack, and the Conspiracy",tradition:"Parody Religions",glyph:"😀",
    blurb:"Dallas 1979 and a pamphlet, J. R. 'Bob' Dobbs the salesman messiah, Slack against the Conspiracy, devivals and ordination, X-Day, and the First Amendment.",
    meta:"Holy Shelf summary · English",defaultBook:"SUBGENIUS",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/parody-subgenius.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted); copyrighted film, books and pamphlets described, not reproduced beyond brief famous phrases; no ritual procedure. Parody roots and sincere adherents presented descriptively and even-handedly, without endorsing or mocking any belief."}}},
  pastafarianism:{title:"Pastafarianism — Church of the Flying Spaghetti Monster",tradition:"Parody Religions",glyph:"🍝",
    blurb:"Bobby Henderson's 2005 letter to Kansas, the Monster and the pirates, the Loose Canon, colanders and headgear cases, weddings and recognition around the world.",
    meta:"Holy Shelf summary · English",defaultBook:"PASTAFARIAN",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/parody-pastafarian.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted); copyrighted film, books and pamphlets described, not reproduced beyond brief famous phrases; no ritual procedure. Parody roots and sincere adherents presented descriptively and even-handedly, without endorsing or mocking any belief."}}},
  jediism:{title:"Jediism — The Force Beyond the Films",tradition:"Parody Religions",glyph:"⚔️",
    blurb:"The 2001 census phenomenon, Temple of the Jedi Order and Jedi churches, what sincere Jedi believe, charity law and trademarks, and May the Fourth.",
    meta:"Holy Shelf summary · English",defaultBook:"JEDIISM",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/parody-jediism.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted); copyrighted film, books and pamphlets described, not reproduced beyond brief famous phrases; no ritual procedure. Parody roots and sincere adherents presented descriptively and even-handedly, without endorsing or mocking any belief."}}},
  maoriworld:{title:"Māori World — Tapu, Noa, Marae & Karakia",tradition:"New Zealand",glyph:"🥝",
    blurb:"Tapu and noa, mana and whakapapa, marae and wharenui, pōwhiri and karakia, tangihanga, Matariki, te Tiriti, and Māori revival today.",
    meta:"Holy Shelf summary · English",defaultBook:"MAORIWORLD",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/nz-maoriworld.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; no restricted ritual procedure reproduced; colonial sources flagged where used; claims and criticisms attributed even-handedly."}}},
  ratana:{title:"Rātana — Te Haahi Rātana",tradition:"New Zealand",glyph:"⭐",
    blurb:"Tahupōtiki Wiremu Rātana, the 1918 vision, healing and Rātana Pā, te Tiriti advocacy, the Labour alliance, and the church today.",
    meta:"Holy Shelf summary · English",defaultBook:"RATANA",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/nz-ratana.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; no restricted ritual procedure reproduced; colonial sources flagged where used; claims and criticisms attributed even-handedly."}}},
  ringatu:{title:"Ringatū — Te Kooti and the Upraised Hand",tradition:"New Zealand",glyph:"✋",
    blurb:"Te Kooti, exile on the Chatham Islands, the 1868 escape, Saturday Sabbath, Te Urewera and Tūhoe, and Ringatū today.",
    meta:"Holy Shelf summary · English",defaultBook:"RINGATU",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/nz-ringatu.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; no restricted ritual procedure reproduced; colonial sources flagged where used; claims and criticisms attributed even-handedly."}}},
  kingitanga:{title:"Kīngitanga — the Māori King Movement",tradition:"New Zealand",glyph:"👑",
    blurb:"Pōtatau Te Wherowhero 1858, Waikato invasion and raupatu, Tāwhiao, Tūrangawaewae, and Kuini Ngā Wai Hono i te Pō today.",
    meta:"Holy Shelf summary · English",defaultBook:"KINGITANGA",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/nz-kingitanga.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; no restricted ritual procedure reproduced; colonial sources flagged where used; claims and criticisms attributed even-handedly."}}},
  nzfaith:{title:"Christianity & the Secular Majority in New Zealand",tradition:"New Zealand",glyph:"⛪",
    blurb:"Marsden 1814, Māori conversion, Anglican Catholic Presbyterian Methodist churches, secular schools, and the no-religion majority.",
    meta:"Holy Shelf summary · English",defaultBook:"NZFAITH",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/nz-nzfaith.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; no restricted ritual procedure reproduced; colonial sources flagged where used; claims and criticisms attributed even-handedly."}}},
  destinychurch:{title:"Destiny Church — Brian Tamaki & the Megachurch",tradition:"New Zealand",glyph:"🔥",
    blurb:"Brian and Hannah Tamaki, Pentecostal megachurch, Man Up, political parties, controversies attributed, and Destiny today.",
    meta:"Holy Shelf summary · English",defaultBook:"DESTINYNZ",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/nz-destiny.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; no restricted ritual procedure reproduced; colonial sources flagged where used; claims and criticisms attributed even-handedly."}}},
  nzjedi:{title:"Jedi, Pastafarians & the Census in New Zealand",tradition:"New Zealand",glyph:"⚔️",
    blurb:"The 2001 Jedi census, Stats NZ coding, Pastafarian weddings approved, colander licence photos, and secular New Zealand.",
    meta:"Holy Shelf summary · English",defaultBook:"NZJEDI",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/nz-nzjedi.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; no restricted ritual procedure reproduced; colonial sources flagged where used; claims and criticisms attributed even-handedly."}}},
  zapotecmixtec:{title:"Zapotec & Mixtec — Oaxaca",tradition:"Native Mexican",glyph:"🏺",
    blurb:"Monte Albán, Mixtec codices and Eight Deer, calendar and ancestors, conquest and resistance, Day of the Dead roots, and language revival.",
    meta:"Holy Shelf summary · English",defaultBook:"ZAPOTEC",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/native-zapotec-mixtec.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; no restricted ritual procedure reproduced; colonial sources flagged where used; claims and criticisms attributed even-handedly."}}},
  purepecha:{title:"Purépecha — The Empire the Mexica Could Not Conquer",tradition:"Native Mexican",glyph:"🔥",
    blurb:"Tzintzuntzan and the yácatas, Curicaueri the fire god, copper and bronze, conquest, Janitzio Night of the Dead, and Cherán autonomy.",
    meta:"Holy Shelf summary · English",defaultBook:"PUREPECHA",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/native-purepecha.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; no restricted ritual procedure reproduced; colonial sources flagged where used; claims and criticisms attributed even-handedly."}}},
  wixarika:{title:"Wixárika — Blue Deer & Wirikuta",tradition:"Native Mexican",glyph:"🦌",
    blurb:"Huichol sierra communities, Kauyumari the Blue Deer, Tatewari, the Wirikuta pilgrimage in outline, five sacred sites, yarn and bead art.",
    meta:"Holy Shelf summary · English",defaultBook:"WIXARIKA",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/native-wixarika.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; no restricted ritual procedure reproduced; colonial sources flagged where used; claims and criticisms attributed even-handedly."}}},
  raramuri:{title:"Rarámuri — The Running People",tradition:"Native Mexican",glyph:"🏃",
    blurb:"Copper Canyon, rarajipari running, tesguino in outline, Jesuit missions, Onoruame, and land defense today.",
    meta:"Holy Shelf summary · English",defaultBook:"RARAMURI",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/native-raramuri.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; no restricted ritual procedure reproduced; colonial sources flagged where used; claims and criticisms attributed even-handedly."}}},
  yaqui:{title:"Yaqui — Deer Dance & the River",tradition:"Native Mexican",glyph:"🦌",
    blurb:"Yaqui River and Arizona Pascua, deer dance in public outline, wars and deportation to Yucatán, return, Guadalupe, sovereignty and water.",
    meta:"Holy Shelf summary · English",defaultBook:"YAQUI",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/native-yaqui.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; no restricted ritual procedure reproduced; colonial sources flagged where used; claims and criticisms attributed even-handedly."}}},
  mazatec:{title:"Mazatec — María Sabina & the Sierra",tradition:"Native Mexican",glyph:"🍄",
    blurb:"Sierra Mazateca, María Sabina, the velada in history outline only, the Wasson controversy, tourism impact, and Mazatec life today.",
    meta:"Holy Shelf summary · English",defaultBook:"MAZATEC",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/native-mazatec.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; no restricted ritual procedure reproduced; colonial sources flagged where used; claims and criticisms attributed even-handedly."}}},
  chiapasmaya:{title:"Tzeltal & Tzotzil — Chiapas Maya",tradition:"Native Mexican",glyph:"⛪",
    blurb:"Chiapas highlands, Chamula and the San Juan church, the cargo system, land and coffee, Zapatista country, and the Lacandon note.",
    meta:"Holy Shelf summary · English",defaultBook:"CHIAPAS",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/native-chiapas-maya.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; no restricted ritual procedure reproduced; colonial sources flagged where used; claims and criticisms attributed even-handedly."}}},
  otomitotonac:{title:"Otomí, Totonac, Huastec & Seri",tradition:"Native Mexican",glyph:"🕊️",
    blurb:"Otomí tenango embroidery, Totonac vanilla and El Tajín voladores, Huastec Teenek, Seri Comcaac, and pluricultural Mexico.",
    meta:"Holy Shelf summary · English",defaultBook:"OTOMI",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/native-otomi-totonac.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; no restricted ritual procedure reproduced; colonial sources flagged where used; claims and criticisms attributed even-handedly."}}},
  afromexican:{title:"Afro-Mexicans — Costa Chica & Mascogos",tradition:"Native Mexican",glyph:"🌴",
    blurb:"Costa Chica of Guerrero and Oaxaca, Gaspar Yanga, Mascogos of Coahuila, Danza de los Diablos, and 2019 constitutional recognition.",
    meta:"Holy Shelf summary · English",defaultBook:"AFROMEX",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/native-afro-mexican.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; no restricted ritual procedure reproduced; colonial sources flagged where used; claims and criticisms attributed even-handedly."}}},
  pngsepik:{title:"Papua New Guinea — Sepik & Cargo Cults",tradition:"Pacific",glyph:"🐊",
    blurb:"Sepik haus tambaran, Asaro mudmen, highlands singsing, wantok, cargo movements, missions, and 800-plus languages.",
    meta:"Holy Shelf summary · English",defaultBook:"PNG",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/pacific-png-sepik.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public oral tradition and history; no restricted ritual procedure reproduced; colonial sources flagged where used; claims and criticisms attributed even-handedly."}}},
  fijitonga:{title:"Fiji, Tonga & the Cook Islands",tradition:"Pacific",glyph:"🌺",
    blurb:"Chiefly gods Degei and Tangaloa, kava in public outline, Tongan monarchy, Fiji Hindu indenture community, and Cook Islands faith.",
    meta:"Holy Shelf summary · English",defaultBook:"FIJITONGA",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/pacific-fiji-tonga.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public oral tradition and history; no restricted ritual procedure reproduced; colonial sources flagged where used; claims and criticisms attributed even-handedly."}}},
  selknam:{title:"Selk'nam & Tehuelche — Patagonia",tradition:"South American",glyph:"🏹",
    blurb:"Tierra del Fuego, the Hain in public outline, genocide by sheep ranchers, last speakers, Tehuelche Elal, and revival today.",
    meta:"Holy Shelf summary · English",defaultBook:"SELKNAM",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/south-american-selknam.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public oral tradition and history; no restricted ritual procedure reproduced; colonial sources flagged where used; claims and criticisms attributed even-handedly."}}},
  nyau:{title:"Chewa Nyau & Gule Wamkulu — Malawi",tradition:"African Traditional",glyph:"🎭",
    blurb:"Masked Gule Wamkulu dancers, ancestors, UNESCO heritage, Banda era, and coexistence with church and mosque.",
    meta:"Holy Shelf summary · English",defaultBook:"NYAU",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/african-nyau.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public oral tradition and history; no restricted ritual procedure reproduced; colonial sources flagged where used; claims and criticisms attributed even-handedly."}}},
  buganda:{title:"Buganda — Kabaka, Lubaale & Kasubi",tradition:"African Traditional",glyph:"👑",
    blurb:"The kabaka, lubaale gods, Kasubi tombs, Namugongo martyrs, colonial agreement, abolition under Amin, and restoration.",
    meta:"Holy Shelf summary · English",defaultBook:"BUGANDA",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/african-buganda.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public oral tradition and history; no restricted ritual procedure reproduced; colonial sources flagged where used; claims and criticisms attributed even-handedly."}}},
  bwiti:{title:"Bwiti — Gabon (Outline)",tradition:"African Traditional",glyph:"🌿",
    blurb:"Fang and Mitsogo bwiti in outline only, ancestors, colonial suppression, national heritage, and Western-interest ethics.",
    meta:"Holy Shelf summary · English",defaultBook:"BWITI",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/african-bwiti.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public oral tradition and history; no restricted ritual procedure reproduced; colonial sources flagged where used; claims and criticisms attributed even-handedly."}}},
  mauritiuscomoros:{title:"Mauritius & Comoros — Indian Ocean Faiths",tradition:"African Traditional",glyph:"🪔",
    blurb:"Mauritius Hindu Shivaratri and Cavadee, Creole Catholic and Muslim life, Comoros Sunni and Sufi Islam, and Grand Marriage.",
    meta:"Holy Shelf summary · English",defaultBook:"MAURITIUS",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/african-mauritius-comoros.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public oral tradition and history; no restricted ritual procedure reproduced; colonial sources flagged where used; claims and criticisms attributed even-handedly."}}},
  manasepic:{title:"Kazakh, Kyrgyz & the Manas Epic",tradition:"Central Asian",glyph:"🐎",
    blurb:"Steppe khanates, the vast oral Manas epic and its manaschi singers, Tengri and Islam, Nauryz, Soviet famine, and independence.",
    meta:"Holy Shelf summary · English",defaultBook:"MANAS",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/central-asia-manas.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; no restricted ritual procedure reproduced; colonial and state sources flagged where used; modern contested claims attributed even-handedly."}}},
  timursamarkand:{title:"Timur, Samarkand & the Uzbeks",tradition:"Central Asian",glyph:"🕌",
    blurb:"Timur's conquests and building, Registan, Ulugbek's astronomy, Naqshbandi Sufis, Bukhara and Khiva, Soviet era and heritage.",
    meta:"Holy Shelf summary · English",defaultBook:"TIMUR",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/central-asia-timur.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; no restricted ritual procedure reproduced; colonial and state sources flagged where used; modern contested claims attributed even-handedly."}}},
  uyghur:{title:"Uyghurs — Tarim Oases & Kashgar",tradition:"Central Asian",glyph:"🍇",
    blurb:"Tarim oasis cities, Buddhist and Manichaean past, Islamization, Kashgar, muqam music, modern Xinjiang attributed, and diaspora.",
    meta:"Holy Shelf summary · English",defaultBook:"UYGHUR",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/central-asia-uyghur.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; no restricted ritual procedure reproduced; colonial and state sources flagged where used; modern contested claims attributed even-handedly."}}},
  silkroad:{title:"Silk Road Religions",tradition:"Central Asian",glyph:"🐫",
    blurb:"Nestorian Church of the East and Xi'an stele, Sogdian Manichaeans and Zoroastrians, Buddhist transmission, Dunhuang, and Islam.",
    meta:"Holy Shelf summary · English",defaultBook:"SILKROAD",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/central-asia-silkroad.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; no restricted ritual procedure reproduced; colonial and state sources flagged where used; modern contested claims attributed even-handedly."}}},
  tibetanbuddhism:{title:"Tibetan Buddhism — Bon, Schools & Exile",tradition:"Buddhism",glyph:"🏔️",
    blurb:"Bon, Padmasambhava, Nyingma, Kagyu, Sakya and Gelug schools, Dalai Lama institution, 1959 exile, and diaspora.",
    meta:"Holy Shelf summary · English",defaultBook:"TIBETAN",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/buddhist-tibetan.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; no restricted ritual procedure reproduced; colonial and state sources flagged where used; modern contested claims attributed even-handedly."}}},
  himalaya:{title:"Bhutan & Nepal — Himalayan Faiths",tradition:"Himalayan",glyph:"🇧🇹",
    blurb:"Bhutan Drukpa Kagyu and dzongs, Gross National Happiness attributed, Nepal Hindu-Buddhist life, Kumari outline, and Lumbini.",
    meta:"Holy Shelf summary · English",defaultBook:"HIMALAYA",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/himalayan-bhutan-nepal.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; no restricted ritual procedure reproduced; colonial and state sources flagged where used; modern contested claims attributed even-handedly."}}},
  thailao:{title:"Thai & Lao Theravada",tradition:"Southeast Asian",glyph:"🛕",
    blurb:"Wat and monkhood, phi and spirit houses, Songkran, Lao Baci outline, Luang Prabang alms, and forest monks.",
    meta:"Holy Shelf summary · English",defaultBook:"THAILAO",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/southeast-asian-thai-lao.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; no restricted ritual procedure reproduced; colonial and state sources flagged where used; modern contested claims attributed even-handedly."}}},
  burmaviet:{title:"Myanmar & Vietnam — Nats, Ancestors & New Faiths",tradition:"Southeast Asian",glyph:"🛕",
    blurb:"Burmese nat spirits and Shwedagon, Thingyan, Vietnamese Tam Giao, ancestor altars, Mother Goddess, Cao Dai and Hoa Hao.",
    meta:"Holy Shelf summary · English",defaultBook:"BURMAVIET",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/southeast-asian-burma-vietnam.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; no restricted ritual procedure reproduced; colonial and state sources flagged where used; modern contested claims attributed even-handedly."}}},
  siberian:{title:"Siberian Peoples — Sakha, Evenki & Chukchi",tradition:"Siberian",glyph:"🦌",
    blurb:"Olonkho epic and Yhyakh, Evenki reindeer herders, Chukchi, shamanism in public outline, Soviet suppression, and revival.",
    meta:"Holy Shelf summary · English",defaultBook:"SIBERIAN",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/siberian-peoples.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; no restricted ritual procedure reproduced; colonial and state sources flagged where used; modern contested claims attributed even-handedly."}}},
  templars:{title:"Knights Templar, Hospitaller & Teutonic Orders",tradition:"Medieval",glyph:"⚔️",
    blurb:"Warrior-monks of the Crusades era: Templars and their fall, Hospitallers to Malta, Teutonic Knights in the Baltic, banking and myth.",
    meta:"Holy Shelf summary · English",defaultBook:"TEMPLARS",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/medieval-templars.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; medieval chronicle, hagiographic and partisan sources flagged and weighed; contested claims attributed even-handedly."}}},
  crusades:{title:"The Crusades",tradition:"Medieval",glyph:"🏰",
    blurb:"From Clermont 1095 to Acre 1291: Jerusalem, Saladin, Constantinople 1204, children's and Albigensian crusades, honest legacy.",
    meta:"Holy Shelf summary · English",defaultBook:"CRUSADES",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/medieval-crusades.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; medieval chronicle, hagiographic and partisan sources flagged and weighed; contested claims attributed even-handedly."}}},
  joanarc:{title:"Joan of Arc",tradition:"Medieval",glyph:"🔥",
    blurb:"The Maid of Orléans: voices, Chinon, the lifting of the siege, capture, Rouen trial and burning, rehabilitation and sainthood.",
    meta:"Holy Shelf summary · English",defaultBook:"JOANARC",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/medieval-joan.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; medieval chronicle, hagiographic and partisan sources flagged and weighed; contested claims attributed even-handedly."}}},
  francis:{title:"Francis of Assisi & the Franciscans",tradition:"Catholic",glyph:"🕊️",
    blurb:"Poverty, the stigmata, Canticle of the Sun, Clare and the Poor Clares, friars to the ends of the earth, Pope Francis's name.",
    meta:"Holy Shelf summary · English",defaultBook:"FRANCIS",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/medieval-francis.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; medieval chronicle, hagiographic and partisan sources flagged and weighed; contested claims attributed even-handedly."}}},
  catharsdeep:{title:"The Cathars — Heresy & Crusade in Languedoc",tradition:"Medieval",glyph:"🌹",
    blurb:"Dualist good Christians of southern France, perfecti and consolamentum in outline, Albigensian Crusade, Montségur, inquisition.",
    meta:"Holy Shelf summary · English",defaultBook:"CATHARSDEEP",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/medieval-cathars.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; medieval chronicle, hagiographic and partisan sources flagged and weighed; contested claims attributed even-handedly."}}},
  hussites:{title:"Wycliffe, Hus & the Hussites",tradition:"Medieval",glyph:"🍷",
    blurb:"Lollards, Jan Hus burned at Constance, chalice and Four Articles, Žižka's wagon forts, Bohemia a century before Luther.",
    meta:"Holy Shelf summary · English",defaultBook:"HUSSITES",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/medieval-hussites.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; medieval chronicle, hagiographic and partisan sources flagged and weighed; contested claims attributed even-handedly."}}},
  byzantine:{title:"Byzantine Orthodoxy",tradition:"Orthodox",glyph:"☦️",
    blurb:"Constantinople and Hagia Sophia, icons and iconoclasm, the Great Schism 1054, hesychasm, fall in 1453, living Orthodoxy.",
    meta:"Holy Shelf summary · English",defaultBook:"BYZANTINE",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/medieval-byzantine.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; medieval chronicle, hagiographic and partisan sources flagged and weighed; contested claims attributed even-handedly."}}},
  desertfathers:{title:"The Desert Fathers & Mothers",tradition:"Christianity",glyph:"🏜️",
    blurb:"Anthony, Pachomius and the ammas of Egypt: cells, sayings, monasteries, and the root of Christian monasticism.",
    meta:"Holy Shelf summary · English",defaultBook:"DESERTFATHERS",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/medieval-desert-fathers.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; medieval chronicle, hagiographic and partisan sources flagged and weighed; contested claims attributed even-handedly."}}},
  charlemagne:{title:"Charlemagne, Bede & the Early Medieval Church",tradition:"Medieval",glyph:"👑",
    blurb:"Carolingian empire and Christmas Day 800, Alcuin and schools, Bede's history and calendar, missions and Saxon wars honest.",
    meta:"Holy Shelf summary · English",defaultBook:"CHARLEMAGNE",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/medieval-charlemagne.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; medieval chronicle, hagiographic and partisan sources flagged and weighed; contested claims attributed even-handedly."}}},
  dechristianization:{title:"Dechristianization — Revolution Against the Church",tradition:"Revolutionary France",glyph:"⛪",
    blurb:"Civil Constitution of the Clergy, refractory priests, confiscation, church closures and renamed saints, resistance and retreat.",
    meta:"Holy Shelf summary · English",defaultBook:"DECHRISTIAN",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/napoleon-dechristianization.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; revolutionary, Catholic, royalist and other partisan sources flagged and weighed; contested claims attributed even-handedly."}}},
  cultreason:{title:"The Cult of Reason",tradition:"Revolutionary France",glyph:"🗽",
    blurb:"Hébert and Chaumette, the goddess of Reason at Notre Dame in November 1793, festivals, Robespierre's opposition, suppression.",
    meta:"Holy Shelf summary · English",defaultBook:"CULTREASON",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/napoleon-cult-reason.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; revolutionary, Catholic, royalist and other partisan sources flagged and weighed; contested claims attributed even-handedly."}}},
  cultsupreme:{title:"The Cult of the Supreme Being",tradition:"Revolutionary France",glyph:"☀️",
    blurb:"Robespierre's deist civic religion, Rousseau's roots, the Festival of the Supreme Being 8 June 1794, Thermidor and after.",
    meta:"Holy Shelf summary · English",defaultBook:"CULTSUPREME",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/napoleon-cult-supreme-being.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; revolutionary, Catholic, royalist and other partisan sources flagged and weighed; contested claims attributed even-handedly."}}},
  revcalendar:{title:"The Revolutionary Calendar",tradition:"Revolutionary France",glyph:"📅",
    blurb:"Year I, Vendémiaire to Fructidor, the ten-day décade without Sunday, rural day names, metric time, abolition in 1806.",
    meta:"Holy Shelf summary · English",defaultBook:"REVCALENDAR",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/napoleon-revolutionary-calendar.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; revolutionary, Catholic, royalist and other partisan sources flagged and weighed; contested claims attributed even-handedly."}}},
  concordat:{title:"Napoleon's Concordat of 1801",tradition:"Revolutionary France",glyph:"🤝",
    blurb:"Napoleon and Pius VII: religion of the majority, bishops, Organic Articles, coronation, captivity, settlement until 1905.",
    meta:"Holy Shelf summary · English",defaultBook:"CONCORDAT",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/napoleon-concordat-1801.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; revolutionary, Catholic, royalist and other partisan sources flagged and weighed; contested claims attributed even-handedly."}}},
  napoleonreligion:{title:"Napoleon, Religion, Egypt & the Jews",tradition:"Revolutionary France",glyph:"👑",
    blurb:"Napoleon's beliefs attributed, Egypt 1798 and Islam, Assembly of Notables, Grand Sanhedrin 1807, Infamous Decree honest.",
    meta:"Holy Shelf summary · English",defaultBook:"NAPOLEONREL",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/napoleon-religion-egypt-jews.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; revolutionary, Catholic, royalist and other partisan sources flagged and weighed; contested claims attributed even-handedly."}}},
  vendee:{title:"The War in the Vendée",tradition:"Revolutionary France",glyph:"🌾",
    blurb:"Catholic royalist uprising 1793, Charette, infernal columns and Nantes drownings, death tolls and memory wars attributed.",
    meta:"Holy Shelf summary · English",defaultBook:"VENDEE",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/napoleon-vendee.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; revolutionary, Catholic, royalist and other partisan sources flagged and weighed; contested claims attributed even-handedly."}}},
  laicite:{title:"Laïcité — Secular France and Its Roots",tradition:"Revolutionary France",glyph:"⚖️",
    blurb:"From Revolution to Ferry schools and the 1905 separation law, Alsace-Moselle exception, modern debates attributed.",
    meta:"Holy Shelf summary · English",defaultBook:"LAICITE",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/napoleon-laicite.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; revolutionary, Catholic, royalist and other partisan sources flagged and weighed; contested claims attributed even-handedly."}}},
  babylonianastro:{title:"Babylonian Astrology — Enuma Anu Enlil & the Birth of the Zodiac",tradition:"Astrology",glyph:"♈",
    blurb:"Omen tablets for king and state, Venus tablet, MUL.APIN, the twelve-sign zodiac invented, first personal horoscopes.",
    meta:"Holy Shelf summary · English",defaultBook:"BABYLONASTRO",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/astrology-babylonian.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; practitioners' claims attributed, historians' and critics' assessments named, no personal horoscope advice."}}},
  hellenisticastro:{title:"Hellenistic Astrology & Ptolemy's Tetrabiblos",tradition:"Astrology",glyph:"♉",
    blurb:"Babylonian, Egyptian and Greek synthesis, Dorotheus and Valens, Ptolemy's four books, houses, aspects and sect.",
    meta:"Holy Shelf summary · English",defaultBook:"TETRABIBLOS",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/astrology-hellenistic.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; practitioners' claims attributed, historians' and critics' assessments named, no personal horoscope advice."}}},
  vedicjyotish:{title:"Vedic Jyotish — Nakshatras & Dashas",tradition:"Astrology",glyph:"🪔",
    blurb:"Sidereal zodiac, nine grahas with Rahu and Ketu, 27 nakshatras, Vimshottari dashas, kundali and muhurta.",
    meta:"Holy Shelf summary · English",defaultBook:"JYOTISH",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/astrology-vedic-jyotish.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; practitioners' claims attributed, historians' and critics' assessments named, no personal horoscope advice."}}},
  chineseastro:{title:"Chinese Astrology — Zodiac Animals & BaZi",tradition:"Astrology",glyph:"🐉",
    blurb:"Twelve animals, stems and branches, Four Pillars BaZi, five phases, imperial astronomers, Zi Wei Dou Shu.",
    meta:"Holy Shelf summary · English",defaultBook:"CHINESEASTRO",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/astrology-chinese.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; practitioners' claims attributed, historians' and critics' assessments named, no personal horoscope advice."}}},
  mayaazteccalendar:{title:"Maya Tzolk'in & Aztec Tonalpohualli",tradition:"Astrology",glyph:"🌞",
    blurb:"The 260-day sacred calendar, day signs, 52-year Calendar Round, Venus tables, tonalli, codices and daykeepers.",
    meta:"Holy Shelf summary · English",defaultBook:"MESOCALENDAR",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/astrology-maya-aztec.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; practitioners' claims attributed, historians' and critics' assessments named, no personal horoscope advice."}}},
  egyptiandecans:{title:"Egyptian Decans & the Dendera Zodiac",tradition:"Astrology",glyph:"⭐",
    blurb:"Thirty-six star clocks and decan gods, coffin-lid calendars, Senenmut's ceiling, Dendera zodiac in the Louvre.",
    meta:"Holy Shelf summary · English",defaultBook:"DECANS",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/astrology-egyptian-decans.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; practitioners' claims attributed, historians' and critics' assessments named, no personal horoscope advice."}}},
  arabicmedievalastro:{title:"Arabic & Medieval Astrology — Abu Ma'shar to Lilly",tradition:"Astrology",glyph:"🌙",
    blurb:"Baghdad translations, Great Conjunctions, Toledo transmission, Aquinas and universities, Lilly's Christian Astrology.",
    meta:"Holy Shelf summary · English",defaultBook:"ABUMASHAR",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/astrology-arabic-medieval.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; practitioners' claims attributed, historians' and critics' assessments named, no personal horoscope advice."}}},
  nostradamus:{title:"Nostradamus — The Prophecies Examined",tradition:"Astrology",glyph:"🔮",
    blurb:"Michel de Nostredame, almanacs and quatrains, Henry II legend, claimed hits and retrofitting examined honestly.",
    meta:"Holy Shelf summary · English",defaultBook:"NOSTRADAMUS",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/astrology-nostradamus.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; practitioners' claims attributed, historians' and critics' assessments named, no personal horoscope advice."}}},
  westernastro:{title:"Western Modern Astrology — Signs, Houses & Revival",tradition:"Astrology",glyph:"♓",
    blurb:"Tropical zodiac and precession, Theosophy and Alan Leo, newspaper horoscopes, psychological astrology, science debate.",
    meta:"Holy Shelf summary · English",defaultBook:"WESTERNASTRO",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/astrology-western-modern.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history; practitioners' claims attributed, historians' and critics' assessments named, no personal horoscope advice."}}},
  egermeier:{title:"Egermeier's Bible Story Book — Kids' Bible Stories",tradition:"Christianity",glyph:"🧒",
    blurb:"The whole Bible retold for children in 233 short stories, Genesis to Revelation, in simple words — the classic 1922 story book, in English and Spanish.",
    meta:"233 stories · English 1922 · Español",defaultBook:"EGERMEIER",
    versions:{
      english:{label:"English — Egermeier 1922",short:"Egermeier EN",lang:"English · 1922",
        files:["data/egermeier-en-1.txt","data/egermeier-en-2.txt","data/egermeier-en-3.txt"],
        source:"Elsie E. Egermeier, Bible-Story Book (Gospel Trumpet Company, Anderson, Indiana, 1922). Public domain in the USA; later revised editions (1923 onward) are not used. Internet Archive OCR (biblestorybook00eger) cleaned: preface, contents, picture captions, page numbers and running heads removed. Chapter = story in book order; verse 0 gives the story title and scripture reference. OCR errors may remain."},
      spanish:{label:"Historias de la Biblia para niños — Español (nuestro)",short:"Egermeier ES",lang:"Spanish",
        files:["data/egermeier-es-1.txt","data/egermeier-es-2.txt","data/egermeier-es-3.txt"],
        source:"Traducción del Estante Sagrado desde el inglés de Egermeier (1922), asistida por IA. Español mexicano limpio, lenguaje sencillo para niños, fila por fila paralelo al inglés."}}},
  bundahishn:{title:"Bundahishn",tradition:"Zoroastrian",glyph:"🔥",
    blurb:"The Zoroastrian creation story — Ohrmazd vs Ahriman, the primal bull, and how the world ends in molten metal.",
    meta:"West · English",defaultBook:"BUNDAHISHN",
    versions:{english:{label:"English (West)",short:"West",lang:"English",
      files:["data/zoroastrian-bundahishn-1.txt","data/zoroastrian-bundahishn-2.txt"],
      source:"Pahlavi Texts I (Bundahishn, Bahman Yasht, Shayast La-Shayast), trans. E.W. West, SBE V, public domain. OCR via Internet Archive."}}},
  swedenborg:{title:"Heaven and Hell",tradition:"Swedenborgian",glyph:"👼",
    blurb:"Swedenborg's guided tour of the afterlife — angels, spirits, and the world between, from things heard and seen.",
    meta:"1758 · English",defaultBook:"SWEDENBORG",
    versions:{english:{label:"English",short:"EN",lang:"English",
      files:["data/swedenborg-heaven-hell-1.txt","data/swedenborg-heaven-hell-2.txt"],
      source:"Emanuel Swedenborg, Heaven and Its Wonders and Hell (1758), public domain. OCR via Internet Archive."}}},
  baltimore:{title:"Baltimore Catechism",tradition:"Catholic",glyph:"✝",
    blurb:"Who made you? God made me. The Q&A catechism generations of American Catholics memorized.",
    meta:"1885 · English",defaultBook:"BALTIMORE",
    versions:{english:{label:"English (explained)",short:"EN",lang:"English",
      files:["data/catholic-baltimore-catechism-1.txt","data/catholic-baltimore-catechism-2.txt"],
      source:"Explanation of the Baltimore Catechism (Kinkead), public domain. OCR via Internet Archive."}}},
  jesuit:{title:"Spiritual Exercises",tradition:"Catholic",glyph:"☀",
    blurb:"Ignatius of Loyola's 30-day retreat in a book — the meditation system that built the Jesuits.",
    meta:"1548 · English + Español",defaultBook:"IGNATIUS",
    versions:{english:{label:"English — Mullan (1914)",short:"Mullan",lang:"English",
      files:["data/jesuit-spiritual-exercises.txt"],
      source:"Translated from the Spanish autograph by Father Elder Mullan, S.J. (1914), public domain, via CCEL. Complete: [1]–[370], aligned with the autograph Spanish."},
     spanish:{label:"Ejercicios espirituales — Texto autógrafo",short:"Ejercicios",lang:"Spanish",
      files:["data/jesuit-ejercicios-spanish.txt"],
      source:"Texto autógrafo de Ignacio de Loyola (1548), ortografía original. Completo: [1]–[370]."}}},
  constitutions:{title:"Constitutions of the Society of Jesus",tradition:"Catholic",glyph:"📜",
    blurb:"Ignatius' rulebook for the Jesuits — our own translation from his Spanish, complete, all 827 paragraphs.",
    meta:"1556 · EN + ES",defaultBook:"CONST",
    versions:{english:{label:"English (ours)",short:"EN",lang:"English",
      files:["data/jesuit-constitutions-english.txt"],
      source:"Holy Shelf translation from the Spanish autograph text (1556), AI-assisted. Complete: Examen + all ten Parts, [1]-[827]."},
     spanish:{label:"Español (original)",short:"ES",lang:"Spanish",
      files:["data/jesuit-constitutions-spanish.txt"],
      source:"Texto autógrafo de San Ignacio (1556). Completo: [1]-[827]."}}},
  imitation:{title:"The Imitation of Christ",tradition:"Catholic",glyph:"✝",
    blurb:"Thomas à Kempis' manual of the inner life — after the Bible, the most-read Christian book in history. Humility, the cross, and the Sacrament.",
    meta:"c. 1427 · English + Español",defaultBook:"KEMPIS1",
    bookOrder:["KEMPIS1","KEMPIS2","KEMPIS3","KEMPIS4"],
    versions:{english:{label:"English — Benham (1874)",short:"Benham",lang:"English",
      files:["data/catholic-imitation-of-christ-english.txt"],
      source:"The Imitation of Christ by Thomas à Kempis, translated by Rev. William Benham (1874), public domain. Project Gutenberg #1653. Complete: 4 books, 114 chapters. Introductory note and footnotes omitted."},
     spanish:{label:"La imitación de Cristo — Nieremberg",short:"Nieremberg",lang:"Spanish",
      files:["data/catholic-imitacion-de-cristo-spanish.txt"],
      source:"La imitación de Cristo de Tomás de Kempis, traducción del P. Juan Eusebio Nieremberg, S. J. (Madrid, 1876), dominio público. Completo: 4 libros, 114 capítulos."}}},
  confessions:{title:"Confessions of St. Augustine",tradition:"Catholic",glyph:"🔥",
    blurb:"Augustine's spiritual autobiography — the restless heart, the stolen pears, 'take up and read.' The book that invented the inner life.",
    meta:"c. 400 · English + Español",defaultBook:"CONFESSIONS",
    versions:{english:{label:"English — Pusey",short:"Pusey",lang:"English",
      files:["data/catholic-confessions-english.txt"],
      source:"The Confessions of Saint Augustine, translated by E. B. Pusey, public domain. Project Gutenberg #3296. Complete: 13 books."},
     spanish:{label:"Las confesiones — Zeballos + Estante Sagrado",short:"Zeballos+",lang:"Spanish",
      files:["data/catholic-confesiones-spanish.txt"],
      source:"Las Confesiones de San Agustín: libros I–X traducción de Eugenio de Zeballos (Barcelona, 1888), dominio público; libros XI–XIII traducción del Estante Sagrado desde el inglés de Pusey, asistida por IA. Completo: 13 libros."}}},
  benedict:{title:"Rule of St. Benedict",tradition:"Catholic",glyph:"🛎",
    blurb:"Benedict's rule for monks — prayer, work, humility, and 1,500 years of Western monasticism in 73 short chapters.",
    meta:"c. 530 · English + Español",defaultBook:"BENEDICT",
    versions:{english:{label:"English — Verheyen",short:"Verheyen",lang:"English",
      files:["data/catholic-rule-of-benedict-english.txt"],
      source:"The Rule of St. Benedict, translated by Rev. Boniface Verheyen, O.S.B. (d. 1923), public domain, via CCEL. Complete: Prologue + 73 chapters (shelf chapters 2–74)."},
     spanish:{label:"Regla de San Benito (1850)",short:"1850",lang:"Spanish",
      files:["data/catholic-regla-de-san-benito-spanish.txt"],
      source:"Regla del gran padre y patriarca San Benito, edición anónima (Barcelona, 1850), dominio público, vía Internet Archive. Completa: Prólogo + 73 capítulos. Ortografía de 1850; OCR corregido mecánicamente, pueden quedar errores menores."}}},
  clavijero:{title:"History of Mexico — Clavijero",tradition:"Catholic",glyph:"🦅",
    blurb:"Francisco Javier Clavijero, the exiled Mexican Jesuit, defends Aztec civilization against European philosophers who called America inferior — written from memory in Bologna after the 1767 expulsion. The book that invented Mexican pride.",
    meta:"1780 · English + Español · 10 books + 9 dissertations",defaultBook:"CLAVIJERO",
    versions:{english:{label:"English — Cullen (1807)",short:"Cullen",lang:"English",
      files:["data/catholic-clavijero-history-english-1.txt","data/catholic-clavijero-history-english-2.txt"],
      source:"The History of Mexico by Abbé Francesco Saverio Clavigero, translated from the Italian by Charles Cullen (London, 2nd edition 1807), public domain, via Internet Archive. Complete: 10 books + 9 critical dissertations (shelf chapters 1–19). Front matter and footnotes omitted; OCR mechanically cleaned, residual errors remain."},
     spanish:{label:"Historia antigua de México — Mora (1826)",short:"Mora 1826",lang:"Spanish",
      files:["data/catholic-clavijero-historia-spanish-1.txt","data/catholic-clavijero-historia-spanish-2.txt"],
      source:"Historia antigua de Mégico de Francisco Javier Clavijero, S.J., traducción de José Joaquín de Mora (Londres: R. Ackermann, 1826), dominio público, vía Internet Archive. Completa: 10 libros + 9 disertaciones (capítulos 1–19 del estante). Ortografía de 1826; preliminares y notas omitidos."}}},
  interiorcastle:{title:"The Interior Castle — Teresa of Ávila",tradition:"Catholic",glyph:"🏰",
    blurb:"Teresa of Ávila maps the soul as a crystal castle with seven mansions — prayer deepening room by room until the King in the center. Written 1577, in English and her own Spanish.",
    meta:"1577 · English + Español · 7 mansions, 27 chapters",defaultBook:"CASTLE",
    versions:{english:{label:"English — Stanbrook (1921)",short:"Stanbrook",lang:"English",
      files:["data/catholic-interior-castle-english.txt"],
      source:"The Interior Castle by St. Teresa of Jesus, translated by the Benedictines of Stanbrook, revised by Benedict Zimmerman (3rd edition, London, 1921; 1st edition 1912), public domain, via CCEL. Complete: Prologue (shelf ch. 0) + 27 chapters across the seven Mansions + Epilogue (ch. 28). Editor's introduction, notes, synopses and index omitted."},
     spanish:{label:"Las Moradas — original (1577)",short:"Moradas",lang:"Spanish",
      files:["data/catholic-castillo-interior-spanish.txt"],
      source:"Las Moradas o Castillo Interior de Santa Teresa de Jesús (1577), texto original en ortografía modernizada, dominio público. Completo: Prólogo (cap. 0 del estante) + 27 capítulos en las siete Moradas + Epílogo (cap. 28). La división en párrafos difiere de la versión inglesa."}}},
  darknight:{title:"Dark Night of the Soul — John of the Cross",tradition:"Catholic",glyph:"🌑",
    blurb:"John of the Cross's poem of the soul slipping out in the night to meet God, with his own commentary: the dark night of sense, then of spirit. The commentary breaks off unfinished, as he left it. English and his own Spanish.",
    meta:"c. 1585 · English + Español · poem + 2 books",defaultBook:"DARKNIGHT",
    versions:{english:{label:"English — Lewis (1908)",short:"Lewis",lang:"English",
      files:["data/catholic-dark-night-english.txt"],
      source:"Dark Night of the Soul by St. John of the Cross, translated by David Lewis, corrected by Benedict Zimmermann (London, 1908; Lewis first published 1864), public domain. Complete as transmitted: poem (8 stanzas) + Book I (14 chapters) + Book II (25 chapters), shelf ch. 0 = Argument, poem and explanation, chs. 1–39 = the books; the commentary is unfinished and ends in the exposition of stanza 3. Introduction, contents, index and footnotes omitted; transcription from the Internet Archive scan, residual OCR errors possible."},
     spanish:{label:"Noche oscura — original",short:"Noche oscura",lang:"Spanish",
      files:["data/catholic-noche-oscura-spanish.txt"],
      source:"Noche oscura del alma de San Juan de la Cruz, texto original en ortografía modernizada, dominio público. Completo tal como se transmitió: poema (8 canciones) + Libro I (14 capítulos) + Libro II (25 capítulos); el comentario quedó inconcluso y termina en la exposición de la tercera canción. No es edición crítica."}}},
  cloud:{title:"The Cloud of Unknowing",tradition:"Catholic",glyph:"☁",
    blurb:"An anonymous 14th-century English monk teaches contemplation: put everything created under a cloud of forgetting, and beat on the cloud of unknowing above with a sharp dart of longing love. God is reached by love, not by thought.",
    meta:"14th c. · 75 chapters · English (modernized spelling)",defaultBook:"CLOUD",
    versions:{english:{label:"English — Underhill ed. (1922)",short:"Underhill",lang:"English",
      files:["data/catholic-cloud-of-unknowing.txt"],
      source:"The Cloud of Unknowing, edited by Evelyn Underhill from British Museum MS Harl. 674 (2nd edition, London, 1922; 1st edition 1912), public domain, via CCEL. Middle English with modernized spelling. Complete: Prayer, Prologue and prefatory address (shelf ch. 0) + 75 chapters. Editor's introduction and glossary omitted. The companion Epistle of Privy Counsel is not in this edition and is not shelved."}}},
  julian:{title:"Revelations of Divine Love — Julian of Norwich",tradition:"Catholic",glyph:"🌰",
    blurb:"In 1373, near death, Julian of Norwich received sixteen showings — the hazelnut of all creation in God's palm, Christ's blood, and the promise: 'all shall be well, and all shall be well, and all manner of thing shall be well.' The first book in English known to be written by a woman.",
    meta:"c. 1395 · 86 chapters complete · English",defaultBook:"JULIAN",
    versions:{english:{label:"English — Warrack ed. (1901)",short:"Warrack",lang:"English",
      files:["data/catholic-julian-revelations.txt"],
      source:"Revelations of Divine Love by Julian of Norwich, edited by Grace Warrack (London, 1901) from British Museum MS Sloane 2499 — the Long Text, lightly modernised spelling — public domain, via Project Gutenberg #52958. Complete: 86 chapters (ch. 1 lists the Sixteen Shewings). Editor's introduction, notes and glossary, and the scribe's postscript, omitted."}}},
  catherine:{title:"The Dialogue — Catherine of Siena",tradition:"Catholic",glyph:"🕊",
    blurb:"Catherine of Siena in dialogue with God the Father — providence, discretion, prayer, obedience, and the bridge Christ makes over the flood. Dictated 1377–78; Thorold's abridged English edition, honestly labeled.",
    meta:"1378 · Thorold abridged ed. 1907 · English",defaultBook:"SIENA",
    versions:{english:{label:"English — Thorold, abridged (1907)",short:"Thorold",lang:"English",
      files:["data/catholic-catherine-dialogue-1.txt","data/catholic-catherine-dialogue-2.txt"],
      source:"The Dialogue of the Seraphic Virgin Catherine of Siena, translated by Algar Thorold — the new and abridged edition (London, 1907; full translation 1896), public domain, via CCEL. ABRIDGED, as its title page states: 93 chapters in the four treatises (Divine Providence, Discretion, Prayer, Obedience), omitting the greater part of the Treatise of Tears and most of the Divine Providence proper (Italian chs. 135–153) of the full 167-chapter Italian. Shelf chapters are sequential in the 1907 order and do not match standard Italian numbering beyond the opening. Translator's introduction and the appended death letter omitted."}}},
  eckhart:{title:"Meister Eckhart — Sermons & Tractates",tradition:"Catholic",glyph:"🔥",
    blurb:"The Dominican master whose preaching got him tried for heresy: the birth of God in the soul, detachment, the ground beyond God. Evans' 1924 first volume — 104 sermons and 19 tractates, selections honestly labeled.",
    meta:"c. 1300 · Evans vol. I (1924) selections · English",defaultBook:"ECKHART",
    versions:{english:{label:"English — Evans vol. I (1924)",short:"Evans",lang:"English",
      files:["data/catholic-eckhart-sermons-1.txt","data/catholic-eckhart-sermons-2.txt","data/catholic-eckhart-sermons-3.txt","data/catholic-eckhart-sermons-4.txt"],
      source:"Meister Eckhart, translated by C. de B. Evans, vol. I (London, 1924), public domain, via Internet Archive. SELECTIONS: Evans' first volume only — prefatory anecdote, Sermons I–CIV, Tractates I–XIX (including the Book of Godly Comfort and Detachment), Sayings, and Liber Positionum; shelf chs. 1–126 in contents order. Evans vol. II (1931, Talks of Instruction and Book of Benedictus) is still in US copyright and not shelved; Blakney's 1941 translation likewise not used. Some pieces are of doubtful authenticity by modern scholarship, printed as Evans included them. OCR-derived, not fully proofread; occasional misreadings remain."}}},
  dionysius:{title:"Pseudo-Dionysius — Mystical Theology, Celestial Hierarchy, Divine Names",tradition:"Catholic",glyph:"👼",
    blurb:"A 5th/6th-century Syrian monk writing as Paul's Athenian convert Dionysius: God beyond every name, the nine choirs of angels in three triads, and what each name of God can and cannot say. The seed of all later angel ranks and negative theology.",
    meta:"c. 500 · Parker (1897/1899) · English",defaultBook:"MYSTTHEO",
    bookOrder:["MYSTTHEO","CELESTIAL","DIVINENAMES"],
    versions:{english:{label:"English — Parker (1897/1899)",short:"Parker",lang:"English",
      files:["data/catholic-dionysius-works.txt"],
      source:"The Works of Dionysius the Areopagite, translated by Rev. John Parker (London, Part I 1897, Part II 1899), public domain, via CCEL. Complete: Mystical Theology (5 chapters), Celestial Hierarchy (15 chapters), and Divine Names (13 chapters). Parker's prefaces, footnotes and indexes omitted; the Letters, Liturgy and Ecclesiastical Hierarchy are not shelved. Parker titles them 'Mystic Theology' and 'Heavenly Hierarchy'."}}},
  dss:{title:"Dead Sea Scrolls",tradition:"Ancient",glyph:"🏜",
    blurb:"Our own translation, from the Hebrew — fourteen scrolls complete: Community Rule, War Scroll, Thanksgiving Hymns, Damascus Document, Temple Scroll, Sabbath Songs, Melchizedek, Copper Scroll, Some Works of the Torah, the Psalms Scroll, and four commentaries.",
    meta:"14 scrolls complete · Hebrew + our English",defaultBook:"1QS",
    versions:{
      english:{label:"English — Holy Shelf translation",short:"Holy Shelf",lang:"English",
        files:["data/dss-community-rule-english.txt"],
        source:"Community Rule (1QS) complete, translated from the Hebrew for The Holy Shelf (AI-assisted). Brackets mark words restored where the scroll is damaged. Hebrew transcription via the ETCBC dss dataset (Abegg), CC BY-NC 4.0."},
      hebrew:{label:"Hebrew — 1QS",short:"Hebrew",lang:"Hebrew",rtl:true,
        files:["data/dss-community-rule-hebrew.txt"],
        source:"Community Rule (1QS) complete, Hebrew transcription via the ETCBC dss dataset (M. G. Abegg Jr.), CC BY-NC 4.0. Brackets mark restored letters."}
    }},
  yetzirah:{title:"Sefer Yetzirah",tradition:"Judaism",glyph:"א",
    blurb:"The Book of Formation — the oldest Kabbalistic text. God creates the world through thirty-two paths of wisdom: ten sefirot and twenty-two Hebrew letters, three mothers, seven doubles, twelve simples. Tiny, cryptic, and the seed of everything after it.",
    meta:"6 chapters · 48 mishnayot complete · English + Hebrew",defaultBook:"YETZIRAH",
    versions:{
      english:{label:"English — Sefaria Community (CC0)",short:"Community",lang:"English",
        files:["data/jewish-sefer-yetzirah-english.txt"],
        source:"Sefer Yetzirah complete in English: Sefaria Community Translation (CC0), via Sefaria (sefaria.org). 6 chapters, 48 mishnayot; translator footnotes omitted, primary text only. The older public-domain translations (Kalisch 1877, Westcott 1887) are paraphrastic or partial on Sefaria, so the aligned community translation is shelved."},
      hebrew:{label:"Hebrew — Warsaw 1884",short:"Hebrew",lang:"Hebrew",rtl:true,
        files:["data/jewish-sefer-yetzirah-hebrew.txt"],
        source:"Sefer Yetzirah, Hebrew text of the Warsaw 1884 edition, public domain, via Sefaria (sefaria.org). Complete: 6 chapters, 48 mishnayot, aligned with the English."}
    }},
  bahir:{title:"Sefer ha-Bahir",tradition:"Judaism",glyph:"☀",
    blurb:"The Book of Brightness — 12th-century Provence, the first book to lay out the sefirot as a tree. Rabbi Nechunia ben HaKanah and his students ask why letters are shaped as they are, why darkness and light are both God's garment, and how the soul returns. The Zohar's direct parent.",
    meta:"200 simanim complete · Holy Shelf English + Hebrew",defaultBook:"BAHIR",
    versions:{
      english:{label:"English — Holy Shelf translation",short:"Holy Shelf",lang:"English",
        files:["data/jewish-sefer-habahir-english.txt"],
        source:"Sefer ha-Bahir complete in English: translated for The Holy Shelf from the Hebrew (Torat Emet text via Sefaria, public domain), AI-assisted, Dec 24, 2026. 200 simanim; shelf chapter = siman. No complete public-domain English translation exists — Aryeh Kaplan's (1979) is in copyright and the Sefaria Community Translation is partial (ends around siman 88, with notes shelved as simanim) — so this is our own translation, faithful and readable, not scholarly-critical."},
      hebrew:{label:"Hebrew — Torat Emet",short:"Hebrew",lang:"Hebrew",rtl:true,
        files:["data/jewish-sefer-habahir-hebrew.txt"],
        source:"Sefer ha-Bahir, Hebrew text (Torat Emet), public domain, via Sefaria (sefaria.org). Complete: 200 simanim, aligned with the English."}
    }},
  zohar:{title:"The Zohar",tradition:"Judaism",glyph:"✦",
    blurb:"The central book of Kabbalah — Rabbi Shimon bar Yochai and his companions walking the land, reading Torah as a map of the divine: Ein Sof the Infinite, the ten sefirot, the exiled Shekhinah. Surfaced in 13th-century Spain, presented as ancient teaching.",
    meta:"52 portions + Addenda complete · Soncino + Holy Shelf English + Mathers Idra Zuta",defaultBook:"ZINTRODUCTION",
    versions:{
      soncino:{label:"Soncino + Holy Shelf translation",short:"Soncino+",lang:"English · 1931–34",bookOrder:["ZINTRODUCTION","ZBERESHIT","ZNOACH","ZLECHLECHA","ZVAYERA","ZCHAYEISARA","ZTOLDOT","ZVAYETZEI","ZVAYISHLACH","ZVAYESHEV","ZMIKETZ","ZVAYIGASH","ZVAYECHI","ZSHEMOT","ZVAERA","ZBO","ZBESHALACH","ZYITRO","ZMISHPATIM","ZTERUMAH","ZSIFRADITZNIUTA","ZTETZAVEH","ZKITISA","ZVAYAKHEL","ZPEKUDEI","ZVAYIKRA","ZTZAV","ZSHMINI","ZTAZRIA","ZMETZORA","ZACHREIMOT","ZKEDOSHIM","ZEMOR","ZBEHAR","ZBECHUKOTAI","ZBAMIDBAR","ZNASSO","ZIDRARABBA","ZBEHAALOTCHA","ZSHLACH","ZKORACH","ZCHUKAT","ZBALAK","ZPINCHAS","ZMATOT","ZVAETCHANAN","ZEIKEV","ZSHOFTIM","ZKITEITZEI","ZVAYEILECH","ZHAAZINU","ZIDRAZUTA","ZADDENDA1","ZADDENDA2","ZADDENDA3"],
        files:["data/jewish-zohar-soncino-1.txt","data/jewish-zohar-soncino-2.txt","data/jewish-zohar-soncino-3.txt","data/jewish-zohar-soncino-4.txt","data/jewish-zohar-soncino-5.txt","data/jewish-zohar-soncino-6.txt","data/jewish-zohar-soncino-7.txt","data/jewish-zohar-soncino-8.txt","data/jewish-zohar-soncino-9.txt","data/jewish-zohar-soncino-10.txt","data/jewish-zohar-soncino-11.txt","data/jewish-zohar-holyshelf-1.txt","data/jewish-zohar-holyshelf-2.txt","data/jewish-zohar-holyshelf-3.txt","data/jewish-zohar-holyshelf-4.txt","data/jewish-zohar-holyshelf-5.txt","data/jewish-zohar-holyshelf-6.txt"],
        source:"The Zohar complete in English: translated by Harry Sperling, Maurice Simon and Paul P. Levertoff (Soncino Press, London, 1931–34), public domain via Sefaria (sefaria.org), which digitized it and marks the translation public domain; every chapter the Soncino edition omits — Matot, Eikev, the missing Deuteronomy chapters, missing chapters from Bereshit through Idra Zuta including Pinchas Ra'aya Meheimna and the Idrot, and the Addenda Volumes I–III — translated for The Holy Shelf from the Aramaic/Hebrew (AI-assisted, Dec 23, 2026, three batches); those rows are Holy Shelf translation, not Soncino. Idra Rabba, Idra Zuta, Shoftim and Ki Teitzei, where Soncino has no text, are partly from the Sefaria Community Translation (CC0) with the remainder Holy Shelf translation. Footnotes omitted; books are Torah portions plus Addenda volumes, chapters and paragraphs follow Sefaria's segmentation; within chapters Soncino did translate, paragraph segmentation may differ from the Aramaic source, and Addenda Vol. I siman 26 is empty in the source text."},
      mathers:{label:"Idra Zuta — Mathers (1887)",short:"Mathers",lang:"English · 1887",
        files:["data/jewish-zohar-mathers-idra-zuta.txt"],
        source:"The Lesser Holy Assembly (Idra Zuta) complete, translated by S. L. MacGregor Mathers in The Kabbalah Unveiled (London, 1887), from Knorr von Rosenroth's Latin version, collated with the Aramaic/Hebrew original. Public domain, via Project Gutenberg eBook #28369. Mathers also translated the Book of Concealed Mystery and the Greater Holy Assembly (Idra Rabba); no clean public-domain transcription of those was available, so only Idra Zuta is shelved here."}
    }},
  saadia:{title:"Saadia Gaon — Book of Beliefs and Opinions",tradition:"Judaism",glyph:"📐",
    blurb:"The first systematic Jewish philosophy — Saadia of Baghdad (882–942), root of the Sephardic golden age, arguing creation, God's unity, revelation and free will against the skeptics and Karaites of his day. Selections: the complete Introduction and the openings of Treatises I–III.",
    meta:"Selections · Introduction complete + Treatises I–III openings · English",defaultBook:"SAADIA",
    versions:{english:{label:"English — Kleiman / Community / Holy Shelf",short:"Selections",lang:"English",
      files:["data/jewish-saadia-beliefs-opinions.txt"],
      source:"Selections from Emunot ve-Deot by Saadia Gaon, from Judah ibn Tibbon's Hebrew (Leipzig 1864, public domain, via Sefaria). Introduction complete in Zachary Kleiman's 'Saadia For All' translation (CC-BY-SA via Sefaria; attribution: Zachary Kleiman, share-alike applies to that portion); Treatise I Introduction and chapter 1 from the Sefaria Community Translation (CC0); the rest translated for The Holy Shelf from the Hebrew (AI-assisted, Dec 24, 2026). Samuel Rosenblatt's 1948 Yale translation is in copyright (renewed 1976) and was not used. Omitted: Treatise I chs. 3 and 5, II chs. 4–13, III chs. 4–10, and Treatises IV–X entire."}}},
  bahya:{title:"Bahya ibn Paquda — Duties of the Heart",tradition:"Judaism",glyph:"🫀",
    blurb:"11th-century Zaragoza: the duties of the limbs are only half the Torah — Bahya maps the duties of the heart through ten gates, from God's unity and trust to humility, repentance and pure love of God, in a Sufi-influenced key. Near-complete.",
    meta:"Near-complete · Sebag (CC-BY) + Holy Shelf English",defaultBook:"DUTIES",
    versions:{english:{label:"English — Sebag (CC-BY) + Holy Shelf",short:"Sebag+",lang:"English",
      files:["data/jewish-bahya-duties-of-heart.txt","data/jewish-bahya-duties-of-heart-2.txt"],
      source:"Chovot HaLevavot by Bahya ibn Paquda, from Judah ibn Tibbon's Hebrew. English: Rabbi Yosef Sebag translation via Sefaria (CC-BY; attribution: Rabbi Yosef Sebag via sefaria.org) for the Author's Introduction and Gates 1 and 4–10 complete; gaps (Introduction's table of gates, most of Gates 2–3) translated for The Holy Shelf from the Hebrew (AI-assisted, Dec 24, 2026). Hyamson's translation was not used — its later volumes are not clearly public domain. Omitted: Gate 2 ch. 5, Gate 3 chs. 3–6 and 8–9, and the addenda admonition and prayer."}}},
  gabirol:{title:"Ibn Gabirol — Fountain of Life",tradition:"Judaism",glyph:"⛲",
    blurb:"Solomon ibn Gabirol of Málaga (Avicebron to the Scholastics): all being flows from universal matter and universal form, two roots beneath everything, and the soul's escape from death is joining to the origin of life. Selections — Treatise I complete and the close of Treatise V, in a new translation from the medieval Latin.",
    meta:"Selections · Treatise I complete + V.39–43 · Holy Shelf English",defaultBook:"FOUNTAIN",
    versions:{english:{label:"English — Holy Shelf translation",short:"Holy Shelf",lang:"English",
      files:["data/jewish-ibngabirol-fountain-of-life.txt"],
      source:"Fons Vitae (Mekor Hayim) by Solomon ibn Gabirol, selections translated for The Holy Shelf (AI-assisted, Dec 24, 2026) from the public-domain Latin version of John of Spain and Dominicus Gundissalinus (12th c., from the lost Arabic), Baeumker edition 1892–95. Treatise I complete plus Treatise V sections 39–43; Treatises II–IV and most of V not included. Wedeck's 1962 translation not used. Faithful and readable, not specialist-reviewed."}}},
  halevi:{title:"Judah Halevi — The Kuzari",tradition:"Judaism",glyph:"👑",
    blurb:"The king of the Khazars dreams he is told: your intentions are good, your deeds are not. He interrogates a philosopher, a Christian, a Muslim — then a Jewish sage wins him with a God known not by argument but by history: the Exodus. Toledo's poet-philosopher, complete.",
    meta:"5 parts complete · Hirschfeld 1905 · English",defaultBook:"KUZARI",
    versions:{english:{label:"English (Hirschfeld 1905)",short:"Hirschfeld",lang:"English",
      files:["data/jewish-halevi-kuzari-hirschfeld-1.txt","data/jewish-halevi-kuzari-hirschfeld-2.txt"],
      source:"Kitab al Khazari by Judah Halevi, translated by Hartwig Hirschfeld (London/New York, 1905), public domain. Complete, Parts 1–5; chapter = part, Hirschfeld's section numbers kept as [§N] prefixes. Translator introduction, annotations and footnotes omitted; the Sefer Yetzirah correspondence table in Part 4 is flattened to one row."}}},
  maimonides:{title:"Maimonides — Guide for the Perplexed",tradition:"Judaism",glyph:"🧭",
    blurb:"Córdoba's Moses ben Maimon writes to a student torn between Torah and Aristotle: what 'hand of God' really means, why prophecy comes in dreams, the twenty-six propositions, the chariot vision, and why the Law's commandments have reasons. The summit of Sephardic philosophy, complete.",
    meta:"3 parts complete · Friedländer 1910 · English",defaultBook:"GUIDE1",
    versions:{english:{label:"English (Friedländer 1910)",short:"Friedländer",lang:"English",bookOrder:["GUIDE1","GUIDE2","GUIDE3"],
      files:["data/jewish-maimonides-guide-friedlander-1.txt","data/jewish-maimonides-guide-friedlander-2.txt","data/jewish-maimonides-guide-friedlander-3.txt","data/jewish-maimonides-guide-friedlander-4.txt"],
      source:"Guide for the Perplexed by Moses Maimonides, translated by M. Friedländer (2nd edition revised throughout, London, 1910; 1st ed. 1881–85), public domain, via Project Gutenberg #73584. Complete: author's Introduction, Part I chs. 1–76, Part II with the Twenty-Six Propositions chs. 1–48, Part III chs. 1–54. Translator prefaces, Life, Analysis and end Notes omitted."}}},
  cordovero:{title:"Cordovero — Pardes Rimonim",tradition:"Judaism",glyph:"🌳",
    blurb:"Moses Cordovero of Safed builds Kabbalah into a system before Luria overturns it: 'Ten and not nine' — the sefirot counted, emanation explained, and whether Ein Sof, the Infinite, is itself the first sefirah. Selections: Gates 1–2 complete and Gate 3 opening.",
    meta:"Selections · Gates 1–2 complete, Gate 3 opening · English (CC0)",defaultBook:"PARDES",
    versions:{english:{label:"English — Sefaria Community (CC0)",short:"Community",lang:"English",
      files:["data/jewish-cordovero-pardes-rimonim.txt"],
      source:"Pardes Rimonim (Orchard of Pomegranates) by Moses Cordovero, selections in the Sefaria Community Translation (CC0) via Sefaria; Hebrew public domain. Gate 1 'Ten and Not Nine' complete, Gate 2 on the cause of emanation complete, Gate 3 chs. 1–4; Gates 4–32 not included."}}},
  vital:{title:"Hayim Vital — Etz Chaim",tradition:"Judaism",glyph:"🌲",
    blurb:"Isaac Luria's teaching as recorded by his disciple Hayim Vital in Safed: before creation God contracted — tzimtzum — leaving a void, a ray of light, and Adam Kadmon, primordial man, in whose body all worlds unfold. Selections: the tzimtzum gates complete.",
    meta:"Selections · Heichal Adam Kadmon Gates 1–2 complete · English (CC0)",defaultBook:"ETZCHAIM",
    versions:{english:{label:"English — Sefaria Community (CC0)",short:"Community",lang:"English",
      files:["data/jewish-vital-etz-chaim.txt"],
      source:"Sefer Etz Chaim (Tree of Life) by Hayim Vital, selections in the Sefaria Community Translation (CC0) via Sefaria; Hebrew public domain. Heichal of Adam Kadmon Gate 1 'Circles and Uprightness' complete (tzimtzum, the ray, Adam Kadmon), Gate 2 complete, and the Gate of the Breaking of the Vessels ch. 2; the remaining gates not included."}}},
  caro:{title:"Joseph Caro — Shulchan Aruch (Selections)",tradition:"Judaism",glyph:"🍽️",
    blurb:"The Set Table: Joseph Caro's 1565 code, written in Safed by a Sephardic exile's son, still the backbone of Jewish law. Fifty-seven simanim across all four sections — rising in the morning, Shabbat, Passover, charity, courts, the roof fence, saving a life.",
    meta:"57 simanim selected · English (CC0) + Holy Shelf",defaultBook:"SHULCHAN",
    versions:{english:{label:"English — Sefaria Community (CC0) + Holy Shelf",short:"Community+",lang:"English",
      files:["data/jewish-caro-shulchan-aruch.txt"],
      source:"Shulchan Aruch by Joseph Caro (1565), selections in the Sefaria Community Translation (CC0) via Sefaria, except Orach Chayim Siman 1, translated for The Holy Shelf from the public-domain Hebrew (AI-assisted, Dec 24, 2026). 57 simanim from Orach Chayim, Yoreh Deah, Even HaEzer and Choshen Mishpat; a few are partial in the source and labeled in the file. Community translation quality is uneven — for practice, consult a rabbi."}}},
  meamloez:{title:"Me'am Lo'ez — Ladino Torah Commentary (Selections)",tradition:"Judaism",glyph:"🗣️",
    blurb:"Constantinople, 1730: Jacob Culi writes the Torah commentary ordinary Sephardic families actually read, in Ladino — the Judeo-Spanish carried out of Spain in 1492. The author's introduction and the opening of Bereshit, in the original Ladino.",
    meta:"Selections · Introduction + Bereshit kapitulos 1–2 · Ladino",defaultBook:"MEAMLOEZ",
    versions:{ladino:{label:"Ladino — Culi 1730 (Latin-letter transcription)",short:"Ladino",lang:"Ladino",
      files:["data/jewish-meam-loez-ladino.txt"],
      source:"Me'am Lo'ez on Genesis by Jacob Culi (Constantinople, 1730), selections in the original Ladino: the opening of the author's introduction and Perashat Bereshit kapitulos 1–2 complete as transcribed. Latin-letter transcription by Yehuda Sidi (2017) of the Izmir 1864 edition, via eSefarad; the original was printed in Hebrew letters. Transcriber's glosses and folio markers stripped. The underlying work is public domain."}}},
  ferrara:{title:"Ferrara Bible — Ladino Bible (Selections)",tradition:"Judaism",glyph:"📖",
    blurb:"Ferrara, 1553: exiled Sephardic Jews print the Bible in Ladino, 'word for word from the Hebrew truth' — 'el Dio' for God, 'A.' for the Name. Genesis 1–3, Leviticus 19, the Ten Words and the Shema, in the original Judeo-Spanish.",
    meta:"Selections · Genesis 1–3, Leviticus 19, Ten Words, Shema · Ladino",defaultBook:"FERRARA",
    versions:{ladino:{label:"Ladino — Ferrara 1553",short:"Ferrara",lang:"Ladino",
      files:["data/jewish-ferrara-bible-ladino.txt"],
      source:"Biblia en lengua española traduzida palabra por palabra de la verdad hebrayca (Ferrara, 1553; Abraham Usque / Yom Tob Athias), selections from the Amsterdam 1661 reprint via Internet Archive, public domain. Genesis 1–3 complete, Leviticus 19:9–18 and 32–37, Deuteronomy 5:6–21 and 6:4–9. Hand-cleaned from OCR with archaic spelling kept — a reading text, not a critical edition."}}},
  goldenlegend:{title:"The Golden Legend — Christmas & St. Nicholas (Selections)",tradition:"Catholic",glyph:"🌟",
    blurb:"Jacobus de Voragine's medieval bestseller of saint lives, in Caxton's English: Advent, the Nativity, Epiphany and the three kings, and the Life of St. Nicholas — the secret gold through the window, the sailors, the oil. The book that taught Europe who Santa was.",
    meta:"c. 1260 · Caxton/Ellis 1900 · 4 chapters complete · English",defaultBook:"GOLDLEGEND",
    versions:{english:{label:"English — Caxton, Ellis ed. (1900)",short:"Caxton",lang:"English",
      files:["data/catholic-golden-legend-selections.txt"],
      source:"The Golden Legend by Jacobus de Voragine (c. 1260), Englished by William Caxton (1483), modernized and edited by F. S. Ellis, Temple Classics (London, 1900), public domain. SELECTIONS: the chapters on Advent, the Nativity of our Lord, the Epiphany, and the Life of St. Nicholas, each complete as printed (shelf chs. 1–4); the rest of the Legend is not shelved. Prologue, editor's apparatus and marginal notes omitted."}}},
  stnicholas:{title:"Life of St. Nicholas — Butler",tradition:"Catholic",glyph:"🎅",
    blurb:"Alban Butler's life of Nicholas of Myra, the 4th-century bishop whose secret gift-giving became Santa Claus: the three daughters' dowries, the storm at sea, the grain ships, Bari. December 6 in the old calendar of saints.",
    meta:"Butler 1756–59 · Dec. 6 · English",defaultBook:"NICHOLAS",
    versions:{english:{label:"English — Butler (1756–59)",short:"Butler",lang:"English",
      files:["data/catholic-st-nicholas-butler.txt"],
      source:"Alban Butler, Lives of the Fathers, Martyrs, and Other Principal Saints (1756–59), December 6, unabridged text (Duffy edition, 1866), public domain. Complete life text; Butler's headnote on the ancient Acts and his footnotes omitted. The ancient Greek Acts of Nicholas are not separately shelved."}}},
  protojames:{title:"Protoevangelium of James",tradition:"Christianity",glyph:"👶",
    blurb:"The 2nd-century gospel behind half the Christmas story: Mary's miraculous birth and Temple childhood, Joseph chosen by lot, the cave, the ox and ass, the doubting midwife. Not by James and not canonical — but it named Mary's parents Joachim and Anna for all later tradition.",
    meta:"2nd c. · ANF Walker · 25 chapters complete · English",defaultBook:"PROTOJAMES",
    versions:{english:{label:"English — Walker, ANF vol. 8 (1886)",short:"ANF",lang:"English",
      files:["data/christian-protoevangelium-james.txt"],
      source:"Protoevangelium of James, translated by Alexander Walker in Ante-Nicene Fathers, vol. 8 (Buffalo, 1886), public domain, via CCEL. Complete: 25 chapters (the closing James colophon numbered ch. 25 per the standard division). A pseudepigraphon — written in James's name, generally dated to the mid-to-late 2nd century, not canonical. Editorial introduction and footnotes omitted."}}},
  infancythomas:{title:"Infancy Gospel of Thomas",tradition:"Christianity",glyph:"🐦",
    blurb:"Kid Jesus in Nazareth: clay sparrows come alive, a bully withers, teachers are out-taught, a stretched beam fits, and it ends at twelve in the Temple. Wild, strange, and beloved enough to survive in a dozen languages. Not by Thomas and not canonical.",
    meta:"2nd c. · ANF Walker · First Greek Form, 19 chapters · English",defaultBook:"INFANCYTHOMAS",
    versions:{english:{label:"English — Walker, ANF vol. 8 (1886)",short:"ANF",lang:"English",
      files:["data/christian-infancy-thomas.txt"],
      source:"Infancy Gospel of Thomas, First Greek Form, translated by Alexander Walker in Ante-Nicene Fathers, vol. 8 (Buffalo, 1886), public domain. Complete as that form prints it: 19 chapters; the Second Greek and Latin forms are not shelved. A pseudepigraphon — written in Thomas's name, 2nd century, not canonical, and unrelated to the Nag Hammadi Gospel of Thomas. Editorial introduction and footnotes omitted."}}},
  ephrem:{title:"Hymns on the Nativity — Ephrem the Syrian",tradition:"Christianity",glyph:"🎶",
    blurb:"Ephrem of Edessa sings Christmas in Syriac, 4th century: the child who is older than Adam, Mary holding the fire that does not burn, the Magi, the star. Nineteen hymns in the NPNF edition — the oldest Christmas carols that survive as a cycle.",
    meta:"4th c. · Morris/Johnston, NPNF 1898 · 19 hymns · English",defaultBook:"EPHREMNAT",
    versions:{english:{label:"English — Morris/Johnston, NPNF2-13 (1898)",short:"NPNF",lang:"English",
      files:["data/christian-ephrem-nativity-hymns.txt"],
      source:"Nineteen Hymns on the Nativity of Christ in the Flesh by Ephrem the Syrian, in Nicene and Post-Nicene Fathers, Second Series, vol. XIII (1898), public domain: Hymns I–XIII translated by J. B. Morris (1847, as reprinted), XIV–XIX by A. Edward Johnston. Complete as that edition prints it; modern editions print a wider cycle of about 28 hymns, not claimed here. Editors' preface and footnotes omitted."}}},
  visitstnicholas:{title:"A Visit from St. Nicholas — Moore",tradition:"Christianity",glyph:"🦌",
    blurb:"'Twas the night before Christmas — the 1823 poem that invented the modern Santa: the sleigh, the eight reindeer by name, the chimney, the belly like a bowlful of jelly. Traditionally Clement Clarke Moore's; the Livingston claim is noted honestly.",
    meta:"1823 · complete poem, 14 stanzas · English",defaultBook:"STNICHOLASPOEM",
    versions:{english:{label:"English — Moore, Poems (1844) text",short:"Moore",lang:"English",
      files:["data/christian-visit-st-nicholas-moore.txt"],
      source:"A Visit from St. Nicholas, first published anonymously in the Troy Sentinel, 23 December 1823; text as printed in Clement Clarke Moore's Poems (1844), public domain, with its spellings kept. Traditionally attributed to Moore (attributed in print 1837, claimed 1844); Henry Livingston Jr.'s descendants claimed it for him, scholars remain divided, and no autograph manuscript survives. Complete: 14 stanzas, 56 lines."}}},
  christmascarol:{title:"A Christmas Carol — Dickens",tradition:"Christianity",glyph:"👻",
    blurb:"Marley was dead: to begin with. Scrooge, the three Spirits, Tiny Tim, and 'God bless Us, Every One!' — Dickens's 1843 ghost story that rebuilt Christmas around generosity. All five staves complete.",
    meta:"1843 · Gutenberg #46 · 5 staves complete · English",defaultBook:"CAROL",
    versions:{english:{label:"English — Dickens (1843)",short:"Dickens",lang:"English",
      files:["data/christian-christmas-carol-dickens.txt"],
      source:"A Christmas Carol in Prose; Being a Ghost Story of Christmas by Charles Dickens (1843), public domain, via Project Gutenberg eBook #46. Complete: Dickens's Preface (shelf ch. 0) and Staves I–V. Title page, contents and John Leech's illustrations omitted."}}},
  didache:{title:"The Didache",tradition:"Christianity",glyph:"✚",
    blurb:"The Teaching of the Twelve Apostles — the earliest church manual: the Two Ways, baptism, fasting, the Lord's Prayer, and the Eucharist, from the generation right after the apostles. Lost for centuries, rediscovered in 1873.",
    meta:"c. 50–120 CE · 16 chapters complete · Lightfoot 1891 · English",defaultBook:"DIDACHE",
    versions:{english:{label:"English — Lightfoot (1891)",short:"Lightfoot",lang:"English",
      files:["data/christian-didache.txt"],
      source:"The Didache (Teaching of the Twelve Apostles), translated by J. B. Lightfoot in The Apostolic Fathers (Macmillan, 1891), public domain. Complete: 16 chapters with standard verse numbering. Editorial introduction and notes omitted."}}},
  clement1:{title:"1 Clement",tradition:"Christianity",glyph:"✉️",
    blurb:"Rome writes to Corinth, c. 96 CE — the earliest Christian letter outside the New Testament, pleading for unity after the Corinthians deposed their presbyters, with the phoenix as proof of resurrection.",
    meta:"c. 96 CE · 65 chapters complete · Lightfoot 1891 · English",defaultBook:"CLEMENT1",
    versions:{english:{label:"English — Lightfoot (1891)",short:"Lightfoot",lang:"English",
      files:["data/christian-1-clement.txt"],
      source:"The First Epistle of Clement to the Corinthians, translated by J. B. Lightfoot (1891), public domain. Complete: greeting (shelf ch. 0) + 65 chapters, standard verses. Editorial matter omitted."}}},
  ignatiusletters:{title:"Letters of Ignatius",tradition:"Christianity",glyph:"🔥",
    blurb:"Seven letters written under guard on the road to martyrdom in Rome, c. 107–117: bishops, unity, the Eucharist, and a man begging the Romans not to rescue him — 'I am God's wheat, ground by the teeth of wild beasts.'",
    meta:"c. 107–117 CE · 7 letters complete · Lightfoot 1891 · English",defaultBook:"IGNEF",
    versions:{english:{label:"English — Lightfoot (1891)",short:"Lightfoot",lang:"English",
      bookOrder:["IGNEF","IGNMAG","IGNTRA","IGNROM","IGNPHI","IGNSMY","IGNPOL"],
      files:["data/christian-ignatius-letters.txt"],
      source:"The seven genuine letters of Ignatius of Antioch (Ephesians, Magnesians, Trallians, Romans, Philadelphians, Smyrnaeans, Polycarp), shorter/middle Greek recension, translated by J. B. Lightfoot (1891), public domain. Spurious letters and the longer interpolated recension excluded. Each greeting is shelf ch. 0; chapter numbers standard, verses editorial (sentence-split)."}}},
  polycarp:{title:"Polycarp & His Martyrdom",tradition:"Christianity",glyph:"☩",
    blurb:"The bishop of Smyrna's letter to the Philippians, woven from Paul and 1 Peter — plus the Smyrna church's account of his burning at eighty-six: 'Fourscore and six years have I been His servant.' The earliest martyrdom narrative.",
    meta:"c. 110–156 CE · letter + martyrdom complete · Lightfoot 1891 · English",defaultBook:"POLYCARP",
    versions:{english:{label:"English — Lightfoot (1891)",short:"Lightfoot",lang:"English",
      bookOrder:["POLYCARP","POLYMART"],
      files:["data/christian-polycarp.txt"],
      source:"Polycarp's Epistle to the Philippians (greeting + 14 chapters) and the Martyrdom of Polycarp (prologue + 22 chapters, incl. the later colophons chs. 21–22), translated by J. B. Lightfoot (1891), public domain. Chapters standard; verses editorial (sentence-split)."}}},
  shepherdhermas:{title:"The Shepherd of Hermas",tradition:"Christianity",glyph:"🐑",
    blurb:"A freedman in Rome receives visions from an elderly woman who is the Church herself, then twelve commandments and ten parables from an angel dressed as a shepherd — all about repentance and a second chance after baptism. Read as scripture in some early churches and bound into Codex Sinaiticus.",
    meta:"2nd c. · Visions · Mandates · Similitudes complete · Roberts–Donaldson & Crombie 1870 · English",defaultBook:"HERMASVIS",
    versions:{english:{label:"English — Roberts–Donaldson & Crombie (1870)",short:"ANCL 1870",lang:"English",
      bookOrder:["HERMASVIS","HERMASMAN","HERMASSIM"],
      files:["data/christian-shepherd-of-hermas.txt"],
      source:"The Pastor of Hermas in Ante-Nicene Christian Library vol. I, ed. Roberts and Donaldson (Edinburgh, 1870), via Project Gutenberg #77576; public domain. Visions and Commandments translated by Roberts and Donaldson, Similitudes by F. Crombie. Complete as printed: Visions 1–5, Commandments 1–12, Similitudes 1–10; the Greek tradition is fragmentary at the end and the closing rests on the Latin. Hermas was brother of Pius, bishop of Rome — not the Hermas of Romans 16:14. Verses are sentences, as the edition has no verse numbering."}}},
  barnabas:{title:"Epistle of Barnabas",tradition:"Christianity",glyph:"📜",
    blurb:"An allegorical rereading of the Old Testament — sacrifices, fasts, circumcision, the scapegoat, the red heifer — arguing the covenant belongs to Christians, closing with the Two Ways of light and darkness. Written in Barnabas's name but not by Paul's companion; bound into Codex Sinaiticus.",
    meta:"Late 1st–mid 2nd c. · 21 chapters complete · Roberts–Donaldson 1870 · English",defaultBook:"BARNABAS",
    versions:{english:{label:"English — Roberts–Donaldson (1870)",short:"ANCL 1870",lang:"English",
      files:["data/christian-epistle-of-barnabas.txt"],
      source:"The Epistle of Barnabas in Ante-Nicene Christian Library vol. I, ed. Roberts and Donaldson (Edinburgh, 1870), via Project Gutenberg #77576; public domain. All 21 chapters complete, using the Greek text recovered in Codex Sinaiticus. A pseudepigraphon — written in Barnabas's name, not by Paul's companion. Verses are sentences."}}},
  diognetus:{title:"Epistle to Diognetus",tradition:"Christianity",glyph:"🏛️",
    blurb:"Christianity explained to a curious pagan: why Christians reject both the idols and Jewish observance, how they live in the world yet not of it — 'what the soul is in the body, that are Christians in the world.' Anonymous, 2nd century.",
    meta:"2nd c. · 12 chapters · Roberts–Donaldson 1870 · English",defaultBook:"DIOGNETUS",
    versions:{english:{label:"English — Roberts–Donaldson (1870)",short:"ANCL 1870",lang:"English",
      files:["data/christian-diognetus.txt"],
      source:"The Epistle to Diognetus in Ante-Nicene Christian Library vol. I, ed. Roberts and Donaldson (Edinburgh, 1870), via Project Gutenberg #77576; public domain. All 12 chapters as printed: single-manuscript tradition (Strasbourg codex destroyed 1870), lacunose in places, ch. 10 breaks off without a closing, and chs. 11–12 are widely regarded as an appendix, possibly by a different hand. Anonymous — not by Justin Martyr. Verses are sentences."}}},
  gospelpeter:{title:"Gospel of Peter",tradition:"Christianity",glyph:"✝️",
    blurb:"A Passion-and-Resurrection gospel in Peter's voice, surviving only as a fragment found at Akhmim in Egypt — with a talking cross, a risen Christ whose head overpasses the heavens, and 'My power, my power, thou hast forsaken me.'",
    meta:"2nd c. · Akhmim fragment, 14 sections · Robinson 1892 · English",defaultBook:"GOSPETER",
    versions:{english:{label:"English — Robinson, ANF vol. IX (1896)",short:"Robinson",lang:"English",
      files:["data/christian-gospel-of-peter.txt"],
      source:"Gospel of Peter, translated by J. Armitage Robinson, Ante-Nicene Fathers vol. IX (1896), revised from The Gospel and Apocalypse of Peter (1892), public domain. FRAGMENTARY: the Akhmim parchment only, beginning and ending mid-sentence; 14 sections, verses editorial (sentence-split). A pseudepigraphon — not by Peter, not canonical."}}},
  nicodemus:{title:"Gospel of Nicodemus",tradition:"Christianity",glyph:"⚖️",
    blurb:"The Acts of Pilate plus Christ's Descent into Hell — the medieval bestseller behind the harrowing of hell: Pilate's trial, the witnesses of the resurrection, and Satan and Hades arguing as the King of Glory breaks the gates. All six Greek and Latin forms the old edition prints.",
    meta:"Acts of Pilate + Descent · 6 forms, 86 chapters · Walker, ANF 1886 · English",defaultBook:"NICODEMUS",
    versions:{english:{label:"English — Walker, ANF vol. VIII (1886)",short:"Walker",lang:"English",
      files:["data/christian-gospel-of-nicodemus.txt"],
      source:"Gospel of Nicodemus (Acts of Pilate and Christ's Descent into Hell), translated by Alexander Walker, Ante-Nicene Fathers vol. VIII (1886), public domain. Complete as the edition prints it — all six forms in order (Acts of Pilate First and Second Greek, Descent Greek, Acts Latin, Descent Latin First and Second Versions), shelf chapters 1–86 continuous, each form headed. A pseudepigraphon; the 'Gospel of Nicodemus' title is medieval."}}},
  thecla:{title:"Acts of Paul and Thecla",tradition:"Christianity",glyph:"🦁",
    blurb:"Thecla hears Paul at Iconium, refuses marriage, survives fire and beasts, baptizes herself, and preaches — the most beloved apocryphal act of the early church, and a window into women in 2nd-century Christianity.",
    meta:"2nd c. · 32 chapters complete · Walker, ANF 1886 · English",defaultBook:"THECLA",
    versions:{english:{label:"English — Walker, ANF vol. VIII (1886)",short:"Walker",lang:"English",
      files:["data/christian-acts-paul-thecla.txt"],
      source:"Acts of Paul and Thecla, translated by Alexander Walker, Ante-Nicene Fathers vol. VIII (1886), public domain. Complete as printed; chapters follow the edition's paragraphs, verses editorial (sentence-split). Apocryphal, not canonical."}}},
  odessolomon:{title:"Odes of Solomon",tradition:"Christianity",glyph:"👑",
    blurb:"Forty-two early Christian hymns in Solomon's name, lost until 1909 — songs of crowns, living water, and a risen Christ who empties Sheol. The earliest Christian hymnbook; Ode 2 is lost.",
    meta:"1st–2nd c. · 42 odes (Ode 2 lost) · Harris 1909/1911 · English",defaultBook:"ODESOL",
    versions:{english:{label:"English — Harris (1909/1911)",short:"Harris",lang:"English",
      files:["data/christian-odes-of-solomon.txt"],
      source:"The Odes of Solomon, translated by J. Rendel Harris, The Odes and Psalms of Solomon (1909; 2nd ed. 1911), public domain in the US, as reprinted in The Forgotten Books of Eden (1927) and spot-checked against the 1911/1920 scans. All 42 numbered odes: Ode 1 from Coptic, Ode 2 lost (marker row), Ode 3 fragmentary at the opening. A pseudepigraphon — early Christian hymns, not by Solomon; Gnostic affinities debated."}}},
  justinmartyr:{title:"Justin Martyr",tradition:"Christianity",glyph:"🏛️",
    blurb:"The complete surviving works of Justin Martyr (c. 100–165): his First Apology to the emperor Antoninus Pius, the shorter Second Apology, and the long Dialogue with Trypho — the earliest full Christian defense of the faith, with its famous description of Sunday worship and the Eucharist.",
    meta:"2nd c. · Apologies + Dialogue complete · Dods & Reith 1867 · English",defaultBook:"JUSTIN1APOL",
    versions:{english:{label:"English — Dods & Reith, ANF vol. I (1885)",short:"Dods/Reith",lang:"English",
      bookOrder:["JUSTIN1APOL","JUSTIN2APOL","JUSTINDIAL"],
      files:["data/christian-justin-first-apology.txt","data/christian-justin-second-apology.txt","data/christian-justin-dialogue-trypho.txt"],
      source:"Justin Martyr: First Apology (68 chapters complete, with the three imperial epistles appended in the edition as sections 69–71), Second Apology (15 chapters complete), and Dialogue with Trypho (142 chapters complete as transmitted; the Greek has a lacuna around ch. 74), translated by Marcus Dods and George Reith, Ante-Nicene Fathers vol. I, ed. Roberts and Donaldson (Buffalo, 1885; from the Ante-Nicene Christian Library, 1867), via CCEL. Public domain. Editors' notes and footnotes omitted; verse 0 rows are the edition's chapter titles."}}},
  romanwitnesses:{title:"Roman Witnesses",tradition:"Roman",glyph:"🦅",
    blurb:"What Rome itself said about the first Christians: Tacitus on Nero blaming them for the Great Fire, Pliny the Younger asking Trajan how to try them (and Trajan's reply), and Suetonius on the expulsion under Claudius and the punishments under Nero.",
    meta:"Tacitus · Pliny · Suetonius · selections, each passage complete · English",defaultBook:"TACITUS",
    versions:{english:{label:"English — Church & Brodribb / Melmoth / Thomson",short:"PD translations",lang:"English",
      bookOrder:["TACITUS","PLINY","SUETONIUS"],
      files:["data/roman-witnesses-christians.txt"],
      source:"Selections, each passage complete: Tacitus, Annals 15.44 (complete chapter), trans. Church and Brodribb (1876), via Perseus Digital Library; Pliny the Younger, Letters 10.96–97 (both letters complete), trans. William Melmoth, rev. Bosanquet, via Project Gutenberg #2811; Suetonius, Claudius 25.4 and Nero 16.2 (full paragraphs), trans. Alexander Thomson (1796), rev. Forester, via Project Gutenberg #6400. All public domain. Bracketed context rows are editorial, added for this shelf."}}},

  summa:{title:"Summa Theologica — Aquinas",tradition:"Catholic",glyph:"🐂",
    blurb:"Thomas Aquinas's unfinished cathedral of theology, built question by question: objections first, then 'I answer that,' then replies. Batch 1 is the Prima Pars complete — God, the Trinity, angels, creation, and man (QQ. 1–119, including the Five Ways in Q. 2). Batch 2 adds the Prima Secundae complete (I-II, QQ. 1–114) — happiness, human acts, the passions, habits, virtue and sin, law, and grace. Batch 3 adds the Secunda Secundae complete (II-II, QQ. 1–189), the biggest Part — faith, hope, charity, prudence, justice, fortitude, temperance, prophecy, and the states of life. Batch 4 adds the Tertia Pars complete (III, QQ. 1–90) — the Incarnation, Christ's life, Passion and Resurrection, and the sacraments through Penance, where Aquinas's pen stopped in 1274. The final batch adds the Supplement complete (QQ. 1–99 + Appendices) — compiled after his death from his earlier Sentences commentary: Penance concluded, Extreme Unction, Holy Orders, Matrimony, and the Last Things. The whole Summa is now on the shelf.",
    meta:"Complete · Prima Pars + Prima Secundae + Secunda Secundae + Tertia Pars + Supplement · Dominican Fathers 1911–25 · English",defaultBook:"SUMMA1",
    versions:{english:{label:"English — Fathers of the English Dominican Province (1911–25)",short:"Dominican",lang:"English",
      bookOrder:["SUMMA1","SUMMA12","SUMMA22","SUMMA3","SUMMASUPP"],
      files:["data/catholic-summa-prima-pars-1.txt","data/catholic-summa-prima-pars-2.txt","data/catholic-summa-prima-pars-3.txt","data/catholic-summa-prima-pars-4.txt","data/catholic-summa-prima-pars-5.txt","data/catholic-summa-prima-pars-6.txt","data/catholic-summa-prima-pars-7.txt","data/catholic-summa-prima-secundae-1.txt","data/catholic-summa-prima-secundae-2.txt","data/catholic-summa-prima-secundae-3.txt","data/catholic-summa-prima-secundae-4.txt","data/catholic-summa-prima-secundae-5.txt","data/catholic-summa-prima-secundae-6.txt","data/catholic-summa-prima-secundae-7.txt","data/catholic-summa-secunda-secundae-1.txt","data/catholic-summa-secunda-secundae-2.txt","data/catholic-summa-secunda-secundae-3.txt","data/catholic-summa-secunda-secundae-4.txt","data/catholic-summa-secunda-secundae-5.txt","data/catholic-summa-secunda-secundae-6.txt","data/catholic-summa-secunda-secundae-7.txt","data/catholic-summa-secunda-secundae-8.txt","data/catholic-summa-secunda-secundae-9.txt","data/catholic-summa-secunda-secundae-10.txt","data/catholic-summa-tertia-pars-1.txt","data/catholic-summa-tertia-pars-2.txt","data/catholic-summa-tertia-pars-3.txt","data/catholic-summa-tertia-pars-4.txt","data/catholic-summa-tertia-pars-5.txt","data/catholic-summa-tertia-pars-6.txt","data/catholic-summa-tertia-pars-7.txt","data/catholic-summa-supplement-1.txt","data/catholic-summa-supplement-2.txt","data/catholic-summa-supplement-3.txt","data/catholic-summa-supplement-4.txt","data/catholic-summa-supplement-5.txt","data/catholic-summa-supplement-6.txt"],
      source:"Summa Theologica, Part I (Prima Pars), QQ. 1–119, Part I-II (Prima Secundae), QQ. 1–114, Part II-II (Secunda Secundae), QQ. 1–189, Part III (Tertia Pars), QQ. 1–90, and the Supplement, QQ. 1–99 with Appendices 1–2, each complete (all but II-II with Aquinas's Prologue to the Part as shelf chapter 0; the Supplement's chapter 0 is the Editor's Note, chapters 100–102 the Appendices), translated by the Fathers of the English Dominican Province (Benziger Brothers, American edition, 1911–1925), public domain in the USA, via Project Gutenberg eBooks #17611, #17897, #18755 and #19950 and, for the Supplement, the Christian Classics Ethereal Library (CCEL). COMPLETE — all five Parts shelved. The Supplement was compiled after Aquinas's death in 1274 (probably by Fra Rainaldo da Piperno) from his earlier commentary on Book IV of Peter Lombard's Sentences, Aquinas having left Part III unfinished at Q. 90; Appendix 1 was compiled by Nicolai from the same commentary. Shelf chapter = Question; article headings are bracketed rows; verses are paragraphs keeping the Objection / On the contrary / I answer that / Reply structure. Dedication, contents and editor's apparatus omitted. Gutenberg heading defects restored and noted in the data file headers (Prima Pars Q. 116; Prima Secundae Q. 1 and Q. 23 Art. 1; Secunda Secundae Q. 183, Q. 19 Arts. 7–8, and others; Tertia Pars Q. 5 Art. 4, Q. 48 Art. 4, Q. 60 Art. 6, Q. 89 Art. 5)."}}},
  solomontest:{title:"Testament of Solomon",tradition:"Judaism",glyph:"💍",
    blurb:"Solomon gets a signet ring from the archangel Michael and hauls the demons in one by one — Ornias, Beelzeboul, Asmodeus, the thirty-six decans — interrogating each for its name, its harm, and the angel that frustrates it, then putting them to work building the Temple. An ancient pseudepigraphon, not by Solomon: present form usually dated to the early centuries CE, with Christian touches, built on older Jewish Solomon traditions.",
    meta:"130 sections complete · Conybeare 1898 · English",defaultBook:"SOLOMONTEST",
    versions:{english:{label:"English (Conybeare 1898)",short:"Conybeare",lang:"English",
      files:["data/jewish-testament-of-solomon-conybeare.txt"],
      source:"The Testament of Solomon, translated by F. C. Conybeare, Jewish Quarterly Review 11 (October 1898), pp. 15–45, from the Greek text of the Paris codex as printed by Fleck (1837). Public domain (Conybeare d. 1924); proofread transcription via Wikisource. Primary text only: Conybeare's introductory remarks and footnotes omitted. Shelf chapter = Conybeare's numbered section (1–130). A pseudepigraphon — written in Solomon's name, not by him; its present form is usually dated to the early centuries CE and shows Christian touches over older Jewish traditions."}}},
  twelvepatriarchs:{title:"Testament of the Twelve Patriarchs",tradition:"Judaism",glyph:"🧬",
    blurb:"Jacob's twelve sons on their deathbeds, each confessing his sin and blessing his children — Reuben on lust, Simeon on envy, Levi on priesthood, Judah on kingship. A pseudepigraphon, probably 2nd century BCE with Christian touches, beloved by the early church.",
    meta:"12 testaments complete · Charles 1913 · English",defaultBook:"TREUBEN",
    versions:{english:{label:"English (Charles 1913)",short:"Charles",lang:"English",
      bookOrder:["TREUBEN","TSIMEON","TLEVI","TJUDAH","TISSACHAR","TZEBULUN","TDAN","TNAPHTALI","TGAD","TASHER","TJOSEPH","TBENJAMIN"],
      files:["data/jewish-testament-twelve-patriarchs-charles.txt"],
      source:"Translated by R. H. Charles in Apocrypha and Pseudepigrapha of the Old Testament, vol. II (Clarendon, 1913), public domain. All twelve testaments complete, primary text only; Charles's parallel-column variant recensions not included, combined verse numbers kept as one row. A pseudepigraphon — deathbed speeches written in the patriarchs' names centuries later."}}},
  enoch2:{title:"2 Enoch — Slavonic Enoch",tradition:"Judaism",glyph:"🌌",
    blurb:"Enoch tours the seven heavens — storehouses of snow, angels who govern the stars, the great light of the seventh heaven — then returns to warn his sons. Preserved only in Slavonic, probably from a Greek original of the first centuries CE.",
    meta:"68 chapters + Melchizedek fragment · Morfill 1896 · English",defaultBook:"ENOCH2",
    versions:{english:{label:"English (Morfill 1896)",short:"Morfill",lang:"English",
      files:["data/jewish-2-enoch-morfill.txt"],
      source:"The Book of the Secrets of Enoch, translated by W. R. Morfill from the Slavonic, edited by R. H. Charles (Clarendon, 1896), public domain. Based chiefly on MS A, the longer recension, with readings as printed — an A-based eclectic text, not the pure longer recension. Prologue is chapter 0; the Melchizedekian Fragment is chapters 69–73. Intros and notes omitted."}}},
  psalmssol:{title:"Psalms of Solomon",tradition:"Judaism",glyph:"🎵",
    blurb:"Eighteen psalms from Jerusalem under Roman occupation — Pompey has taken the city, the Hasmoneans have fallen, and the psalmist waits for the righteous Son of David to purge Jerusalem. Written in Solomon's name, about 60 BCE.",
    meta:"18 psalms complete · Gray 1913 · English",defaultBook:"PSALMSSOL",
    versions:{english:{label:"English (Gray 1913)",short:"Gray",lang:"English",
      files:["data/jewish-psalms-of-solomon-gray.txt"],
      source:"Translated by G. Buchanan Gray in Charles, Apocrypha and Pseudepigrapha, vol. II (1913), public domain. All 18 psalms complete; superscriptions are verse 0; Gray's main verse numbering (parenthetical alternate numbering stripped). A pseudepigraphon of the 1st century BCE, not by Solomon."}}},
  sibylline:{title:"Sibylline Oracles — Books III–V",tradition:"Judaism",glyph:"🔮",
    blurb:"Jewish prophecy in the voice of the pagan Sibyl, Greek hexameters warning empires of judgment — Book III the oldest, from Ptolemaic Egypt. Lanchester's Charles translation covers the Fragments and Books III, IV, V; the later Christian books are not in Charles and not shelved.",
    meta:"Fragments + Books III–V · Lanchester 1913 · English",defaultBook:"SIBYLLINE",
    versions:{english:{label:"English (Lanchester 1913)",short:"Lanchester",lang:"English",
      files:["data/jewish-sibylline-oracles-lanchester.txt"],
      source:"Translated by H. C. O. Lanchester in Charles, Apocrypha and Pseudepigrapha, vol. II (1913), public domain. Complete as printed in Charles: the three introductory Fragments (chapter 0) and Books III, IV, V, verse = printed line number, lacunae left unrenumbered. Books I–II, VI–VIII, XI–XIV are not in Charles and are not shelved here."}}},
  apocabraham:{title:"Apocalypse of Abraham",tradition:"Judaism",glyph:"🔥",
    blurb:"Young Abraham smashes his father Terah's idols, watches the idol-shop burn, then ascends with the angel Iaoel to see the throne, the fall of Adam, and Israel's future. Preserved in Slavonic from a lost Semitic/Greek original, after 70 CE.",
    meta:"32 chapters complete · Box 1918 · English",defaultBook:"APOCABRAHAM",
    versions:{english:{label:"English (Box 1918)",short:"Box",lang:"English",
      files:["data/jewish-apocalypse-of-abraham-box.txt"],
      source:"Translated by G. H. Box (SPCK, 1918), public domain. Complete chapters 1–32; Box prints no verse numbers, so verses are sentences numbered per chapter. The longer conclusion found in one witness, printed by Box only in a footnote, is excluded; the chapter 29 Christian interpolation is retained as printed."}}},
  baruch3:{title:"3 Baruch — Greek Apocalypse of Baruch",tradition:"Judaism",glyph:"🕊️",
    blurb:"After Jerusalem's fall, Baruch is carried through five heavens: the builders of Babel in torment, the phoenix guarding the sun, the dragon drinking the sea, angels bearing baskets of human deeds. Greek recension complete.",
    meta:"17 chapters complete · Hughes 1913 · English",defaultBook:"BARUCH3",
    versions:{english:{label:"English (Hughes 1913)",short:"Hughes",lang:"English",
      files:["data/jewish-3-baruch-charles.txt"],
      source:"Translated by H. Maldwyn Hughes in Charles, Apocrypha and Pseudepigrapha, vol. II (1913), public domain. Complete Greek recension, prologue as chapter 0; the abridged Slavonic version is not included. Some verses printed combined are kept as one row; bracketed Christian-redactor passages kept as printed."}}},
  josephaseneth:{title:"Joseph and Aseneth",tradition:"Judaism",glyph:"💛",
    blurb:"The Bible's one-line marriage becomes a love story: Aseneth, priest's daughter of Heliopolis, rejects Joseph, repents in sackcloth and ashes, eats the honeycomb of paradise, and is renamed City of Refuge. A Jewish romance of the Hellenistic age.",
    meta:"29 chapters complete · Brooks 1918 · English",defaultBook:"JOSEPHASENETH",
    versions:{english:{label:"English (Brooks 1918)",short:"Brooks",lang:"English",
      files:["data/jewish-joseph-and-aseneth-brooks.txt"],
      source:"Translated by E. W. Brooks (SPCK, 1918), public domain. Complete 29 chapters; Brooks prints no verses, so verses are sentences numbered per chapter, chapter headings at verse 0. His appendix of passages not in the Greek text is omitted."}}},
  aristeas:{title:"Letter of Aristeas",tradition:"Judaism",glyph:"📜",
    blurb:"How the Torah became Greek: Ptolemy II frees Jewish slaves, sends gifts to Jerusalem, and seventy-two elders translate the Law on the island of Pharos in seventy-two days. A 2nd-century BCE letter, pseudepigraphal, that founded the Septuagint legend.",
    meta:"322 sections complete · Andrews 1913 · English",defaultBook:"ARISTEAS",
    versions:{english:{label:"English (Andrews 1913)",short:"Andrews",lang:"English",
      files:["data/jewish-letter-of-aristeas-andrews.txt"],
      source:"Translated by H. T. Andrews in Charles, Apocrypha and Pseudepigrapha, vol. II (1913), public domain, via CCEL. Complete; verse = printed section number 1–322 in a single chapter."}}},
  testjob:{title:"Testament of Job",tradition:"Judaism",glyph:"🎶",
    blurb:"Job on his deathbed tells the real story: he burned Satan's idol-temple, endured the worm-filled dunghill, and his daughters received the cords of heaven and sang in angelic tongues. A pseudepigraphon expanding the biblical book.",
    meta:"12 chapters complete · Kohler 1897 · English",defaultBook:"TESTJOB",
    versions:{english:{label:"English (Kohler 1897)",short:"Kohler",lang:"English",
      files:["data/jewish-testament-of-job.txt"],
      source:"Translated by Kaufmann Kohler (1897), public domain. Complete in Kohler's 12-chapter division (later editions divide into 53 chapters). One instrument name printed in Greek type, illegible in the scans, is bracketed rather than invented."}}},
  testabraham:{title:"Testament of Abraham",tradition:"Judaism",glyph:"⚖️",
    blurb:"Death comes for Abraham and Abraham refuses to go — he bargains, tours the world on a cloud, watches souls weighed in the balance at the two gates, and finally Death must trick him with a kiss. Both recensions, long and short.",
    meta:"Recensions A + B · Craigie 1896 · English",defaultBook:"TESTABRAHAM",
    versions:{english:{label:"English (Craigie 1896)",short:"Craigie",lang:"English",
      files:["data/jewish-testament-of-abraham.txt"],
      source:"Translated by W. A. Craigie from M. R. James's Greek text, in Ante-Nicene Fathers vol. IX (1896), public domain, via CCEL. Chapters 1–20 are Recension A (longer), 21–35 Recension B (shorter) in printed order; verses are sentences numbered per chapter. James's 1892 edition itself is Greek only."}}},
  pyramid:{title:"The Pyramid Texts",tradition:"Egyptian",glyph:"𓉐",
    blurb:"The oldest religious texts on Earth — spells carved inside Old Kingdom pyramids from about 2400 BCE to launch the dead king into the sky: 'the king flies up as a bird, he settles as a beetle on the empty throne.' Mercer's complete translation.",
    meta:"Utterances 1–714 · Mercer 1952 · English",defaultBook:"PYRAMID",
    versions:{english:{label:"English — Mercer (1952)",short:"Mercer",lang:"English",
      files:["data/egyptian-pyramid-texts-mercer-1.txt","data/egyptian-pyramid-texts-mercer-2.txt"],
      source:"The Pyramid Texts, translated by Samuel A. B. Mercer, The Pyramid Texts in Translation and Commentary, vol. I (Longmans, Green, 1952). Public domain in the USA (published 1952; no US registration/renewal found); Mercer d. 1969, so life-plus-70 jurisdictions may differ. Complete translation volume: Utterances 1–714 in Mercer's numbering with lettered additions; commentary volumes omitted. Shelf chapter = utterance number; N. = the dead king's name as Mercer prints it; dashes are lacunae. Faulkner (1969) and Allen (2005) remain in copyright and were not used."}}},
  coffin:{title:"The Coffin Texts — Selections",tradition:"Egyptian",glyph:"⚰️",
    blurb:"Middle Kingdom spells painted inside coffins — the Pyramid Texts democratized for commoners, ancestor of the Book of the Dead. Breasted's 1912 selections, honestly labeled: no complete public-domain English exists.",
    meta:"Breasted 1912 selections · English",defaultBook:"COFFIN",
    versions:{english:{label:"English — Breasted selections (1912)",short:"Breasted",lang:"English",
      files:["data/egyptian-coffin-texts-breasted.txt"],
      source:"Coffin Texts selections translated by James Henry Breasted, Development of Religion and Thought in Ancient Egypt (Scribner's, 1912), public domain in the USA. SELECTIONS ONLY — not the complete Coffin Texts (1,185 spells): every substantial passage Breasted translated, plus spell titles he lists. Faulkner's complete translation (1973–78) is in copyright and was not used; de Buck's edition is hieroglyphic without translation."}}},
  gates:{title:"The Book of Gates",tradition:"Egyptian",glyph:"🚪",
    blurb:"The sun god's night journey through twelve gates of the underworld, each guarded by a serpent, judging the dead as he passes — painted on royal tomb walls. Budge's 1905 translation, outdated and labeled so.",
    meta:"12 divisions · Budge 1905 · English",defaultBook:"GATES",
    versions:{english:{label:"English — Budge (1905)",short:"Budge",lang:"English",
      files:["data/egyptian-book-of-gates-budge.txt"],
      source:"The Book of Gates, translated by E. A. Wallis Budge, The Egyptian Heaven and Hell, vol. II (London, 1905), public domain in the USA. Complete twelve divisions with Budge's descriptions of the registers and figures (the composition is picture-and-text; plates not reproduced). Budge is outdated — transliterations like Tuat/Asar for Duat/Osiris — read as a historic translation. Piankoff (1954) remains in copyright and was not used."}}},
  amduat:{title:"The Amduat — Book of the Hidden Chamber",tradition:"Egyptian",glyph:"🌑",
    blurb:"What is in the underworld, hour by hour: Ra's barque sails the twelve hours of night through caverns of gods, the drowned, and the great serpent Apophis, to be reborn at dawn. Long and short forms, Budge 1905.",
    meta:"12 hours, long + short forms · Budge 1905 · English",defaultBook:"AMDUAT",
    versions:{english:{label:"English — Budge (1905)",short:"Budge",lang:"English",
      files:["data/egyptian-amduat-budge.txt"],
      source:"The Book Am-Tuat (Amduat), translated by E. A. Wallis Budge, The Egyptian Heaven and Hell, vols. I–II (London, 1905), public domain in the USA. Long form (shelf chs. 1–12) plus short form (chs. 13–24), with Budge's register descriptions; plates not reproduced. Budge is outdated — Am-Tuat/Tuat/Asar for Amduat/Duat/Osiris — read as a historic translation. Piankoff (1954) remains in copyright and was not used."}}},
  litanyra:{title:"The Litany of Ra",tradition:"Egyptian",glyph:"☀️",
    blurb:"Seventy-five names for one god: at sunset the king recites Ra in all his forms — beetle, ram, lion, old man, master of light — so that he and Ra become each other and both rise again. Painted at the entrances of the royal tombs. Naville's 1876 translation.",
    meta:"4 chapters complete · Naville 1876 · English",defaultBook:"LITANYRA",
    versions:{english:{label:"English — Naville (1876)",short:"Naville",lang:"English",
      files:["data/egyptian-litany-of-ra-naville.txt"],
      source:"The Litany of Ra, translated by Édouard Naville, in Records of the Past, vol. VIII (London, 1876), public domain, as reprinted in Wilson (ed.), Egyptian Literature (1901). Complete in Naville's four chapters: the 75 forms of Ra with closing prayers, then chapters II–IV (shelf chs. 4–6 are the three sections of his chapter IV); verse = Naville's printed number. A 19th-century translation — Ra/Chepra/Temt/Ament for Re/Khepri/Atum/the West — read as historic, not current scholarship. Piankoff (1964) and Hornung (1975) remain in copyright and were not used."}}},
  breathing:{title:"The Book of Breathings",tradition:"Egyptian",glyph:"𓂀",
    blurb:"The late, short successor to the Book of the Dead: Thoth writes the Book of Breathings so Kerasher's soul may breathe, see, speak and walk in the Tuat for ever.",
    meta:"Kerasher papyrus · Budge 1898 · English",defaultBook:"BREATHING",
    versions:{english:{label:"English — Budge (1898)",short:"Budge",lang:"English",
      files:["data/egyptian-book-of-breathing-budge.txt"],
      source:"The Book of Breathings, translated by E. A. Wallis Budge, The Book of the Dead (Kegan Paul, 1898), Introduction pp. cxcv–ccii, public domain. Budge's complete rendering of one manuscript, the Papyrus of Kerasher (BM 9,995), sections I–III; other copies differ, this is not a composite. Budge's transliteration is outdated. Goyon, Rhodes and Smith remain in copyright and were not used."}}},
  ptahhotep:{title:"The Instruction of Ptahhotep",tradition:"Egyptian",glyph:"📜",
    blurb:"The oldest complete book in the world — a vizier of about 2400 BCE, grown old, asks leave to teach his son: don't be proud because you are learned, bend your back to your chief, follow your heart while you live. Forty-three maxims of fair speech, ending in a hymn to obedience.",
    meta:"43 maxims · Gunn 1906 · English",defaultBook:"PTAHHOTEP",
    versions:{english:{label:"English — Gunn (1906)",short:"Gunn",lang:"English",
      files:["data/egyptian-ptahhotep-gunn.txt"],
      source:"The Instruction of Ptah-Hotep, translated by Battiscombe G. Gunn (Wisdom of the East, John Murray, 1906), public domain in the USA via Project Gutenberg #30508; Gunn d. 1950, so life-plus-70 jurisdictions may differ. Complete: prologue, maxims 1–43 (maxim 32 survives as a heading only), epilogue and colophon; introduction and footnotes omitted. Lichtheim (1973) remains in copyright and was not used."}}},
  amenemope:{title:"The Instruction of Amenemope",tradition:"Egyptian",glyph:"⚖️",
    blurb:"Thirty chapters of counsel from a Ramesside scribe to his son — don't rob the poor, don't falsify the scales, the tongue is the steersman but God is the captain. The Egyptian wisdom book closest in spirit (and sometimes in wording) to Proverbs. Budge's first-ever translation, outdated and labeled so.",
    meta:"30 chapters · Budge 1924 · English",defaultBook:"AMENEMOPE",
    versions:{english:{label:"English — Budge (1924)",short:"Budge",lang:"English",
      files:["data/egyptian-amenemope-budge.txt"],
      source:"The Teaching of Amen-em-apt, Son of Kanekht, translated by E. A. Wallis Budge (London, 1924), public domain in the USA. Complete: prologue, thirty chapters and colophon (Budge's lines 1–551, numbers retained); footnotes and hieroglyphic transcript omitted. Budge was the text's first translator (British Museum facsimile, 1923) and is now outdated — read as a historic translation. Lichtheim (1976) remains in copyright and was not used."}}},
  aten:{title:"The Great Hymn to the Aten",tradition:"Egyptian",glyph:"☀️",
    blurb:"Akhenaten's hymn to the sun-disc, the sole god: 'How manifold are thy works! They are hidden from before us, O sole God, whose powers no other possesseth.' Dawn, night, cattle, ships, the child in the womb, Syria and Kush and Egypt — all alive because the Aten rises. Inscribed in the tomb of Ay at Amarna.",
    meta:"11 strophes · Breasted 1912 · English",defaultBook:"ATEN",
    versions:{english:{label:"English — Breasted (1912)",short:"Breasted",lang:"English",
      files:["data/egyptian-hymn-to-the-aten-breasted.txt"],
      source:"The Great Hymn to the Aten, translated by James Henry Breasted, Development of Religion and Thought in Ancient Egypt (Scribner's, 1912), pp. 324–328, public domain in the USA. Complete as Breasted prints it, in his eleven editorial strophes (divisions and titles are his, not the original's); the tomb text is damaged and his bracketed restorations are kept. Lichtheim (1976) remains in copyright and was not used."}}},
  shabaka:{title:"The Shabaka Stone — Memphite Theology",tradition:"Egyptian",glyph:"🪨",
    blurb:"Creation by thought and word: Ptah conceives the world in his heart and speaks it into being with his tongue — 'every divine word came into existence by the thought of the heart and the commandment of the tongue.' Copied for King Shabaka from a worm-eaten papyrus, then worn half away as a millstone. Breasted's first translation, honestly labeled preliminary.",
    meta:"Breasted 1901 · English",defaultBook:"SHABAKA",
    versions:{english:{label:"English — Breasted (1901)",short:"Breasted",lang:"English",
      files:["data/egyptian-shabaka-stone-breasted.txt"],
      source:"The Shabaka Stone (Memphite Theology), translated by James Henry Breasted, 'The Philosophy of a Memphite Priest,' Zeitschrift für ägyptische Sprache 39 (1901), reprinted The Open Court 17 (1903), public domain in the USA. Breasted's consecutive translation of the surviving text (subscription and lines 3–64, line numbers retained); the stone's center is obliterated by millstone wear (roughly lines 17–47) and Breasted calls his rendering a preliminary sketch — not a complete modern translation. Lichtheim (1976) and Allen remain in copyright and were not used."}}},
  sinuhe:{title:"The Story of Sinuhe",tradition:"Egyptian",glyph:"𓂻",
    blurb:"A courtier flees Egypt on the night Amenemhet I dies, prospers among the Bedouins of Retenu, defeats their champion, and begs the king to let him come home to die — Egypt's classic tale of exile and return.",
    meta:"Middle Kingdom tale · Erman/Blackman 1927 · English",defaultBook:"SINUHE",
    versions:{english:{label:"English — Erman/Blackman (1927)",short:"Erman",lang:"English",
      files:["data/egyptian-sinuhe-erman-blackman.txt"],
      source:"The Story of Sinuhe, translated by Adolf Erman, English by Aylward M. Blackman, The Literature of the Ancient Egyptians (Methuen, 1927), pp. 14–29, public domain in the USA; Blackman d. 1956, so life-plus-70 jurisdictions may differ until end of 2026. Complete as printed, in six editorial episode chapters. Lichtheim, Simpson, Parkinson and Allen remain in copyright and were not used."}}},
  peasant:{title:"The Complaints of the Peasant (The Eloquent Peasant)",tradition:"Egyptian",glyph:"𓁶",
    blurb:"Robbed of his asses and goods by a steward's vassal, Khunanip of the salt-field pleads nine dazzling speeches before the high steward Rensi — who, on the king's orders, keeps silent so the speeches can be written down.",
    meta:"9 petitions · Erman/Blackman 1927 · English",defaultBook:"PEASANT",
    versions:{english:{label:"English — Erman/Blackman (1927)",short:"Erman",lang:"English",
      files:["data/egyptian-eloquent-peasant-erman-blackman.txt"],
      source:"The Complaints of the Peasant, translated by Adolf Erman, English by Aylward M. Blackman, The Literature of the Ancient Egyptians (Methuen, 1927), pp. 116–131, public domain in the USA; Blackman d. 1956, so life-plus-70 jurisdictions may differ until end of 2026. All nine petitions with robbery and surviving conclusion; the ending is fragmentary in the manuscripts, and passages Erman summarizes instead of translating are bracketed as summaries. Lichtheim and Parkinson remain in copyright and were not used."}}},
  westcar:{title:"King Kheops and the Magicians (Papyrus Westcar)",tradition:"Egyptian",glyph:"𓆗",
    blurb:"Khufu's sons entertain him with wonders of past magicians — a wax crocodile come alive, a lake folded in half, a severed head restored — until Dedi foretells three children who will take the throne.",
    meta:"5 tales, surviving papyrus · Erman/Blackman 1927 · English",defaultBook:"WESTCAR",
    versions:{english:{label:"English — Erman/Blackman (1927)",short:"Erman",lang:"English",
      files:["data/egyptian-westcar-papyrus-erman-blackman.txt"],
      source:"Papyrus Westcar (Berlin P. 3033), translated by Adolf Erman, English by Aylward M. Blackman, The Literature of the Ancient Egyptians (Methuen, 1927), pp. 36–47, public domain in the USA; Blackman d. 1956, so life-plus-70 jurisdictions may differ until end of 2026. The surviving papyrus only — beginning lost, breaks off in the fifth tale; tale 1's surviving conclusion is supplied from Maspero/Johns (1915), labeled in-row, and Erman's summaries are bracketed. Lichtheim and Parkinson remain in copyright and were not used."}}},
  osirishymn:{title:"Great Hymn to Osiris",tradition:"Egyptian",glyph:"𓁹",
    blurb:"Praise of Osiris, lord of eternity, and Isis's search for him, ending in Horus's vindication — from the stela of Amenmose, with shorter Osiris hymns.",
    meta:"Erman/Blackman 1927 · English",defaultBook:"OSIRISHYMN",
    versions:{english:{label:"English — Erman/Blackman (1927)",short:"Erman",lang:"English",
      files:["data/egyptian-great-hymn-to-osiris-erman.txt"],
      source:"Great Hymn to Osiris, translated by Adolf Erman, English by Aylward M. Blackman, The Literature of the Ancient Egyptians (Methuen, 1927), pp. 141–145, public domain in the USA; Blackman d. 1956, so life-plus-70 jurisdictions may differ until end of 2026. Complete as Erman prints it: the long hymn from the stela of Amenmose (Louvre C 286) plus shorter hymns. Lichtheim (1976) remains in copyright and was not used."}}},
  amunhymns:{title:"Hymns to Amun",tradition:"Egyptian",glyph:"𓇋",
    blurb:"Amun-Re of Karnak, sole creator who hears the poor, and the Leiden hymns to Amun the hidden one, self-created, three-in-one with Re and Ptah.",
    meta:"Great Hymn complete + Leiden selections · Erman/Blackman 1927 · English",defaultBook:"AMUNHYMNS",
    versions:{english:{label:"English — Erman/Blackman (1927)",short:"Erman",lang:"English",
      files:["data/egyptian-hymns-to-amun-erman.txt"],
      source:"Hymns to Amun, translated by Adolf Erman, English by Aylward M. Blackman, The Literature of the Ancient Egyptians (Methuen, 1927), pp. 283–288 and 293–302, public domain in the USA; Blackman d. 1956, so life-plus-70 jurisdictions may differ until end of 2026. The Great Hymn (Papyrus Boulaq 17) complete in four cantos; the Leiden Hymns (Papyrus Leiden I 350) are Erman's SELECTIONS only, not a complete translation — destroyed or summary-only chapters are bracketed gap rows. Lichtheim (1976) and Zandee remain in copyright and were not used."}}},
  nilehymn:{title:"Hymn to the Nile",tradition:"Egyptian",glyph:"𓈗",
    blurb:"Praise of the inundation that feeds Egypt — no temple, no image, yet granaries fill and every jaw laughs when he rises.",
    meta:"Erman/Blackman 1927 · English",defaultBook:"NILEHYMN",
    versions:{english:{label:"English — Erman/Blackman (1927)",short:"Erman",lang:"English",
      files:["data/egyptian-hymn-to-the-nile-erman.txt"],
      source:"Hymn to the Nile, translated by Adolf Erman, English by Aylward M. Blackman, The Literature of the Ancient Egyptians (Methuen, 1927), pp. 146–149, public domain in the USA; Blackman d. 1956, so life-plus-70 jurisdictions may differ until end of 2026. From 19th-Dynasty school copies (Sallier II, Anastasi VII) that badly corrupt the text; corrupt or obscure passages are bracket-marked rather than smoothed over. Lichtheim (1973) remains in copyright and was not used."}}},
  enuma:{title:"Enuma Elish — The Babylonian Creation Epic",tradition:"Mesopotamian",glyph:"🌊",
    blurb:"When heaven above was not named: Marduk battles Tiamat the salt sea, splits her body to make sky and earth, and builds Babylon. Recited at the New Year festival. King's 1902 translation of the seven tablets.",
    meta:"7 tablets · King 1902 · English",defaultBook:"ENUMA",
    versions:{english:{label:"English — King (1902)",short:"King",lang:"English",
      files:["data/mesopotamian-enuma-elish-king.txt"],
      source:"Enuma Elish, translated by L. W. King, The Seven Tablets of Creation (Luzac, 1902), vol. I, public domain. All seven tablets; shelf chapter = tablet, verse = King's line numbers, lacunae marked where the tablets break (Tablet VI is mostly lost). Heidel's Babylonian Genesis (1942) remains in copyright and was not used."}}},
  atrahasis:{title:"Atrahasis — Fragments",tradition:"Mesopotamian",glyph:"🛶",
    blurb:"The flood story older than Noah's: the gods tire of human noise, send plague, famine, then the Flood — and Atrahasis survives by boat. Public-domain fragments only, honestly labeled; no lawful complete translation exists.",
    meta:"Clay 1922 + Luckenbill 1923 fragments · English",defaultBook:"ATRAHASIS",
    versions:{english:{label:"English — Clay/Luckenbill fragments (1922/23)",short:"Clay",lang:"English",
      files:["data/mesopotamian-atrahasis-clay.txt"],
      source:"Atrahasis fragments in public-domain translation: Albert T. Clay, A Hebrew Deluge Story in Cuneiform (Yale, 1922), appendices, and D. D. Luckenbill, 'An Early Version of the Atra-Hasis Epic,' AJSL 39.3 (1923). FRAGMENTS ONLY, not the complete epic: most of Tablet I and most of the flood are absent from public-domain sources; chapters are the four fragment sections, not the epic's tablets. Lambert & Millard (1969) and Dalley remain in copyright and were not used; Clay's 'Hebrew original' theory is discredited."}}},
  baal:{title:"The Baal Cycle",tradition:"Canaanite",glyph:"⚡",
    blurb:"Baal the storm god fights Yamm the Sea for kingship, wins his palace on Mount Saphon, defies Mot — Death himself — dies, and returns. Ugaritic tablets from Ras Shamra, in our own translation from the transliteration, selections honestly labeled.",
    meta:"KTU 1.1–1.6 selections · Holy Shelf translation · English",defaultBook:"BAAL",
    versions:{english:{label:"English — Holy Shelf translation (selections)",short:"Holy Shelf",lang:"English",
      files:["data/canaanite-baal-cycle-holyshelf.txt"],
      source:"The Baal Cycle (Ugaritic, KTU 1.1–1.6, c. 1400–1200 BCE): a Holy Shelf translation (2026, AI-assisted) from the transliteration in the Copenhagen Ugaritic Corpus v0.3.0 (CC BY-NC 4.0), offered for non-commercial use with attribution. SELECTIONS: the best-preserved columns translated line by line; fragmentary or repetitive columns marked with bracketed summaries in sequence, so nothing is silently missing. Ginsberg, Gibson, Smith, Pardee and Wyatt translations are in copyright and were not used. A reading translation, not a critical edition; [...] = broken clay."}}},
  inannadescent:{title:"The Descent of Inanna",tradition:"Mesopotamian",glyph:"⬇️",
    blurb:"Inanna, queen of heaven, descends to her sister Ereshkigal's underworld, is stripped at seven gates, killed, hung on a hook — and rescued, at a price: her husband Dumuzid takes her place. Complete Sumerian text, ETCSL translation.",
    meta:"Complete · ETCSL · English",defaultBook:"INANNA",
    versions:{english:{label:"English — ETCSL (CC BY-NC-SA)",short:"ETCSL",lang:"English",
      files:["data/mesopotamian-inanna-descent-etcsl.txt"],
      source:"Inana's Descent to the Nether World (Sumerian, ETCSL 1.4.1), translated by the Electronic Text Corpus of Sumerian Literature, University of Oxford (Black et al., eds.), CC BY-NC-SA 3.0, offered under the same licence for non-commercial use with attribution. Complete: all 64 paragraphs with Sumerian line ranges; gaps shown, not filled. Kramer and Wolkstein translations are in copyright and were not used."}}},
  inannahymns:{title:"Hymns to Inanna — including Enheduana",tradition:"Mesopotamian",glyph:"🌟",
    blurb:"Ten Sumerian hymns to Inanna, including the Exaltation by Enheduana, priestess and daughter of Sargon (c. 2300 BCE) — among the earliest works by a named author in history. Complete ETCSL translations.",
    meta:"10 hymns complete · ETCSL · English",defaultBook:"INANNAHYMNS",
    versions:{english:{label:"English — ETCSL (CC BY-NC-SA)",short:"ETCSL",lang:"English",
      files:["data/mesopotamian-inanna-hymns-etcsl.txt"],
      source:"Hymns to Inana A–I and 4.07.a (Sumerian), translated by the Electronic Text Corpus of Sumerian Literature, University of Oxford (Black et al., eds.), CC BY-NC-SA 3.0, offered under the same licence for non-commercial use with attribution. Complete ETCSL translations of all ten compositions, one shelf chapter per hymn; ch. 2, the Exaltation of Inana, is by Enheduana (c. 2300 BCE), ch. 3 also attributed to her. Fragmentary hymns show their gaps."}}},
  plato:{title:"Plato — Dialogues",tradition:"Greek",glyph:"🏛️",
    blurb:"Socrates on trial, in prison, drinking the hemlock; the drinking-party speeches on love; the ideal city and the cave; the cosmos built by the Demiurge. Six dialogues complete in Jowett's classic translation.",
    meta:"Apology · Crito · Phaedo · Symposium · Republic · Timaeus · Jowett · English",defaultBook:"APOLOGY",
    versions:{english:{label:"English (Jowett)",short:"Jowett",lang:"English",
      bookOrder:["APOLOGY","CRITO","PHAEDO","SYMPOSIUM","REPUBLIC","TIMAEUS"],
      files:["data/greek-plato-jowett-1.txt","data/greek-plato-jowett-2.txt","data/greek-plato-jowett-3.txt","data/greek-plato-jowett-4.txt"],
      source:"Plato, translated by Benjamin Jowett (3rd ed. 1892), public domain, via Project Gutenberg (#1656 Apology, #1657 Crito, #1658 Phaedo, #1600 Symposium, #1497 Republic, #1572 Timaeus). Six dialogues complete, primary text only: Jowett's introductions, analyses and footnotes omitted. Republic chapter = Book 1-10; other dialogues are single chapters, verse = paragraph. No Stephanus numbers (not in the source texts)."}}},
  aristotle:{title:"Aristotle — Ethics & Metaphysics",tradition:"Greek",glyph:"🦉",
    blurb:"The Nicomachean Ethics — happiness, virtue, friendship, the good life — and the Metaphysics, 'being qua being': substance, form, the unmoved mover of Book Lambda. Both complete.",
    meta:"Ethics 10 books · Metaphysics 14 books · English",defaultBook:"ETHICS",
    versions:{ethics:{label:"Nicomachean Ethics (Peters 1893)",short:"Ethics",lang:"English",
      files:["data/greek-aristotle-ethics-peters-1.txt","data/greek-aristotle-ethics-peters-2.txt"],
      source:"Aristotle, Nicomachean Ethics, translated by F. H. Peters (1893), public domain, via the Standard Ebooks CC0 transcription of the 5th edition. All 10 books / 116 chapters complete; shelf chapter = book, verse = paragraph, Peters's part and chapter headings kept as bracketed rows. Preface, conspectus and endnotes omitted."},
      metaphysics:{label:"Metaphysics (Ross 1908/1928)",short:"Metaphysics",lang:"English",
      files:["data/greek-aristotle-metaphysics-ross-1.txt","data/greek-aristotle-metaphysics-ross-2.txt"],
      source:"Aristotle, Metaphysics, translated by W. D. Ross (1908; 2nd ed. 1928), public domain in the USA (pre-1931 publication); Ross d. 1971, so life-plus-70 jurisdictions may differ. Via the MIT Internet Classics Archive, with the truncated ending of Book VII restored from the archive.org scan of Ross 1928. All 14 books (Alpha to Nu) / 142 chapters complete; shelf chapter = book, verse 0 = book heading, verse = paragraph. Footnotes and Bekker numbers not carried."}}},
  hesiod:{title:"Hesiod — Theogony & Works and Days",tradition:"Greek",glyph:"🌾",
    blurb:"The birth of the gods — Chaos, Gaia, Kronos swallowing his children, Zeus's war with the Titans — and the farmer's almanac of work, justice, and the five ages of man. Evelyn-White's prose translation.",
    meta:"Theogony + Works and Days complete · Evelyn-White 1914 · English",defaultBook:"THEOGONY",
    versions:{english:{label:"English (Evelyn-White 1914)",short:"Evelyn-White",lang:"English",
      bookOrder:["THEOGONY","WORKDAYS"],
      files:["data/greek-hesiod-evelynwhite.txt"],
      source:"Hesiod, Theogony and Works and Days, translated by Hugh G. Evelyn-White (Loeb, 1914), public domain, via Project Gutenberg #348. Both poems complete (Theogony ll. 1-1022, Works and Days ll. 1-828). Evelyn-White translates in prose paragraphs headed by Greek line ranges; verse = first line of the range, full range kept in brackets, so verse numbers are sparse by design. Introductions and notes omitted."}}},
  homerichymns:{title:"The Homeric Hymns",tradition:"Greek",glyph:"🎵",
    blurb:"Thirty-three hymns to the gods in epic hexameters — Demeter searching for Persephone, Apollo founding Delphi, Hermes inventing the lyre and stealing Apollo's cattle on his first day alive. Not by Homer; sung by his rhapsodes.",
    meta:"33 hymns complete · Evelyn-White 1914 · English",defaultBook:"HOMERIC",
    versions:{english:{label:"English (Evelyn-White 1914)",short:"Evelyn-White",lang:"English",
      files:["data/greek-homeric-hymns-evelynwhite.txt"],
      source:"The Homeric Hymns, translated by Hugh G. Evelyn-White (Loeb, 1914), public domain, via Project Gutenberg #348. All 33 hymns; shelf chapter = hymn number, verse 0 = title, verse = first line of Evelyn-White's printed line range (range kept in brackets, numbers sparse by design). Hymn 1 is fragmentary, lacunae marked; Hymn 3 (Delian and Pythian Apollo) is one chapter as printed. Introductions and notes omitted."}}},
  orphichymns:{title:"The Orphic Hymns",tradition:"Greek",glyph:"🪕",
    blurb:"Eighty-six short hymns to the gods — Night, the Stars, Dionysos, Death, Sleep — sung with fumigations in the Orphic mysteries of late antiquity. Thomas Taylor's 1792 verse translation.",
    meta:"Proem + 86 hymns · Taylor 1792 · English",defaultBook:"ORPHIC",
    versions:{english:{label:"English (Taylor 1792)",short:"Taylor",lang:"English",
      files:["data/greek-orphic-hymns-taylor.txt"],
      source:"The Orphic Hymns, translated by Thomas Taylor (1792), public domain. Proem (chapter 0) plus 86 numbered hymns as Taylor prints them; modern editions count 87, the Hecate hymn (modern no. 1) standing at the end of Taylor's proem, so Taylor's numbering runs one behind modern editions — nothing is missing. Fumigation rubrics kept in the verse-0 titles; Taylor's introduction and notes omitted."}}},
  plotinus:{title:"Plotinus — The Enneads",tradition:"Greek",glyph:"☀️",
    blurb:"The founder of Neoplatonism: the One beyond being, Intellect, Soul, and the soul's return — fifty-four treatises that shaped Christian, Jewish and Islamic mysticism. MacKenna's celebrated translation, complete.",
    meta:"6 Enneads · 54 treatises complete · MacKenna · English",defaultBook:"ENNEAD1",
    versions:{english:{label:"English (MacKenna 1917-1930)",short:"MacKenna",lang:"English",
      bookOrder:["ENNEAD1","ENNEAD2","ENNEAD3","ENNEAD4","ENNEAD5","ENNEAD6"],
      files:["data/greek-plotinus-mackenna-1.txt","data/greek-plotinus-mackenna-2.txt","data/greek-plotinus-mackenna-3.txt","data/greek-plotinus-mackenna-4.txt","data/greek-plotinus-mackenna-5.txt","data/greek-plotinus-mackenna-6.txt"],
      source:"Plotinus, The Enneads, translated by Stephen MacKenna (1917-1930), public domain in the USA (pre-1931 publication). All six Enneads, 54/54 treatises; shelf book = Ennead, chapter = treatise, verse 0 = title, verse = paragraph with MacKenna's printed section numbers retained. Introductions and notes omitted."}}},
  iamblichus:{title:"Iamblichus — On the Mysteries",tradition:"Greek",glyph:"🔱",
    blurb:"The theurgist's answer to Porphyry: why the gods answer ritual, what daemons and heroes are, how the soul ascends by sacred acts rather than thought alone. Taylor's 1821 translation, with Porphyry's letter that provoked it.",
    meta:"10 sections complete · Taylor 1821 · English",defaultBook:"MYSTERIES",
    versions:{english:{label:"English (Taylor 1821)",short:"Taylor",lang:"English",
      files:["data/greek-iamblichus-taylor.txt"],
      source:"Iamblichus, On the Mysteries (De Mysteriis), translated by Thomas Taylor (1821), public domain, via Project Gutenberg #72815. Chapter 0 is Porphyry's Epistle to Anebo, the letter Iamblichus answers; chapters 1-10 are Sections I-X complete, Taylor's 140 chapter divisions marked as bracketed rows, verse = paragraph. Taylor's introduction, footnotes and Additional Notes omitted."}}},
  plato2:{title:"Plato — Laws & Dialogues II",tradition:"Greek",glyph:"🏛️",
    blurb:"Plato's last and longest work, the Laws — a whole law-code for a new city, with the famous theology of Book X — plus Phaedrus on love and rhetoric, Gorgias on rhetoric and justice, and Parmenides, the great logical labyrinth of the One. Four dialogues complete in Jowett's classic translation.",
    meta:"Laws 12 books · Phaedrus · Gorgias · Parmenides · Jowett · English",defaultBook:"LAWS",
    versions:{english:{label:"English (Jowett)",short:"Jowett",lang:"English",
      bookOrder:["LAWS","PHAEDRUS","GORGIAS","PARMENIDES"],
      files:["data/greek-plato2-jowett-1.txt","data/greek-plato2-jowett-2.txt","data/greek-plato2-jowett-3.txt","data/greek-plato2-jowett-4.txt"],
      source:"Plato, translated by Benjamin Jowett (3rd ed. 1892), public domain, via Project Gutenberg (#1750 Laws, #1636 Phaedrus, #1672 Gorgias, #1687 Parmenides). Four dialogues complete, primary text only: Jowett's introductions, analyses and footnotes omitted. Laws chapter = Book 1-12; other dialogues are single chapters, verse = paragraph. No Stephanus numbers (not in the source texts)."}}},
  aristotle2:{title:"Aristotle — Politics & Poetics",tradition:"Greek",glyph:"🎭",
    blurb:"The Politics — the city, constitutions, who should rule, the best state and how it educates its young — and the Poetics, on tragedy, plot, and catharsis. Both complete.",
    meta:"Politics 8 books · Poetics 26 chapters · English",defaultBook:"POLITICS",
    versions:{english:{label:"English (Jowett / Butcher)",short:"Jowett · Butcher",lang:"English",
      bookOrder:["POLITICS","POETICS"],
      files:["data/greek-aristotle2-1.txt","data/greek-aristotle2-2.txt"],
      source:"Aristotle, Politics translated by Benjamin Jowett (1885) and Poetics translated by S. H. Butcher (1895), both public domain. Politics via the cmadras.com Jowett text (the MIT copy truncates); Poetics via Project Gutenberg #1974. Politics: all 8 books / 103 chapters, shelf chapter = book, bracketed heading rows, verse = paragraph. Poetics: all 26 chapters of the surviving treatise, shelf chapter = chapter, verse = paragraph; Greek words in Gutenberg's spelled-out form. Introductions and notes omitted."}}},
  proclus:{title:"Proclus — Elements of Theology & On Providence and Fate",tradition:"Greek",glyph:"🔺",
    blurb:"The last great systematizer of Neoplatonism: 211 propositions building the whole cosmos out of the One, henads, and procession-and-return — plus his treatise on Providence, Fate, and what is in our power. Taylor's 1816 translation, the Proclus the Romantics read.",
    meta:"Elements complete (211 propositions) · Providence & Fate complete · extracts · Taylor 1816 · English",defaultBook:"PROCLUS",
    versions:{english:{label:"English (Taylor 1816)",short:"Taylor",lang:"English",
      files:["data/greek-proclus-taylor.txt"],
      source:"Proclus, selections translated by Thomas Taylor in The Six Books of Proclus on the Theology of Plato, vol. II (1816), public domain, via Project Gutenberg #78800. Chapter 1 = Elements of Theology complete (Propositions I-CCXI); chapter 2 = On Providence and Fate complete (Taylor translated from Moerbeke's Latin); chapters 3-4 = extracts from Ten Doubts Concerning Providence and On the Subsistence of Evil as Taylor prints them. The Platonic Theology and Taylor's own Seventh Book are not included; the modern Dodds translation (1933) is in copyright and was not used. Verse 0 = treatise title, verse = paragraph."}}},
  discourses:{title:"Epictetus — Discourses",tradition:"Greek",glyph:"⛓️",
    blurb:"A former slave teaching freedom: what is in our power and what is not, argued out loud with students who push back. Arrian took the notes; these 95 discourses are the full classroom behind the little Enchiridion handbook.",
    meta:"4 books · 95 discourses complete · Long 1877 · English",defaultBook:"DISCOURSES",
    versions:{english:{label:"English (Long 1877)",short:"Long",lang:"English",
      files:["data/greek-epictetus-discourses-long-1.txt","data/greek-epictetus-discourses-long-2.txt"],
      source:"Epictetus, Discourses as recorded by Arrian, translated by George Long (1877), public domain, via the Standard Ebooks edition (CC0). Complete: Arrian's preface (chapter 0) and all four surviving books, 95 discourses; chapter encodes book and discourse (101 = 1.1, 413 = 4.13), verse 0 = Long's title, verse = paragraph. The Enchiridion is shelved separately and not duplicated here; Long's introduction and notes omitted."}}},
  presocratics:{title:"The Presocratics",tradition:"Greek",glyph:"🔥",
    blurb:"Thales to Democritus — Heraclitus' fire, Parmenides' poem, Empedocles' roots, Anaxagoras' Mind, the first atoms. Fragments and testimony, honestly labelled.",
    meta:"12 thinkers · fragments + testimony · Fairbanks 1898 · English",defaultBook:"PRESOCRATICS",
    versions:{fairbanks:{label:"English — Fairbanks (1898) + Burnet (1908)",short:"Fairbanks",lang:"English",
      files:["data/greek-presocratics-fairbanks-1.txt","data/greek-presocratics-fairbanks-2.txt"],
      source:"Arthur Fairbanks, The First Philosophers of Greece (1898), Project Gutenberg #78670, public domain; Leucippus/Democritus chapter from John Burnet, Early Greek Philosophy (1908), PG #67097. Chapter = thinker. Fragments, testimony, introductions and spurious fragments are labelled as such; Thales and Pythagoras are testimony only, and Democritus's ethical fragments are not included. 1898 numbering differs in places from modern Diels-Kranz."}}},
  eleusinian:{title:"Eleusinian Mysteries — Public History",tradition:"Greek",glyph:"🌾",
    blurb:"Demeter and Persephone at Eleusis — the procession, the promise, and the secret a thousand years of initiates never told.",
    meta:"Holy Shelf summary · English",defaultBook:"ELEUSIS",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/greek-eleusinian.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history. The inner rites were secret and their exact content is unknown; no ritual detail is reconstructed. Late hostile sources (Clement, Hippolytus) flagged."}}},
  dionysian:{title:"Dionysian Mysteries — Public History",tradition:"Greek",glyph:"🍇",
    blurb:"Wine, theatre, maenads and gold tablets — Dionysus' public festivals, private initiations, and Rome's crackdown of 186 BCE.",
    meta:"Holy Shelf summary · English",defaultBook:"DIONYSOS",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/greek-dionysian.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history. Dionysian initiation content is not recoverable and is not reconstructed; Euripides' Bacchae is a tragedy, Livy on the Bacchanalia is late and hostile, and the 186 BCE senatorial decree is given from the surviving inscription."}}},
  boethius:{title:"Boethius — The Consolation of Philosophy",tradition:"Roman",glyph:"🌀",
    blurb:"A Christian philosopher in prison awaiting execution, visited by Lady Philosophy: Fortune's wheel, fate and Providence, evil, free will and God's foreknowledge. Medieval Europe treated it almost as scripture for a thousand years.",
    meta:"5 books complete · James 1897 · English",defaultBook:"BOETHIUS",
    versions:{english:{label:"English (James 1897)",short:"James",lang:"English",
      files:["data/roman-boethius-consolation.txt"],
      source:"Boethius, The Consolation of Philosophy, translated into English prose and verse by H. R. James (1897), public domain, via Project Gutenberg #14328. All five books complete: 39 prose sections and 39 songs (metres), shelf chapter = book, headings bracketed, verse = paragraph or song line. Translator's preface, summaries, footnotes and epilogue omitted; book and song titles are James's editorial titles."}}},
  cicero:{title:"Cicero — On the Nature of the Gods & On Divination",tradition:"Roman",glyph:"🦅",
    blurb:"Romans debating what the gods are — Epicurean, Stoic and Academic speakers argue it out — and whether prophecy, omens and dreams mean anything. Cicero the skeptic referees, and quietly wins.",
    meta:"Nature of the Gods 3 books · On Divination 2 books · Yonge 1853 · English",defaultBook:"NATDEORUM",
    versions:{nature:{label:"On the Nature of the Gods (Yonge 1853)",short:"Nature of the Gods",lang:"English",
      files:["data/roman-cicero-nature-of-gods.txt"],
      source:"Cicero, On the Nature of the Gods, translated by C. D. Yonge (Bohn, 1853, revising Francklin 1741), public domain, via Project Gutenberg #14988. Books I-III complete; shelf chapter = book, verse = paragraph, Yonge's chapter numerals retained at paragraph starts. Editor's matter and footnotes omitted."},
      divination:{label:"On Divination (Yonge 1853)",short:"On Divination",lang:"English",
      files:["data/roman-cicero-divination.txt"],
      source:"Cicero, On Divination, translated by C. D. Yonge (Bohn, 1853), public domain, via the Internet Archive scan (treatisescicero00ciceuoft) in a cleaned transcription of those scans, spot-checked against the IA OCR. Books I-II complete (the end of Book I is lost in the original and marked so); shelf chapter = book, verse = paragraph. Editor's introduction and footnotes omitted."}}},
  aeneid:{title:"Virgil — The Aeneid",tradition:"Roman",glyph:"⚔️",
    blurb:"Rome's national epic: Aeneas flees burning Troy, loves and leaves Dido, descends to the underworld to meet his father's shade and see Rome's unborn heroes, then fights for Italy. Dryden's famous verse translation.",
    meta:"12 books complete · Dryden 1697 · English",defaultBook:"AENEID",
    versions:{english:{label:"English (Dryden 1697)",short:"Dryden",lang:"English",
      files:["data/roman-virgil-aeneid-1.txt","data/roman-virgil-aeneid-2.txt"],
      source:"Virgil, The Aeneid, translated by John Dryden (1697), public domain, via Project Gutenberg #228. All twelve books complete (13,702 Dryden verse lines); shelf chapter = book, verse = stanza (long stanzas split at couplet boundaries, lines joined with ' / '). Dryden is a free, expansive Augustan rendering with period spelling kept as printed. Book arguments and front matter omitted."}}},
  goldenass:{title:"Apuleius — The Golden Ass",tradition:"Roman",glyph:"🐴",
    blurb:"Lucius meddles with witchcraft and wakes as a donkey, beaten and passed from owner to owner, hearing the tale of Cupid and Psyche on the way — until the goddess Isis restores him and he is initiated into her mysteries.",
    meta:"11 books complete · Adlington 1566 · English",defaultBook:"GOLDENASS",
    versions:{english:{label:"English (Adlington 1566)",short:"Adlington",lang:"English",
      files:["data/roman-apuleius-golden-ass.txt"],
      source:"Apuleius, The Golden Asse, translated by William Adlington (1566; text of the 1639 reprint), public domain, via Project Gutenberg #1666. All eleven books complete, including Cupid and Psyche (Books IV-VI) and the Isis initiation (Book XI); shelf chapter = book, verse = Adlington's paragraph, his chapter headings kept as bracketed rows. Tudor spelling kept as printed, not modernised. Standard book divisions restored where Adlington's edition misplaces the Book V/VI headings, as documented in the data file header."}}},
  ovid:{title:"Ovid — Metamorphoses",tradition:"Roman",glyph:"🦋",
    blurb:"Every transformation in Greek and Roman myth: chaos ordered, the flood, Daphne into laurel, Narcissus, Daedalus, Orpheus, and Caesar become a star. Fifteen books of gods, desire and changed bodies.",
    meta:"15 books complete · Riley 1851 prose · English",defaultBook:"METAMORPH",
    versions:{english:{label:"English (Riley 1851)",short:"Riley",lang:"English",
      files:["data/roman-ovid-metamorphoses-1.txt","data/roman-ovid-metamorphoses-2.txt"],
      source:"Ovid, Metamorphoses, translated into English prose by Henry Thomas Riley (Bohn, 1851; Books VIII-XV from the 1893 reprint), public domain, via Project Gutenberg #21765 and #26073. All fifteen books complete, from Chaos to Caesar's apotheosis and the epilogue; shelf chapter = book, verse = paragraph, Riley's fable headings with Latin line ranges kept as bracketed rows. Introductions, footnotes and his per-fable 'Explanation' sections omitted."}}},
  florentine:{title:"Florentine Codex (Selections)",tradition:"Mesoamerican",glyph:"☉",
    blurb:"Sahagún's Nahua elders on the gods, the feasts, the journey of the dead to Mictlan, Tlalocan and the house of the Sun, and the eight omens before the Spaniards came — selections, in a new English rendering of the 1829–30 Spanish.",
    meta:"Selections · Mictlan journey complete · English",defaultBook:"FLORENTINE",
    versions:{english:{label:"English (own translation, selections)",short:"Selections",lang:"English",
      files:["data/mesoamerican-florentine-codex-selections.txt"],
      source:"Bernardino de Sahagún, Historia general de las cosas de Nueva España (1577), Spanish text: Book I from Bustamante (1829), Books II, III and XII from Kingsborough, Antiquities of Mexico vol. VII (1830), both public domain. English is an own AI-assisted rendering for the Holy Shelf from that Spanish; Anderson/Dibble (1950–82, in copyright) not used. Selections only: gods, beginnings, Toxcatl and other feasts, the dead who go to Mictlan (Book III Appendix ch.1 complete in substance), Tlalocan and the house of the Sun, and the eight omens. Sahagún's Christian labels (hell, devil, paradise) are his, kept bracketed."}}},
  suns:{title:"Legend of the Suns",tradition:"Mesoamerican",glyph:"◎",
    blurb:"The 1558 Nahuatl account of the four destroyed worlds, Quetzalcoatl fetching the precious bones from Mictlan, the maize in the Mountain of Sustenance, and the birth of our Fifth Sun, Four Movement.",
    meta:"Cosmogonic core · English",defaultBook:"SUNS",
    versions:{english:{label:"English (own translation)",short:"Own translation",lang:"English",
      files:["data/mesoamerican-legend-of-the-suns.txt"],
      source:"Leyenda de los Soles, anonymous Nahuatl (1558), third part of the Codex Chimalpopoca. English is an own AI-assisted rendering following Paso y Troncoso's public-domain Spanish (Florence, 1903); Velázquez (1945) and Bierhorst (1992), in copyright, not used. Cosmogonic core complete in substance; the later Mexica-history continuation is not included."}}},
  annals:{title:"Annals of Cuauhtitlan (Selections)",tradition:"Mesoamerican",glyph:"❦",
    blurb:"A Nahua chronicle of Cuauhtitlan: the Chichimecs and Itzpapalotl, Ce Acatl Topiltzin Quetzalcoatl tricked by the mirror and the pulque, the fall of Tollan, and the rise of the Mexica to 1519.",
    meta:"Selections · English",defaultBook:"ANNALS",
    versions:{english:{label:"English (own translation, selections)",short:"Selections",lang:"English",
      files:["data/mesoamerican-annals-of-cuauhtitlan-selections.txt"],
      source:"Anales de Cuauhtitlan, anonymous Nahuatl chronicle (c.1563–1570), first part of the Codex Chimalpopoca. English is an own AI-assisted rendering following the first published Spanish translation (Galicia Chimalpopoca, Mendoza and Sánchez Solís, comp. Ramírez, Mexico 1885), public domain; Velázquez (1945) and Bierhorst (1992) not used. Selections only; dynastic and tribute lists omitted."}}},
  chilam:{title:"Books of Chilam Balam",tradition:"Mesoamerican",glyph:"🐆",
    blurb:"The town books of Yucatec Maya prophet-priests: katun prophecies and chronicles, the creation of the world, rituals of the angels, riddles for the chiefs, and the coming of the Spaniards — history written as prophecy, prophecy written as history.",
    meta:"Chumayel complete · Roys 1933 + Brinton 1882 · English",defaultBook:"CHILAM",
    versions:{roys:{label:"Chumayel (Roys 1933) — complete",short:"Roys",lang:"English",
      files:["data/mesoamerican-chilam-balam-chumayel-roys.txt"],
      source:"The Book of Chilam Balam of Chumayel, translated by Ralph L. Roys (Carnegie Institution Publication 438, 1933), all 24 translation chapters. Etext via Internet Sacred Text Archive, which states the text is public domain in the USA through copyright non-renewal and may be used for non-commercial purposes with its attribution notice, preserved in the data file header; Roys died 1965, so life+70 jurisdictions may differ. Preface, Maya text, footnotes and appendices omitted; chapter VII is figure-only in the manuscript and marked so."},
      brinton:{label:"Katun Chronicles (Brinton 1882)",short:"Brinton",lang:"English",
      files:["data/mesoamerican-chilam-balam-chronicles-brinton.txt"],
      source:"Daniel G. Brinton, The Maya Chronicles (Philadelphia, 1882), Project Gutenberg #20205, public domain. The five katun chronicles from Maní, Tizimín and Chumayel only — not the whole of any one town's book. Introduction, Maya texts, notes and the Chronicle of Chac Xulub Chen omitted."}}},
  rabinal:{title:"Rabinal Achí",tradition:"Mesoamerican",glyph:"🎭",
    blurb:"The K'iche' dance-drama of Rabinal: the captive Queche-Achi will not name his mountains, feasts and dances before King Hobtoh — table, gold cloth, the Mother of Precious Feathers, the Eagles and Tigers — and asks only to bid his valleys farewell before the sacrifice.",
    meta:"Complete drama · English",defaultBook:"RABINAL",
    versions:{english:{label:"English (own translation)",short:"Own translation",lang:"English",
      files:["data/mesoamerican-rabinal-achi.txt"],
      source:"Rabinal Achí (Xahoh-Tun), K'iche' text transcribed by Bartolo Ziz (1850), published with French translation by Brasseur de Bourbourg (Paris, 1862), both public domain. No public-domain English translation exists, so this is a new English translation for the Holy Shelf from Brasseur's French, checked against the K'iche' speech order; Leinaweaver (1968) and Tedlock (2003), in copyright, not used. Complete drama, all four scenes; Brasseur's readings are disputed in places, noted in the data file header."}}},
  cantares:{title:"Cantares Mexicanos — Songs of Flower and Death",tradition:"Mesoamerican",glyph:"❀",
    blurb:"Twenty-seven Nahua songs from the colonial-era Cantares Mexicanos manuscript, in Daniel Brinton's 1887 translation: singers gathering flowers that wither, princes remembered after death, and songs attributed to Nezahualcoyotl, poet-king of Texcoco — flower and song as the only things that outlast us.",
    meta:"27 songs · Brinton 1887 · English",defaultBook:"CANTARES",
    versions:{english:{label:"English (Brinton 1887)",short:"Brinton",lang:"English",
      files:["data/mesoamerican-cantares-mexicanos-brinton.txt"],
      source:"Daniel G. Brinton, Ancient Nahuatl Poetry (Philadelphia, 1887; title page 1890), Project Gutenberg #12219, public domain. All 27 songs Brinton printed from the Cantares Mexicanos manuscript — selections from the full manuscript. Nahuatl text, introduction, notes and vocabulary omitted. Songs 23–24 attributed to Nezahualcoyotl by tradition, not certain; Christian songs 14, 19 and 27 are post-conquest compositions in the same manuscript, flagged in the data file."}}},
  huehue:{title:"Huehuetlahtolli — The Ancient Word",tradition:"Mesoamerican",glyph:"🗣️",
    blurb:"'The ancient word': the formal speeches with which Nahua elders raised their children and counseled their rulers, collected by Fray Andrés de Olmos in the 1530s–40s. A father girds his son with counsel, a mother polishes her daughter like a jewel, and each child answers in thanks.",
    meta:"8 discourses · English + Español",defaultBook:"HUEHUE",
    versions:{english:{label:"English (own translation)",short:"English",lang:"English",
      files:["data/mesoamerican-huehuetlahtolli-english.txt"],
      source:"Eight discourses in Spanish by Fray Andrés de Olmos (sense-for-sense from the Nahuatl), printed in Fray Juan Bautista, Huehuetlahtolli (Mexico, 1600/1601), public domain. English translated for the Holy Shelf from Olmos's Spanish; no earlier public-domain English translation exists. The 29 Nahuatl-only speeches in the same volume are not included."},
      spanish:{label:"Español (Olmos, 1600)",short:"ES",lang:"Spanish",
      files:["data/mesoamerican-huehuetlahtolli-spanish.txt"],
      source:"Ocho pláticas en castellano de fray Andrés de Olmos, impresas en fray Juan Bautista, Huehuetlahtolli (México, 1600/1601), dominio público; ortografía y puntuación modernizadas. No se incluyen los 29 discursos solo en náhuatl del mismo volumen."}}},
  voice:{title:"The Voice of the Silence",tradition:"Theosophy",glyph:"🕊️",
    blurb:"Blavatsky's 1889 rendering of chosen fragments from the 'Book of the Golden Precepts,' a short devotional guide for disciples on the inner path — from hearing the Voice of the Silence, through the Two Paths, to the Seven Portals.",
    meta:"H. P. Blavatsky · 1889 · Complete · English + Español",defaultBook:"VOICE",
    versions:{english:{label:"English (1889)",short:"1889",lang:"English",
      files:["data/theosophy-voice-of-the-silence.txt"],
      source:"H. P. Blavatsky, The Voice of the Silence (1889), Theosophical University Press online edition reproducing the first edition, public domain (author d.1891). Complete text of all three fragments; preface, glossaries and footnote numbers omitted."},voiceSpanish:{label:"La Voz del Silencio — Español (nuestro)",short:"Voz ES",lang:"Spanish",files:["data/theosophy-voice-of-the-silence-spanish.txt"],source:"Traducción del Estante Sagrado desde el inglés de H. P. Blavatsky (1889), asistida por IA."}}},
  isis:{title:"Isis Unveiled (Selections)",tradition:"Theosophy",glyph:"🌙",
    blurb:"Blavatsky's first great work (1877), arguing ancient wisdom holds the key modern science and dogmatic theology have lost. Selection: 14 of 27 chapters complete, leaning on Vol. II (Theology) with key Vol. I (Science) chapters.",
    meta:"H. P. Blavatsky · 1877 · Selections (14 of 27 chapters) · English + Español",defaultBook:"ISIS",
    versions:{english:{label:"English (1878, selections)",short:"Selections",lang:"English",
      files:["data/theosophy-isis-unveiled-1.txt","data/theosophy-isis-unveiled-2.txt","data/theosophy-isis-unveiled-3.txt","data/theosophy-isis-unveiled-4.txt","data/theosophy-isis-unveiled-5.txt"],
      source:"H. P. Blavatsky, Isis Unveiled (first published 1877), fourth edition (J. W. Bouton, 1878), via Project Gutenberg #68705 (Vol. I, Science) and #75871 (Vol. II, Theology), public domain (author d.1891). Selections: 14 of 27 chapters, each complete; omitted chapters listed in the data file headers. Prefaces, footnotes and index omitted."},isisSpanish:{label:"Isis sin velo (Selecciones) — Español (nuestro)",short:"Isis ES",lang:"Spanish",files:["data/theosophy-isis-unveiled-spanish-1.txt","data/theosophy-isis-unveiled-spanish-2.txt","data/theosophy-isis-unveiled-spanish-3.txt","data/theosophy-isis-unveiled-spanish-4.txt","data/theosophy-isis-unveiled-spanish-5.txt"],source:"Traducción del Estante Sagrado desde el inglés de H. P. Blavatsky (1878, selecciones), asistida por IA."}}},
  higherworlds:{title:"Knowledge of the Higher Worlds and Its Attainment",tradition:"Anthroposophy",glyph:"🌌",
    blurb:"Steiner's path of inner training (1904-05) — reverence, probation, enlightenment, initiation, and the two Guardians of the Threshold — in the complete early English version, The Way of Initiation with its sequel Initiation and Its Results.",
    meta:"Gysi 1910 + Bax 1909 · English + Español",defaultBook:"HIGHERWORLDS",
    versions:{english:{label:"English (Gysi 1910 + Bax 1909)",short:"Gysi/Bax",lang:"English",
      files:["data/anthroposophy-knowledge-higher-worlds.txt"],
      source:"Rudolf Steiner, Knowledge of the Higher Worlds and Its Attainment (1904-05), early English version in two volumes: The Way of Initiation, trans. Max Gysi (Macoy, 1910; Project Gutenberg #39986), and its sequel Initiation and Its Results, trans. Clifford Bax (Macoy, 1909). Public domain in the USA. Complete primary text, 15 chapters; this is the early version, not the revised 1918 text (Metaxa translation, 1923) — its appendix and revisions are not included. Prefaces, Schuré's essay, footnotes and book lists omitted."},higherworldsSpanish:{label:"El conocimiento de los mundos superiores — Español (nuestro)",short:"Mundos ES",lang:"Spanish",files:["data/anthroposophy-knowledge-higher-worlds-spanish.txt"],source:"Traducción del Estante Sagrado desde el inglés de Gysi (1910) y Bax (1909), asistida por IA."}}},
  steinertheosophy:{title:"Theosophy — Steiner",tradition:"Anthroposophy",glyph:"🕊️",
    blurb:"Steiner's 1904 introduction to the supersensible world — the constitution of the human being, re-embodiment and destiny, the three worlds, and the path of knowledge.",
    meta:"Shields 1910 · English + Español",defaultBook:"STEINERTHEO",
    versions:{english:{label:"English (Shields 1910)",short:"Shields",lang:"English",
      files:["data/anthroposophy-theosophy.txt"],
      source:"Rudolf Steiner, Theosophy: An Introduction to the Supersensible Knowledge of the World and the Destination of Man (1904), trans. E. D. S. [Elizabeth Douglas Shields] from the third German edition (Rand McNally, 1910), public domain in the USA. Complete primary text: Introduction, Chapters I-IV, and Notes and Amplifications. Translator's foreword and Steiner's prefaces omitted."},steinertheosophySpanish:{label:"Teosofía — Español (nuestro)",short:"Steiner ES",lang:"Spanish",files:["data/anthroposophy-theosophy-spanish.txt"],source:"Traducción del Estante Sagrado desde el inglés de E. D. S. Shields (1910), asistida por IA."}}},
  secretteachings:{title:"The Secret Teachings of All Ages (Selections)",tradition:"Occult",glyph:"👁️",
    blurb:"Manly P. Hall's 1928 encyclopedia of Masonic, Hermetic, Qabbalistic and Rosicrucian symbolism — twelve core chapters complete, from Hermes and the Pyramid to the Qabbalah, Tarot, Rosicrucians and alchemy.",
    meta:"1928 · selections · English + Español",defaultBook:"SECRETTEACH",
    versions:{english:{label:"English (1928, selections)",short:"1928",lang:"English",
      files:["data/occult-hall-secret-teachings-selections-1.txt","data/occult-hall-secret-teachings-selections-2.txt"],
      source:"Manly P. Hall, The Secret Teachings of All Ages (San Francisco, 1928). Public domain in the USA (1928 publication; 95-year term expired end of 2023, and the copyright was not renewed; author d.1990, so life+70 jurisdictions may differ). Selections: 12 of 45 chapters complete and unabridged (Introduction, Hermes, Pyramid, Pythagoras, Ceremonial Magic, Elements, Qabbalah, Tree of the Sephiroth, Tarot, Rose Cross, Alchemy Part I, Conclusion); the other 33 chapters, preface, bibliography, index and all illustrations omitted. Transcription: Internet Sacred Text Archive (J. B. Hare, redactor)."},secretteachingsSpanish:{label:"Las enseñanzas secretas de todas las edades — Español (nuestro)",short:"Hall ES",lang:"Spanish",files:["data/occult-hall-secret-teachings-selections-spanish-1.txt","data/occult-hall-secret-teachings-selections-spanish-2.txt"],source:"Traducción del Estante Sagrado desde el inglés de Manly P. Hall (1928), asistida por IA."}}},
  kabbalahunveiled:{title:"The Kabbalah Unveiled — Mathers",tradition:"Occult",glyph:"🌳",
    blurb:"The Golden Dawn founder's 1887 rendering of three books of the Zohar — the Book of Concealed Mystery and the Greater and Lesser Holy Assemblies — the Ancient of Days and the Lesser Countenance described hair by hair, in the Macroprosopus/Microprosopus language that shaped modern occultism.",
    meta:"Mathers 1887 · English + Español",defaultBook:"KABUNVEILED",
    versions:{english:{label:"English (Mathers 1887)",short:"Mathers",lang:"English",
      files:["data/occult-mathers-kabbalah-unveiled-1.txt","data/occult-mathers-kabbalah-unveiled-2.txt"],
      source:"S. L. MacGregor Mathers, The Kabbalah Unveiled (London, 1887; 1912 Theosophical Publishing Co. impression), translated from Knorr von Rosenroth's Latin Kabbala Denudata and collated with the Chaldee/Hebrew, public domain. Complete primary text of the three Zohar books: Book of Concealed Mystery, Greater Holy Assembly, Lesser Holy Assembly — overlapping the Zohar already shelved, here in Mathers' Golden-Dawn-era rendering. Mathers' preface, introduction, footnotes and bracketed commentary omitted; inline variant readings retained."},kabbalahunveiledSpanish:{label:"La Cábala desvelada — Español (nuestro)",short:"Mathers ES",lang:"Spanish",files:["data/occult-mathers-kabbalah-unveiled-spanish-1.txt","data/occult-mathers-kabbalah-unveiled-spanish-2.txt"],source:"Traducción del Estante Sagrado desde el inglés de Mathers (1887), asistida por IA."}}},
  attar:{title:"The Conference of the Birds — Attar",tradition:"Sufi",glyph:"🕊️",
    blurb:"Attar's birds set out under the hoopoe to find their king, the Simurgh, crossing the valleys of the Sufi path — in Edward FitzGerald's abridged verse rendering, 'Bird Parliament.'",
    meta:"Attar · c. 1177 · FitzGerald 1889 (abridged) · English + Español",defaultBook:"BIRDS",
    versions:{english:{label:"English (FitzGerald 1889, abridged)",short:"FitzGerald",lang:"English",
      files:["data/sufi-attar-conference-of-birds.txt"],
      source:"Farid ud-Din Attar, The Conference of the Birds (c. 1177), in Edward FitzGerald's abridged verse rendering ('Bird Parliament'), first published posthumously in Letters and Literary Remains of Edward FitzGerald (1889) — an abridgement, not a complete translation of Attar. Public domain. Complete as printed in FitzGerald's version."},attarSpanish:{label:"La conferencia de los pájaros — Español (nuestro)",short:"Attar ES",lang:"Spanish",files:["data/sufi-attar-conference-of-birds-spanish.txt"],source:"Traducción del Estante Sagrado desde el inglés de Edward FitzGerald (1889, abreviado), asistida por IA."}}},
  masnavi:{title:"The Masnavi — Rumi",tradition:"Sufi",glyph:"🪈",
    blurb:"Rumi's great poem of stories within stories — the reed-flute's lament, kings, parrots, and dervishes — in E. H. Whinfield's abridged English version of all six books.",
    meta:"Rumi · c. 1258–1273 · Whinfield 1898 (abridged) · English + Español",defaultBook:"MASNAVI",
    versions:{english:{label:"English (Whinfield 1898, abridged)",short:"Whinfield",lang:"English",
      files:["data/sufi-rumi-masnavi-whinfield-1.txt","data/sufi-rumi-masnavi-whinfield-2.txt"],
      source:"Jalalu-'d-Din Muhammad Rumi, Masnavi i Ma'navi: The Spiritual Couplets, translated and abridged by E. H. Whinfield (1887; 2nd edition 1898) — Whinfield's abridgement of all six books, not the complete Persian Masnavi. Public domain. Complete as printed in Whinfield, including Prologue and Epilogue; his introduction and footnotes omitted."},masnaviSpanish:{label:"El Masnavi — Español (nuestro)",short:"Masnavi ES",lang:"Spanish",files:["data/sufi-rumi-masnavi-whinfield-spanish-1.txt","data/sufi-rumi-masnavi-whinfield-spanish-2.txt"],source:"Traducción del Estante Sagrado desde el inglés de E. H. Whinfield (1898, abreviado), asistida por IA."}}},
  tarjuman:{title:"The Tarjuman al-Ashwaq — Ibn Arabi",tradition:"Sufi",glyph:"🌙",
    blurb:"Ibn Arabi's 61 mystical love odes from his Mecca pilgrimage, each followed by his own commentary unlocking its esoteric meaning, in R. A. Nicholson's literal 1911 version.",
    meta:"Ibn Arabi · 1215 · Nicholson 1911 · English + Español",defaultBook:"TARJUMAN",
    versions:{english:{label:"English (Nicholson 1911)",short:"Nicholson",lang:"English",
      files:["data/sufi-ibn-arabi-tarjumanalashwaq.txt"],
      source:"Muhyi'ddin Ibn al-'Arabi, The Tarjuman al-Ashwaq (Interpreter of Desires), translated by R. A. Nicholson (Royal Asiatic Society, 1911) — literal version of the 61 odes with an abridged translation of the author's own commentary. Public domain. Complete as printed; Arabic parentheticals dropped by the digital transcription are marked in place."},tarjumanSpanish:{label:"El Tarjumán al-Ashwáq — Español (nuestro)",short:"Ibn Arabi ES",lang:"Spanish",files:["data/sufi-ibn-arabi-tarjumanalashwaq-spanish.txt"],source:"Traducción del Estante Sagrado desde el inglés de R. A. Nicholson (1911), asistida por IA."}}},
  shivasutras:{title:"Shiva Sutras",tradition:"Hinduism",glyph:"🔱",
    blurb:"Kashmir Shaivism's founding aphorisms, revealed to Vasugupta: consciousness is the Self, knowledge is bondage — seventy-eight terse sutras in three sections, from Shiva's own viewpoint down to the individual means, with the Sanskrit beside every line.",
    meta:"Own translation from Sanskrit · English + Español",defaultBook:"SHIVASUTRAS",
    versions:{english:{label:"English (own translation)",short:"Own translation",lang:"English",
      files:["data/hindu-shiva-sutras.txt"],
      source:"Shiva Sutras, attributed to Vasugupta (c. 9th century), Kashmir Shaivism. Own AI-assisted translation from the public-domain Sanskrit (2026), Sanskrit transliteration shown with each sutra; Jaideva Singh's 1979 translation is in copyright and was not used. Complete: 78 sutras (I.22 + II.10 + III.46; some editions count 77 by dividing III differently). Commentary omitted."},shivasutrasSpanish:{label:"Sutras de Shiva — Español (nuestro)",short:"Shiva ES",lang:"Spanish",files:["data/hindu-shiva-sutras-spanish.txt"],source:"Traducción del Estante Sagrado desde el inglés del Estante Sagrado (traducción propia del sánscrito), asistida por IA."}}},
  bhairava:{title:"Vijnana Bhairava Tantra",tradition:"Hinduism",glyph:"🌀",
    blurb:"The Goddess asks what Bhairava really is, and he answers with 112 dharanas — breath, void, sound, desire, wonder, even a sneeze — each a door into the fullness that is his form, closing with what worship, repetition and offering truly mean.",
    meta:"Own translation from Sanskrit · English + Español",defaultBook:"BHAIRAVA",
    versions:{english:{label:"English (own translation)",short:"Own translation",lang:"English",
      files:["data/hindu-vijnana-bhairava.txt"],
      source:"Vijnana Bhairava Tantra, anonymous, Kashmir Shaivism. Own AI-assisted translation from the public-domain Sanskrit (Kashmir Series of Texts and Studies, Bombay 1918, via GRETIL; 2026), Sanskrit transliteration shown with each verse; the Singh (1979) and Reps translations are in copyright and were not used. Complete: 162 verses including the 112 dharanas. Commentary omitted."},bhairavaSpanish:{label:"Vijnana Bhairava Tantra — Español (nuestro)",short:"Bhairava ES",lang:"Spanish",files:["data/hindu-vijnana-bhairava-spanish.txt"],source:"Traducción del Estante Sagrado desde el inglés del Estante Sagrado (traducción propia del sánscrito), asistida por IA."}}},

  irenaeus:{title:"Irenaeus — Against Heresies",tradition:"Christianity",glyph:"🛡️",
    blurb:"The bishop of Lyons catalogues and refutes the Gnostic systems of the second century — Valentinus, Basilides, Marcion — preserving much of what we know of them, through hostile eyes.",
    meta:"Books I–V complete · Roberts & Rambaut, ANF 1885 · English",defaultBook:"IREN",
    versions:{english:{label:"English — Roberts & Rambaut (ANF I, 1885)",short:"ANF",lang:"English",
      files:["data/christian-irenaeus-against-heresies-roberts-rambaut-1.txt","data/christian-irenaeus-against-heresies-roberts-rambaut-2.txt","data/christian-irenaeus-against-heresies-roberts-rambaut-3.txt"],
      source:"Irenaeus of Lyons, Against Heresies, Books I-V complete (168 chapters + 5 prefaces), translated by Alexander Roberts and William Rambaut, Ante-Nicene Fathers vol. I (1885), public domain, via the Wikisource ANF transcription, spot-checked against CCEL. Primary text only: footnotes, introduction and elucidations omitted; shelf chapter = book, bracketed rows are the edition's chapter headings. A hostile source for the Gnostic schools it describes."}}},
  hippolytus:{title:"Hippolytus — Refutation of All Heresies",tradition:"Christianity",glyph:"🐍",
    blurb:"Thirty-three heresies traced back to Greek philosophy and mystery cults — Naassenes, Peratae, Sethians, Basilides, Valentinus — quoted at length to be refuted.",
    meta:"Books I, IV–X (II–III lost) · MacMahon, ANF 1886 · English",defaultBook:"HIPREF",
    versions:{english:{label:"English — J. H. MacMahon (ANF V, 1886)",short:"ANF",lang:"English",
      files:["data/christian-hippolytus-refutation-all-heresies-macmahon-1.txt","data/christian-hippolytus-refutation-all-heresies-macmahon-2.txt"],
      source:"Hippolytus of Rome, Refutation of All Heresies, complete as it survives: Book I and Books IV-X (Books II-III are lost; shelf chapters keep the true book numbers, so chapters 2-3 are absent), translated by J. H. MacMahon, Ante-Nicene Fathers vol. V (1886), public domain, via the Wikisource ANF transcription. Prooemium + 242 chapters; contents lists, footnotes and elucidations omitted. A hostile source quoting Gnostic texts to refute them."}}},
  manichaean:{title:"Manichaean Texts",tradition:"Gnostic",glyph:"☀️",
    blurb:"Mani, Faustus, and the Hearers' confession: a Baghdad bookseller's account of Mani's life and teaching, the Turfan confession of sins, and every word of the Manichaean bishop Faustus preserved inside Augustine's refutation.",
    meta:"Fihrist selections · Khuastuanift · Faustus complete · English",defaultBook:"MANIFIHRIST",
    versions:{english:{label:"English (own translation + Burkitt 1925 + Stothert 1887)",short:"Selections",lang:"English",
      bookOrder:["MANIFIHRIST","MANIKHUA","MANIFAUSTUS"],
      files:["data/gnostic-manichaean-fihrist.txt","data/gnostic-manichaean-khuastuanift.txt","data/gnostic-manichaean-faustus.txt"],
      source:"Manichaean selections, honestly mediated: (1) Ibn al-Nadim's Fihrist account of Mani (987/988), selections in Holy Shelf own English translation (AI-assisted, 2026) from Gustav Fluegel's public-domain German (1862), omissions marked; (2) the Khuastuanift, the Turfan/Tun-huang Hearers' confession, via F. C. Burkitt, The Religion of the Manichees (1925, public domain) — quoted confession with Burkitt's bracketed summaries; (3) every 'Faustus said' block of Augustine's Contra Faustum I-XXXIII complete, trans. Richard Stothert, rev. A. H. Newman (1887, public domain), Augustine's replies omitted. The Kephalaia, Cologne Mani Codex and Allberry's Psalm-Book remain in copyright in the USA and are not used."}}},
  bookofjohn:{title:"Mandaean Book of John (Selections)",tradition:"Mandaeism",glyph:"🕊️",
    blurb:"John the Baptizer as the Mandaeans remember him — the Good Shepherd, Miriai, and the discourses of the Jordan, from the scripture of the last surviving Gnostic religion.",
    meta:"22 of 76 tractates · Mead 1924 · English",defaultBook:"JOHN",
    versions:{english:{label:"English — G. R. S. Mead (1924)",short:"Mead",lang:"English",
      files:["data/mandaean-book-of-john-mead-selections.txt"],
      source:"Selections from the Mandaean Book of John (Drasha d-Yahia): 22 of its 76 tractates (Lidzbarski sections 11-13, 18-21, 25-27, 30-39, 47, 57; shelf chapters renumbered 1-22, headings keep the section numbers), in G. R. S. Mead, The Gnostic John the Baptizer (London, 1924), rendered from Mark Lidzbarski's German (1915). Public domain. Mead's commentary and footnotes omitted. The complete Haeberl-McGrath translation (2020) is in copyright and was not used."}}},
  qolasta:{title:"Qolasta — Mandaean Liturgy (Selections)",tradition:"Mandaeism",glyph:"🌿",
    blurb:"Prayers of baptism and of the death-mass from the Mandaean prayer book — invocations of the Light, the headband prayer, and hymns for the soul's ascent.",
    meta:"18 of 103 prayers · own translation · English",defaultBook:"QOLASTA",
    versions:{english:{label:"English (own translation from Lidzbarski 1920)",short:"Own translation",lang:"English",
      bookOrder:["QOLASTA","OXFORD"],
      files:["data/mandaean-qolasta-selections.txt"],
      source:"Selections from the Qolasta, the Mandaean liturgical prayer book: 18 of 103 prayers, each complete (opening invocation and Prayer I, baptism hymns 78-80 and 82-90, death-mass hymns 91-95; shelf chapters keep the canonical prayer numbers), in Holy Shelf own English translation (AI-assisted, 2026) from Mark Lidzbarski's public-domain German, Mandaeische Liturgien (1920), plus Mead's Song of the Poor (Oxford Collection) as its own book. Drower's 1959 translation is in copyright and was not used. Rubrics bracketed; [name] marks the place for the baptized person's name."}}},
  cathar:{title:"Cathar Scriptures",tradition:"Gnostic",glyph:"🕯️",
    blurb:"The Secret Supper, where Jesus tells John how Satan made this world, and the Book of the Two Principles, the Cathars' own argument that a good God cannot have made evil.",
    meta:"Interrogatio complete · Two Principles selections · English",defaultBook:"INTERROG",
    versions:{english:{label:"English — M. R. James (1924) + own translation",short:"James + own",lang:"English",
      bookOrder:["INTERROG","TWOPRINC"],
      files:["data/cathar-interrogatio-johannis-james.txt","data/cathar-book-two-principles-selections.txt"],
      source:"Two Cathar texts: (1) the Interrogatio Johannis (Secret Supper), complete, translated by M. R. James, The Apocryphal New Testament (Oxford, 1924), public domain — a pseudepigraphon, not by John, carried from Bogomil Bulgaria to the Cathars of Languedoc; (2) the Book of the Two Principles (Liber de duobus principiis, c. 1240-1260, probably John of Lugio), selections from all seven treatises in Holy Shelf own condensed English translation (AI-assisted, 2026) from the public-domain medieval Latin — an argument-faithful condensation, not the whole treatise; the Wakefield-Evans translation is in copyright and was not used, and the Latin ritual fragment is noted but not included."}}},
  valentinian:{title:"Valentinus, Basilides & Their Schools",tradition:"Gnostic",glyph:"🌾",
    blurb:"What survives of the great second-century teachers — Valentinus's letters and harvest psalm, Basilides on suffering, Ptolemy's Letter to Flora on the Law, Heracleon's commentary on John — quoted, mostly to refute them, by Clement, Irenaeus, Hippolytus, Epiphanius, and Origen.",
    meta:"Fragments · ANF + Mead 1900 + own · English",defaultBook:"VALENT",
    versions:{english:{label:"English (ANF, Mead 1900, own)",short:"Fragments",lang:"English",
      bookOrder:["VALENT","BASILIDES","PTOLEMY","HERACLEON"],
      files:["data/gnostic-valentinus-fragments.txt","data/gnostic-basilides-fragments.txt","data/gnostic-ptolemy-letter-to-flora.txt","data/gnostic-heracleon-fragments.txt"],
      source:"Fragments of Valentinus, Basilides, Ptolemy and Heracleon as quoted by their opponents and by Clement of Alexandria — hostile-source framing is marked in the text. Valentinus: Clement's Stromata quotations (Wilson, Ante-Nicene Fathers II, 1885, public domain) plus Agathopus and the Summer Harvest via G. R. S. Mead (1900); the school system in Irenaeus and Hippolytus is not shelved as Valentinus's own words. Basilides: the Exegetica XXIII direct quotation and reported teaching, plus the Irenaeus I.24 and Hippolytus VII system reports as labelled summaries — the two are irreconcilable. Ptolemy's Letter to Flora via Mead (1900), honestly a summary-translation, plus the Prologue fragment. Heracleon: selected fragments in own paraphrase-translation (AI-assisted, 2026) from the public-domain Greek preserved in Origen, with the Clement confession fragment in ANF wording."}}},
  meqabyan:{title:"1–3 Meqabyan (Ethiopian Maccabees)",tradition:"Ethiopian Orthodox",glyph:"🛡️",
    blurb:"Ethiopia's own Maccabees — not the Greek books. Martyrs who would not bow to idols, a king who repents, Satan pleading his case, and the resurrection to come. Kept only in the Ethiopian and Eritrean Orthodox canon; this free CC0 translation is still awaiting review by a Ge'ez reader, and doubtful readings are marked in the text.",
    meta:"3 books complete · Rouhi 2026, CC0 · English",defaultBook:"MEQABYAN1",
    versions:{english:{label:"English — Audel Rouhi, Open Ethiopian Bible (2026, CC0)",short:"Rouhi CC0",lang:"English",
      bookOrder:["MEQABYAN1","MEQABYAN2","MEQABYAN3"],
      files:["data/ethiopian-meqabyan-1.txt","data/ethiopian-meqabyan-2.txt","data/ethiopian-meqabyan-3.txt"],
      source:"1-3 Meqabyan complete (36 + 21 + 10 chapters, 1,385 verses), translated from the Ge'ez by Audel Rouhi (December 2026), Open Ethiopian Bible project, dedicated CC0 1.0. Ge'ez base: Beta masahft texts LIT1819/LIT5840/LIT5839, EMML 515 reference witness (EMML 652 for 2 Meqabyan 20:1-21:3). Honest label: a working translation pending independent review by a Ge'ez reader, not a critical edition; uncertainty markers ([uncertain: ...], [Ge'ez base incomplete]) are retained in the text. No public-domain English translation existed before this one; copyrighted modern translations were not used."}}},
  ascensionisaiah:{title:"The Ascension of Isaiah",tradition:"Ethiopian Orthodox",glyph:"🌌",
    blurb:"Isaiah sawn asunder under Manasseh, then carried through the seven heavens to see the Beloved descend in disguise, be born of Mary, and ascend again. Complete only in Ethiopic.",
    meta:"11 chapters complete · Charles 1900 · English",defaultBook:"ASCISAIAH",
    versions:{english:{label:"English — R. H. Charles (1900)",short:"Charles",lang:"English",
      files:["data/ethiopian-ascension-of-isaiah-charles.txt"],
      source:"The Ascension of Isaiah complete, all 11 chapters (Martyrdom of Isaiah chs. 1-5; Vision of Isaiah chs. 6-11), translated from the Ethiopic by R. H. Charles (London, 1900), public domain in the USA. Primary text only: introduction, notes and parallel Greek/Latin/Slavonic texts omitted. The work survives complete only in the Ethiopic version preserved by the Ethiopian Church."}}},
  baruch4:{title:"4 Baruch (Paralipomena of Jeremiah)",tradition:"Ethiopian Orthodox",glyph:"🦅",
    blurb:"Jeremiah, Baruch, and Abimelech — who sleeps 66 years over a basket of figs — at the fall and return of Jerusalem; an eagle carries Baruch's letter to Babylon. Canonical in Ethiopia as the Rest of the Words of Baruch.",
    meta:"9 chapters complete · Kraft & Purintun, non-commercial · English",defaultBook:"BARUCH4",
    versions:{english:{label:"English — Kraft & Purintun (CATSS, non-commercial)",short:"Kraft",lang:"English",
      files:["data/ethiopian-4-baruch.txt"],
      source:"4 Baruch (Paralipomena of Jeremiah; Ethiopic title: Rest of the Words of Baruch), longer Greek version complete, 9 chapters, translated by Robert A. Kraft and Ann Elizabeth Purintun (1971/72) in the Public Domain CATSS edition by Robert A. Kraft (15 Dec 1987, CCAT, University of Pennsylvania), freely available for non-commercial use with its header included in its entirety — the full header is reproduced in the data file. Edition numbering skips 3:9 and 6:23, kept as printed. Harris (1889) edited the Greek only and Charles's APOT does not include this work, so neither was used."}}},
  fethanagast:{title:"Fetha Nagast — Selections (Law of the Kings)",tradition:"Ethiopian Orthodox",glyph:"⚖️",
    blurb:"The Law of the Kings — Ethiopia's church-and-civil law code for centuries, from a 13th-century Coptic nomocanon by way of Ge'ez. Selections: the preface's Constantine legend, the chapter on the Church, the famous 81-book canon list, and the whole chapter on kings.",
    meta:"Selections · own translation from Guidi 1899 · English",defaultBook:"FETHANAGAST",
    versions:{english:{label:"English (own translation from Guidi 1899)",short:"Own translation",lang:"English",
      files:["data/ethiopian-fetha-nagast-selections.txt"],
      source:"Selections from the Fetha Nagast (Law of the Kings), Holy Shelf own English translation (AI-assisted, 2026) from Ignazio Guidi's public-domain Italian (Rome, 1899), itself from the Ge'ez, itself from Ibn al-Assal's Arabic nomocanon. Included: preface excerpt (shelf ch. 0), Part I ch. 1 On the Church complete, Part I ch. 2 the 81-book canon list complete, Part II ch. 44 On Kings complete. The rest of the 51 chapters is not included. The Tzadua/Strauss English translation (1968) is in copyright and was not used."}}},
  synaxarium:{title:"Ethiopian Synaxarium (Selections)",tradition:"Ethiopian Orthodox",glyph:"📅",
    blurb:"The Senkessar, Ethiopia's book of saints for every day of the year — Michael's monthly feast, Timket, the Nativity, Yared, Kaleb, Lalibela and Takla Haymanot, three whole days from each of the thirteen months.",
    meta:"39 complete days · Budge 1928 · English",defaultBook:"SYNAXARIUM",
    versions:{english:{label:"English — E. A. Wallis Budge (1928)",short:"Budge",lang:"English",
      files:["data/ethiopian-synaxarium-selections-1.txt","data/ethiopian-synaxarium-selections-2.txt"],
      source:"Selections from the Ethiopian Synaxarium (Mashafa Senkesar): three complete days from every month of the Ethiopian year, 39 days total, every commemoration for each chosen day included whole, in E. A. Wallis Budge, The Book of the Saints of the Ethiopian Church (Cambridge University Press, 1928, from British Museum MSS Oriental 660/661), public domain in the USA. Shelf chapter = month (1 Maskaram to 13 Paguemen). Preface, lists and index omitted; OCR cleaned, occasional errors remain especially in proper names."}}},
  gadla:{title:"Life of Takla Haymanot (Selections)",tradition:"Ethiopian Orthodox",glyph:"🌳",
    blurb:"Ethiopia's great monk of Dabra Libanos — the Ark's arrival, a miraculous birth, the uprooted tree of Katata, magicians swallowed by the earth, and a walk across the Red Sea.",
    meta:"Preface + 27 chapters complete · Budge 1906 · English",defaultBook:"GADLA",
    versions:{english:{label:"English — E. A. Wallis Budge (1906)",short:"Budge",lang:"English",
      files:["data/ethiopian-gadla-selections.txt"],
      source:"Selections from the Gadla Takla Haymanot (Dabra Libanos version): the Scribe's Preface and 27 complete chapters of the 116-chapter Life, in order, translated by E. A. Wallis Budge from British Museum MS Oriental 723 (London, 1906), public domain. Shelf chapters are selection order; original chapter numbers are in the headings. The Miracles, Riches of Kings, Translation of the Body and Waldebban version are not included. OCR cleaned; occasional errors remain especially in proper names."}}},
  anaphoras:{title:"Ethiopian Anaphoras — Selections",tradition:"Ethiopian Orthodox",glyph:"🍷",
    blurb:"Five eucharistic prayers of the Ethiopian Orthodox Church: the Apostles, Our Lord, Our Lady Mary (abridged), John Chrysostom, and Dioscorus.",
    meta:"5 anaphoras · Harden 1928 · English",defaultBook:"ANAPHORA",
    versions:{english:{label:"English — J. M. Harden (1928)",short:"Harden",lang:"English",
      files:["data/ethiopian-anaphoras-selections.txt"],
      source:"Selections from the Ethiopian anaphoras (eucharistic prayers), translated by J. M. Harden, The Anaphoras of the Ethiopic Liturgy (1928, from British Museum Orient. 545), public domain in the USA. Five of the fourteen anaphoras: Apostles, Our Lord, Our Lady Mary (abridged in Harden himself; his summaries replaced by bracketed omission notes, not passed off as primary text), John Chrysostom, Dioscorus. The Anaphora of Basil is not included (Harden excluded it as a translation of the Coptic Basil). Attributions are traditional. Modern translations (Daoud/Marsie Hazen 1959, Yesehaq 1983) were not used."}}},
  didascaliaeth:{title:"The Ethiopic Didascalia — Selections",tradition:"Ethiopian Orthodox",glyph:"📜",
    blurb:"Six chapters of the Ethiopian church order ascribed to the apostles — ministry, orphans, Sabbath, catechumens, and the bishops ordained by the apostles.",
    meta:"6 chapters · Harden 1920 · English",defaultBook:"DIDETH",
    versions:{english:{label:"English — J. M. Harden (1920)",short:"Harden",lang:"English",
      files:["data/ethiopian-didascalia-selections.txt"],
      source:"Selections from the Ethiopic Didascalia (Ge'ez Didesqelya), one of the eight church-order books in the broader Ethiopian canon — in substance the Ethiopic form, through Arabic, of Apostolic Constitutions I-VII, not the Didache or Syriac Didascalia. Six of 43 chapters complete (I, XVI, XVIII, XXXVIII, XXXIX, XLIII), translated by J. M. Harden (1920), public domain in the USA. The Book of the Covenant and Sinodos were skipped: no clean public-domain English for the former from the Ge'ez, only partial for the latter."}}},
  ezana:{title:"Inscriptions of King Ezana of Aksum",tradition:"Ethiopian Orthodox",glyph:"🪨",
    blurb:"A 4th-century Aksumite king in his own words: first 'son of the invincible Ares' settling Beja captives at Matlia, then campaigning against the Noba 'by the might of the Lord of Heaven.'",
    meta:"2 inscriptions · own rendering · English",defaultBook:"EZANA",
    versions:{english:{label:"English (own rendering from published translations)",short:"Own rendering",lang:"English",
      files:["data/ethiopian-ezana-inscription.txt"],
      source:"Two royal inscriptions of King Ezana of Aksum (reigned c. AD 330-356): ch. 1 the Greek Beja-campaign inscription of the Ezana Stone, ch. 2 the Ge'ez Noba-campaign inscription. Holy Shelf rendering (AI-assisted, new wording) from published translations of the ancient texts (Littmann, Deutsche Aksum-Expedition IV, 1913, public domain); no modern translation reproduced. A rendering from published translations, not a fresh translation direct from Greek/Ge'ez; variant numbers and illegible passages are noted in the file header."}}},

  garvey:{title:"Philosophy and Opinions of Marcus Garvey (Selections)",tradition:"Rastafari",glyph:"🌍",
    blurb:"Africa for the Africans, the Black image of God worshipped through the spectacles of Ethiopia, race first, and the Atlanta prison message — nineteen complete pieces from Garvey's two volumes. The famous 'look to Africa' coronation prophecy does not appear verbatim here; later Rastafari accounts attribute it to Garvey and read it against Selassie's 1930 coronation.",
    meta:"19 complete pieces · 1923–1925 · English",defaultBook:"GARVEY",
    versions:{english:{label:"English — Philosophy and Opinions vols. I–II (1923, 1925)",short:"Garvey",lang:"English",
      files:["data/rasta-garvey-philosophy-opinions.txt"],
      source:"Selections from Philosophy and Opinions of Marcus Garvey, edited by Amy Jacques Garvey (vol. I, New York, 1923; vol. II, 1925), public domain in the USA (pre-1930). Nineteen complete pieces; shelf chapter = piece, verse 0 = title. Historical terms and spellings are Garvey's own, unaltered. The 'look to Africa, when a black king shall be crowned' saying is not in either volume and is not fabricated here."}}},
  unia:{title:"UNIA Declaration of Rights of the Negro Peoples of the World (1920)",tradition:"Rastafari",glyph:"📜",
    blurb:"The 1920 convention declaration complete: twelve complaints, fifty-four rights, the Universal Ethiopian Anthem, and the closing pledge with signatories.",
    meta:"Complete · 1920 · English",defaultBook:"UNIA",
    versions:{english:{label:"English — UNIA Convention, New York (August 1920)",short:"UNIA Declaration",lang:"English",
      files:["data/rasta-unia-declaration-rights.txt"],
      source:"Declaration of Rights of the Negro Peoples of the World, adopted by the Universal Negro Improvement Association convention, New York, August 1920, complete as printed in Philosophy and Opinions vol. II (1925), public domain in the USA. Historical terms are the document's own, unaltered."}}},
  selassie:{title:"Haile Selassie — Speeches (Selections & Summary)",tradition:"Rastafari",glyph:"👑",
    blurb:"Brief famous passages from the 1936 League of Nations appeal, the 1963 UN address whose 'until the philosophy' passage Bob Marley adapted as 'War', and the 1972 Addis Ababa Security Council speech — framed by summary, not the full speeches. Rastafari reveres Selassie as God incarnate; this shelf presents the words and notes the reverence without settling doctrine.",
    meta:"Selections + summary · 1936–1972 · English",defaultBook:"SELASSIE",
    versions:{english:{label:"English (selections + summary)",short:"Selections",lang:"English",
      files:["data/rasta-selassie-speeches-selections.txt"],
      source:"Selections and summary only, not full speeches. Haile Selassie died in 1975 and his speeches remain in copyright in many jurisdictions, so only short famous passages are quoted, framed by Holy Shelf summary in its own words. 1936 and 1963 were delivered in Amharic; English wording follows the named transcripts in the data file header."}}},
  parchment:{title:"The Royal Parchment Scroll of Black Supremacy",tradition:"Rastafari",glyph:"🦁",
    blurb:"Fitz Balintine Pettersburg's 1926 Kingston tract complete — a foundational Ethiopianist text Leonard Howell drew on for The Promised Key.",
    meta:"Complete · 1926 · English",defaultBook:"PARCHMENT",
    versions:{english:{label:"English — Fitz Balintine Pettersburg (1926)",short:"Pettersburg",lang:"English",
      files:["data/rasta-royal-parchment-scroll.txt"],
      source:"The Royal Parchment Scroll of Black Supremacy by Fitz Balintine Pettersburg (Kingston, Jamaica, June 1926), complete, public domain in the USA (pre-1930). Original spelling and capitalization preserved; title-page matter and a later newspaper appendix omitted, noted in the file header."}}},
  promisedkey:{title:"The Promised Key — Leonard Howell (Summary)",tradition:"Rastafari",glyph:"🔑",
    blurb:"A section-by-section summary of Leonard Howell's c.1935 founding Rastafari pamphlet, written as G. G. Maragh — summary only, because the text is still in copyright.",
    meta:"Summary · c.1935 · English",defaultBook:"PROMISEDKEY",
    versions:{english:{label:"English (summary, not the text)",short:"Summary",lang:"English",
      files:["data/rasta-promised-key-selections.txt"],
      source:"Holy Shelf summary in its own words of The Promised Key by Leonard Howell, writing as G. G. Maragh (c.1935). Howell died in 1981 and the pamphlet remains in copyright, so the text itself is not shelved; only brief quoted phrases for identification appear. See a library or licensed edition for Howell's own words."}}},
  ethroots:{title:"Ethiopianism — Scripture Roots",tradition:"Rastafari",glyph:"✡",
    blurb:"The King James passages Ethiopianism and Rastafari read as prophecy of Ethiopia and Selassie — 'Ethiopia shall soon stretch out her hands unto God', the Lion of Judah, King of Kings, the Ethiopian eunuch — each with a neutral note on the reading.",
    meta:"20 passages · KJV + notes · English",defaultBook:"ETHROOTS",
    versions:{english:{label:"English — King James Version + notes",short:"KJV + notes",lang:"English",
      files:["data/rasta-ethiopianism-roots.txt"],
      source:"King James Version passages (public domain in the USA; Crown rights subsist in the UK) copied exactly from the shelf KJV, each labelled with its reference, with bracketed Holy Shelf notes explaining the Ethiopianist/Rastafari reading in neutral editorial words. The notes describe the reading; they do not settle it."}}},
  roshhashanah:{title:"Rosh Hashanah & Yom Kippur",tradition:"New Year",glyph:"🍎",
    blurb:"The Jewish New Year and Day of Atonement: shofar, Tashlich, the Days of Awe, Kol Nidre and Neilah.",
    meta:"Holy Shelf summary · English",defaultBook:"ROSHHASHANAH",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/newyear-rosh-hashanah.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history and practice; honest summary, not a scripture or ceremonial manual. Burns Auld Lang Syne (1788) is public domain where included; Kwanzaa writings of Maulana Karenga remain in copyright and are summarized, not reproduced."}}},
  nowruz:{title:"Nowruz — Persian New Year",tradition:"New Year",glyph:"🌷",
    blurb:"Spring equinox new year of Iran, Afghanistan, Kurdistan and Central Asia: Haft-Seen table, fire-jumping, Sizdah Bedar.",
    meta:"Holy Shelf summary · English",defaultBook:"NOWRUZ",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/newyear-nowruz.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history and practice; honest summary, not a scripture or ceremonial manual. Burns Auld Lang Syne (1788) is public domain where included; Kwanzaa writings of Maulana Karenga remain in copyright and are summarized, not reproduced."}}},
  lunarnewyear:{title:"Lunar New Year — Spring Festival, Tết & Seollal",tradition:"New Year",glyph:"🧧",
    blurb:"Chinese Spring Festival, Vietnamese Tết and Korean Seollal: zodiac, reunion dinner, red envelopes, ancestors, Lantern Festival.",
    meta:"Holy Shelf summary · English",defaultBook:"LUNARNY",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/newyear-lunar.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history and practice; honest summary, not a scripture or ceremonial manual. Burns Auld Lang Syne (1788) is public domain where included; Kwanzaa writings of Maulana Karenga remain in copyright and are summarized, not reproduced."}}},
  songkran:{title:"Songkran & Thingyan — Water New Year",tradition:"New Year",glyph:"💦",
    blurb:"Thai Songkran, Myanmar Thingyan, Lao Pi Mai and Khmer New Year: water blessing, merit-making and renewal.",
    meta:"Holy Shelf summary · English",defaultBook:"SONGKRAN",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/newyear-songkran.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history and practice; honest summary, not a scripture or ceremonial manual. Burns Auld Lang Syne (1788) is public domain where included; Kwanzaa writings of Maulana Karenga remain in copyright and are summarized, not reproduced."}}},
  diwali:{title:"Diwali — Festival of Lights",tradition:"New Year",glyph:"🪔",
    blurb:"Five days of light: Rama's return, Lakshmi, Krishna and Narakasura, Mahavira's nirvana, Bandi Chhor Divas, and new year for some.",
    meta:"Holy Shelf summary · English",defaultBook:"DIWALI",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/newyear-diwali.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history and practice; honest summary, not a scripture or ceremonial manual. Burns Auld Lang Syne (1788) is public domain where included; Kwanzaa writings of Maulana Karenga remain in copyright and are summarized, not reproduced."}}},
  janus:{title:"Janus & the Roman New Year",tradition:"New Year",glyph:"🚪",
    blurb:"Two-faced Janus of doors and thresholds, January's name, Kalends gifts, Saturnalia and Caesar's calendar.",
    meta:"Holy Shelf summary · English",defaultBook:"JANUS",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/newyear-janus.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history and practice; honest summary, not a scripture or ceremonial manual. Burns Auld Lang Syne (1788) is public domain where included; Kwanzaa writings of Maulana Karenga remain in copyright and are summarized, not reproduced."}}},
  hogmanay:{title:"Hogmanay & Auld Lang Syne",tradition:"New Year",glyph:"🥃",
    blurb:"Scotland's New Year: first-footing, fire festivals, and Robert Burns's Auld Lang Syne complete in Scots with notes.",
    meta:"Holy Shelf summary · English",defaultBook:"HOGMANAY",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/newyear-hogmanay.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history and practice; honest summary, not a scripture or ceremonial manual. Burns Auld Lang Syne (1788) is public domain where included; Kwanzaa writings of Maulana Karenga remain in copyright and are summarized, not reproduced."}}},
  watchnight:{title:"Watch Night & Freedom's Eve",tradition:"New Year",glyph:"⛪",
    blurb:"Dec 31 vigils from Moravians and Wesley to Freedom's Eve 1862 and the Black church tradition.",
    meta:"Holy Shelf summary · English",defaultBook:"WATCHNIGHT",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/newyear-watch-night.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history and practice; honest summary, not a scripture or ceremonial manual. Burns Auld Lang Syne (1788) is public domain where included; Kwanzaa writings of Maulana Karenga remain in copyright and are summarized, not reproduced."}}},
  kwanzaa:{title:"Kwanzaa — Seven Principles (Summary)",tradition:"New Year",glyph:"🕯️",
    blurb:"Dec 26–Jan 1 African American celebration founded 1966: Nguzo Saba, kinara, karamu — summary, not Karenga's text.",
    meta:"Holy Shelf summary · English",defaultBook:"KWANZAA",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/newyear-kwanzaa.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history and practice; honest summary, not a scripture or ceremonial manual. Burns Auld Lang Syne (1788) is public domain where included; Kwanzaa writings of Maulana Karenga remain in copyright and are summarized, not reproduced."}}},
  junkanoo:{title:"Junkanoo — Bahamas New Year Parade",tradition:"New Year",glyph:"🥁",
    blurb:"Boxing Day and New Year street parade: West African roots, John Canoe debate, costumes, goatskin drums and cowbells.",
    meta:"Holy Shelf summary · English",defaultBook:"JUNKANOO",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/newyear-junkanoo.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history and practice; honest summary, not a scripture or ceremonial manual. Burns Auld Lang Syne (1788) is public domain where included; Kwanzaa writings of Maulana Karenga remain in copyright and are summarized, not reproduced."}}},
  akitu:{title:"Akitu — Babylonian New Year",tradition:"New Year",glyph:"🌾",
    blurb:"The oldest known new year festival: Nisan, Marduk's procession, Enuma Elish recited, and the humbled king.",
    meta:"Holy Shelf summary · English",defaultBook:"AKITU",
    versions:{english:{label:"English (Holy Shelf summary)",short:"Summary",lang:"English",
      files:["data/newyear-akitu.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history and practice; honest summary, not a scripture or ceremonial manual. Burns Auld Lang Syne (1788) is public domain where included; Kwanzaa writings of Maulana Karenga remain in copyright and are summarized, not reproduced."}}},
  journeywest:{title:"Journey to the West (Selections)",tradition:"Chinese",glyph:"🐒",
    blurb:"The Monkey King rebels against Heaven, then escorts Tripitaka west for the scriptures with Pigsy and Sandy — selections in Timothy Richard's 1913 abridged translation.",
    meta:"1913 abridged selections · English",defaultBook:"JOURNEYWEST",
    versions:{english:{label:"English (Richard 1913, selections)",short:"EN",lang:"English",
      files:["data/chinese-journey-west.txt"],
      source:"Timothy Richard, A Mission to Heaven (1913), public domain in the USA, abridged/interpretive translation; selections only, honestly labeled. Waley and Yu translations in copyright, not used. Richard's Christian-allegorical framing and period romanizations retained and flagged in file header."}}},
  fengshen:{title:"Fengshen Yanyi — Investiture of the Gods (Summary)",tradition:"Chinese",glyph:"⚔️",
    blurb:"Jiang Ziya, Nezha and the war of immortals at the fall of Shang, ending with 365 gods canonized — original summary, no public-domain English exists.",
    meta:"Holy Shelf summary · English",defaultBook:"FENGSHEN",
    versions:{english:{label:"English (Holy Shelf summary)",short:"EN",lang:"English",
      files:["data/chinese-fengshen.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted); no public-domain English translation exists and modern translations in copyright were not reproduced."}}},
  liaozhai:{title:"Liaozhai — Strange Tales (Selections)",tradition:"Chinese",glyph:"🦊",
    blurb:"Pu Songling's fox spirits, ghosts and Painted Skin — 16 complete tales in Herbert Giles's 1880 translation.",
    meta:"Giles 1880 · 16 tales · English",defaultBook:"LIAOZHAI",
    versions:{english:{label:"English (Giles 1880, selections)",short:"EN",lang:"English",
      files:["data/chinese-liaozhai.txt"],
      source:"Herbert A. Giles, Strange Stories from a Chinese Studio vol. I (1880), public domain, via Project Gutenberg #43627. Selections: 16 complete tales, not the whole Liaozhai; introductions/footnotes omitted."}}},
  liezi:{title:"Liezi — Taoist Teachings (Selections)",tradition:"Chinese",glyph:"🍃",
    blurb:"Cosmogony, dreams, Confucius, fate and causality — Lionel Giles's 1912 selection of the Liezi, all seven books entire.",
    meta:"Giles 1912 · English",defaultBook:"LIEZI",
    versions:{english:{label:"English (Giles 1912)",short:"EN",lang:"English",
      files:["data/chinese-liezi.txt"],
      source:"Lionel Giles, Taoist Teachings from the Book of Lieh Tzu (1912), public domain in the USA (translator d.1958, status may differ elsewhere). Giles omitted original Book VII (Yang Chu); within books he translated selections."}}},
  chinesephilosophers:{title:"Mozi, Xunzi & Han Feizi (Summary)",tradition:"Chinese",glyph:"⚖️",
    blurb:"Impartial care and anti-war Mohism, Xunzi on ritual, Han Feizi on law and statecraft — original summary with brief attributed quotes.",
    meta:"Holy Shelf summary · English",defaultBook:"MOZIHANFEI",
    versions:{english:{label:"English (Holy Shelf summary)",short:"EN",lang:"English",
      files:["data/chinese-philosophers.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted). Mei Yi-pao (1929) is US public domain but translator d.1997, so only two brief attributed sentences quoted; Liao and Watson translations in copyright, not reproduced."}}},
  documentsrites:{title:"Book of Documents & Book of Rites (Selections)",tradition:"Chinese",glyph:"📜",
    blurb:"Canon of Yao and Shun, the Great Plan, Grand Union, Record of Music, Great Learning — Legge's public-domain classics.",
    meta:"Legge · selections · English",defaultBook:"SHUJINGLIJI",
    versions:{english:{label:"English (Legge, selections)",short:"EN",lang:"English",
      files:["data/chinese-documents-rites.txt"],
      source:"James Legge, Shu King (Sacred Books of the East vol. 3, 1879) and Li Ki (SBE vols. 27-28, 1885), public domain. Selections only; Great Learning and Doctrine of the Mean overlap the Four Books."}}},
  folkgods:{title:"Chinese Folk Gods — Eight Immortals, Mazu & Guan Yu",tradition:"Chinese",glyph:"🏮",
    blurb:"Jade Emperor, Queen Mother of the West, Eight Immortals, Mazu, Guan Yu, Kitchen and City Gods — the living folk pantheon.",
    meta:"Holy Shelf summary · English",defaultBook:"FOLKGODS",
    versions:{english:{label:"English (Holy Shelf summary)",short:"EN",lang:"English",
      files:["data/chinese-folk-gods.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history and practice; honest summary, not a scripture or ceremonial manual."}}},
  chinesefestivals:{title:"Chinese Festivals & Ancestor Worship",tradition:"Chinese",glyph:"🧨",
    blurb:"Household altars, Qingming, Dragon Boat, Hungry Ghost, Mid-Autumn, Lantern Festival and temple fairs.",
    meta:"Holy Shelf summary · English",defaultBook:"CNFESTIVALS",
    versions:{english:{label:"English (Holy Shelf summary)",short:"EN",lang:"English",
      files:["data/chinese-festivals.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted) of public history and practice; honest summary, not a ceremonial manual."}}},
  falungong:{title:"Falun Gong — History (Summary)",tradition:"Chinese",glyph:"🪷",
    blurb:"Li Hongzhi, Zhen-Shan-Ren, the 1999 ban and persecution, controversies attributed, Epoch Times and Shen Yun — neutral history summary.",
    meta:"Holy Shelf summary · English",defaultBook:"FALUNGONG",
    versions:{english:{label:"English (Holy Shelf summary)",short:"EN",lang:"English",
      files:["data/chinese-falun-gong.txt"],
      source:"Original Holy Shelf summary (2026, AI-assisted), neutral and factual. Zhuan Falun and Falun Gong writings remain in copyright and are summarized, not reproduced."}}},
};
const COMING = [
  {glyph:"🍕",title:"The Pizza Bible",tradition:"Pizza",link:"#\/pizza",color:"#b91c1c",blurb:"Tony Gemignani's master class — nine styles, 75+ recipes. In copyright, so this one's a buy link, not a free text."},
  {glyph:"🌋",title:"Scientology — the basics",tradition:"Scientology",link:"#\/scientology",color:"#0369a1",blurb:"In copyright, so a plain summary + links instead of a free text."},
  {glyph:"🗼",title:"Jehovah's Witnesses — the basics",tradition:"Jehovah's Witnesses",link:"#\/jw",color:"#4a6da7",blurb:"Their translation is in copyright, so a plain summary + links instead of a free text."},
  {glyph:"🔥",title:"Pentecostalism — the basics",tradition:"Pentecostal",link:"#\/pentecostal",color:"#b91c1c",blurb:"No single holy book beyond the Bible, so a plain summary + links."},
  {glyph:"🕊",title:"Mennonites — the basics",tradition:"Mennonite",link:"#\/mennonite",color:"#44403c",blurb:"Anabaptist pacifists — no holy book beyond the Bible, so a plain summary + links."},
  {glyph:"💧",title:"Baptists — the basics",tradition:"Baptist",link:"#\/baptist",color:"#1e40af",blurb:"Believer's baptism and soul liberty — no holy book beyond the Bible, so a plain summary + links."},
  {glyph:"☦",title:"Eastern Orthodoxy — the basics",tradition:"Eastern Orthodox",link:"#\/orthodox",color:"#713f12",blurb:"The ancient Eastern church — summary + links (its great prayer book, the Philokalia, is still in copyright in English)."},
  {glyph:"⛩",title:"Shinto — the basics",tradition:"Shinto",link:"#\/shinto",color:"#b91c1c",blurb:"Japan's way of the kami — summary + links (Kojiki and Nihongi already on the shelf)."},
  {glyph:"🪑",title:"Shakers — the basics",tradition:"Shaker",link:"#\/shaker",color:"#57534e",blurb:"Celibate, dancing, furniture-perfecting utopians — summary + links."},
  {glyph:"☥",title:"Coptic Christianity — the basics",tradition:"Coptic Orthodox",link:"#\/coptic",color:"#713f12",blurb:"Egypt's ancient church, Mark to the desert fathers — summary + links."},
  {glyph:"🕯",title:"Quakers — the basics",tradition:"Quaker",link:"#\/quaker",color:"#44403c",blurb:"Inner Light, silent worship, plain speech — summary + links (Fox's Journal already on the shelf)."},
  {glyph:"⛰",title:"Samaritans — the basics",tradition:"Samaritan",link:"#\/samaritan",color:"#365314",blurb:"The other Israelites — 800 people, one mountain, one Torah. Summary + links."},
  {glyph:"🏜",title:"More scrolls",tradition:"Ancient",blurb:"MMT, 11Q Psalms, Genesis Apocryphon."}
];

const app = document.getElementById("app");
const cache = new Map(); // "work/version" -> parsed
const $ = (sel, el=document) => el.querySelector(sel);
const esc = s => s.replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

function toast(msg){
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(t._h); t._h = setTimeout(()=>t.classList.remove("show"), 2200);
}

/* ---------- data ---------- */
async function fetchTextFile(f){
  const res = await fetch(f);
  if (!res.ok) throw new Error("Could not load " + f + " (" + res.status + ")");
  const text = await res.text();
  if (!f.endsWith(".b64.txt")) return text;
  const bin = atob(text.replace(/\s+/g, ""));
  const bytes = Uint8Array.from(bin, c => c.charCodeAt(0));
  const ds = new DecompressionStream("gzip");
  const writer = ds.writable.getWriter();
  writer.write(bytes);
  writer.close();
  const reader = ds.readable.getReader();
  const decoder = new TextDecoder();
  let out = "";
  for (;;){
    const {done, value} = await reader.read();
    if (done) break;
    out += decoder.decode(value, {stream:true});
  }
  return out + decoder.decode();
}
function parseInto(parsed, text){
  for (const line of text.split("\n")){
    if (!line || line[0] === "#") continue;
    const sp1 = line.indexOf(" ");
    const sp2 = line.indexOf(" ", sp1 + 1);
    if (sp1 < 0 || sp2 < 0) continue;
    const code = line.slice(0, sp1);
    const ref = line.slice(sp1 + 1, sp2);
    const colon = ref.indexOf(":");
    const chapter = +ref.slice(0, colon), verse = +ref.slice(colon + 1);
    let book = parsed.books.get(code);
    if (!book){ book = {code, chapters:new Map()}; parsed.books.set(code, book);
      if (!parsed.order.includes(code)) parsed.order.push(code); }
    let ch = book.chapters.get(chapter);
    if (!ch){ ch = []; book.chapters.set(chapter, ch); }
    ch.push({v:verse, text:line.slice(sp2 + 1)});
  }
}
async function loadVersion(workId, versionId, onlyBook){
  const key = workId + "/" + versionId;
  const version = WORKS[workId].versions[versionId];
  let parsed = cache.get(key);
  if (!parsed){
    parsed = {books:new Map(), order: version.bookOrder ? [...version.bookOrder] : []};
    cache.set(key, parsed);
  }
  if (version.bookFiles){
    const codes = onlyBook ? [onlyBook] : version.bookOrder;
    for (const code of codes){
      if (parsed.books.has(code) || !version.bookFiles[code]) continue;
      parseInto(parsed, await fetchTextFile(version.bookFiles[code]));
    }
    return parsed;
  }
  if (parsed.books.size) return parsed;
  const parts = await Promise.all(version.files.map(fetchTextFile));
  parseInto(parsed, parts.join(""));
  if (workId === "tanakh") parsed.order = TANAKH_ORDER.filter(c => parsed.books.has(c));
  return parsed;
}

function bookName(workId, code){
  if (workId === "quran"){
    const n = +code.slice(1);
    const s = SURAH_NAMES[n - 1];
    return s ? `${n}. ${s[0]}` : code;
  }
  if (workId === "siddur")
    return {EREV_SHABBAT:"Erev Shabbat Mincha", SHABBAT_EVE:"Kabbalat Shabbat & Maariv", SHABBAT:"Shabbat Morning",
      SHABBAT_MINCHA:"Shabbat Mincha", MOTZAEI_SHABBAT:"Motzaei Shabbat & Havdalah",
      WEEKDAY:"Weekday", FESTIVALS:"Festivals", BLESSINGS:"Blessings"}[code] || code;
  if (workId === "talmud" || workId === "yerushalmi")
    return (workId === "yerushalmi" ? "Yerushalmi " : "Talmud ") + code.toLowerCase().replace(/_/g, " ")
      .replace(/\b\w/g, c => c.toUpperCase());
  return BOOK_NAMES[code] || code;
}
function bookSub(workId, code){
  if (workId === "quran"){
    const s = SURAH_NAMES[+code.slice(1) - 1];
    return s ? `${s[1]} · ${s[2]}` : "";
  }
  if (workId === "tanakh") return HEBREW_NAMES[code] || "";
  return "";
}
function refLabel(workId, code, chapter, verse){
  if (workId === "quran") return `${bookName(workId, code)}${verse ? ", ayah " + verse : ""}`;
  return `${bookName(workId, code)} ${chapter}${verse ? ":" + verse : ""}`;
}
function readHash(workId, versionId, code, chapter, verse){
  return `#/read/${workId}/${versionId}/${code}/${chapter}` + (verse ? `?v=${verse}` : "");
}
function flatChapters(parsed){
  const flat = [];
  for (const c of parsed.order){
    if (!parsed.books.has(c)) continue; // lazy shelves load one book at a time
    const nums = [...parsed.books.get(c).chapters.keys()].sort((a,b)=>a-b);
    for (const n of nums) flat.push([c, n]);
  }
  return flat;
}
function savePlace(workId, versionId, code, chapter){
  const work = WORKS[workId], version = work.versions[versionId];
  const label = `${work.title} · ${version.short} · ${refLabel(workId, code, chapter)}`;
  store.set("holy-shelf-last", {hash:readHash(workId, versionId, code, chapter), label});
  const recent = store.get("holy-shelf-recent", []).filter(r => r.workId !== workId);
  recent.unshift({workId, hash:readHash(workId, versionId, code, chapter), label});
  store.set("holy-shelf-recent", recent.slice(0, 6));
  return label;
}

/* ---------- bookmarks / prefs ---------- */
const store = {
  get(k, fallback){ try{ const v = localStorage.getItem(k); return v ? JSON.parse(v) : fallback; }catch(e){ return fallback; } },
  set(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }
};
/* ---------- i18n ---------- */
let LANG = new URLSearchParams(location.search).get("lang") || store.get("holy-shelf-lang", "en");
if (LANG !== "es") LANG = "en";
store.set("holy-shelf-lang", LANG);
function syncLangUrl(){
  const url = new URL(location.href);
  if (LANG === "es") url.searchParams.set("lang", "es"); else url.searchParams.delete("lang");
  history.replaceState(null, "", url);
}
const ES = {
  "Random":"Aleatorio","Bookmarks":"Marcadores","Search":"Buscar","Theme":"Tema",
  "Every tradition · Full text · Free":"Toda tradición · Texto completo · Gratis",
  "Complete sacred texts, free to read — neutral and unedited.":"Textos sagrados completos, gratis — neutral y sin editar.",
  "✦ Open a random passage":"✦ Abrir un pasaje al azar",
  "Search every shelf":"Buscar en todo el estante",
  "Continue reading":"Seguir leyendo","Recently opened":"Abiertos recientemente","Continue":"Continuar",
  "Filter the shelf — title, tradition, topic…":"Filtrar el estante — título, tradición, tema…",
  "On the shelf now":"Ya en el estante","Next shelves":"Próximos estantes",
  "No books match —":"Ningún libro coincide —","reset filters":"restablecer filtros",
  "All":"Todo","Traditions":"Tradiciones","Clear tradition filter":"Quitar el filtro de tradición","coming":"pronto","Start here":"Empieza aquí",
  "Search the shelf":"Buscar en el estante",
  "Searching every version downloads each text once, then it is instant.":
  "Buscar en cada versión descarga cada texto una vez, luego es instantáneo.",
  "Type a word or phrase to search the full texts.":"Escribe una palabra o frase para buscar en los textos completos.",
  "Version":"Versión","Compare":"Comparar","No compare":"Sin comparar",
  "Book":"Libro","Chapter":"Capítulo","Daf (page)":"Daf (página)",
  "Bookmark removed":"Marcador eliminado","Bookmarked":"Guardado",
  "Building your book…":"Creando tu libro…",
  "Exact words":"Palabras exactas","By meaning":"Por significado","Search":"Buscar",
  "English + Spanish":"Inglés + español","match":"coincidencia",
  "Loading the meaning index…":"Cargando el índice de significados…",
  "Loading the language model…":"Cargando el modelo de lenguaje…",
  "first time only":"solo la primera vez",
  "Searching by meaning…":"Buscando por significado…",
  "Meaning search could not load.":"No se pudo cargar la búsqueda por significado.",
  "Try keyword search instead":"Prueba la búsqueda por palabras",
  "Listen":"Escuchar","Pause":"Pausar","Resume":"Seguir","Stop":"Detener","Speed":"Velocidad","Voice":"Voz",
  "Previous":"Anterior","Next":"Siguiente","Previous chapter":"Capítulo anterior","Next chapter":"Capítulo siguiente",
  "Keep scrolling — the next chapter loads below.":"Sigue bajando: el siguiente capítulo se carga abajo.",
  "Loading next chapter…":"Cargando el siguiente capítulo…","End of this text.":"Fin de este texto.",
  "Read aloud is not available in this browser.":"La lectura en voz alta no está disponible en este navegador.",
  "No voice for this language on this device — using the default voice.":"No hay voz para este idioma en este aparato; se usa la voz predeterminada.",
  "No close passages found. Try describing the idea in other words.":
  "No se encontraron pasajes cercanos. Describe la idea con otras palabras.",
  "passages closest in meaning to":"pasajes más cercanos en significado a",
  "Describe an idea to find passages about it.":"Describe una idea para encontrar pasajes sobre ella.",
  "Tap Search to load the model and run this question.":
  "Toca Buscar para cargar el modelo y correr esta pregunta.",
  "Try: forgiving someone who hurt you · grief and loss · the beginning of the world":
  "Prueba: perdonar a quien te hirió · duelo y pérdida · el principio del mundo",
  "Search by idea, not exact words — describe a theme and get the closest passages across the shelf, in English and Spanish. It runs in your browser; your question is not sent anywhere. First search downloads a small language model (~23 MB) plus the passage index (~13 MB), then both are cached. The model is English-trained, so English questions work best; Spanish texts are included. Talmud is not included, same as keyword search-all.":
  "Busca por idea, no por palabras exactas: describe un tema y recibe los pasajes más cercanos de todo el estante, en inglés y español. Corre en tu navegador; tu pregunta no se envía a ningún lado. La primera búsqueda descarga un modelo de lenguaje pequeño (~23 MB) más el índice de pasajes (~13 MB), y luego quedan guardados. El modelo fue entrenado en inglés, así que las preguntas en inglés funcionan mejor; los textos en español están incluidos. El Talmud no está incluido, igual que en la búsqueda por palabras."
};
const ES_WORKS = {
  dante:["Dante — La Divina Comedia","Infierno, Purgatorio y Paraíso completos en la traducción inglesa de Longfellow: 100 cantos y 14,233 versos. En inglés; español próximamente."],
  cityofgod:["San Agustín — La ciudad de Dios","Los 22 libros completos en la traducción inglesa de Dods: la caída de Roma y las dos ciudades. En inglés; español próximamente."],
  latinhymns:["Himnos latinos","Dies Irae, Stabat Mater, Pange Lingua, Te Deum y más, en latín con traducción inglesa estrofa por estrofa."],
  hildegard:["Hildegarda de Bingen — Scivias (resumen)","Las 26 visiones del Scivias resumidas en palabras propias, en inglés. Es un resumen, no una traducción. Español próximamente."],
  anselm:["Anselmo — Proslogion","Completo en la traducción inglesa de Deane, con el argumento ontológico del capítulo II. En inglés; español próximamente."],
  abelard:["Abelardo — Historia de mis calamidades (selección)","Eloísa, el matrimonio secreto y los monasterios, en la traducción inglesa de Bellows. En inglés; español próximamente."],
  bernard:["Bernardo de Claraval — Del amor a Dios","Completo en traducción inglesa de 1909: por qué amar a Dios y cuánto, sin medida. En inglés; español próximamente."],
  gregory:["Gregorio Magno — Diálogos, libro II (selección)","La vida de san Benito: el vaso envenenado, Mauro sobre las aguas y Escolástica. En inglés; español próximamente."],
  carmina:["Carmina Burana (selección)","O Fortuna y los escolares errantes: 18 canciones en las versiones inglesas de Symonds (1884), con íncipits latinos."],
  guadalupe:["Nuestra Señora de Guadalupe y Juan Diego","Tepeyac, la tilma y el relato del Nican Mopohua, la basílica y la fiesta del 12 de diciembre, en inglés. Español próximamente."],
  posadas:["Las Posadas","Nueve noches buscando posada, la letanía, la piñata y las pastorelas, en inglés. Español próximamente."],
  semanasanta:["Semana Santa en América Latina","Procesiones, alfombras de Antigua, altares y la Pasión de Iztapalapa, en inglés. Español próximamente."],
  diademuertos:["Día de Muertos","Ofrendas, cempasúchil, pan de muerto, calaveras y vigilias en el cementerio, en inglés. Español próximamente."],
  santamuerte:["Santa Muerte: historia","Devoción popular, la posición de la Iglesia y el debate mediático, en inglés. Español próximamente."],
  lascasas:["Bartolomé de las Casas — Brevísima relación (selección)","Selecciones de 1552 en traducción inglesa antigua con resumen, en inglés. Español próximamente."],
  romero:["Óscar Romero y la teología de la liberación","El arzobispo mártir de 1980 y la opción preferencial por los pobres, en inglés. Español próximamente."],
  sorjuana:["Sor Juana Inés de la Cruz — Poemas","Hombres necios completo y cinco sonetos en español original, con introducción en inglés."],
  didache:["La Didaché","La Enseñanza de los Doce Apóstoles: el manual cristiano más antiguo, con los Dos Caminos, el bautismo, el ayuno y la Eucaristía. En inglés; español próximamente."],
  clement1:["Primera Carta de Clemente","Roma escribe a Corinto hacia el año 96: la carta cristiana más antigua fuera del Nuevo Testamento, en defensa de la unidad. En inglés; español próximamente."],
  ignatiusletters:["Cartas de Ignacio de Antioquía","Siete cartas escritas bajo custodia camino al martirio en Roma, hacia 107–117: obispos, unidad y Eucaristía. En inglés; español próximamente."],
  polycarp:["Policarpo y su martirio","La carta del obispo de Esmirna a los filipenses y el relato de su muerte en la hoguera a los ochenta y seis años. En inglés; español próximamente."],
  shepherdhermas:["El Pastor de Hermas","Visiones, mandamientos y parábolas sobre el arrepentimiento, dictados por un ángel vestido de pastor en la Roma del siglo II; leído como Escritura en algunas iglesias antiguas. En inglés; español próximamente."],
  barnabas:["Epístola de Bernabé","Una relectura alegórica del Antiguo Testamento que cierra con los Dos Caminos; escrita en nombre de Bernabé, pero no por el compañero de Pablo. En inglés; español próximamente."],
  diognetus:["Epístola a Diogneto","El cristianismo explicado a un pagano curioso: «lo que el alma es en el cuerpo, eso son los cristianos en el mundo». Anónima, siglo II. En inglés; español próximamente."],
  gospelpeter:["Evangelio de Pedro","La Pasión y la Resurrección en voz de Pedro, en un fragmento hallado en Akhmim: la cruz que habla y el Cristo que sobrepasa los cielos. En inglés; español próximamente."],
  nicodemus:["Evangelio de Nicodemo","Las Actas de Pilato y el Descenso de Cristo a los infiernos, en las seis formas griegas y latinas de la edición antigua. En inglés; español próximamente."],
  thecla:["Hechos de Pablo y Tecla","Tecla escucha a Pablo, rechaza el matrimonio, sobrevive al fuego y a las fieras y se bautiza a sí misma. En inglés; español próximamente."],
  odessolomon:["Odas de Salomón","Cuarenta y dos himnos cristianos primitivos en nombre de Salomón, perdidos hasta 1909; la Oda 2 se perdió. En inglés; español próximamente."],
  justinmartyr:["Justino Mártir — Apologías y Diálogo con Trifón","Las obras completas de Justino Mártir (siglo II): la Primera y la Segunda Apología y el Diálogo con Trifón. En inglés; español próximamente."],
  romanwitnesses:["Testigos romanos — Tácito, Plinio y Suetonio","Lo que los autores romanos dijeron de los primeros cristianos: Tácito, Plinio el Joven y Suetonio. En inglés; español próximamente."],
  summa:["Suma teológica — Tomás de Aquino","La catedral inconclusa de la teología de Tomás de Aquino, pregunta por pregunta: objeciones, «respondo que» y réplicas. Completa: la Prima Pars (QQ. 1–119, con las cinco vías en la Q. 2), la Prima Secundae (I-II, QQ. 1–114), la Secunda Secundae (II-II, QQ. 1–189), la Tertia Pars (III, QQ. 1–90) —la Encarnación, la vida, Pasión y Resurrección de Cristo y los sacramentos hasta la Penitencia, donde se detuvo la pluma de Tomás en 1274— y el Suplemento (QQ. 1–99 y apéndices), compilado después de su muerte desde su comentario a las Sentencias: Penitencia, Extremaunción, Orden, Matrimonio y las postrimerías. En inglés; español próximamente."],
  goldenlegend:["La Leyenda dorada — Navidad y San Nicolás (selección)","El bestseller medieval de vidas de santos de Jacobo de la Vorágine, en el inglés de Caxton: Adviento, la Natividad, la Epifanía y la vida de San Nicolás. En inglés; español próximamente."],
  stnicholas:["Vida de San Nicolás — Butler","El obispo de Mira del siglo IV cuyo dar en secreto se convirtió en Santa Claus. En inglés; español próximamente."],
  protojames:["Protoevangelio de Santiago","El evangelio del siglo II detrás de media historia de Navidad: Joaquín y Ana, la cueva, el buey y la mula. En inglés; español próximamente."],
  infancythomas:["Evangelio de la infancia de Tomás","Jesús niño en Nazaret: gorriones de barro que vuelan y maestros superados. En inglés; español próximamente."],
  ephrem:["Himnos de la Natividad — Efrén el Sirio","Efrén de Edesa canta la Navidad en siríaco, siglo IV: diecinueve himnos. En inglés; español próximamente."],
  visitstnicholas:["Una visita de San Nicolás — Moore","El poema de 1823 que inventó al Santa moderno: el trineo y los ocho renos. En inglés; español próximamente."],
  christmascarol:["Cuento de Navidad — Dickens","Scrooge, los tres Espíritus y Tiny Tim: el cuento de fantasmas de 1843 que rehízo la Navidad. En inglés; español próximamente."],
  florentine:["Códice Florentino (selección)","Los ancianos nahuas de Sahagún sobre los dioses, las fiestas, el viaje de los muertos al Mictlan, el Tlalocan y la casa del Sol, y los ocho presagios. En inglés; español próximamente."],
  suns:["Leyenda de los Soles","El relato náhuatl de 1558 de los cuatro mundos destruidos, Quetzalcóatl trayendo los huesos preciosos del Mictlan y el nacimiento de nuestro Quinto Sol. En inglés; español próximamente."],
  annals:["Anales de Cuauhtitlan (selección)","Crónica nahua: los chichimecas e Itzpapálotl, Ce Ácatl Topiltzin Quetzalcóatl engañado por el espejo y el pulque, la caída de Tollan y el ascenso de los mexicas hasta 1519. En inglés; español próximamente."],
  chilam:["Libros de Chilam Balam","Los libros de los sacerdotes-profetas mayas yucatecos: profecías y crónicas de katunes, la creación del mundo y la llegada de los españoles. En inglés; español próximamente."],
  rabinal:["Rabinal Achí","El drama-danza k'iche' de Rabinal: el cautivo Queche-Achi se despide de sus valles antes del sacrificio. En inglés; español próximamente."],
  cantares:["Cantares mexicanos — Cantos de flor y muerte","Veintisiete cantos nahuas en la traducción de Daniel Brinton (1887): la flor y el canto como lo único que nos sobrevive. En inglés; español próximamente."],
  huehue:["Huehuetlahtolli — La palabra antigua","«La palabra antigua»: las pláticas solemnes con que los ancianos nahuas criaban a sus hijos y aconsejaban a sus gobernantes, recogidas por fray Andrés de Olmos."],
  boethius:["Boecio — La consolación de la Filosofía","Un filósofo cristiano en prisión recibe la visita de la Filosofía: la rueda de la Fortuna, el destino y el libre albedrío. En inglés; español próximamente."],
  litanyra:["Letanía de Ra","Setenta y cinco nombres para un solo dios: Ra en todas sus formas al atardecer. En inglés; español próximamente."],
  breathing:["Libro de las respiraciones","El sucesor tardío y breve del Libro de los Muertos, para que el alma de Kerasher respire en el Tuat. En inglés; español próximamente."],
  ptahhotep:["Instrucción de Ptahhotep","El libro completo más antiguo del mundo: cuarenta y tres máximas de un visir de hacia 2400 a. C. En inglés; español próximamente."],
  amenemope:["Instrucción de Amenemope","Treinta capítulos de consejo, el libro de sabiduría egipcio más cercano a Proverbios. En inglés; español próximamente."],
  aten:["Gran himno a Atón","El himno de Akenatón al disco solar, el dios único. En inglés; español próximamente."],
  shabaka:["Piedra de Shabaka — Teología menfita","La creación por el pensamiento y la palabra de Ptah. En inglés; español próximamente."],
  sinuhe:["Historia de Sinuhé","Exilio y regreso: el relato clásico del Reino Medio. En inglés; español próximamente."],
  peasant:["Quejas del campesino elocuente","Nueve discursos deslumbrantes en busca de justicia. En inglés; español próximamente."],
  westcar:["El rey Keops y los magos (Papiro Westcar)","Maravillas de magos antiguos ante Keops. En inglés; español próximamente."],
  osirishymn:["Gran himno a Osiris","Alabanza de Osiris y la búsqueda de Isis. En inglés; español próximamente."],
  amunhymns:["Himnos a Amón","Amón-Re de Karnak y los himnos de Leiden al dios oculto. En inglés; español próximamente."],
  nilehymn:["Himno al Nilo","Alabanza de la inundación que alimenta a Egipto. En inglés; español próximamente."],
  cicero:["Cicerón — Sobre la naturaleza de los dioses y Sobre la adivinación","Romanos debatiendo qué son los dioses y si los presagios significan algo. En inglés; español próximamente."],
  aeneid:["Virgilio — La Eneida","Eneas huye de Troya, desciende al inframundo y funda el destino de Roma, en verso de Dryden. En inglés; español próximamente."],
  goldenass:["Apuleyo — El asno de oro","Lucio convertido en burro, Cupido y Psique, y la iniciación en los misterios de Isis. En inglés; español próximamente."],
  ovid:["Ovidio — Las metamorfosis","Todas las transformaciones del mito griego y romano, quince libros completos. En inglés; español próximamente."],
  plato:["Platón — Diálogos","Apología, Critón, Fedón, Banquete, República y Timeo, completos en la traducción de Jowett. En inglés; español próximamente."],
  aristotle:["Aristóteles — Ética y Metafísica","La Ética a Nicómaco y la Metafísica, completas. En inglés; español próximamente."],
  hesiod:["Hesíodo — Teogonía y Trabajos y días","El nacimiento de los dioses y el almanaque del campesino. En inglés; español próximamente."],
  homerichymns:["Himnos homéricos","Treinta y tres himnos a los dioses. En inglés; español próximamente."],
  orphichymns:["Himnos órficos","Ochenta y seis himnos de los misterios órficos. En inglés; español próximamente."],
  plotinus:["Plotino — Las Enéadas","Los cincuenta y cuatro tratados del neoplatonismo, completos. En inglés; español próximamente."],
  iamblichus:["Jámblico — Sobre los misterios","La teúrgia responde a Porfirio. En inglés; español próximamente."],
  plato2:["Platón — Leyes y diálogos II","Las Leyes, el Fedro, el Gorgias y el Parménides, completos en la traducción de Jowett. En inglés; español próximamente."],
  aristotle2:["Aristóteles — Política y Poética","La Política completa, en ocho libros, y la Poética, en veintiséis capítulos. En inglés; español próximamente."],
  proclus:["Proclo — Elementos de teología y Sobre la providencia y el destino","211 proposiciones desde el Uno, y qué está en nuestro poder. En inglés; español próximamente."],
  discourses:["Epicteto — Disertaciones","Las 95 lecciones completas detrás del Enquiridión. En inglés; español próximamente."],
  presocratics:["Los presocráticos","De Tales a Demócrito: fragmentos y testimonios, honestamente etiquetados, en inglés. Español próximamente."],
  eleusinian:["Misterios eleusinos: historia pública","Deméter y Perséfone en Eleusis, y el secreto que nadie contó, en inglés. Español próximamente."],
  dionysian:["Misterios dionisíacos: historia pública","Vino, teatro, ménades y tablillas de oro, en inglés. Español próximamente."],
  yetzirah:["Séfer Yetzirá","El Libro de la Formación, raíz de la Cábala, en inglés y hebreo. Español próximamente."],
  bahir:["Séfer ha-Bahir","El Libro del Brillo, en inglés y hebreo. Español próximamente."],
  zohar:["El Zohar","El libro central de la Cábala, en inglés (Soncino). Español próximamente."],
  twelvepatriarchs:["Testamento de los Doce Patriarcas","Los doce hijos de Jacob en su lecho de muerte confiesan y bendicen. En inglés; español próximamente."],
  enoch2:["2 Enoc — Enoc eslavo","Enoc recorre los siete cielos. En inglés; español próximamente."],
  psalmssol:["Salmos de Salomón","Dieciocho salmos de la Jerusalén ocupada por Roma. En inglés; español próximamente."],
  sibylline:["Oráculos sibilinos — Libros III–V","Profecía judía en voz de la Sibila pagana. En inglés; español próximamente."],
  apocabraham:["Apocalipsis de Abraham","Abraham rompe los ídolos de su padre y asciende con el ángel Iaoel. En inglés; español próximamente."],
  baruch3:["3 Baruc","Baruc recorre cinco cielos tras la caída de Jerusalén. En inglés; español próximamente."],
  josephaseneth:["José y Asenet","La historia de amor y conversión de Asenet. En inglés; español próximamente."],
  aristeas:["Carta de Aristeas","Cómo la Torá se tradujo al griego: la leyenda de la Septuaginta. En inglés; español próximamente."],
  testjob:["Testamento de Job","Job cuenta su historia en su lecho de muerte. En inglés; español próximamente."],
  testabraham:["Testamento de Abraham","Abraham se niega a morir y negocia con la Muerte. En inglés; español próximamente."],
  saadia:["Saadia Gaón — Libro de las creencias y opiniones","La primera filosofía judía sistemática, raíz de la edad de oro sefardí. Selección: introducción completa y aperturas de los tratados I–III. En inglés; español próximamente."],
  bahya:["Bahya ibn Paquda — Los deberes del corazón","Los deberes de los miembros son solo mitad de la Torá: Bahya mapea los deberes del corazón en diez puertas, de la unidad de Dios al amor puro. Casi completo, en inglés; español próximamente."],
  gabirol:["Ibn Gabirol — La fuente de la vida","Toda existencia fluye de la materia y la forma universales, dos raíces bajo todo. Selección: tratado I completo y cierre del V. En inglés; español próximamente."],
  halevi:["Judah Halevi — El Cuzarí","El rey de los jázaros interroga a un filósofo, un cristiano y un musulmán; el sabio judío lo gana con un Dios conocido por la historia: el Éxodo. Completo, en inglés; español próximamente."],
  maimonides:["Maimónides — Guía de perplejos","Moisés ben Maimón de Córdoba entre la Torá y Aristóteles: qué significa «la mano de Dios», las veintiséis proposiciones y las razones de los mandamientos. Completo, en inglés; español próximamente."],
  cordovero:["Cordovero — Pardes Rimonim","Moisés Cordovero de Safed ordena la Cábala en un sistema: «Diez y no nueve», la emanación y si el Ein Sof es la primera sefirá. Selección, en inglés; español próximamente."],
  vital:["Hayim Vital — Etz Chaim","La enseñanza de Isaac Luria: antes de la creación Dios se contrajo — tzimtzum — dejando un vacío, un rayo de luz y a Adam Kadmon. Selección, en inglés; español próximamente."],
  caro:["José Caro — Shulján Aruj (selección)","La Mesa Servida de 1565, todavía la columna de la ley judía: 57 simanim de las cuatro secciones. En inglés; español próximamente."],
  meamloez:["Me'am Lo'ez — comentario en ladino (selección)","Constantinopla, 1730: Jacob Culi escribe el comentario que las familias sefardíes leían de verdad, en ladino. Introducción y apertura de Bereshit, en el ladino original."],
  ferrara:["Biblia de Ferrara — Biblia en ladino (selección)","Ferrara, 1553: judíos sefardíes exiliados imprimen la Biblia en ladino, «palabra por palabra de la verdad hebrayca». Génesis 1–3, Levítico 19, los Diez Mandamientos y el Shemá, en judeoespañol original."],
  solomontest:["Testamento de Salomón","Salomón interroga a los demonios uno por uno con el anillo del arcángel Miguel y los pone a construir el Templo. En inglés; español próximamente."],
  bible:["La Biblia","Antiguo y Nuevo Testamento, completo — ahora también en español con la Reina-Valera 1909."],
  tanakh:["Torá y Tanaj","La Biblia hebrea en orden judío: Torá, Profetas y Escritos, en hebreo e inglés."],
  quran:["El Corán","Las 114 suras completas, en árabe e inglés."],
  buddhist:["Estante budista","El Dhammapada y el Sutra del Diamante."],
  rastafari:["Estante rastafari","El Kebra Nagast y el Holy Piby."],
  hindu:["Estante hindú","El Bhagavad Gita y los Upanishads."],
  taoist:["Estante taoísta","El Tao Te Ching y Chuang Tzu."],
  mishnah:["La Mishná","La ley oral puesta por escrito, 63 tratados."],
  talmud:["El Talmud","El Talmud de Babilonia completo, 37 tratados."],
  yerushalmi:["Talmud de Jerusalén","El Talmud de la tierra de Israel, 39 tratados."],
  lds:["Libro de Mormón","El registro completo de los Santos de los Últimos Días."],
  bahai:["Estante bahá'í","El Kitáb-i-Aqdas y Las Palabras Ocultas."],
  sikh:["Estante sij","Las oraciones diarias: Japji, Rahiras y Sohila."],
  confucian:["Las Analectas","Los dichos de Confucio y sus discípulos."],
  enoch:["Libro de Enoc","1 Enoc completo — los Vigilantes y el juicio venidero."],
  norse:["Edda poética","Los poemas nórdicos de dioses y héroes, hasta el Ragnarök."],
  egyptian:["Libro de los Muertos egipcio","Los hechizos para salir de día y el juicio de Osiris."],
  mesopotamian:["Epopeya de Gilgamesh","La epopeya más antigua de la Tierra."],
  hermetic:["El Kybalión","Principios herméticos de 1908 — como es arriba, es abajo."],
  christianscience:["Ciencia y Salud","La llave de las Escrituras de Mary Baker Eddy."],
  urantia:["El Libro de Urantia","2.000 páginas de saber cósmico de 1955."],
  theosophy:["La Doctrina Secreta","La síntesis de Blavatsky — Cosmogénesis en español, Anthropogenesis en inglés."],
  stoic:["Meditaciones","Marco Aurelio escribiéndose a sí mismo."],
  zoroastrian:["El Avesta","El Vendidad completo — la ley de Ahura Mazda contra los demonios."],
  iching:["I Ching","El Libro de los Cambios — los 64 hexagramas."],
  maya:["Popol Vuh","La epopeya maya de la creación — los Gemelos Héroes y Xibalbá."],
  shinto:["Kojiki","La crónica más antigua de Japón — Amaterasu, la diosa del sol."],
  jain:["Sutras jainistas","Los sermones de Mahavira — la no violencia total."],
  rigveda:["Rigveda","Los himnos más antiguos de la India."],
  mahabharata:["Mahabharata","La epopeya más larga jamás escrita — los 18 libros."],
  ramayana:["Ramayana","El exilio de Rama y la guerra por Lanka."],
  proseedda:["Edda en prosa","El manual de Snorri sobre el mito nórdico."],
  jubilees:["Libro de los Jubileos","Génesis contado por un ángel."],
  gnostic:["Pistis Sophia","El gran evangelio gnóstico."],
  naghammadi:["Biblioteca de Nag Hammadi","Los evangelios gnósticos enterrados en Egipto: Tomás, Felipe, la Verdad, el Libro secreto de Juan. En inglés; español próximamente."],
  atharvaveda:["Atharvaveda","El cuarto Veda — hechizos y himnos de sanación."],
  yasna:["Yasna y Gathas","La liturgia principal y los himnos de Zaratustra."],
  yajurveda:["Yajurveda","Las fórmulas sacrificiales."],
  samaveda:["Samaveda","El Veda de los cantos sagrados."],
  legends:["Leyendas budistas","Las historias detrás de cada verso del Dhammapada."],
  lotus:["Sutra del Loto","El loto blanco de la ley verdadera."],
  suttanipata:["Sutta Nipata","La poesía budista más antigua."],
  suttas:["Suttas budistas","El primer sermón y los últimos días del Buda."],
  jataka:["Cuentos Jataka","Historias de las vidas pasadas del Buda."],
  milinda:["Preguntas del rey Milinda","Un rey griego interroga al monje Nagasena."],
  mahayana:["Textos mahayana","La vida del Buda y los sutras de la Tierra Pura."],
  vinaya:["Textos Vinaya","La regla monástica budista."],
  lutheran:["Catecismo Menor de Lutero","Los Diez Mandamientos, el Credo y el Padre Nuestro en palabras sencillas."],
  amish:["Espejo de los Mártires","El gran libro anabaptista de los mártires."],
  upanishads:["Los Upanishads","Las enseñanzas completas sobre el Ser."],
  ausbund:["El Ausbund","El himnario amish de 1564, en alemán."],
  ginza:["Ginza Rabba","El Gran Tesoro de los mandeos."],
  catholic:["Biblia Douay-Rheims","La Biblia católica completa, 73 libros."],
  orthodox:["Paraíso de los Santos Padres","Los Padres del Desierto de Egipto."],
  quaker:["Diario de George Fox","El fundador de los cuáqueros cuenta su vida."],
  baptist:["El Progreso del Peregrino","La alegoría de John Bunyan."],
  presbyterian:["Confesión de Westminster","Los estándares presbiterianos de 1646."],
  anglican:["Libro de Oración Común","La liturgia anglicana de 1662."],
  methodist:["Sermones de Wesley","Los 44 sermones estándar de John Wesley."],
  epicurean:["De la naturaleza de las cosas","El poema epicúreo de Lucrecio."],
  stoic:["Los estoicos","Epicteto y Séneca."],
  confucian:["Los Cuatro Libros confucianos","Analectas, Gran Aprendizaje, Doctrina del Medio y Mencio."],
  odes:["Libro de las Odas","305 canciones antiguas de China."],
  adventist:["El camino a Cristo","El libro más querido de Elena G. de White."],
  doctrinecovenants:["Doctrina y Convenios","Las revelaciones de José Smith."],
  deist:["La edad de la razón","El libro de Thomas Paine."],
  hermetica:["Corpus Hermeticum","Los 17 tratados griegos de Hermes Trismegisto y el Asclepio, en inglés (Mead). Español próximamente."],
  chaldean:["Oráculos caldeos","Fragmentos de un poema griego perdido de fuego y teúrgia, en inglés (Westcott). Español próximamente."],
  bookoflaw:["El Libro de la Ley","El Liber AL vel Legis de Crowley (1904), En inglés y español."],
  levi:["Magia trascendental","La obra de Eliphas Levi que reinventó el ocultismo occidental, En inglés y español."],
  malleus:["Malleus Maleficarum","El manual del cazador de brujas de 1487, documento histórico, En inglés y español."],
  dee:["Relación verdadera y fiel de Dee","Las conferencias de John Dee con espíritus (1583-1607), En inglés y español."],
  picatrix:["Picatrix","El gran compendio árabe de magia astral del siglo X, En inglés y español."],
  emerald:["La Tabla Esmeralda","Como es arriba, es abajo: el texto fundacional de la alquimia, en inglés (Newton) y latín. Español próximamente."],
  soyga:["Libro de Soyga (historia y tablas)","El grimorio perdido de John Dee: treinta y seis tablas de letras de 36x36, sin resolver durante 400 años hasta la solución de Jim Reeds en 1998. En inglés y español."],
  honorius:["Libro Jurado de Honorio (historia)","El Liber juratus Honorii medieval, cuyo Sello de Dios pasó por John Dee a toda la magia ceremonial posterior. En inglés y español."],
  petitalbert:["Petit Albert — Pequeño Alberto (historia)","El grimorio de los vendedores ambulantes de la Francia del siglo XVIII, falsamente atribuido a Alberto Magno. En inglés y español."],
  shams:["Shams al-Ma'arif — Sol del Conocimiento (historia y teoría)","La ciencia de las letras de Ahmad al-Buni: valores de las letras árabes, los noventa y nueve Nombres Hermosos y los cuadrados mágicos. En inglés y español."],
  bundahishn:["Bundahishn","La historia zoroastriana de la creación."],
  swedenborg:["El cielo y el infierno","La gira de Swedenborg por el más allá."],
  baltimore:["Catecismo de Baltimore","El catecismo católico de preguntas y respuestas."],
  jesuit:["Ejercicios espirituales","El retiro de 30 días de Ignacio de Loyola."],
  constitutions:["Constituciones de la Compañía de Jesús","El reglamento de Ignacio para los jesuitas."],
  imitation:["La imitación de Cristo","El manual de la vida interior de Tomás de Kempis."],
  confessions:["Confesiones de San Agustín","La autobiografía espiritual de Agustín — los 13 libros, en inglés y español."],
  benedict:["Regla de San Benito","La regla de Benito para los monjes: oración, trabajo y humildad."],
  interiorcastle:["El Castillo Interior — Teresa de Ávila","Las siete Moradas del alma, en español original e inglés."],
  darknight:["Noche oscura del alma — San Juan de la Cruz","El poema y su comentario, en español original e inglés."],
  cloud:["La nube del no saber","Un monje inglés anónimo del siglo XIV enseña la contemplación. En inglés; español próximamente."],
  julian:["Revelaciones del amor divino — Juliana de Norwich","«Todo estará bien, y todo estará bien, y toda clase de cosas estarán bien.» En inglés; español próximamente."],
  catherine:["El Diálogo — Catalina de Siena","Catalina en diálogo con Dios Padre, edición abreviada de Thorold en inglés. Español próximamente."],
  eckhart:["Maestro Eckhart — Sermones y tratados","Selecciones de Evans (1924) en inglés. Español próximamente."],
  dionysius:["Pseudo-Dionisio — Teología mística, Jerarquía celeste, Nombres divinos","Los nueve coros de ángeles y Dios más allá de todo nombre, en inglés (Parker). Español próximamente."],
  clavijero:["Historia antigua de México","Clavijero, el jesuita mexicano desterrado, defiende la civilización azteca desde Bolonia."],
  dss:["Rollos del Mar Muerto","Nuestra propia traducción del hebreo — la Regla de la Comunidad."],
  pyramid:["Textos de las Pirámides","Los textos religiosos más antiguos de la Tierra, en inglés (Mercer). Español próximamente."],
  coffin:["Textos de los Sarcófagos — selecciones","Hechizos del Reino Medio, selecciones de Breasted en inglés. Español próximamente."],
  gates:["El Libro de las Puertas","El viaje nocturno del dios sol por doce puertas, en inglés (Budge). Español próximamente."],
  amduat:["El Amduat","Las doce horas del inframundo, en inglés (Budge). Español próximamente."],
  enuma:["Enuma Elish","La epopeya babilónica de la creación, Marduk contra Tiamat, en inglés (King). Español próximamente."],
  atrahasis:["Atrahasis — fragmentos","El relato del diluvio más antiguo que el de Noé, fragmentos en inglés. Español próximamente."],
  baal:["El Ciclo de Baal","Baal contra el Mar y contra la Muerte, selecciones en inglés. Español próximamente."],
  inannadescent:["El descenso de Inanna","Inanna desciende al inframundo, texto sumerio completo en inglés. Español próximamente."],
  inannahymns:["Himnos a Inanna","Diez himnos sumerios, incluida Enheduana, en inglés. Español próximamente."],
  voice:["La Voz del Silencio","Fragmentos escogidos del Libro de los Preceptos Dorados, traducidos por H. P. Blavatsky en 1889 como guía para discípulos en el camino interior. En inglés y español."],
  isis:["Isis sin velo (Selecciones)","La primera gran obra de H. P. Blavatsky (1877) sobre los misterios de la ciencia y la teología antiguas y modernas. Selección de 14 de sus 27 capítulos, cada uno completo. En inglés y español."],
  higherworlds:["El conocimiento de los mundos superiores","El camino de entrenamiento interior de Rudolf Steiner. En inglés y español."],
  steinertheosophy:["Teosofía (Steiner)","La introducción de Steiner al conocimiento suprasensible del mundo. En inglés y español."],
  secretteachings:["Las enseñanzas secretas de todas las épocas (selecciones)","La enciclopedia de Manly P. Hall (1928) sobre simbolismo masónico, hermético, cabalístico y rosacruz. En inglés y español."],
  kabbalahunveiled:["La Cábala desvelada","La traducción de Mathers (1887), fundador de la Golden Dawn, de tres libros del Zohar: el Libro del Misterio Oculto y las Asambleas Santa Mayor y Menor. En inglés y español."],
  attar:["La conferencia de los pájaros","Las aves de Attar buscan a su rey, el Simurgh, cruzando los valles del camino sufí. En inglés y español."],
  masnavi:["El Masnavi","El gran poema de Rumi, historias dentro de historias, en la versión abreviada de Whinfield. En inglés y español."],
  tarjuman:["El Tarjumán al-Ashwáq (Intérprete de los deseos)","Las 61 odas místicas de Ibn Arabi con su propio comentario. En inglés y español."],
  shivasutras:["Sutras de Shiva","Los aforismos fundacionales del shivaísmo de Cachemira, revelados a Vasugupta: la conciencia es el Ser. En inglés y español."],
  bhairava:["Vijnana Bhairava Tantra","La Diosa pregunta qué es Bhairava en verdad, y él responde con 112 dharanas: el aliento, el vacío, el sonido, el deseo. En inglés y español."],
  irenaeus:["Ireneo — Contra las herejías","El obispo de Lyon cataloga y refuta los sistemas gnósticos del siglo II: Valentín, Basílides, Marción. Libros I–V completos. En inglés; español próximamente."],
  hippolytus:["Hipólito — Refutación de todas las herejías","Treinta y tres herejías rastreadas hasta la filosofía griega y los misterios: naasenos, peratas, setianos, Basílides, Valentín. Libros I y IV–X; II–III se perdieron. En inglés; español próximamente."],
  manichaean:["Textos maniqueos","Maní, Fausto y la confesión de los Oyentes: el relato del Fihrist sobre la vida y enseñanza de Maní, la confesión de Turfan y cada palabra del obispo maniqueo Fausto conservada en la refutación de Agustín. En inglés; español próximamente."],
  bookofjohn:["Libro mandeo de Juan (selecciones)","Juan el Bautista como lo recuerdan los mandeos: el Buen Pastor, Miriai y los discursos del Jordán. 22 de 76 tratados. En inglés; español próximamente."],
  qolasta:["Qolasta — Liturgia mandea (selecciones)","Oraciones del bautismo y de la misa de difuntos del libro de oraciones mandeo. 18 de 103 oraciones. En inglés; español próximamente."],
  cathar:["Escrituras cátaras","La Cena secreta, donde Jesús cuenta a Juan cómo Satanás hizo este mundo, y el Libro de los dos principios, el argumento cátaro de que un Dios bueno no pudo crear el mal. En inglés; español próximamente."],
  valentinian:["Valentín, Basílides y sus escuelas","Lo que sobrevive de los grandes maestros del siglo II, citado —casi siempre para refutarlo— por Clemente, Ireneo, Hipólito, Epifanio y Orígenes. En inglés; español próximamente."],
  meqabyan:["1–3 Meqabyan (Macabeos etíopes)","Los Macabeos propios de Etiopía, conservados solo en el canon ortodoxo etíope. Traducción CC0 del ge'ez, pendiente de revisión; lecturas dudosas marcadas en el texto. En inglés; español próximamente."],
  ascensionisaiah:["La Ascensión de Isaías","Isaías aserrado bajo Manasés y llevado por los siete cielos. Completa solo en etiópico; traducción de Charles (1900). En inglés; español próximamente."],
  baruch4:["4 Baruc (Paralipómenos de Jeremías)","Jeremías, Baruc y Abimelec, que duerme 66 años sobre una cesta de higos. Canónico en Etiopía como el Reposo de las Palabras de Baruc. En inglés; español próximamente."],
  fethanagast:["Fetha Nagast — Selecciones (Ley de los Reyes)","El código legal eclesiástico y civil de Etiopía durante siglos: la lista de los 81 libros del canon y el capítulo sobre los reyes. Traducción propia desde el italiano de Guidi (1899, dominio público). En inglés; español próximamente."],
  synaxarium:["Sinaxario etíope (selecciones)","El Senkessar, el libro etíope de los santos para cada día del año: tres días completos de cada uno de los trece meses. En inglés; español próximamente."],
  gadla:["Vida de Takla Haymanot (selecciones)","El gran monje etíope de Dabra Libanos: la llegada del Arca, el árbol de Katata arrancado y una caminata sobre el mar Rojo. En inglés; español próximamente."],
  anaphoras:["Anáforas etíopes — Selecciones","Cinco oraciones eucarísticas de la Iglesia ortodoxa etíope en la traducción de dominio público de Harden (1928): los Apóstoles, Nuestro Señor, Nuestra Señora María (abreviada), Juan Crisóstomo y Dióscoro. En inglés; español próximamente."],
  didascaliaeth:["Didascalia etiópica — Selecciones","Seis capítulos del orden eclesiástico etíope atribuido a los apóstoles, en la traducción de dominio público de Harden (1920). En inglés; español próximamente."],
  ezana:["Inscripciones del rey Ezana de Aksum","Un rey aksumita del siglo IV en sus propias palabras: primero «hijo del invencible Ares», luego en campaña «por el poder del Señor del Cielo». En inglés; español próximamente."],
  garvey:["Filosofía y opiniones de Marcus Garvey (selección)","África para los africanos y el Dios visto a través de las gafas de Etiopía: diecinueve piezas completas de 1923–1925, en inglés. Español próximamente."],
  unia:["Declaración de Derechos de la UNIA (1920)","Doce quejas, cincuenta y cuatro derechos y el Himno Etíope Universal, completa en inglés. Español próximamente."],
  selassie:["Haile Selassie — Discursos (selección y resumen)","Pasajes breves de 1936, 1963 y 1972 con resumen, en inglés. Español próximamente."],
  parchment:["El Rollo de Pergamino Real de la Supremacía Negra","El tratado fundacional de Pettersburg (1926), completo en inglés. Español próximamente."],
  promisedkey:["La Llave Prometida — Leonard Howell (resumen)","Resumen sección por sección del panfleto fundacional rastafari (c.1935), en inglés. Español próximamente."],
  ethroots:["Etiopianismo — raíces bíblicas","Los pasajes de la King James que el etiopianismo y el rastafari leen como profecía de Etiopía, con notas, en inglés. Español próximamente."],
  moreau1797:["Moreau de Saint-Méry sobre el Vaudoux (1797)","La descripción impresa más antigua y extensa del vudú haitiano, en inglés. Español próximamente."],
  priyeginen:["Priyè Ginen — las oraciones de Guinea (selección)","La gran oración inicial del vudú, en selección breve, en criollo, francés e inglés. Español próximamente."],
  lwa:["Los lwa — perfiles de los espíritus","Legba en la puerta, Danbala la serpiente, las Ezili, Ogou y el Barón Samedi, en inglés. Español próximamente."],
  boiscaiman:["Bois Caïman, 1791 — el juramento y la oración de Boukman","La noche que la tradición tiene por chispa de la Revolución haitiana, en inglés. Español próximamente."],
  pataki:["Patakí de los orishas","La creación en Ife, Yemayá, Changó y Elegguá, en inglés. Español próximamente."],
  ifaodu:["Ifá y los odù — los dieciséis signos","Los 256 odù y las historias que guardan, en inglés. Español próximamente."],
  paloabakua:["Palo Monte y Abakuá","Las tradiciones kongo y del río Cross en Cuba, en inglés. Español próximamente."],
  jamaicatrad:["Jamaica: Myal, Revival, Kumina y los cimarrones","Las religiones africanas de Jamaica en sus propios nombres, en inglés. Español próximamente."],
  divisiones21:["Las 21 Divisiones y el gagá","Los misterios dominicanos servidos con santos, palos y salves, en inglés. Español próximamente."],
  trinidadorisha:["Orisha y bautistas espirituales de Trinidad","Dos religiones afrotrinitenses que se cruzan, en inglés. Español próximamente."],
  espiritismo:["Espiritismo puertorriqueño","La mesa blanca, sus centros y médiums, en inglés. Español próximamente."],
  quimbois:["El quimbois de Martinica y Guadalupe","Sanadores y seres de la noche, con Hearn (1890), en inglés. Español próximamente."],
  winti:["El winti de Surinam","Anana y los espíritus, con Stedman (1796), en inglés. Español próximamente."],
  garifuna:["El dügü garífuna","Los garínagu y sus ancestros, en inglés. Español próximamente."],
  dreaming:["El Dreaming y las songlines","Tjukurrpa y los mapas cantados del territorio, en inglés. Español próximamente."],
  rainbowserpent:["La Serpiente Arcoíris","La gran serpiente del agua y la creación, en inglés. Español próximamente."],
  wandjina:["Los Wandjina del Kimberley","Ancestros de la lluvia pintados en roca, en inglés. Español próximamente."],
  skyfathers:["Baiame, Daramulum y Bunjil","Ancestros del cielo del sureste, en inglés. Español próximamente."],
  arnhemsisters:["Arnhem Land: las hermanas Djanggawul y Wawalag","Versiones públicas yolngu, en inglés. Español próximamente."],
  tagai:["Tagai, héroe del estrecho de Torres","El héroe estelar isleño, en inglés. Español próximamente."],
  spencergillen:["Spencer y Gillen (1899)","Material público de la etnografía famosa, en inglés. Español próximamente."],
  ausmyths:["Mitos australianos tempranos (Parker, 1896)","Mitos públicos recontados, en inglés. Español próximamente."],
  skywoman:["La Mujer del Cielo y la Isla Tortuga","Creación haudenosaunee y la Acción de Gracias, en inglés. Español próximamente."],
  greatlaw:["La Gran Ley de la Paz","La Confederación haudenosaunee y su constitución de wampum, en inglés. Español próximamente."],
  sevenfires:["Los Siete Fuegos y Nanabozho","Profecía y migración anishinaabe, en inglés. Español próximamente."],
  sedna:["Sedna, el Cuervo y el mundo del norte","Tradiciones inuit de Canadá, en inglés. Español próximamente."],
  haidaraven:["El Cuervo haida roba la luz","Cuervo, escudos y potlatch en Haida Gwaii, en inglés. Español próximamente."],
  nwcoast:["Costa Noroeste: kwakwaka'wakw, nuu-chah-nulth y tsimshian","Versiones públicas de los pueblos de la costa, en inglés. Español próximamente."],
  napi:["Historias cree, pies negros y dene","Wisahkecahk, Napi y Yamoria, en inglés. Español próximamente."],
  metis:["Historias métis","Michif, el rougarou y el río Rojo, en inglés. Español próximamente."],
  dinecreation:["La creación diné","Emergencia, Mujer Cambiante y los Gemelos Héroes, en inglés. Español próximamente."],
  hopi:["Emergencia hopi, pueblo y zuni","Mujer Araña, Maasaw y migraciones de clanes, en inglés. Español próximamente."],
  lakota:["Lakota: la Mujer Búfalo Blanco","La pipa sagrada y los Siete Ritos en versión pública, en inglés. Español próximamente."],
  ghostdance:["La Danza de los Espíritus y Wovoka","La visión de 1889 y Wounded Knee, en inglés. Español próximamente."],
  handsomelake:["El Código de Handsome Lake","El profeta seneca y la religión de la Casa Larga, en inglés. Español próximamente."],
  cherokeeapache:["Historias cherokee y apaches","Creación cherokee y Mujer Pintada de Blanco, en inglés. Español próximamente."],
  californiatribes:["Tribus de California","Ciclos de creación chumash, maidu, miwok, pomo y modoc, en inglés. Español próximamente."],
  peyotechurch:["El peyote y la Iglesia Nativa Americana","Historia, batallas legales y conservación, en inglés. Español próximamente."],
  kalevala:["Kalevala","La epopeya de Finlandia en 50 runos completos, en inglés. Español próximamente."],
  volsunga:["Saga Volsunga","Sigurd, el dragón Fafnir y el oro maldito, en inglés. Español próximamente."],
  hervarar:["Saga Hervarar","Hervör y la espada maldita Tyrfing, en inglés. Español próximamente."],
  beowulf:["Beowulf","La epopeya anglosajona completa, en inglés. Español próximamente."],
  heimskringla:["Heimskringla (selecciones)","Los reyes de Noruega de Snorri, en inglés. Español próximamente."],
  saminoaidi:["Noaidi sámi: historia pública","Chamanes sámi, tambores, joik, represión y renacimiento, en inglés. Español próximamente."],
  kumulipo:["El Kumulipo, canto de creación de Hawái","Dieciséis wā del pō al ao, en inglés. Español próximamente."],
  hawaiigods:["Pele y los dioses de Hawái","Pele, Kāne, Kū, Lono, Kanaloa y el kapu, en inglés. Español próximamente."],
  tagaloa:["Tagaloa: Samoa y Tonga","Creación, jefes y faʻa Samoa, en inglés. Español próximamente."],
  maori:["Māori: Rangi, Papa y Māui","El cielo y la tierra separados, Māui y whakapapa, en inglés. Español próximamente."],
  taaroa:["Taʻaroa: Tahití","Taʻaroa en la concha crea el mundo, en inglés. Español próximamente."],
  rapanui:["Rapa Nui: moai y rongorongo","Los moai, la escritura sin descifrar y el hombre-pájaro, en inglés. Español próximamente."],
  johnfrum:["John Frum: Vanuatu","Tanna, kastom y el movimiento John Frum, en inglés. Español próximamente."],
  melanesia:["Melanesia: ancestros e intercambio","Ancestros, grandes hombres, kula y moka, en inglés. Español próximamente."],
  andean:["Tradiciones andinas: inca, quechua y aymara","Inti, Viracocha, Pachamama y los apus, en inglés. Español próximamente."],
  huarochiri:["Manuscrito de Huarochirí y Garcilaso","Mitos quechuas de 1600 y los Comentarios Reales, en inglés. Español próximamente."],
  kogimuisca:["Kogi, arhuaco y muisca","Los mamos de la Sierra Nevada y el Dorado muisca, en inglés. Español próximamente."],
  mapuche:["Mapuche: gente de la tierra","Ngenechen, machi y el kultrún, en inglés. Español próximamente."],
  guarani:["Guaraní: Ñande Ru y la Tierra sin Mal","Tupã, el Pombero y las misiones jesuitas, en inglés. Español próximamente."],
  amazonia:["Amazonia: pueblos del bosque y cantos","Yanomami, shipibo-konibo y asháninka, en inglés. Español próximamente."],
  candomble:["Candomblé en Brasil","Terreiros, orixás e Iemanjá, en inglés. Español próximamente."],
  umbandaspiritism:["Umbanda y espiritismo brasileño","Caboclos, pretos-velhos y Chico Xavier, en inglés. Español próximamente."],
  folksaints:["Santos populares sudamericanos","Difunta Correa, Gauchito Gil y María Lionza, en inglés. Español próximamente."],
  dangun:["Orígenes coreanos: Dangun y Samguk Yusa","La mujer oso Ungnyeo y la fundación de Gojoseon, en inglés. Español próximamente."],
  mudang:["Mudang: chamanismo coreano","Chamanas mudang, Sanshin, dokkaebi y gumiho, en inglés. Español próximamente."],
  koreanreligions:["Budismo coreano, Won y Cheondogyo","Budismo Seon, budismo Won y Cheondogyo, en inglés. Español próximamente."],
  tengri:["Tengri: el Cielo Azul Eterno","Tengri, ovoo y Burkhan Khaldun, en inglés. Español próximamente."],
  secrethistory:["Historia secreta de los mongoles","Alan Qo'a, Temujin y la unificación de 1206, en inglés. Español próximamente."],
  geser:["Geser y Jangar: epopeyas de la estepa","Geser, Jangar y los cantores épicos, en inglés. Español próximamente."],
  balihindu:["Hinduismo balinés y Nyepi","Subak, Galungan y el silencio de Nyepi, en inglés. Español próximamente."],
  wayang:["Wayang y Kejawen: Java","Títeres de sombra, el dalang y Semar, en inglés. Español próximamente."],
  toraja:["Tradiciones toraja y dayak","Aluk Todolo, tongkonan y Kaharingan, en inglés. Español próximamente."],
  walisongo:["Wali Songo: el islam llega a Java","Los nueve santos y Sunan Kalijaga, en inglés. Español próximamente."],
  bathala:["Bathala, anito y babaylan","La religión filipina precolonial, en inglés. Español próximamente."],
  aswang:["Aswang y folclore filipino","Aswang, manananggal, tikbalang y kapre, en inglés. Español próximamente."],
  nazarene:["Nazareno Negro y catolicismo filipino","La Traslación de Quiapo y el Santo Niño, en inglés. Español próximamente."],
  lamang:["Lam-ang, Hudhud y Darangen: epopeyas filipinas","Epopeyas orales de Filipinas, en inglés. Español próximamente."],
  bardothodol:["El Libro Tibetano de los Muertos (Bardo Thodol)","El Bardo Thodol, «liberación por la escucha en el estado intermedio»: instrucciones leídas a los moribundos y a los muertos a través de la Luz Clara, las deidades pacíficas e iracundas de los catorce días y el Sidpa Bardo en busca del renacimiento. Español próximamente."],
  milarepa:["Milarepa: cantos e himnos (selección)","Selección de veintidós cantos e himnos de Tibet's Great Yogi Milarepa, la biografía Jetsun-Kahbum, en la versión de Lama Kazi Dawa-Samdup editada por W. Y. Evans-Wentz (1928). Español próximamente."],
  platformsutra:["El Sutra de la Plataforma de Huineng","La vida y los sermones de Huineng, sexto patriarca del Chan: el vendedor de leña analfabeto cuyo verso superó al del monje mayor, la transmisión nocturna del manto y el cuenco, y la enseñanza del despertar súbito. Edición abreviada de Dwight Goddard (1932) sobre la traducción de Wong Mou-lam (1930). Español próximamente."],
  mumonkan:["La Puerta sin Puerta (Mumonkan)","Cuarenta y ocho koans zen reunidos por Wumen Huikai en 1228, cada uno con su comentario y su verso, desde el «Mu» de Joshu hasta la adición de Amban. Traducción de Senzaki y Reps (1934). Español próximamente."],
  dogen:["Dogen — Selecciones (resumen)","Tres escritos esenciales de Dogen (1200-1253), fundador del zen soto japonés: Genjokoan, Uji y las instrucciones de zazen. No existe traducción inglesa de dominio público, así que esto es un resumen honesto en nuestras propias palabras, no una traducción. Español próximamente."],
  lalitavistara:["Lalitavistara (selecciones)","La vida mahayana del Buda en su relato más ornado: los dioses piden la historia, el Bodhisattva desciende de Tushita al vientre de Maya, y el niño nace en Lumbini y da sus siete pasos. Selecciones de los capítulos 1, 6 y 7 en la traducción de Rajendralala Mitra (1881-86). Español próximamente."],
  nagarjuna:["Nagarjuna: Versos raíz del camino medio","Los 27 capítulos del Mulamadhyamakakarika, texto fundacional del Madhyamaka: la causación, el movimiento, el yo, las cuatro nobles verdades y el nirvana, examinados y hallados vacíos de ser propio. Traducción nueva asistida por IA desde el sánscrito de dominio público. Español próximamente."],
  shantideva:["Shantideva: El camino del bodhisattva (selecciones)","El gran poema mahayana del camino del bodhisattva: alabanza y adopción del Pensamiento de la Iluminación, paciencia que rechaza la ira, fuerza que rechaza la desesperación y sabiduría que ve todo como vacío. Selecciones de los capítulos 1, 3, 6, 7 y 9 en la versión en prosa de L. D. Barnett (1909). Español próximamente."],
  therigatha:["Therigatha — Salmos de las hermanas","Versos de las primeras monjas budistas: 73 poemas de libertad, duelo, alegría y despertar, en sus propias voces. Español próximamente."],
  udana:["Udana e Itivuttaka","Los dichos sentidos del Buda y las enseñanzas de «así se dijo»: 192 discursos breves del Khuddaka Nikaya. Español próximamente."],
  egermeier:["Historias de la Biblia para niños — Egermeier","Toda la Biblia contada para niños en 233 historias cortas, del Génesis al Apocalipsis, en palabras sencillas. En inglés (1922) y en español."],
  wendigo:["El wendigo","Tradiciones algonquinas del norte, en inglés. Español próximamente."],
  roshhashanah:["Rosh Hashaná y Yom Kipur","El año nuevo judío y el Día de la Expiación, en inglés. Español próximamente."],
  nowruz:["Nowruz: año nuevo persa","El equinoccio de primavera y la mesa Haft-Seen, en inglés. Español próximamente."],
  lunarnewyear:["Año Nuevo Lunar","Festival de Primavera, Tết y Seollal, en inglés. Español próximamente."],
  songkran:["Songkran y Thingyan","El año nuevo del agua en Tailandia y Myanmar, en inglés. Español próximamente."],
  diwali:["Diwali: fiesta de las luces","Rama, Lakshmi, Mahavira y Guru Hargobind, en inglés. Español próximamente."],
  janus:["Jano y el año nuevo romano","El dios de dos caras y las calendas, en inglés. Español próximamente."],
  hogmanay:["Hogmanay y Auld Lang Syne","El año nuevo escocés y el poema completo de Burns, en inglés. Español próximamente."],
  watchnight:["Watch Night y la víspera de la libertad","La vigilia del 31 de diciembre de 1862, en inglés. Español próximamente."],
  kwanzaa:["Kwanzaa: los siete principios","La celebración del 26 de diciembre al 1 de enero, en inglés. Español próximamente."],
  junkanoo:["Junkanoo: desfile de Bahamas","Tambores, cencerros y trajes de papel, en inglés. Español próximamente."],
  akitu:["Akitu: año nuevo babilonio","Marduk, el Enuma Elish y la procesión de Nisán, en inglés. Español próximamente."],
  journeywest:["Viaje al Oeste (selecciones)","El Rey Mono se rebela contra el Cielo y acompaña a Tripitaka al oeste, en inglés. Español próximamente."],
  fengshen:["Fengshen Yanyi: la investidura de los dioses","Jiang Ziya, Nezha y los 365 dioses, en inglés. Español próximamente."],
  liaozhai:["Liaozhai: cuentos extraños (selecciones)","Espíritus zorro, fantasmas y la Piel Pintada, en inglés. Español próximamente."],
  liezi:["Liezi: enseñanzas taoístas","Cosmogonía, sueños y destino, en inglés. Español próximamente."],
  chinesephilosophers:["Mozi, Xunzi y Han Feizi (resumen)","Cuidado imparcial, ritual y legalismo, en inglés. Español próximamente."],
  documentsrites:["Libro de los Documentos y Libro de los Ritos","Yao, Shun, el Gran Plan y la Gran Enseñanza, en inglés. Español próximamente."],
  folkgods:["Dioses populares chinos","Los Ocho Inmortales, Mazu y Guan Yu, en inglés. Español próximamente."],
  chinesefestivals:["Fiestas chinas y culto a los ancestros","Qingming, Fantasmas Hambrientos y Medio Otoño, en inglés. Español próximamente."],
  falungong:["Falun Gong: historia (resumen)","Origen, principios, prohibición de 1999 y controversias, en inglés. Español próximamente."],  angkorwat:["Angkor Wat y el Bayón","El templo-montaña de Suryavarman II, el Batido del Océano de Leche y las torres con rostros del Bayón, en inglés. Español próximamente."],
  reamker:["Reamker: el Ramayana jemer","Preah Ream, Neang Seda, Hanuman y la danza enmascarada Lakhon Khol, en inglés. Español próximamente."],
  khmerbuddha:["Budismo theravada y Pchum Ben en Camboya","Los wats, la sangha y la fiesta de los ancestros Pchum Ben, en inglés. Español próximamente."],
  neakta:["Neak Ta, apsaras y nagas: el mundo espiritual jemer","Espíritus guardianes, bailarinas celestiales y la serpiente Naga, en inglés. Español próximamente."],
  khmernewyear:["Año Nuevo jemer y Bon Om Touk","Chaul Chnam Thmey y las carreras de barcos del festival del agua, en inglés. Español próximamente."],
  ghosananda:["Maha Ghosananda y las caminatas por la paz Dhammayietra","El monje que caminó Camboya de vuelta a la paz, en inglés. Español próximamente."],
  yorubaorisha:["Orishas yorubas: Olodumare y los orishas","Olodumare, la creación en Ile-Ife, Eshu, Ogún, Shangó, Oshún y Yemayá, en inglés. Español próximamente."],
  ifa:["Ifá: adivinación y sabiduría yoruba","Orunmila, los dieciséis odu principales y los 256 signos, en inglés. Español próximamente."],
  fonvodun:["Vodún fon: raíces en Benín","Mawu-Lisa, Dan, Sakpata y el camino del Vodún hacia América, en inglés. Español próximamente."],
  igbo:["Odinani igbo: Chukwu, chi y Ala","Chukwu, el espíritu personal chi, la tierra Ala y los ancestros, en inglés. Español próximamente."],
  akan:["Akan y Anansi: Nyame y los cuentos de la araña","Nyame, el Taburete de Oro asante y Anansi comprando los cuentos, en inglés. Español próximamente."],
  dogon:["Dogón: Amma, los Nommo y los acantilados","Amma el creador, los gemelos Nommo y la controversia de Sirio, en inglés. Español próximamente."],
  zulu:["Zulú: uNkulunkulu y los ancestros","La creación desde las cañas, los ancestros amadlozi y ubuntu, en inglés. Español próximamente."],
  san:["Pueblos san: /Kaggen y el arte rupestre","/Kaggen la mantis, el eland, las lenguas de clics y el arte rupestre, en inglés. Español próximamente."],
  maasai:["Masái: Enkai y el don del ganado","Enkai el Dios único, el don del ganado y los moran, en inglés. Español próximamente."],
  tain:["Táin Bó Cúailnge: la incursión por el ganado de Cooley","La reina Medb, el Toro Pardo y Cú Chulainn defendiendo los vados, en inglés. Español próximamente."],
  mabinogion:["El Mabinogion: cuentos galeses","Las Cuatro Ramas de Gales: Pwyll, Branwen, Manawydan y Math, en inglés. Español próximamente."],
  celticsaints:["Santos, druidas y folclore celtas","Brígida, Patricio, Columba, los druidas y las fiestas del fuego, en inglés. Español próximamente."],
  arthur:["Arturo, Merlín y el Grial: raíces celtas","El Arturo galés, Merlín, la búsqueda del Grial y Avalón, en inglés. Español próximamente."],
  slavicgods:["Dioses eslavos: Perún, Veles y Mokosh","Perún el trueno, Veles y Mokosh, y lo que muestran las crónicas, en inglés. Español próximamente."],
  slavicfolk:["Folclore y fiestas eslavas","Baba Yaga, el domovói, Kupala, Maslenitsa y los ancestros, en inglés. Español próximamente."],
  balticgods:["Dioses bálticos: Dievas, Perkūnas y Saulė","Dievas, Perkūnas, Saulė y Laima, los robles sagrados y las serpientes, en inglés. Español próximamente."],
  dainas:["Dainas letonas y canciones lituanas","El Gabinete de Dainas de Barons, las sutartinės y la Revolución Cantada, en inglés. Español próximamente."],
  lastpagan:["La última Europa pagana: Lituania y la fe antigua","Los grandes duques paganos, 1387, Samogitia y el renacimiento de Romuva, en inglés. Español próximamente."],
  kami:["Sintoísmo: los kami, Amaterasu y los santuarios","Los kami, Izanagi e Izanami, Amaterasu, los santuarios e Ise, en inglés. Español próximamente."],
  nichiren:["Nichiren: el Loto y Namu Myōhō Renge Kyō","El profeta de Kamakura, el daimoku, el Gohonzon y las escuelas posteriores, en inglés. Español próximamente."],
  purelandjp:["Tierra Pura: Hōnen, Shinran y el nembutsu","El voto de Amida, Hōnen, Shinran y las escuelas de la Tierra Pura, en inglés. Español próximamente."],
  zenmasters:["Zen japonés: Eisai, Hakuin, Ikkyū y Ryōkan","La llegada del zen, Ikkyū, Hakuin, Ryōkan y las artes zen, en inglés. Español próximamente."],
  jpfestivals:["Fiestas japonesas: Shōgatsu, Obon y el año de matsuri","Shōgatsu, hanami, Gion Matsuri, Obon y los ancestros, en inglés. Español próximamente."],
  yokai:["Yōkai: espíritus, monstruos e historias de fantasmas de Japón","Kappa, tengu, kitsune, yūrei y los yōkai modernos, en inglés. Español próximamente."],
  ainu:["Ainu: los kamuy, los yukar y el pueblo del norte","Los kamuy, los cantos yukar, la colonización y el renacimiento ainu, en inglés. Español próximamente."],
  shugendo:["Shugendō y Onmyōdō: ascetas de montaña y maestros del yin-yang","Los yamabushi, En no Gyōja, Abe no Seimei, Inari y Jizō, en inglés. Español próximamente."],
  jpnewreligions:["Nuevas religiones de Japón: Tenrikyo, Ōmoto y más","Tenrikyo, Ōmoto, la represión de preguerra y la religión en el Japón secular, en inglés. Español próximamente."],
  noifounding:["Nación del Islam: Fard, Elijah Muhammad y la fundación","Detroit 1930, Fard, Elijah Muhammad y los templos, en inglés. Español próximamente."],
  malcolmx:["Malcolm X: ministro, ruptura y peregrinación","La conversión, Harlem, la ruptura de 1964 y el Hajj, en inglés. Español próximamente."],
  farrakhan:["Louis Farrakhan y la Marcha del Millón de Hombres","La reconstrucción de la Nación del Islam y la marcha de 1995, en inglés. Español próximamente."],
  noiteachings:["Nación del Islam: enseñanzas atribuidas","Yakub, la Nave Madre, FOI, la dieta y la autosuficiencia, en inglés. Español próximamente."],
  moorishscience:["Templo de la Ciencia Mora: Noble Drew Ali","La identidad mora, el Corán del Círculo Siete y su influencia, en inglés. Español próximamente."],
  fivepercent:["Nación del Cinco Por Ciento: Clarence 13X y el hip-hop","Harlem 1964, las Matemáticas Supremas y el hip-hop, en inglés. Español próximamente."],
  blackhebrew:["Israelitas hebreos negros: un movimiento diverso","Crowdy, Harlem, las Doce Tribus y la diversidad actual, en inglés. Español próximamente."],
  noitoday:["La Nación del Islam después de Elijah: división y hoy","Las reformas de Warith Deen Mohammed y la comunidad actual, en inglés. Español próximamente."],
  timbuktu:["Tombuctú y los manuscritos de Sankore","La ciudad desértica de los libros: Sankore, Ahmed Baba y el rescate de 2012, en inglés. Español próximamente."],
  sokoto:["El califato de Sokoto y Usman dan Fodio","Usman dan Fodio, el califato y Nana Asma'u, en inglés. Español próximamente."],
  mouride:["Mouride: Amadou Bamba y Touba","Amadou Bamba, la ciudad santa de Touba y el Gran Magal, en inglés. Español próximamente."],
  coptic:["Cristianos coptos de Egipto","San Marcos, Alejandría, los Padres del Desierto y la iglesia copta hoy, en inglés. Español próximamente."],
  nubian:["Reinos cristianos nubios","Nobadia, Makuria y Alodia, los murales de Faras y el tratado baqt, en inglés. Español próximamente."],
  kongo:["El reino católico del Kongo","Afonso I, São Salvador, Dona Beatriz y la diáspora kongo, en inglés. Español próximamente."],
  aic:["Iglesias africanas independientes","Kimbangu, Shembe, Aladura y las iglesias sionistas, en inglés. Español próximamente."],
  shona:["Shona: Mwari y el Gran Zimbabue","Mwari, la ciudad de piedra y Nehanda, en inglés. Español próximamente."],
  oromo:["Oromo: Waaqeffanna y el gadaa","Waaqa, el sistema gadaa y la fiesta Irreecha, en inglés. Español próximamente."],
  dinkanuer:["Dinka y nuer: el ganado y lo divino","Nhialic, Kwoth, el profeta Ngundeng y los campamentos de ganado, en inglés. Español próximamente."],
  berber:["Amazigh y tuareg: el norte de África bereber","Imazighen, Tifinagh, la Kahina y los tuareg del Sahara, en inglés. Español próximamente."],
  betaisrael:["Beta Israel y lemba: el África judía","Los judíos etíopes, el Sigd y los lemba de Zimbabue, en inglés. Español próximamente."],
  madagascar:["Madagascar: ancestros y famadihana","Los razana, Zanahary y el famadihana, en inglés. Español próximamente."],
  dudeism:["Dudeísmo: la Iglesia del Dude de los Últimos Días","Oliver Benjamin, The Big Lebowski, raíces taoístas y epicúreas, y tomarla con calma, en inglés. Español próximamente."],
  discordianism:["Discordianismo: Eris y la Principia Discordia","Eris, la Principia Discordia, orden y desorden, papas y cábalas, en inglés. Español próximamente."],
  subgenius:["Iglesia del SubGenio: «Bob», Slack y la Conspiración","«Bob» Dobbs, Slack contra la Conspiración, devivales y el Día X, en inglés. Español próximamente."],
  pastafarianism:["Pastafarismo: la Iglesia del Monstruo de Espagueti Volador","La carta a Kansas, el Monstruo y los piratas, coladores y reconocimiento, en inglés. Español próximamente."],
  jediism:["Jediismo: la Fuerza más allá de las películas","El censo de 2001, los templos jedi, la ley de beneficencia y el 4 de mayo, en inglés. Español próximamente."],
  maoriworld:["El mundo maorí: tapu, noa, marae y karakia","Tapu y noa, mana, marae, karakia, Matariki y el renacimiento maorí, en inglés. Español próximamente."],
  ratana:["Rātana: Te Haahi Rātana","Wiremu Rātana, la visión de 1918, la sanación y la alianza laborista, en inglés. Español próximamente."],
  ringatu:["Ringatū: Te Kooti y la mano alzada","Te Kooti, el exilio, la fuga de 1868 y el sábado ringatū, en inglés. Español próximamente."],
  kingitanga:["Kīngitanga: el movimiento del rey maorí","Pōtatau, la invasión de Waikato, Tāwhiao y la reina actual, en inglés. Español próximamente."],
  nzfaith:["Cristianismo y la mayoría secular en Nueva Zelanda","Misioneros, iglesias históricas, escuelas seculares y el censo, en inglés. Español próximamente."],
  destinychurch:["Iglesia Destiny: Brian Tamaki y la megaiglesia","Brian Tamaki, Man Up, partidos políticos y controversias, en inglés. Español próximamente."],
  nzjedi:["Jedi, pastafarianos y el censo en Nueva Zelanda","El censo jedi de 2001, bodas pastafarianas y coladores, en inglés. Español próximamente."],
  zapotecmixtec:["Zapotecos y mixtecos: Oaxaca","Monte Albán, códices mixtecos, ancestros y renacimiento de las lenguas, en inglés. Español próximamente."],
  purepecha:["Purépechas: el imperio que los mexicas no conquistaron","Tzintzuntzan, Curicaueri, cobre, Janitzio y Cherán, en inglés. Español próximamente."],
  wixarika:["Wixaritari: el Venado Azul y Wirikuta","Kauyumari, Tatewari, Wirikuta, arte de estambre y chaquira, en inglés. Español próximamente."],
  raramuri:["Rarámuri: el pueblo que corre","Barrancas del Cobre, rarajipari, misiones y defensa de la tierra, en inglés. Español próximamente."],
  yaqui:["Yaquis: la danza del venado y el río","Sonora y Arizona, deportación a Yucatán, regreso y soberanía, en inglés. Español próximamente."],
  mazatec:["Mazatecos: María Sabina y la sierra","La Sierra Mazateca, María Sabina, Wasson y el turismo, en inglés. Español próximamente."],
  chiapasmaya:["Tzeltales y tzotziles: mayas de Chiapas","Chamula, el sistema de cargos, café y país zapatista, en inglés. Español próximamente."],
  otomitotonac:["Otomíes, totonacos, huastecos y seris","Tenangos, vainilla, voladores de El Tajín y seris, en inglés. Español próximamente."],
  afromexican:["Afrodescendientes: Costa Chica y mascogos","Yanga, danza de los diablos, mascogos y reconocimiento, en inglés. Español próximamente."],
  pngsepik:["Papúa Nueva Guinea: el Sepik y los cultos cargo","Haus tambaran, hombres de barro, wantok y cultos cargo, en inglés. Español próximamente."],
  fijitonga:["Fiyi, Tonga y las Islas Cook","Dioses jefes, kava, monarquía tongana e hindúes de Fiyi, en inglés. Español próximamente."],
  selknam:["Selk'nam y tehuelches: la Patagonia","Tierra del Fuego, el Hain, el genocidio y el renacimiento, en inglés. Español próximamente."],
  nyau:["Nyau chewa y Gule Wamkulu: Malaui","Danzantes enmascarados, ancestros y patrimonio UNESCO, en inglés. Español próximamente."],
  buganda:["Buganda: el kabaka, los lubaale y Kasubi","El kabaka, dioses lubaale, tumbas Kasubi y mártires, en inglés. Español próximamente."],
  bwiti:["Bwiti: Gabón (resumen)","Bwiti fang y mitsogo en resumen, ancestros y ética, en inglés. Español próximamente."],
  mauritiuscomoros:["Mauricio y Comoras: fes del Índico","Shivaratri, Cavadee, católicos criollos e islam comorense, en inglés. Español próximamente."],
  manasepic:["Kazajos, kirguises y la epopeya de Manas","La estepa, la epopeya oral de Manas, Nauryz e independencia, en inglés. Español próximamente."],
  timursamarkand:["Timur, Samarcanda y los uzbekos","Conquistas, el Registán, Ulugbek y sufíes, en inglés. Español próximamente."],
  uyghur:["Uigures: oasis del Tarim y Kashgar","Oasis, pasado budista, Kashgar y música muqam, en inglés. Español próximamente."],
  silkroad:["Religiones de la Ruta de la Seda","Nestorianos, sogdianos, budismo y Dunhuang, en inglés. Español próximamente."],
  tibetanbuddhism:["Budismo tibetano: Bon, escuelas y exilio","Bon, Padmasambhava, escuelas, dalái lama y exilio, en inglés. Español próximamente."],
  himalaya:["Bután y Nepal: fes del Himalaya","Bután, dzongs, Nepal, Kumari y Lumbini, en inglés. Español próximamente."],
  thailao:["Tailandeses y laosianos: budismo theravada","Wat, monjes, espíritus phi, Songkran y Baci, en inglés. Español próximamente."],
  burmaviet:["Myanmar y Vietnam: nats, ancestros y fes nuevas","Nats, Shwedagon, Tam Giao, ancestros y Cao Dai, en inglés. Español próximamente."],
  siberian:["Pueblos siberianos: sajá, evenki y chukchi","Olonkho, renos, chamanismo en resumen y renacimiento, en inglés. Español próximamente."],
  templars:["Templarios, hospitalarios y teutónicos","Órdenes militares, banca, Malta y el Báltico, en inglés. Español próximamente."],
  crusades:["Las cruzadas","De Clermont a Acre, Saladino y Constantinopla, en inglés. Español próximamente."],
  joanarc:["Juana de Arco","Voces, Orleans, juicio de Ruan y canonización, en inglés. Español próximamente."],
  francis:["Francisco de Asís y los franciscanos","Pobreza, estigmas, Clara y el Cántico, en inglés. Español próximamente."],
  catharsdeep:["Los cátaros","Buenos cristianos, cruzada albigense y Montségur, en inglés. Español próximamente."],
  hussites:["Wycliffe, Hus y los husitas","Lolardos, Constanza, el cáliz y Žižka, en inglés. Español próximamente."],
  byzantine:["Ortodoxia bizantina","Constantinopla, iconos, cisma de 1054 y 1453, en inglés. Español próximamente."],
  desertfathers:["Padres y madres del desierto","Antonio, Pacomio, dichos y monasterios, en inglés. Español próximamente."],
  charlemagne:["Carlomagno, Beda y la iglesia altomedieval","Imperio carolingio, Alcuino, Beda y misiones, en inglés. Español próximamente."],
  dechristianization:["La descristianización","Constitución Civil del Clero, cierres y resistencia, en inglés. Español próximamente."],
  cultreason:["El culto de la Razón","La diosa Razón en Notre Dame y su supresión, en inglés. Español próximamente."],
  cultsupreme:["El culto del Ser Supremo","Robespierre, Rousseau y la fiesta de 1794, en inglés. Español próximamente."],
  revcalendar:["El calendario revolucionario","Año I, meses nuevos y la década de diez días, en inglés. Español próximamente."],
  concordat:["El Concordato de Napoleón de 1801","Napoleón y Pío VII, artículos orgánicos y 1905, en inglés. Español próximamente."],
  napoleonreligion:["Napoleón, la religión, Egipto y los judíos","Egipto, Gran Sanedrín y decreto infame, en inglés. Español próximamente."],
  vendee:["La guerra de la Vendée","Levantamiento católico, columnas infernales y memoria, en inglés. Español próximamente."],
  laicite:["La laicidad francesa","De la Revolución a la ley de 1905, en inglés. Español próximamente."],
  babylonianastro:["Astrología babilónica","Enuma Anu Enlil, tablillas de presagios y el nacimiento del zodiaco, en inglés. Español próximamente."],
  hellenisticastro:["Astrología helenística y el Tetrabiblos","Ptolomeo, Doroteo, Valente, casas y aspectos, en inglés. Español próximamente."],
  vedicjyotish:["Jyotish védico","Nakshatras, dashas, kundali y los nueve grahas, en inglés. Español próximamente."],
  chineseastro:["Astrología china","Doce animales, BaZi y los cinco elementos, en inglés. Español próximamente."],
  mayaazteccalendar:["Tzolk'in maya y tonalpohualli azteca","Calendario sagrado de 260 días y ronda de 52 años, en inglés. Español próximamente."],
  egyptiandecans:["Decanos egipcios y el zodiaco de Dendera","Treinta y seis decanos, relojes estelares y Dendera, en inglés. Español próximamente."],
  arabicmedievalastro:["Astrología árabe y medieval","Abu Ma'shar, grandes conjunciones, Toledo y Lilly, en inglés. Español próximamente."],
  nostradamus:["Nostradamus","Las Profecías, la leyenda de Enrique II y los aciertos examinados, en inglés. Español próximamente."],
  westernastro:["Astrología occidental moderna","Signos, casas, renacimiento teosófico y debate científico, en inglés. Español próximamente."],
};
const ES_TRAD = {"Christianity":"Cristianismo","Judaism":"Judaísmo","Islam":"Islam",
  "Buddhism":"Budismo","Rastafari":"Rastafari","Hinduism":"Hinduismo","Taoism":"Taoísmo",
  "Latter-day Saints":"Santos de los Últimos Días","Bahá'í Faith":"Fe bahá'í",
  "Sikhism":"Sijismo","Confucianism":"Confucianismo","Ancient":"Antiguo",
  "Norse":"Nórdico","Egyptian":"Egipcio","Mesopotamian":"Mesopotámico",
  "Zoroastrianism":"Zoroastrismo","Hermetic":"Hermético","Catholic":"Católico","Occult":"Ocultismo","Canaanite":"Cananeo","Greek":"Griego","Roman":"Romano","Mesoamerican":"Mesoamericano","Maya":"Maya","Theosophy":"Teosofía","Anthroposophy":"Antroposofía","Sufi":"Sufí","Gnostic":"Gnóstico","Mandaeism":"Mandeísmo","Ethiopian Orthodox":"Ortodoxo etíope","Caribbean":"Caribeño","Aboriginal Australian":"Aborigen australiano","Canadian Indigenous":"Indígena canadiense","Native American":"Nativo americano","Pacific":"Pacífico","Finnish":"Finlandés","Sámi":"Sámi","South American":"Sudamericano","New Year":"Año Nuevo","Chinese":"Chino","Korean":"Coreano","Mongolian":"Mongol","Indonesian":"Indonesio","Filipino":"Filipino","Cambodian":"Camboyano","Latin American Catholic":"Católico latinoamericano","African Traditional":"Tradicional africano","Celtic":"Celta","Slavic":"Eslavo","Baltic":"Báltico","Japanese":"Japonés","Ainu":"Ainu","Shinto":"Sintoísmo","Black American":"Afroamericano","Parody Religions":"Religiones paródicas","New Zealand":"Neozelandés","Native Mexican":"Indígena mexicano","Central Asian":"Centroasiático","Himalayan":"Himalayo","Southeast Asian":"Sudeste asiático","Siberian":"Siberiano","Medieval":"Medieval","Orthodox":"Ortodoxo","Revolutionary France":"Francia revolucionaria","Astrology":"Astrología"};
function t(str){ return LANG === "es" && ES[str] ? ES[str] : str; }
function workTitle(id, w){ return LANG === "es" && ES_WORKS[id] ? ES_WORKS[id][0] : w.title; }
function workBlurb(id, w){ return LANG === "es" && ES_WORKS[id] ? ES_WORKS[id][1] : w.blurb; }
function tradName(x){ return LANG === "es" && ES_TRAD[x] ? ES_TRAD[x] : x; }

function bookmarks(){ return store.get("holy-shelf-bookmarks", []); }
function isBookmarked(id){ return bookmarks().some(b => b.id === id); }
function toggleBookmark(entry){
  let list = bookmarks();
  if (list.some(b => b.id === entry.id)){
    list = list.filter(b => b.id !== entry.id);
    toast(t("Bookmark removed"));
  } else {
    list.unshift(entry);
    toast(t("Bookmarked"));
  }
  store.set("holy-shelf-bookmarks", list);
}

/* ---------- home ---------- */
const COVER_COLORS={babylonianastro:"#7c2d12",hellenisticastro:"#1e3a8a",vedicjyotish:"#9a3412",chineseastro:"#b91c1c",mayaazteccalendar:"#166534",egyptiandecans:"#a16207",arabicmedievalastro:"#14532d",nostradamus:"#581c87",westernastro:"#312e81",dechristianization:"#7f1d1d",cultreason:"#1e3a8a",cultsupreme:"#b45309",revcalendar:"#365314",concordat:"#713f12",napoleonreligion:"#581c87",vendee:"#991b1b",laicite:"#334155",templars:"#7f1d1d",crusades:"#713f12",joanarc:"#1e3a8a",francis:"#365314",catharsdeep:"#581c87",hussites:"#991b1b",byzantine:"#581c1c",desertfathers:"#92400e",charlemagne:"#334155",manasepic:"#0369a1",timursamarkand:"#0e7490",uyghur:"#9a3412",silkroad:"#b45309",tibetanbuddhism:"#7f1d1d",himalaya:"#b91c1c",thailao:"#a16207",burmaviet:"#365314",siberian:"#334155",pngsepik:"#7c2d12",fijitonga:"#0e7490",selknam:"#44403c",nyau:"#9a3412",buganda:"#713f12",bwiti:"#365314",mauritiuscomoros:"#b45309",zapotecmixtec:"#7c2d12",purepecha:"#991b1b",wixarika:"#1e40af",raramuri:"#713f12",yaqui:"#14532d",mazatec:"#581c87",chiapasmaya:"#0f766e",otomitotonac:"#9a3412",afromexican:"#7f1d1d",maoriworld:"#14532d",ratana:"#1e3a8a",ringatu:"#7f1d1d",kingitanga:"#713f12",nzfaith:"#334155",destinychurch:"#991b1b",nzjedi:"#0e7490",dudeism:"#0e7490",discordianism:"#b45309",subgenius:"#15803d",pastafarianism:"#b91c1c",jediism:"#1e3a8a",timbuktu:"#854d0e",sokoto:"#166534",mouride:"#14532d",coptic:"#713f12",nubian:"#92400e",kongo:"#7f1d1d",aic:"#0e7490",shona:"#57534e",oromo:"#365314",dinkanuer:"#9a3412",berber:"#b45309",betaisrael:"#1e3a8a",madagascar:"#be185d",noifounding:"#14532d",malcolmx:"#7f1d1d",farrakhan:"#365314",noiteachings:"#713f12",moorishscience:"#831843",fivepercent:"#1e3a8a",blackhebrew:"#4c1d95",noitoday:"#134e4a",kami:"#b91c1c",nichiren:"#9a3412",purelandjp:"#b45309",zenmasters:"#365314",jpfestivals:"#be185d",yokai:"#581c87",ainu:"#0e7490",shugendo:"#166534",jpnewreligions:"#9d174d",tain:"#166534",mabinogion:"#7f1d1d",celticsaints:"#15803d",arthur:"#1e3a8a",slavicgods:"#92400e",slavicfolk:"#9a3412",balticgods:"#a16207",dainas:"#b45309",lastpagan:"#365314",yorubaorisha:"#9a3412",ifa:"#365314",fonvodun:"#6d28d9",igbo:"#166534",akan:"#b45309",dogon:"#92400e",zulu:"#7f1d1d",san:"#a16207",maasai:"#991b1b",dante:"#7f1d1d",cityofgod:"#92400e",latinhymns:"#581c87",hildegard:"#365314",anselm:"#1e3a8a",abelard:"#9d174d",bernard:"#991b1b",gregory:"#44403c",carmina:"#713f12",guadalupe:"#166534",posadas:"#b45309",semanasanta:"#581c1c",diademuertos:"#9a3412",santamuerte:"#111827",lascasas:"#713f12",romero:"#7f1d1d",sorjuana:"#581c87",angkorwat:"#92400e",reamker:"#b45309",khmerbuddha:"#a16207",neakta:"#365314",khmernewyear:"#0369a1",ghosananda:"#166534",dangun:"#b91c1c",mudang:"#6d28d9",koreanreligions:"#b45309",tengri:"#0369a1",secrethistory:"#854d0e",geser:"#9a3412",balihindu:"#be185d",wayang:"#713f12",toraja:"#7c2d12",walisongo:"#166534",bathala:"#0e7490",aswang:"#581c87",nazarene:"#7f1d1d",lamang:"#365314",plato2:"#1e3a8a",aristotle2:"#854d0e",proclus:"#581c87",discourses:"#44403c",presocratics:"#9a3412",eleusinian:"#a16207",dionysian:"#6b21a8",journeywest:"#b91c1c",fengshen:"#7f1d1d",liaozhai:"#581c87",liezi:"#365314",chinesephilosophers:"#334155",documentsrites:"#854d0e",folkgods:"#b45309",chinesefestivals:"#991b1c",falungong:"#0e7490",roshhashanah:"#991b1b",nowruz:"#166534",lunarnewyear:"#b91c1c",songkran:"#0369a1",diwali:"#b45309",janus:"#713f12",hogmanay:"#1e3a8a",watchnight:"#312e81",kwanzaa:"#14532d",junkanoo:"#be185d",akitu:"#92400e",bardothodol:"#581c1c",milarepa:"#0e7490",platformsutra:"#7a4a21",mumonkan:"#3d3d3d",dogen:"#1f3a4d",lalitavistara:"#b45309",nagarjuna:"#334155",shantideva:"#14532d",therigatha:"#be185d",udana:"#b45309",andean:"#b45309",huarochiri:"#9a3412",kogimuisca:"#365314",mapuche:"#166534",guarani:"#14532d",amazonia:"#14532d",candomble:"#0e7490",umbandaspiritism:"#475569",folksaints:"#b91c1c",kalevala:"#0e7490",volsunga:"#7f1d1d",hervarar:"#334155",beowulf:"#713f12",heimskringla:"#1e3a8a",saminoaidi:"#b91c1c",egermeier:"#b45309",kumulipo:"#1e3a8a",hawaiigods:"#b91c1c",tagaloa:"#0e7490",maori:"#14532d",taaroa:"#0369a1",rapanui:"#57534e",johnfrum:"#b45309",melanesia:"#7c2d12",dinecreation:"#9a3412",hopi:"#b45309",lakota:"#7c2d12",ghostdance:"#475569",handsomelake:"#14532d",cherokeeapache:"#854d0e",californiatribes:"#0e7490",peyotechurch:"#365314",skywoman:"#14532d",greatlaw:"#365314",sevenfires:"#9a3412",sedna:"#0e7490",haidaraven:"#111827",nwcoast:"#7c2d12",napi:"#854d0e",metis:"#b91c1c",wendigo:"#334155",dreaming:"#9a3412",rainbowserpent:"#0e7490",wandjina:"#475569",skyfathers:"#1e3a8a",arnhemsisters:"#14532d",tagai:"#713f12",spencergillen:"#44403c",ausmyths:"#854d0e",moreau1797:"#14532d",priyeginen:"#713f12",lwa:"#6d28d9",boiscaiman:"#7f1d1d",pataki:"#b91c1c",ifaodu:"#365314",paloabakua:"#111827",jamaicatrad:"#166534",divisiones21:"#854d0e",trinidadorisha:"#9a3412",espiritismo:"#475569",quimbois:"#14532d",winti:"#0e7490",garifuna:"#92400e",soyga:"#334155",honorius:"#713f12",petitalbert:"#7f1d1d",shams:"#b45309",garvey:"#166534",unia:"#b45309",selassie:"#854d0e",parchment:"#7f1d1d",promisedkey:"#365314",ethroots:"#14532d",meqabyan:"#166534",ascensionisaiah:"#1e3a8a",baruch4:"#713f12",fethanagast:"#7f1d1d",synaxarium:"#854d0e",gadla:"#365314",anaphoras:"#581c1c",didascaliaeth:"#44403c",ezana:"#92400e",irenaeus:"#7f1d2d",hippolytus:"#365314",manichaean:"#b45309",bookofjohn:"#0e7490",qolasta:"#166534",cathar:"#7f1d1d",valentinian:"#6d28d9",summa:"#1e3a5f",didache:"#1f5c4d",clement1:"#8a5a2b",ignatiusletters:"#7f1d2d",polycarp:"#9a3412",shepherdhermas:"#3f6212",barnabas:"#7c2d12",diognetus:"#1e3a5f",gospelpeter:"#6b4f2a",nicodemus:"#3d3a5c",thecla:"#8a3324",odessolomon:"#2e5e4e",justinmartyr:"#4a3421",romanwitnesses:"#6e1423",goldenlegend:"#991b1b",stnicholas:"#b91c1c",protojames:"#7c2d12",infancythomas:"#365314",ephrem:"#713f12",visitstnicholas:"#14532d",christmascarol:"#1e3a5f",saadia:"#1e3a5f",bahya:"#7f1d1d",gabirol:"#0e7490",halevi:"#854d0e",maimonides:"#1e40af",cordovero:"#365314",vital:"#14532d",caro:"#713f12",meamloez:"#9a3412",ferrara:"#581c87",voice:"#831843",isis:"#581c87",higherworlds:"#1e3a8a",steinertheosophy:"#155e75",secretteachings:"#111827",kabbalahunveiled:"#14532d",attar:"#0e7490",masnavi:"#7f1d1d",tarjuman:"#312e81",shivasutras:"#9a3412",bhairava:"#4c1d95",florentine:"#9a3412",suns:"#b45309",annals:"#365314",chilam:"#14532d",rabinal:"#7f1d1d",cantares:"#be185d",huehue:"#713f12",litanyra:"#a16207",breathing:"#155e75",ptahhotep:"#713f12",amenemope:"#365314",aten:"#b45309",shabaka:"#44403c",sinuhe:"#0e7490",peasant:"#166534",westcar:"#581c87",osirishymn:"#14532d",amunhymns:"#1e3a8a",nilehymn:"#0369a1",boethius:"#155e75",cicero:"#7f1d1d",aeneid:"#991b1b",goldenass:"#854d0e",ovid:"#9d174d",plato:"#1e40af",aristotle:"#713f12",hesiod:"#365314",homerichymns:"#9a3412",orphichymns:"#581c87",plotinus:"#854d0e",iamblichus:"#155e75",twelvepatriarchs:"#365314",enoch2:"#1f2937",psalmssol:"#854d0e",sibylline:"#581c87",apocabraham:"#9a3412",baruch3:"#155e75",josephaseneth:"#b45309",aristeas:"#57534e",testjob:"#713f12",testabraham:"#44403c",solomontest:"#854d0e",bookoflaw:"#111827",levi:"#4c1d95",malleus:"#44403c",dee:"#0f4c5c",picatrix:"#14532d",chaldean:"#7c2d12",emerald:"#065f46",yetzirah:"#1e3a8a",bahir:"#713f12",zohar:"#312e81",bible:"#7c2d12",tanakh:"#1e3a5f",quran:"#14532d",buddhist:"#b45309",rastafari:"#166534",hindu:"#9a3412",taoist:"#334155",mishnah:"#4c1d95",talmud:"#581c87",yerushalmi:"#155e75",lds:"#0f4c5c",bahai:"#9d4edd",sikh:"#ea580c",confucian:"#b91c1c",enoch:"#1f2937",norse:"#0e7490",egyptian:"#a16207",mesopotamian:"#7c2d12",hermetic:"#6d28d9",christianscience:"#0369a1",urantia:"#111827",theosophy:"#831843",stoic:"#57534e",dss:"#92400e",zoroastrian:"#b91c1c",iching:"#111827",maya:"#15803d",shinto:"#dc2626",jain:"#f59e0b",rigveda:"#ea580c",mahabharata:"#7c2d12",ramayana:"#b45309",proseedda:"#0e7490",jubilees:"#57534e",gnostic:"#6d28d9",naghammadi:"#6d28d9",atharvaveda:"#9a3412",yasna:"#b91c1c",yajurveda:"#7c2d12",samaveda:"#b45309",legends:"#92400e",lotus:"#be185d",suttanipata:"#b45309",suttas:"#92400e",jataka:"#a16207",milinda:"#7c2d12",mahayana:"#9a3412",vinaya:"#57534e",lutheran:"#334155",amish:"#44403c",upanishads:"#9a3412",ausbund:"#57534e",ginza:"#0369a1",catholic:"#7f1d1d",orthodox:"#713f12",quaker:"#365314",baptist:"#854d0e",presbyterian:"#1e3a8a",anglican:"#7c2d12",methodist:"#991b1b",epicurean:"#365314",stoic:"#44403c",confucian:"#7f1d1d",odes:"#831843",adventist:"#0c4a6e",doctrinecovenants:"#1e3a5f",deist:"#713f12",hermetica:"#581c87",bundahishn:"#9a3412",swedenborg:"#155e75",catholic:"#7f1d1d",jesuit:"#111827",constitutions:"#111827",baltimore:"#7f1d1d",imitation:"#581c1c",confessions:"#92400e",benedict:"#365314",clavijero:"#166534",interiorcastle:"#7f1d1d",darknight:"#111827",cloud:"#475569",julian:"#92400e",catherine:"#581c1c",eckhart:"#7c2d12",dionysius:"#713f12"};
function renderHome(){
  document.title = LANG === "es" ? "El Estante Sagrado" : "The Holy Shelf";
  const last = store.get("holy-shelf-last", null);
  const cards = Object.entries(WORKS).map(([workId, work]) => {
    const chips = Object.entries(work.versions).map(([versionId, v]) =>
      `<a class="chip" href="${readHash(workId, versionId, work.defaultBook, 1)}">${esc(v.short)} <small>${esc(v.lang)}</small></a>`
    ).join("");
    return `<section class="book-card" data-tradition="${esc(work.tradition)}" data-search="${esc((work.title+" "+work.tradition+" "+work.blurb).toLowerCase())}">
      <a class="cover" style="background:${COVER_COLORS[workId]||"#334155"}" href="${readHash(workId, Object.keys(work.versions)[0], work.defaultBook, 1)}" aria-label="Read ${esc(work.title)}"><span class="glyph" aria-hidden="true">${work.glyph}</span><span class="cover-title">${esc(workTitle(workId, work))}</span><span class="cover-trad">${esc(tradName(work.tradition))}</span></a>
      <h2>${esc(workTitle(workId, work))}</h2>
      <div class="tradition">${esc(tradName(work.tradition))}</div>
    </section>`;
  }).join("");
  const coming = COMING.map(c => {
    const cover = `<div class="cover" style="background:${c.color || "#6b7280"}"><span class="glyph" aria-hidden="true">${c.glyph}</span><span class="cover-title">${esc(c.title)}</span></div>`;
    const inner = `${cover}
      <h2>${esc(c.title)}</h2>
      <div class="tradition">${esc(tradName(c.tradition))} · ${c.link ? "buy the book" : t("coming")}</div>`;
    return `<section class="book-card soon" data-tradition="${esc(c.tradition)}" data-search="${esc((c.title+" "+c.tradition).toLowerCase())}">${c.link ? `<a href="${c.link}" style="text-decoration:none;color:inherit">${inner}</a>` : inner}</section>`;
  }).join("");
  const tradCounts = {};
  [...Object.values(WORKS), ...COMING].forEach(w => { tradCounts[w.tradition] = (tradCounts[w.tradition] || 0) + 1; });
  const traditions = Object.keys(tradCounts).sort((a,b) => tradName(a).localeCompare(tradName(b)));
  app.innerHTML = `
    <div class="hero">
      <div class="kicker">${t("Every tradition · Full text · Free")}</div>
      <h1>${LANG === "es" ? "El Estante Sagrado" : "The Holy Shelf"}</h1>
      <p>${t("Complete sacred texts, free to read — neutral and unedited.")}</p>
      <div class="hero-actions">
        <button class="btn" id="hero-random" type="button">${t("✦ Open a random passage")}</button>
        <a class="btn ghost" href="#/search">${t("Search every shelf")}</a>
      </div>
      ${last ? `<div class="continue-bar"><span class="where">${t("Continue reading")}<br><b>${esc(last.label)}</b></span>
        <a class="btn ghost" href="${esc(last.hash)}">${t("Continue")}</a></div>` : ""}
    </div>
    <div class="utility-bar">
      <input id="shelf-filter" type="search" placeholder="${t("Filter the shelf — title, tradition, topic…")}" aria-label="Filter the shelf">
      <div class="tradition-bar">
        <button type="button" id="trad-all" data-filter="All" aria-pressed="true">${t("All")}</button>
        <button type="button" id="trad-selected" hidden aria-label="${t("Clear tradition filter")}"></button>
        <button type="button" id="trad-toggle" aria-expanded="false" aria-controls="trad-panel">${t("Traditions")} <span class="trad-count">${traditions.length}</span> <span class="chev" aria-hidden="true">▾</span></button>
      </div>
      <div class="trad-panel" id="trad-panel" hidden>
        <div class="trad-grid">${traditions.map(tr=>`<button type="button" data-filter="${esc(tr)}" aria-pressed="false"><span>${esc(tradName(tr))}</span><span class="trad-count">${tradCounts[tr]}</span></button>`).join("")}</div>
      </div>
    </div>
    ${(()=>{const recent=store.get("holy-shelf-recent",[]).filter(r=>WORKS[r.workId]);
      return recent.length ? `<div class="shelf-label">${t("Recently opened")}</div>
    <div class="shelf featured">${recent.map(r=>{const w=WORKS[r.workId];return `<section class="book-card"><a class="cover" style="background:${COVER_COLORS[r.workId]||"#334155"}" href="${esc(r.hash)}" aria-label="Continue ${esc(w.title)}"><span class="glyph" aria-hidden="true">${w.glyph}</span><span class="cover-title">${esc(workTitle(r.workId, w))}</span><span class="cover-trad">${esc(tradName(w.tradition))}</span></a><h2>${esc(workTitle(r.workId, w))}</h2><div class="tradition">${esc(r.label.split("·").slice(1).join("·").trim())}</div></section>`;}).join("")}</div>` : "";})()}
    <div class="shelf-label">${t("Start here")}</div>
    <div class="shelf featured">${["bible","tanakh","quran","talmud","dss","hindu"].filter(id=>WORKS[id]).map(id=>{const w=WORKS[id];return `<section class="book-card" data-tradition="${esc(w.tradition)}" data-search="${esc((w.title+" "+w.tradition).toLowerCase())}"><a class="cover" style="background:${COVER_COLORS[id]||"#334155"}" href="${readHash(id, Object.keys(w.versions)[0], w.defaultBook, 1)}" aria-label="Read ${esc(w.title)}"><span class="glyph" aria-hidden="true">${w.glyph}</span><span class="cover-title">${esc(workTitle(id, w))}</span><span class="cover-trad">${esc(tradName(w.tradition))}</span></a><h2>${esc(workTitle(id, w))}</h2><div class="tradition">${esc(tradName(w.tradition))}</div></section>`;}).join("")}</div>
    <div class="shelf-label">${t("On the shelf now")}</div>
    <div class="shelf" id="shelf-grid">${cards}</div>
    <p class="no-results" id="no-results" hidden>${t("No books match —")} <button type="button" id="reset-filters">${t("reset filters")}</button></p>
    <div class="shelf-label">${t("Next shelves")}</div>
    <div class="shelf">${coming}</div>`;
  $("#hero-random").addEventListener("click", randomPassage);
  let activeTradition = "All";
  const applyFilter = () => {
    const q = $("#shelf-filter").value.trim().toLowerCase();
    let shown = 0;
    document.querySelectorAll(".book-card").forEach(card => {
      const ok = (activeTradition === "All" || card.dataset.tradition === activeTradition)
        && (!q || card.dataset.search.includes(q));
      card.style.display = ok ? "" : "none";
      if (ok) shown++;
    });
    $("#no-results").hidden = shown > 0;
  };
  $("#shelf-filter").addEventListener("input", applyFilter);
  const tradPanel = $("#trad-panel"), tradToggle = $("#trad-toggle"), tradSelected = $("#trad-selected");
  const closeTradPanel = () => { tradPanel.hidden = true; tradToggle.setAttribute("aria-expanded", "false"); };
  const syncTraditionUI = () => {
    document.querySelectorAll("[data-filter]").forEach(b =>
      b.setAttribute("aria-pressed", String(b.dataset.filter === activeTradition)));
    tradSelected.hidden = activeTradition === "All";
    if (activeTradition !== "All") tradSelected.textContent = tradName(activeTradition) + " \u00d7";
  };
  const setTradition = tr => { activeTradition = tr; syncTraditionUI(); closeTradPanel(); applyFilter(); };
  document.querySelectorAll("[data-filter]").forEach(btn =>
    btn.addEventListener("click", () => setTradition(btn.dataset.filter)));
  tradSelected.addEventListener("click", () => setTradition("All"));
  tradToggle.addEventListener("click", () => {
    tradPanel.hidden = !tradPanel.hidden;
    tradToggle.setAttribute("aria-expanded", String(!tradPanel.hidden));
  });
  tradPanel.addEventListener("keydown", e => { if (e.key === "Escape") { closeTradPanel(); tradToggle.focus(); } });
  $("#reset-filters").addEventListener("click", () => {
    $("#shelf-filter").value = "";
    setTradition("All");
  });
  window.scrollTo(0, 0);
}


/* ---------- EPUB download (built on-device, opens in Apple Books) ---------- */
const CRC_TABLE = (() => { const t=[]; for(let n=0;n<256;n++){let c=n; for(let k=0;k<8;k++) c=c&1?0xEDB88320^(c>>>1):c>>>1; t[n]=c>>>0;} return t; })();
function crc32(bytes){ let c=0xFFFFFFFF; for(let i=0;i<bytes.length;i++) c=CRC_TABLE[(c^bytes[i])&0xFF]^(c>>>8); return (c^0xFFFFFFFF)>>>0; }
function zipStore(files){ // files: [{name, data:Uint8Array}] stored, no compression
  const enc = new TextEncoder(); const chunks=[]; const central=[]; let offset=0;
  const u16=v=>[v&255,(v>>8)&255], u32=v=>[v&255,(v>>8)&255,(v>>16)&255,(v>>24)&255];
  for (const f of files){
    const name=enc.encode(f.name), crc=crc32(f.data), size=f.data.length;
    const head=new Uint8Array([0x50,0x4B,3,4,20,0,0,0,0,0,0,0,0,0,...u32(crc),...u32(size),...u32(size),...u16(name.length),0,0]);
    chunks.push(head,name,f.data);
    central.push(new Uint8Array([0x50,0x4B,1,2,20,0,20,0,0,0,0,0,0,0,0,0,...u32(crc),...u32(size),...u32(size),...u16(name.length),0,0,0,0,0,0,0,0,0,0,0,0,...u32(offset)]),name);
    offset += head.length + name.length + size;
  }
  const cdSize = central.reduce((a,c)=>a+c.length,0);
  const end = new Uint8Array([0x50,0x4B,5,6,0,0,0,0,...u16(files.length),...u16(files.length),...u32(cdSize),...u32(offset),0,0]);
  return new Blob([...chunks,...central,end],{type:"application/epub+zip"});
}
async function buildEpub(workId, versionId, onlyCode){
  const work=WORKS[workId], version=work.versions[versionId];
  const parsed = version.bookFiles
    ? await loadVersion(workId, versionId, onlyCode)
    : await loadVersion(workId, versionId);
  const codes = version.bookFiles ? [onlyCode] : parsed.order;
  const title = version.bookFiles ? `${bookName(workId,onlyCode)} (${work.title} — ${version.short})`
                                  : `${work.title} — ${version.short}`;
  const enc=new TextEncoder(), escXml=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
  const files=[{name:"mimetype",data:enc.encode("application/epub+zip")}];
  const items=[], spine=[], nav=[];
  let n=0;
  for (const code of codes){
    const book=parsed.books.get(code); if(!book) continue;
    for (const ch of [...book.chapters.keys()].sort((a,b)=>a-b)){
      n++;
      const id=`c${n}`, href=`${id}.xhtml`;
      const verses=[...book.chapters.get(ch).entries()].sort((a,b)=>a[0]-b[0])
        .map(([v,t])=>`<p><sup>${v}</sup> ${escXml(t)}</p>`).join("\n");
      const heading=`${bookName(workId,code)} ${workId==="talmud"?"Daf ":""}${ch}`;
      files.push({name:`OEBPS/${href}`,data:enc.encode(
        `<?xml version="1.0" encoding="utf-8"?><html xmlns="http://www.w3.org/1999/xhtml"><head><title>${escXml(heading)}</title></head><body${version.rtl?' dir="rtl"':""}><h2>${escXml(heading)}</h2>${verses}</body></html>`)});
      items.push(`<item id="${id}" href="${href}" media-type="application/xhtml+xml"/>`);
      spine.push(`<itemref idref="${id}"/>`);
      nav.push(`<li><a href="${href}">${escXml(heading)}</a></li>`);
    }
  }
  files.push({name:"OEBPS/nav.xhtml",data:enc.encode(
    `<?xml version="1.0" encoding="utf-8"?><html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops"><head><title>Contents</title></head><body><nav epub:type="toc"><h1>${escXml(title)}</h1><ol>${nav.join("")}</ol></nav><p>${escXml(version.source||"")}</p></body></html>`)});
  files.push({name:"OEBPS/content.opf",data:enc.encode(
    `<?xml version="1.0" encoding="utf-8"?><package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="uid"><metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:identifier id="uid">urn:holy-shelf:${workId}-${versionId}-${onlyCode||"full"}</dc:identifier><dc:title>${escXml(title)}</dc:title><dc:language>${version.rtl?"he":"en"}</dc:language><meta property="dcterms:modified">2026-12-10T00:00:00Z</meta></metadata><manifest><item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>${items.join("")}</manifest><spine>${spine.join("")}</spine></package>`)});
  files.push({name:"META-INF/container.xml",data:enc.encode(
    `<?xml version="1.0"?><container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles></container>`)});
  const blob=zipStore(files);
  const filename=title.replace(/[^\w\- ]+/g,"").trim().replace(/\s+/g,"-")+".epub";
  const file=new File([blob],filename,{type:"application/epub+zip"});
  return {blob, file, filename, title};
}
let epubCache = {};
async function prepareEpub(workId, versionId, onlyCode){
  const key = workId+"|"+versionId+"|"+(onlyCode||"");
  if (!epubCache[key]) epubCache[key] = buildEpub(workId, versionId, onlyCode);
  return epubCache[key];
}
async function downloadEpub(workId, versionId, onlyCode){
  const key = workId+"|"+versionId+"|"+(onlyCode||"");
  const cached = epubCache[key];
  if (cached && cached.ready){
    // Share synchronously inside the tap — iOS requires the user gesture.
    const {blob, file, filename, title} = cached.ready;
    if (navigator.canShare && navigator.canShare({files:[file]})){
      try{ await navigator.share({files:[file],title}); return; }
      catch(e){ if (e && e.name==="AbortError") return; }
    }
    const a=document.createElement("a");
    a.href=URL.createObjectURL(blob);
    a.download=filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(()=>URL.revokeObjectURL(a.href), 30000);
    toast("Book ready — save it to Apple Books");
    return;
  }
  toast(t("Building your book…"));
  try{
    const built = await prepareEpub(workId, versionId, onlyCode);
    epubCache[key] = {ready: built};
    toast("Book ready — tap Share / Books again");
  }catch(e){
    delete epubCache[key];
    toast("Couldn't build the book — try again");
  }
}

/* ---------- reader ---------- */
let readerState = null;

async function renderReader(workId, versionId, code, chapter, verse){
  const work = WORKS[workId];
  if (!work || !work.versions[versionId]){ renderHome(); return; }
  const version = work.versions[versionId];
  document.title = `${refLabel(workId, code, chapter)} · ${version.short} · The Holy Shelf`;
  app.innerHTML = `<div class="loading">Opening ${esc(work.title)} — ${esc(version.label)}…</div>`;
  let parsed;
  try{ parsed = await loadVersion(workId, versionId, code); }
  catch(e){
    app.innerHTML = `<div class="error-box"><b>That shelf would not open.</b><br>${esc(e.message)}<br>
      <a href="#/">Back to the shelf</a></div>`;
    return;
  }
  if (!parsed.books.has(code)){ code = parsed.order[0]; parsed = await loadVersion(workId, versionId, code); }
  const book = parsed.books.get(code);
  const chapterNums = [...book.chapters.keys()].sort((a,b)=>a-b);
  if (!book.chapters.has(chapter)) chapter = chapterNums[0];
  const compareId = readerState && readerState.workId === workId ? readerState.compareId : "";
  if (readerState && readerState.flowObserver) readerState.flowObserver.disconnect();
  if (readerState && readerState.flowScroll) window.removeEventListener("scroll", readerState.flowScroll);
  readerState = {workId, versionId, code, chapter, compareId, startCode:code, startChapter:chapter};
  const label = savePlace(workId, versionId, code, chapter);

  const versionOptions = Object.entries(work.versions).map(([id,v]) =>
    `<option value="${id}"${id===versionId?" selected":""}>${esc(v.label)}</option>`).join("");
  const compareOptions = `<option value="">${t("No compare")}</option>` +
    Object.entries(work.versions).filter(([id])=>id!==versionId).map(([id,v]) =>
      `<option value="${id}"${id===compareId?" selected":""}>${esc(v.label)}</option>`).join("");
  const bookOptions = parsed.order.map(c =>
    `<option value="${c}"${c===code?" selected":""}>${esc(bookName(workId,c))}</option>`).join("");
  const chapterOptions = chapterNums.map(n =>
    `<option value="${n}"${n===chapter?" selected":""}>${workId==="quran" ? "Surah" : workId==="talmud" ? "Daf" : "Chapter"} ${n}</option>`).join("");

  const sub = bookSub(workId, code);
  app.innerHTML = `
    <div class="reader-head">
      <div class="crumbs"><a href="#/">${LANG === "es" ? "El Estante Sagrado" : "The Holy Shelf"}</a> · ${esc(work.tradition)} · ${esc(version.label)}</div>
      <h1 class="reader-title">${esc(bookName(workId, code))}${workId==="quran" ? "" : " " + chapter}</h1>
      <p class="reader-sub">${sub ? esc(sub) + " · " : ""}${esc(work.title)} — ${esc(version.lang)}</p>
    </div>
    <div class="controls">
      <label>${t("Version")}<select id="ctl-version">${versionOptions}</select></label>
      <label>${t("Compare")}<select id="ctl-compare">${compareOptions}</select></label>
      <label>${workId==="quran" ? "Surah" : "Book"}<select id="ctl-book">${bookOptions}</select></label>
      ${chapterNums.length > 1 ? `<label>${workId==="talmud" ? "Daf (page)" : "Chapter"}<select id="ctl-chapter">${chapterOptions}</select></label>` : ""}
      <span class="spacer"></span>
      <button class="ctl-btn" id="ctl-books" type="button" aria-expanded="false">All ${workId==="quran" ? "surahs" : "books"}</button>
      <button class="ctl-btn" id="ctl-smaller" type="button" aria-label="Smaller text">A−</button>
      <button class="ctl-btn" id="ctl-bigger" type="button" aria-label="Bigger text">A+</button>
      <button class="ctl-btn" id="ctl-bookmark" type="button">🔖 Chapter</button>
      <button class="ctl-btn" id="ctl-mode" type="button">${store.get("holy-shelf-mode","scroll")==="flip" ? "↕ Scroll" : "📖 Flip"}</button>
      <button class="ctl-btn" id="ctl-epub" type="button">⬆ Share / Books${version.bookFiles ? " (this tractate)" : ""}</button>
      <button class="ctl-btn" id="ctl-listen" type="button" aria-expanded="false">▶ ${t("Listen")}</button>
    </div>
    <div class="tts-panel" id="tts-panel" hidden>
      <button class="ctl-btn" id="tts-play" type="button">▶ ${t("Listen")}</button>
      <button class="ctl-btn" id="tts-pause" type="button" disabled>⏸ ${t("Pause")}</button>
      <button class="ctl-btn" id="tts-stop" type="button" disabled>⏹ ${t("Stop")}</button>
      <label>${t("Speed")}<select id="tts-speed">${[0.8,1,1.25,1.5].map(r=>`<option value="${r}"${r===store.get("holy-shelf-tts-rate",1)?" selected":""}>${r}×</option>`).join("")}</select></label>
      <label>${t("Voice")}<select id="tts-voice"></select></label>
      <span class="tts-note" id="tts-note"></span>
    </div>
    <div class="books-panel" id="books-panel" hidden>
      <h3>${esc(work.title)} — ${esc(version.short)}</h3>
      <div class="book-grid">${parsed.order.map(c =>
        `<a href="${readHash(workId, versionId, c, 1)}" class="${c===code?"current":""}">${esc(bookName(workId,c))}${bookSub(workId,c) ? ` <span class="heb">${esc(bookSub(workId,c))}</span>` : ""}</a>`).join("")}
      </div>
      ${chapterNums.length > 1 ? `<div class="chapter-row">${chapterNums.map(n =>
        `<a href="${readHash(workId, versionId, code, n)}" class="${n===chapter?"current":""}">${n}</a>`).join("")}</div>` : ""}
    </div>
    <nav class="chapter-nav-top" id="chapter-nav-top"></nav>
    <article class="chapter-card">
      <h2 id="chapter-heading">${esc(bookName(workId, code))}${workId==="quran" ? "" : " " + chapter}</h2>
      <p class="chapter-note">${workId==="talmud" ? "Talmud pages (dapim) start at 2a — page 1 was the title page in printed editions, so no chapter is missing. " : ""}Tap a verse number to bookmark it. ${esc(t("Keep scrolling — the next chapter loads below."))}</p>
      <div id="chapter-body" class="verses"><div class="loading">Loading…</div></div>
      <div id="flow-sentinel"></div>
    </article>
    <nav class="chapter-nav" id="chapter-nav-bottom"></nav>
    <p class="source-line">${esc(version.source)}</p>`;

  await paintChapter(workId, versionId, code, chapter, compareId, verse);

  $("#ctl-version").addEventListener("change", e =>
    location.hash = readHash(workId, e.target.value, readerState.code, readerState.chapter));
  $("#ctl-compare").addEventListener("change", async e => {
    readerState.compareId = e.target.value;
    await paintChapter(workId, versionId, readerState.code, readerState.chapter, e.target.value, null);
    $("#chapter-heading").scrollIntoView({block:"start"});
  });
  $("#ctl-book").addEventListener("change", e =>
    location.hash = readHash(workId, versionId, e.target.value, 1));
  const chapterSel = $("#ctl-chapter");
  if (chapterSel) chapterSel.addEventListener("change", e =>
    location.hash = readHash(workId, versionId, code, +e.target.value));
  $("#ctl-books").addEventListener("click", e => {
    const panel = $("#books-panel");
    panel.hidden = !panel.hidden;
    e.currentTarget.setAttribute("aria-expanded", String(!panel.hidden));
  });
  $("#ctl-smaller").addEventListener("click", () => bumpFont(-0.08));
  $("#ctl-bigger").addEventListener("click", () => bumpFont(0.08));
  $("#ctl-epub").addEventListener("click", () => downloadEpub(workId, versionId, readerState.code));
  ttsStop();
  $("#ctl-listen").addEventListener("click", e => {
    const panel = $("#tts-panel");
    panel.hidden = !panel.hidden;
    e.currentTarget.setAttribute("aria-expanded", String(!panel.hidden));
    if (!panel.hidden) ttsInitPanel(workId, versionId, verse);
  });
  prepareEpub(workId, versionId, code).then(built => {
    epubCache[workId+"|"+versionId+"|"+(code||"")] = {ready: built};
  }).catch(()=>{});
  $("#ctl-mode").addEventListener("click", async e => {
    const next = store.get("holy-shelf-mode","scroll")==="flip" ? "scroll" : "flip";
    store.set("holy-shelf-mode", next);
    e.currentTarget.textContent = next==="flip" ? "↕ Scroll" : "📖 Flip";
    await paintChapter(workId, versionId, readerState.code, readerState.chapter, readerState.compareId, null);
    $("#chapter-heading").scrollIntoView({block:"start"});
  });
  $("#ctl-bookmark").addEventListener("click", () => {
    const c = readerState.code, n = readerState.chapter;
    toggleBookmark({id:`${workId}/${versionId}/${c}/${n}`,
      label:`${work.title} · ${version.short} · ${refLabel(workId, c, n)}`,
      hash:readHash(workId, versionId, c, n)});
  });
  if (!verse) window.scrollTo(0, 0);
}


/* ---------- read aloud (built-in voice) ---------- */
const TTS_LANG = {English:"en",Spanish:"es",Hebrew:"he",Arabic:"ar",German:"de",French:"fr",Italian:"it",Latin:"la",Sanskrit:"hi",Pali:"hi",Chinese:"zh",Japanese:"ja"};
let tts = {queue:[], idx:0, playing:false, paused:false, keepAlive:null, lang:"en", startVerse:null};
function ttsAvailable(){ return "speechSynthesis" in window && "SpeechSynthesisUtterance" in window; }
function ttsVoicesFor(lang){
  if (!ttsAvailable()) return [];
  const all = speechSynthesis.getVoices();
  const match = all.filter(v => (v.lang||"").toLowerCase().startsWith(lang));
  return match.length ? match : [];
}
function ttsFillVoices(){
  const sel = $("#tts-voice"); if (!sel) return;
  const voices = ttsVoicesFor(tts.lang);
  const saved = store.get("holy-shelf-tts-voice-"+tts.lang, "");
  sel.innerHTML = voices.map(v =>
    `<option value="${esc(v.name)}"${v.name===saved?" selected":""}>${esc(v.name)} (${esc(v.lang)})</option>`).join("");
  sel.disabled = !voices.length;
  const note = $("#tts-note");
  if (note) note.textContent = voices.length ? "" : t("No voice for this language on this device — using the default voice.");
}
function ttsInitPanel(workId, versionId, verse){
  tts.workId = workId; tts.versionId = versionId;
  // Deep-link verse only applies while still on the chapter it pointed at.
  tts.startVerse = verse && readerState && readerState.code === readerState.startCode &&
    readerState.chapter === readerState.startChapter ? verse : null;
  tts.lang = TTS_LANG[WORKS[workId].versions[versionId].lang] || "en";
  if (!ttsAvailable()){
    const note = $("#tts-note"); if (note) note.textContent = t("Read aloud is not available in this browser.");
    ["#tts-play","#tts-pause","#tts-stop","#tts-speed","#tts-voice"].forEach(id=>{ const el=$(id); if(el) el.disabled=true; });
    return;
  }
  ttsFillVoices();
  speechSynthesis.onvoiceschanged = ttsFillVoices; // iOS loads voices async
  $("#tts-play").onclick = ttsPlay;
  $("#tts-pause").onclick = ttsPauseResume;
  $("#tts-stop").onclick = ttsStop;
  $("#tts-speed").onchange = e => store.set("holy-shelf-tts-rate", +e.target.value);
  $("#tts-voice").onchange = e => store.set("holy-shelf-tts-voice-"+tts.lang, e.target.value);
}
function ttsChunks(text){
  // iOS/Chrome cut off long utterances — split long verses at sentence ends.
  const clean = text.replace(/\s+/g," ").trim();
  if (clean.length <= 220) return [clean];
  const parts = clean.match(/[^.!?;:…]+[.!?;:…]+["'»)]?\s*|[^.!?;:…]+$/g) || [clean];
  const out = []; let cur = "";
  for (const part of parts){
    if ((cur + part).length > 220 && cur){ out.push(cur.trim()); cur = part; }
    else cur += part;
    while (cur.length > 280){ const cut = cur.lastIndexOf(" ", 280); out.push(cur.slice(0,cut).trim()); cur = cur.slice(cut+1); }
  }
  if (cur.trim()) out.push(cur.trim());
  return out.filter(Boolean);
}
function ttsQueueFrom(verses){
  const queue = [];
  for (const v of verses){
    const text = (v.text||"").trim();
    if (!text) continue;
    if (/^\[.*\]$/.test(text)) continue; // skip bracketed titles / stage directions
    for (const chunk of ttsChunks(text))
      queue.push({code:v.code, chapter:v.chapter, verse:v.v, text:chunk});
  }
  return queue;
}
function ttsBuildQueue(){
  const verses = (readerState && readerState.verses) || [];
  let start = 0;
  if (tts.startVerse){
    const i = verses.findIndex(v => v.code === readerState.startCode &&
      v.chapter === readerState.startChapter && v.v >= tts.startVerse);
    if (i >= 0) start = i;
  } else {
    // start at the first verse visible on screen (main version in compare mode)
    const els = document.querySelectorAll(`#chapter-body .verse[data-version="${tts.versionId}"]`);
    for (const el of els){
      if (el.getBoundingClientRect().bottom > 120){
        const i = verses.findIndex(v => v.code === el.dataset.code &&
          v.chapter === +el.dataset.chapter && v.v === +el.dataset.verse);
        if (i >= 0) start = i;
        break;
      }
    }
  }
  tts.versesQueued = verses.length;
  return ttsQueueFrom(verses.slice(start));
}
function ttsHighlight(item){
  document.querySelectorAll(".verse.tts-current").forEach(el => el.classList.remove("tts-current"));
  if (!item) return;
  const el = document.querySelector(
    `#chapter-body .verse[data-version="${tts.versionId}"][data-code="${item.code}"][data-chapter="${item.chapter}"][data-verse="${item.verse}"]`);
  if (el){ el.classList.add("tts-current"); el.scrollIntoView({block:"center", behavior:"smooth"}); }
}
function ttsSetButtons(){
  const play = $("#tts-play"), pause = $("#tts-pause"), stop = $("#tts-stop");
  if (play) play.disabled = tts.playing;
  if (pause){ pause.disabled = !tts.playing; pause.textContent = tts.paused ? "▶ " + t("Resume") : "⏸ " + t("Pause"); }
  if (stop) stop.disabled = !tts.playing;
}
async function ttsSpeakNext(){
  if (!tts.playing) return;
  if (tts.idx >= tts.queue.length){
    // Continuous flow: pull the next chapter in and keep reading.
    const before = (readerState && readerState.verses || []).length;
    if (await appendNextChapter()){
      tts.queue.push(...ttsQueueFrom(readerState.verses.slice(before)));
      if (tts.playing && tts.idx < tts.queue.length){ ttsSpeakNext(); return; }
    }
    ttsStop(); return;
  }
  const item = tts.queue[tts.idx];
  ttsHighlight(item);
  const u = new SpeechSynthesisUtterance(item.text);
  u.lang = tts.lang;
  u.rate = store.get("holy-shelf-tts-rate", 1);
  const voices = ttsVoicesFor(tts.lang);
  const saved = store.get("holy-shelf-tts-voice-"+tts.lang, "");
  const voice = voices.find(v => v.name === saved) || voices[0];
  if (voice) u.voice = voice;
  u.onend = () => { if (tts.playing && !tts.paused){ tts.idx++; ttsSpeakNext(); } };
  u.onerror = e => { if (e.error !== "interrupted" && e.error !== "canceled" && tts.playing){ tts.idx++; ttsSpeakNext(); } };
  speechSynthesis.speak(u);
}
function ttsPlay(){
  if (!ttsAvailable()) return;
  speechSynthesis.cancel(); // clear any stuck queue (iOS)
  tts.queue = ttsBuildQueue();
  tts.idx = 0; tts.playing = true; tts.paused = false;
  ttsSetButtons();
  clearInterval(tts.keepAlive);
  // Chrome/Android pause long speech after ~15s; nudge it awake.
  tts.keepAlive = setInterval(() => {
    if (tts.playing && !tts.paused && speechSynthesis.speaking){ speechSynthesis.pause(); speechSynthesis.resume(); }
  }, 10000);
  ttsSpeakNext(); // called from tap = user gesture iOS requires
}
function ttsPauseResume(){
  if (!ttsAvailable() || !tts.playing) return;
  if (tts.paused){ tts.paused = false; speechSynthesis.resume(); }
  else { tts.paused = true; speechSynthesis.pause(); }
  ttsSetButtons();
}
function ttsStop(){
  tts.playing = false; tts.paused = false; tts.idx = 0; tts.queue = [];
  clearInterval(tts.keepAlive);
  if (ttsAvailable()) speechSynthesis.cancel();
  ttsHighlight(null);
  ttsSetButtons();
}
window.addEventListener("hashchange", ttsStop);

function verseHtml(workId, versionId, code, chapter, verse, rtl){
  const id = `${workId}/${versionId}/${code}/${chapter}:${verse.v}`;
  const marked = isBookmarked(id) ? " bookmarked" : "";
  return `<p class="verse${marked}" data-version="${esc(versionId)}" data-code="${esc(code)}" data-chapter="${chapter}" data-verse="${verse.v}">
    <button class="vnum" type="button" data-bookmark="${esc(id)}"
      data-label="${esc(WORKS[workId].title + " · " + WORKS[workId].versions[versionId].short + " · " + refLabel(workId, code, chapter, verse.v))}"
      data-hash="${esc(readHash(workId, versionId, code, chapter, verse.v))}"
      title="Bookmark this verse">${verse.v}</button><span${rtl ? ' class="rtl"' : ""}>${esc(verse.text)}</span></p>`;
}

async function chapterSectionHtml(workId, versionId, code, chapter, compareId, first){
  const work = WORKS[workId];
  const parsed = await loadVersion(workId, versionId, code);
  const verses = (parsed.books.has(code) && parsed.books.get(code).chapters.get(chapter)) || [];
  const rtl = !!work.versions[versionId].rtl;
  const heading = first ? "" :
    `<h2 class="chapter-divider">${esc(bookName(workId, code))}${workId==="quran" ? "" : " " + chapter}</h2>`;
  let inner;
  if (!compareId){
    inner = verses.map(v => verseHtml(workId, versionId, code, chapter, v, rtl)).join("");
  } else {
    let other = null;
    try{ other = await loadVersion(workId, compareId, code); }catch(e){ /* fall through */ }
    const otherVerses = other && other.books.has(code) && other.books.get(code).chapters.has(chapter)
      ? other.books.get(code).chapters.get(chapter) : null;
    if (!otherVerses){
      inner = `<p class="chapter-note">${esc(work.versions[compareId].label)} does not carry this ${workId==="quran" ? "surah" : "book/chapter"} — showing ${esc(work.versions[versionId].short)} alone.</p>` +
        verses.map(v => verseHtml(workId, versionId, code, chapter, v, rtl)).join("");
    } else {
      const otherMap = new Map(otherVerses.map(v => [v.v, v]));
      const nums = [...new Set([...verses.map(v=>v.v), ...otherVerses.map(v=>v.v)])].sort((a,b)=>a-b);
      const mainMap = new Map(verses.map(v => [v.v, v]));
      const otherRtl = !!work.versions[compareId].rtl;
      inner =
        (first ? `<div class="compare-head"><span>${esc(work.versions[versionId].label)}</span><span>${esc(work.versions[compareId].label)}</span></div>` : "") +
        nums.map(n => `<div class="compare-row">
          <div>${mainMap.has(n) ? verseHtml(workId, versionId, code, chapter, mainMap.get(n), rtl) : ""}</div>
          <div>${otherMap.has(n) ? verseHtml(workId, compareId, code, chapter, otherMap.get(n), otherRtl) : ""}</div>
        </div>`).join("") +
        (first ? `<p class="source-line">${esc(work.versions[compareId].source)}</p>` : "");
    }
  }
  return {
    html:`<section class="chapter-section" data-code="${esc(code)}" data-chapter="${chapter}">${heading}${inner}</section>`,
    verses: verses.map(v => ({code, chapter, v:v.v, text:v.text}))
  };
}
function bindVerseBookmarks(root){
  root.querySelectorAll("[data-bookmark]").forEach(btn => {
    btn.addEventListener("click", () => {
      toggleBookmark({id:btn.dataset.bookmark, label:btn.dataset.label, hash:btn.dataset.hash});
      btn.closest(".verse").classList.toggle("bookmarked", isBookmarked(btn.dataset.bookmark));
    });
  });
}
function navLink(workId, versionId, target, dirLabel, cls){
  if (!target) return "<span></span>";
  return `<a class="${cls}" data-code="${esc(target[0])}" data-chapter="${target[1]}" href="${readHash(workId, versionId, target[0], target[1])}"><span class="dir">${dirLabel}</span>${esc(refLabel(workId, target[0], target[1]))}</a>`;
}
function updateChapterNav(){
  if (!readerState || !readerState.flat) return;
  const {workId, versionId, flat} = readerState;
  const cur = flat.findIndex(([c,n]) => c === readerState.code && n === readerState.chapter);
  const top = $("#chapter-nav-top"), bottom = $("#chapter-nav-bottom");
  if (top) top.innerHTML =
    navLink(workId, versionId, flat[cur - 1], "← " + t("Previous chapter"), "nav-prev") +
    navLink(workId, versionId, flat[cur + 1], t("Next chapter") + " →", "nav-next");
  if (bottom) bottom.innerHTML =
    navLink(workId, versionId, flat[readerState.flowFirst - 1], "← " + t("Previous"), "nav-prev") +
    navLink(workId, versionId, flat[readerState.flowLast + 1], t("Next") + " →", "nav-next");
  // If the target chapter is already loaded below/above, scroll to it instead of reloading.
  document.querySelectorAll("#chapter-nav-top a, #chapter-nav-bottom a").forEach(a => {
    a.addEventListener("click", e => {
      const sec = document.querySelector(
        `.chapter-section[data-code="${a.dataset.code}"][data-chapter="${a.dataset.chapter}"]`);
      if (sec){ e.preventDefault(); sec.scrollIntoView({block:"start", behavior:"smooth"}); }
    });
  });
}
function updateSentinel(){
  const sentinel = $("#flow-sentinel");
  if (!sentinel || !readerState || !readerState.flat) return;
  if (store.get("holy-shelf-mode","scroll") === "flip" && !readerState.compareId){
    sentinel.innerHTML = ""; return;
  }
  const next = readerState.flat[readerState.flowLast + 1];
  if (!next){
    sentinel.innerHTML = `<p class="flow-end">${esc(t("End of this text."))}</p>`;
    return;
  }
  sentinel.innerHTML =
    `<button class="flow-next" type="button">${esc(t("Next chapter"))}: ${esc(refLabel(readerState.workId, next[0], next[1]))} ↓</button>`;
  sentinel.querySelector(".flow-next").addEventListener("click", async () => {
    await appendNextChapter();
    const sec = document.querySelector(
      `.chapter-section[data-code="${next[0]}"][data-chapter="${next[1]}"]`);
    if (sec) sec.scrollIntoView({block:"start", behavior:"smooth"});
  });
}
async function appendNextChapter(){
  if (!readerState || !readerState.flat || readerState.flowLoading) return false;
  if (store.get("holy-shelf-mode","scroll") === "flip" && !readerState.compareId) return false;
  const next = readerState.flat[readerState.flowLast + 1];
  if (!next) return false;
  const token = readerState.flowToken;
  readerState.flowLoading = true;
  const sentinel = $("#flow-sentinel");
  if (sentinel) sentinel.innerHTML = `<p class="flow-end">${esc(t("Loading next chapter…"))}</p>`;
  try{
    const sec = await chapterSectionHtml(readerState.workId, readerState.versionId,
      next[0], next[1], readerState.compareId, false);
    if (!readerState || readerState.flowToken !== token) return false;
    const body = $("#chapter-body");
    if (!body) return false;
    body.insertAdjacentHTML("beforeend", sec.html);
    bindVerseBookmarks(body.lastElementChild);
    readerState.verses.push(...sec.verses);
    readerState.flowLast++;
    updateChapterNav();
    return true;
  } finally {
    if (readerState && readerState.flowToken === token){
      readerState.flowLoading = false;
      updateSentinel();
    }
  }
}
async function maybeAppendChapters(){
  // Keep a buffer of reading below the fold; short chapters (Tao) chain several.
  for (let i = 0; i < 24; i++){
    const sentinel = $("#flow-sentinel");
    if (!sentinel || !readerState) return;
    if (sentinel.getBoundingClientRect().top > window.innerHeight + 700) return;
    if (!await appendNextChapter()) return;
  }
}
function flowOnScroll(){
  if (!readerState || readerState.flowRaf) return;
  readerState.flowRaf = requestAnimationFrame(() => {
    if (!readerState) return;
    readerState.flowRaf = null;
    const sections = document.querySelectorAll(".chapter-section");
    let current = null;
    for (const sec of sections){
      if (sec.getBoundingClientRect().top <= window.innerHeight * 0.35) current = sec;
      else break;
    }
    if (!current) return;
    const code = current.dataset.code, chapter = +current.dataset.chapter;
    if (code === readerState.code && chapter === readerState.chapter) return;
    // Crossed into a new chapter: update place without reloading or stopping read-aloud.
    const bookChanged = code !== readerState.code;
    readerState.code = code; readerState.chapter = chapter;
    const {workId, versionId} = readerState;
    document.title = `${refLabel(workId, code, chapter)} · ${WORKS[workId].versions[versionId].short} · The Holy Shelf`;
    const title = $(".reader-title");
    if (title) title.textContent = bookName(workId, code) + (workId === "quran" ? "" : " " + chapter);
    const heading = $("#chapter-heading");
    if (heading) heading.textContent = bookName(workId, code) + (workId === "quran" ? "" : " " + chapter);
    const bookSel = $("#ctl-book"); if (bookSel) bookSel.value = code;
    const chapterSel = $("#ctl-chapter");
    if (chapterSel){
      if (bookChanged){
        const parsed = cache.get(workId + "/" + versionId);
        const nums = parsed && parsed.books.has(code)
          ? [...parsed.books.get(code).chapters.keys()].sort((a,b)=>a-b) : [chapter];
        chapterSel.innerHTML = nums.map(n =>
          `<option value="${n}">${workId==="quran" ? "Surah" : workId==="talmud" ? "Daf" : "Chapter"} ${n}</option>`).join("");
      }
      chapterSel.value = String(chapter);
    }
    savePlace(workId, versionId, code, chapter);
    history.replaceState(null, "", readHash(workId, versionId, code, chapter));
    updateChapterNav();
  });
}
async function paintChapter(workId, versionId, code, chapter, compareId, highlightVerse){
  const body = $("#chapter-body");
  if (!body) return;
  if (readerState && readerState.flowObserver) readerState.flowObserver.disconnect();
  if (readerState && readerState.flowScroll) window.removeEventListener("scroll", readerState.flowScroll);
  const token = readerState ? (readerState.flowToken = (readerState.flowToken || 0) + 1) : 0;
  const parsed = await loadVersion(workId, versionId, code);
  if (readerState && readerState.flowToken !== token) return;
  const flat = flatChapters(parsed);
  const idx = Math.max(0, flat.findIndex(([c,n]) => c === code && n === chapter));
  if (readerState){
    readerState.flat = flat;
    readerState.flowFirst = idx;
    readerState.flowLast = idx;
    readerState.code = code; readerState.chapter = chapter;
    readerState.compareId = compareId;
  }
  const sec = await chapterSectionHtml(workId, versionId, code, chapter, compareId, true);
  if (readerState && readerState.flowToken !== token) return;
  body.innerHTML = sec.html;
  if (readerState) readerState.verses = sec.verses;

  if (!compareId && store.get("holy-shelf-mode","scroll")==="flip"){
    const nodes=[...body.querySelectorAll(".verse")];
    const pages=[]; let page=[], chars=0;
    for (const node of nodes){
      const len=node.textContent.length;
      if (page.length && chars+len>1500){ pages.push(page); page=[]; chars=0; }
      page.push(node); chars+=len;
    }
    if (page.length) pages.push(page);
    body.innerHTML="";
    const track=document.createElement("div"); track.className="flip-track";
    pages.forEach((pg,i)=>{
      const el=document.createElement("div"); el.className="flip-page";
      pg.forEach(node=>el.appendChild(node));
      const num=document.createElement("div"); num.className="flip-num";
      num.textContent=`${i+1} / ${pages.length}`;
      el.appendChild(num); track.appendChild(el);
    });
    body.appendChild(track);
    track.addEventListener("click", e=>{
      if (e.target.closest("button")) return;
      const r=track.getBoundingClientRect(), x=e.clientX-r.left;
      const dir = x>r.width*0.6 ? 1 : x<r.width*0.4 ? -1 : 0;
      if (dir) track.scrollBy({left:dir*r.width,behavior:"smooth"});
    });
  }
  bindVerseBookmarks(body);
  updateChapterNav();
  updateSentinel();
  if (highlightVerse){
    const el = body.querySelector(`.chapter-section .verse[data-version="${versionId}"][data-verse="${highlightVerse}"]`);
    if (el){
      el.classList.add("hl");
      setTimeout(() => el.scrollIntoView({block:"center", behavior:"smooth"}), 60);
    }
  }
  // Continuous flow (scroll mode; compare included, flip excluded).
  if (readerState && (compareId || store.get("holy-shelf-mode","scroll") !== "flip")){
    readerState.flowScroll = flowOnScroll;
    window.addEventListener("scroll", flowOnScroll, {passive:true});
    const sentinel = $("#flow-sentinel");
    if (sentinel && "IntersectionObserver" in window){
      readerState.flowObserver = new IntersectionObserver(entries => {
        if (entries.some(e => e.isIntersecting)) maybeAppendChapters();
      }, {rootMargin:"700px 0px"});
      readerState.flowObserver.observe(sentinel);
    }
    maybeAppendChapters();
  }
}
function bumpFont(delta){
  const cur = store.get("holy-shelf-font", 1.16);
  const next = Math.min(1.7, Math.max(0.92, +(cur + delta).toFixed(2)));
  store.set("holy-shelf-font", next);
  document.documentElement.style.setProperty("--read-size", next + "rem");
}

/* ---------- search ---------- */
function normalize(s){
  return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f\u0591-\u05c7\u064b-\u0652]/g, "");
}
function renderSearch(params){
  document.title = "Search · The Holy Shelf";
  if (params.get("mode") === "meaning") return renderMeaningSearch(params);
  const q = params.get("q") || "";
  const scope = params.get("scope") || "all";
  const scopeOptions = [`<option value="all"${scope==="all"?" selected":""}>Every shelf, every version</option>`];
  for (const [workId, work] of Object.entries(WORKS))
    for (const [versionId, v] of Object.entries(work.versions))
      scopeOptions.push(`<option value="${workId}/${versionId}"${scope===workId+"/"+versionId?" selected":""}>${esc(work.title)} — ${esc(v.short)}</option>`);
  app.innerHTML = `
    <h1 class="page-title">${t("Search the shelf")}</h1>
    <div class="search-modes">
      <a class="btn" href="#/search${q ? "?q=" + encodeURIComponent(q) : ""}">${t("Exact words")}</a>
      <a class="btn ghost" href="#/search?mode=meaning${q ? "&q=" + encodeURIComponent(q) : ""}">${t("By meaning")}</a>
    </div>
    <p class="page-sub">Full-text search across the Bible, Torah &amp; Tanakh, and Qur'an.
    Searching every version downloads each text once, then it is instant.</p>
    <form class="search-form" id="search-form">
      <input type="search" id="search-q" placeholder="Try: love thy neighbour · burning bush · mercy" value="${esc(q)}" autocomplete="off">
      <select id="search-scope" aria-label="Search scope">${scopeOptions.join("")}</select>
      <button class="btn" type="submit">Search</button>
    </form>
    <div id="search-results">${q ? '<div class="loading">Searching…</div>' : '<div class="empty">Type a word or phrase to search the full texts.</div>'}</div>`;
  $("#search-form").addEventListener("submit", e => {
    e.preventDefault();
    const query = $("#search-q").value.trim();
    const sc = $("#search-scope").value;
    location.hash = `#/search?q=${encodeURIComponent(query)}&scope=${encodeURIComponent(sc)}`;
  });
  $("#search-q").focus();
  if (q) runSearch(q, scope);
}

async function runSearch(q, scope){
  const box = $("#search-results");
  const targets = [];
  for (const [workId, work] of Object.entries(WORKS))
    for (const versionId of Object.keys(work.versions))
      if (scope === workId + "/" + versionId) targets.push([workId, versionId]);
      else if (scope === "all" && !work.versions[versionId].bookFiles) targets.push([workId, versionId]);
  const needle = normalize(q);
  const results = [];
  for (const [workId, versionId] of targets){
    if (box) box.innerHTML = `<div class="loading">Searching ${esc(WORKS[workId].title)} — ${esc(WORKS[workId].versions[versionId].short)}… (${results.length} found so far)</div>`;
    let parsed;
    try{ parsed = await loadVersion(workId, versionId); }catch(e){ continue; }
    for (const code of parsed.order){
      const book = parsed.books.get(code);
      for (const [chapter, verses] of [...book.chapters.entries()].sort((a,b)=>a[0]-b[0])){
        for (const verse of verses){
          if (normalize(verse.text).includes(needle)){
            results.push({workId, versionId, code, chapter, verse});
            if (results.length >= 300) break;
          }
        }
        if (results.length >= 300) break;
      }
      if (results.length >= 300) break;
    }
    if (results.length >= 300) break;
  }
  if (!box) return;
  if (!results.length){
    box.innerHTML = `<div class="empty">No matches for “${esc(q)}” in that scope.<br>
      Older translations spell things their own way — try a shorter word.</div>`;
    return;
  }
  const pattern = new RegExp("(" + q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig");
  box.innerHTML = `<p class="page-sub">${results.length}${results.length>=300 ? "+" : ""} match${results.length===1?"":"es"} for “${esc(q)}”</p>` +
    results.map(r => `<a class="result" href="${readHash(r.workId, r.versionId, r.code, r.chapter, r.verse.v)}">
      <span class="ref">${esc(WORKS[r.workId].title)} · ${esc(WORKS[r.workId].versions[r.versionId].short)} · ${esc(refLabel(r.workId, r.code, r.chapter, r.verse.v))}</span><br>
      ${esc(r.verse.text).replace(pattern, "<mark>$1</mark>")}</a>`).join("");
}


/* ---------- meaning search (semantic, in-browser) ---------- */
/* Small embedding model (all-MiniLM-L6-v2, quantized) runs in the visitor's
   browser via Transformers.js; passage index is a static file set.
   Nothing is downloaded until the visitor opens Meaning mode and searches.
   Index covers one version per work per language (English + Spanish);
   Talmud/Yerushalmi are excluded, same as keyword search-all. */
const MEANING_MODEL_MB = 23;      // quantized model download, cached by browser
const MEANING_INDEX_MB = 18;      // passage index download, cached by browser
let meaningState = null;          // {extractor, meta, vec, dim, pcaMean, pcaComp}
let meaningLoading = null;

async function fetchB64GzBytes(files){
  // Index payloads ship as base64 fragments (push size limits): join the
  // fragments first, then decode + gunzip once.
  const texts = await Promise.all([].concat(files).map(async f => {
    const res = await fetch(f);
    if (!res.ok) throw new Error("Could not load " + f + " (" + res.status + ")");
    return res.text();
  }));
  const bin = atob(texts.join("").replace(/\s+/g, ""));
  const bytes = Uint8Array.from(bin, c => c.charCodeAt(0));
  const ds = new DecompressionStream("gzip");
  const writer = ds.writable.getWriter();
  writer.write(bytes); writer.close();
  const reader = ds.readable.getReader();
  const parts = []; let total = 0;
  for (;;){
    const {done, value} = await reader.read();
    if (done) break;
    parts.push(value); total += value.length;
  }
  const out = new Uint8Array(total); let off = 0;
  for (const p of parts){ out.set(p, off); off += p.length; }
  return out;
}

async function loadMeaning(status){
  if (meaningState) return meaningState;
  if (meaningLoading) return meaningLoading;
  meaningLoading = (async () => {
    status(t("Loading the meaning index…"));
    const manifest = await (await fetch("data/meaning/manifest.json")).json();
    const [metaBytes, pcaBytes, vecBytes] = await Promise.all([
      fetchB64GzBytes(manifest.meta),
      fetchB64GzBytes(manifest.pca),
      fetchB64GzBytes(manifest.parts)
    ]);
    const meta = JSON.parse(new TextDecoder().decode(metaBytes));
    const pca = new Float32Array(pcaBytes.buffer, pcaBytes.byteOffset, pcaBytes.byteLength / 4);
    const vec = new Int8Array(vecBytes.buffer, vecBytes.byteOffset, vecBytes.byteLength);
    status(t("Loading the language model…") + " (~" + MEANING_MODEL_MB + " MB, " + t("first time only") + ")");
    const {pipeline} = await import("https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1/+esm");
    const extractor = await pipeline("feature-extraction", "Xenova/all-MiniLM-L6-v2", {
      dtype: "q8",
      progress_callback: p => {
        if (p && p.status === "progress" && p.total)
          status(t("Loading the language model…") + " " + Math.round(100 * p.loaded / p.total) + "%");
      }
    });
    meaningState = {extractor, meta, vec, dim: manifest.dim, count: manifest.count,
                    meanEN: pca.subarray(0, 384), meanES: pca.subarray(384, 768),
                    pcaComp: pca.subarray(768)};
    return meaningState;
  })();
  try{ return await meaningLoading; }
  catch(e){ meaningLoading = null; throw e; }
}

async function runMeaningSearch(q, mlang){
  const box = $("#search-results");
  const status = msg => { if (box) box.innerHTML = `<div class="loading">${esc(msg)}</div>`; };
  let st;
  try{ st = await loadMeaning(status); }
  catch(e){
    if (box) box.innerHTML = `<div class="empty">${esc(t("Meaning search could not load."))}<br>${esc(e.message || e)}<br>
      <a href="#/search?q=${encodeURIComponent(q)}">${esc(t("Try keyword search instead"))}</a></div>`;
    return;
  }
  status(t("Searching by meaning…"));
  const out = await st.extractor(q, {pooling: "mean", normalize: true});
  const qv = out.data;                       // 384-d unit vector
  // Per-language centering (see index builder): pick the mean matching the
  // question's language; guess from common words when searching both.
  const qLang = mlang !== "all" ? mlang
    : (/[áéíóúñ¿¡]/i.test(q) || /\b(el|la|los|las|de|que|y|en|una?|del|por|con|para|como|dios)\b/i.test(q) ? "ES" : "EN");
  const mean = qLang === "ES" ? st.meanES : st.meanEN;
  const centered = new Float32Array(384); let cn = 0;
  for (let i = 0; i < 384; i++){ centered[i] = qv[i] - mean[i]; cn += centered[i] * centered[i]; }
  cn = Math.sqrt(cn) || 1;
  const dim = st.dim, proj = new Float32Array(dim);
  for (let d = 0; d < dim; d++){
    let s = 0; const base = d * 384;
    for (let i = 0; i < 384; i++) s += (centered[i] / cn) * st.pcaComp[base + i];
    proj[d] = s;
  }
  let norm = 0; for (const x of proj) norm += x * x;
  norm = Math.sqrt(norm) || 1;
  for (let d = 0; d < dim; d++) proj[d] /= norm;
  const {meta, vec, count} = st;
  const scores = new Float32Array(count);
  for (let i = 0; i < count; i++){
    if (mlang !== "all" && meta.versions[meta.v[i]][2] !== mlang){ scores[i] = -2; continue; }
    let s = 0; const base = i * dim;
    for (let d = 0; d < dim; d++) s += proj[d] * vec[base + d];
    scores[i] = s / 127;
  }
  const order = [...scores.keys()].sort((a, b) => scores[b] - scores[a]);
  const perVersion = {}, results = [];
  for (const i of order){
    if (scores[i] <= 0.05 || results.length >= 40) break;
    const vi = meta.v[i];
    perVersion[vi] = (perVersion[vi] || 0) + 1;
    if (perVersion[vi] > 4) continue;        // no single text floods the list
    results.push(i);
  }
  if (!box) return;
  if (!results.length){
    box.innerHTML = `<div class="empty">${esc(t("No close passages found. Try describing the idea in other words."))}</div>`;
    return;
  }
  box.innerHTML = `<p class="page-sub">${results.length} ${esc(t("passages closest in meaning to"))} “${esc(q)}”</p>` +
    results.map(i => {
      const [workId, versionId] = meta.versions[meta.v[i]];
      const code = meta.books[meta.b[i]], chapter = meta.c[i], verse = meta.verse[i];
      const work = WORKS[workId];
      const short = work && work.versions[versionId] ? work.versions[versionId].short : versionId;
      const title = work ? work.title : workId;
      return `<a class="result" href="${readHash(workId, versionId, code, chapter, verse)}">
        <span class="ref">${esc(title)} · ${esc(short)} · ${esc(refLabel(workId, code, chapter, verse))} · ${esc(t("match"))} ${scores[i].toFixed(2)}</span><br>
        ${esc(meta.s[i])}…</a>`;
    }).join("");
}

function renderMeaningSearch(params){
  const q = params.get("q") || "";
  const mlang = params.get("mlang") || "all";
  app.innerHTML = `
    <h1 class="page-title">${t("Search the shelf")}</h1>
    <div class="search-modes">
      <a class="btn ghost" href="#/search${q ? "?q=" + encodeURIComponent(q) : ""}">${t("Exact words")}</a>
      <a class="btn" href="#/search?mode=meaning${q ? "&q=" + encodeURIComponent(q) : ""}">${t("By meaning")}</a>
    </div>
    <p class="page-sub">${t("Search by idea, not exact words — describe a theme and get the closest passages across the shelf, in English and Spanish. It runs in your browser; your question is not sent anywhere. First search downloads a small language model (~23 MB) plus the passage index (~13 MB), then both are cached. The model is English-trained, so English questions work best; Spanish texts are included. Talmud is not included, same as keyword search-all.")}</p>
    <form class="search-form" id="search-form">
      <input type="search" id="search-q" placeholder="${t("Try: forgiving someone who hurt you · grief and loss · the beginning of the world")}" value="${esc(q)}" autocomplete="off">
      <select id="search-mlang" aria-label="Language">
        <option value="all"${mlang === "all" ? " selected" : ""}>${t("English + Spanish")}</option>
        <option value="EN"${mlang === "EN" ? " selected" : ""}>English</option>
        <option value="ES"${mlang === "ES" ? " selected" : ""}>Español</option>
      </select>
      <button class="btn" type="submit">${t("Search")}</button>
    </form>
    <div id="search-results">${q
      ? (meaningState ? '<div class="loading">' + t("Searching by meaning…") + "</div>"
                      : '<div class="empty">' + t("Tap Search to load the model and run this question.") + "</div>")
      : '<div class="empty">' + t("Describe an idea to find passages about it.") + "</div>"}</div>`;
  $("#search-form").addEventListener("submit", e => {
    e.preventDefault();
    const query = $("#search-q").value.trim();
    const ml = $("#search-mlang").value;
    if (!query) return;
    const target = `#/search?mode=meaning&q=${encodeURIComponent(query)}&mlang=${encodeURIComponent(ml)}`;
    if (location.hash === target) runMeaningSearch(query, ml);
    else { location.hash = target; if (meaningState) runMeaningSearch(query, ml); else pendingMeaning = [query, ml]; }
  });
  $("#search-q").focus();
  if (q && meaningState) runMeaningSearch(q, mlang);
  else if (q && pendingMeaning && pendingMeaning[0] === q){ const p = pendingMeaning; pendingMeaning = null; runMeaningSearch(p[0], p[1]); }
}
let pendingMeaning = null;

/* ---------- bookmarks page ---------- */
function renderBookmarks(){
  document.title = "Bookmarks · The Holy Shelf";
  const list = bookmarks();
  app.innerHTML = `
    <h1 class="page-title">${t("Bookmarks")}</h1>
    <p class="page-sub">Saved on this device only.</p>
    <div style="margin-top:20px">${list.length ? list.map((b,i) => `
      <div class="bookmark-row">
        <a class="result" href="${esc(b.hash)}"><span class="ref">🔖</span> ${esc(b.label)}</a>
        <button type="button" data-remove="${i}" aria-label="Remove bookmark">Remove</button>
      </div>`).join("")
      : `<div class="empty">Nothing bookmarked yet.<br>Open any chapter and tap a verse number, or the 🔖 Chapter button.</div>`}
    </div>`;
  app.querySelectorAll("[data-remove]").forEach(btn => btn.addEventListener("click", () => {
    const list2 = bookmarks();
    list2.splice(+btn.dataset.remove, 1);
    store.set("holy-shelf-bookmarks", list2);
    renderBookmarks();
  }));
  window.scrollTo(0, 0);
}

/* ---------- random ---------- */
async function randomPassage(){
  const workIds = Object.keys(WORKS);
  const workId = workIds[Math.floor(Math.random() * workIds.length)];
  const versionIds = Object.keys(WORKS[workId].versions);
  const versionId = versionIds[Math.floor(Math.random() * versionIds.length)];
  toast("Opening a random passage…");
  try{
    const version = WORKS[workId].versions[versionId];
    let parsed = await loadVersion(workId, versionId,
      version.bookOrder ? version.bookOrder[Math.floor(Math.random() * version.bookOrder.length)] : undefined);
    const loaded = parsed.order.filter(c => parsed.books.has(c));
    const code = loaded[Math.floor(Math.random() * loaded.length)];
    const chapters = [...parsed.books.get(code).chapters.keys()];
    const chapter = chapters[Math.floor(Math.random() * chapters.length)];
    const verses = parsed.books.get(code).chapters.get(chapter);
    const verse = verses[Math.floor(Math.random() * verses.length)];
    location.hash = readHash(workId, versionId, code, chapter, verse.v);
  }catch(e){ toast("That shelf would not open — try again"); }
}

/* ---------- router / chrome ---------- */
function renderPizza(){
  document.title = "The Pizza Bible — The Holy Shelf";
  app.innerHTML = `
    <div class="hero">
      <div class="kicker">🍕 Pizza · In copyright · Buy the book</div>
      <h1>The Pizza Bible</h1>
      <p class="lede">By Tony Gemignani — 12-time world pizza champion of Tony's Pizza
      Napoletana in San Francisco. The world's favorite pizza styles, from Neapolitan,
      deep-dish, wood-fired, Sicilian, calzones and focaccia to New York, New Haven,
      Detroit, and more: nine regional styles, 75+ recipes, starters, dough, and how
      to rig a home oven like a pro.</p>
      <p class="lede">This one is a living author's book (Ten Speed Press, 2014), so unlike
      the rest of the shelf we can't host the text — go buy it and support the man.</p>
      <div class="hero-actions">
        <a class="btn" href="https://www.amazon.com/dp/1607746050" target="_blank" rel="noopener">Buy on Amazon</a>
        <a class="btn ghost" href="https://tonyspizzanapoletana.com/tonys-books/" target="_blank" rel="noopener">Tony's books page</a>
        <a class="btn ghost" href="https://tonyspizzanapoletana.com/about/" target="_blank" rel="noopener">Tony's Pizza Napoletana</a>
      </div>
      <p class="lede"><a href="#/">← Back to the shelf</a> &nbsp;<a href="https://orlandochaidez.com/arcade/cooking-papa/" aria-label="🍕" style="text-decoration:none">🍕</a></p>
    </div>`;
  window.scrollTo(0, 0);
}

function renderScientology(){
  document.title = "Scientology — the basics · The Holy Shelf";
  app.innerHTML = `
    <div class="hero">
      <div class="kicker">🌋 Scientology · In copyright · Summary + links</div>
      <h1>Scientology — the basics</h1>
      <p class="lede">Founded by <b>L. Ron Hubbard</b> (1911–1986), an American pulp
      science-fiction writer — by Guinness World Records' count the most published
      author ever, with over a thousand books and lectures. He published
      <i>Dianetics</i> in 1950, and the first Church of Scientology followed in 1953–54.</p>
      <p class="lede"><b>What they learn:</b> each person is an immortal spiritual being
      called a <b>thetan</b>. Painful experiences leave recordings in the "reactive mind"
      called <b>engrams</b>, which cause irrational behavior. Through counseling called
      <b>auditing</b> — often holding the cans of an <b>E-meter</b>, a device that measures
      skin resistance — a person works to erase engrams and reach the state of
      <b>Clear</b>, then further levels called <b>Operating Thetan (OT)</b>, aimed at
      regaining spiritual abilities. The moral code is Hubbard's <i>Way to Happiness</i>:
      take care of yourself, be faithful, don't steal, don't murder, and so on.</p>
      <p class="lede"><b>The Xenu story:</b> in the confidential OT III materials,
      Hubbard wrote that 75 million years ago a galactic ruler named <b>Xenu</b> brought
      billions of beings to Earth (then called Teegeeack), destroyed them at volcanoes
      with hydrogen bombs, and their traumatized spirits — "body thetans" — still cling
      to people today and are addressed in advanced auditing. The Church neither
      confirms nor discusses these materials publicly and describes its teachings as
      a path of spiritual practice; critics and many former members describe the
      organization very differently. Wikipedia is linked below; for the Church's own side, go to their website at scientology.com — read both and decide.</p>
      <p class="lede">Hubbard's books are all in copyright, so unlike the rest of the
      shelf we can't host the texts. This summary is our own words.</p>
      <div class="hero-actions">
        <a class="btn" href="https://en.wikipedia.org/wiki/Scientology" target="_blank" rel="noopener">Wikipedia: Scientology</a>
        <a class="btn ghost" href="https://en.wikipedia.org/wiki/Xenu" target="_blank" rel="noopener">Wikipedia: Xenu</a>
      </div>
      <p class="lede"><a href="#/">← Back to the shelf</a></p>
    </div>`;
  window.scrollTo(0, 0);
}

function renderJW(){
  document.title = "Jehovah's Witnesses — the basics · The Holy Shelf";
  app.innerHTML = `
    <div class="hero">
      <div class="kicker">🗼 Jehovah's Witnesses · In copyright · Summary + links</div>
      <h1>Jehovah's Witnesses — the basics</h1>
      <p class="lede">A Christian movement that began in the 1870s in Pennsylvania with
      <b>Charles Taze Russell</b> and his Bible study group; the name Jehovah's Witnesses
      was adopted in 1931 under Joseph Rutherford. About 9 million active members
      worldwide, known for door-to-door preaching and the magazines
      <i>The Watchtower</i> and <i>Awake!</i></p>
      <p class="lede"><b>What they learn:</b> God's name is <b>Jehovah</b> and should be
      used; Jesus is God's Son and first creation, not part of a Trinity; the Holy
      Spirit is God's active force. The soul is not immortal — the dead are unconscious
      until resurrection. A small group of 144,000 will rule in heaven with Christ;
      everyone else faithful hopes to live forever on a restored paradise Earth.
      Satan rules the present world system, which God will soon replace at
      <b>Armageddon</b>. They stay politically neutral — no voting, no military service,
      no saluting flags — and decline blood transfusions on biblical grounds. Holidays
      like Christmas and birthdays aren't celebrated; the one annual observance is the
      Memorial of Christ's death.</p>
      <p class="lede">Their Bible is the <b>New World Translation</b> (1950–2013), which
      restores the name Jehovah throughout and translates key verses their way — John 1:1
      reads "the Word was a god." It's in copyright, so unlike the rest of the shelf we
      can't host it. Critics and former members describe the organization and its
      disfellowshipping practice very differently from how the Witnesses describe
      themselves. Wikipedia is linked below; for their own side, go to their website
      at jw.org — read both and decide.</p>
      <div class="hero-actions">
        <a class="btn" href="https://en.wikipedia.org/wiki/Jehovah%27s_Witnesses" target="_blank" rel="noopener">Wikipedia: Jehovah's Witnesses</a>
        <a class="btn ghost" href="https://en.wikipedia.org/wiki/New_World_Translation" target="_blank" rel="noopener">Wikipedia: New World Translation</a>
      </div>
      <p class="lede"><a href="#/">← Back to the shelf</a></p>
    </div>`;
  window.scrollTo(0, 0);
}

function renderNagHammadi(){
  document.title = "Nag Hammadi — the basics · The Holy Shelf";
  app.innerHTML = `
    <div class="hero">
      <div class="kicker">🏺 Gnosticism · Summary + links</div>
      <h1>Nag Hammadi — the basics</h1>
      <p class="lede">In December 1945, an Egyptian farmer digging for fertilizer near
      the town of <b>Nag Hammadi</b> struck a sealed clay jar holding 13 leather-bound
      books — 52 ancient texts in <b>Coptic</b>, translated from Greek originals of the
      100s–300s AD. They are the scriptures of the <b>Gnostics</b>, early Christians
      whose version of the faith was declared heresy and whose books were ordered
      destroyed; someone buried these instead. Some pages were burned for kindling
      before scholars got to them.</p>
      <p class="lede"><b>What's inside:</b> the <b>Gospel of Thomas</b> — 114 sayings of
      Jesus with no miracles, no crucifixion, no resurrection story; the
      <b>Gospel of Philip</b>, with Mary Magdalene as Jesus' closest companion; the
      <b>Gospel of Truth</b>; the <b>Apocryphon of John</b>, a secret creation story
      where the God of Genesis is a flawed lesser being, the Demiurge; and
      <b>Thunder, Perfect Mind</b>, a poem spoken by a divine female voice:
      "I am the first and the last."</p>
      <p class="lede"><b>What they learn:</b> the material world is a prison made by an
      ignorant creator; a divine spark of the true, unknowable God is trapped in each
      person; salvation comes not by faith or sacrifice but by <b>gnosis</b> — secret
      knowledge of who you really are and where you came from. Jesus, in these texts,
      is mostly a revealer of that knowledge.</p>
      <p class="lede">The Coptic originals are ancient and free, and since 2025 there
      are English translations committed to the public domain (Samuel Zinner, edited
      by Mark M. Mattison, and Mattison's own) — so the texts themselves are now on
      the shelf, batch by batch. This summary is our own words.</p>
      <div class="hero-actions">
        <a class="btn" href="#/read/naghammadi/zinner/NHTHOMAS/1">📖 Read the texts on the shelf</a>
        <a class="btn ghost" href="https://en.wikipedia.org/wiki/Nag_Hammadi_library" target="_blank" rel="noopener">Wikipedia: Nag Hammadi library</a>
        <a class="btn ghost" href="https://en.wikipedia.org/wiki/Gospel_of_Thomas" target="_blank" rel="noopener">Wikipedia: Gospel of Thomas</a>
      </div>
      <p class="lede"><a href="#/">← Back to the shelf</a></p>
    </div>`;
  window.scrollTo(0, 0);
}

function renderPentecostal(){
  document.title = "Pentecostalism — the basics · The Holy Shelf";
  app.innerHTML = `
    <div class="hero">
      <div class="kicker">🔥 Pentecostal · Summary + links</div>
      <h1>Pentecostalism — the basics</h1>
      <p class="lede">The fastest-growing branch of Christianity on Earth — about
      600 million people — born in 1906 at a run-down mission on <b>Azusa Street</b>
      in Los Angeles, led by <b>William J. Seymour</b>, a Black preacher and the son
      of formerly enslaved people. Black, white, Latino, and Asian worshipers prayed
      together there years before that was normal anywhere else in America.</p>
      <p class="lede"><b>What they learn:</b> the Bible is the authority, and the
      <b>Holy Spirit</b> still moves like He did at Pentecost in Acts 2 — speaking in
      <b>tongues</b>, prophecy, divine healing, miracles today, not just back then.
      Most teach a born-again conversion, water baptism, and a second experience
      called the <b>baptism in the Holy Spirit</b>, with tongues as the sign. Worship
      is loud, musical, hands raised, whole-body. Many expect Jesus to return soon.</p>
      <p class="lede">There's no Pentecostal holy book beyond the Bible itself — it's
      a movement, not a text tradition. Its close cousin, the charismatic movement,
      carried the same gifts into Catholic, Anglican, and mainline churches from the
      1960s on. Critics question some healing claims and prosperity-gospel preachers;
      supporters point to transformed lives and explosive growth across Latin America,
      Africa, and Asia. Read both sides below.</p>
      <div class="hero-actions">
        <a class="btn" href="https://en.wikipedia.org/wiki/Pentecostalism" target="_blank" rel="noopener">Wikipedia: Pentecostalism</a>
        <a class="btn ghost" href="https://en.wikipedia.org/wiki/Azusa_Street_Revival" target="_blank" rel="noopener">Wikipedia: Azusa Street Revival</a>
      </div>
      <p class="lede"><a href="#/">← Back to the shelf</a></p>
    </div>`;
  window.scrollTo(0, 0);
}

function renderMennonite(){
  document.title = "Mennonites — the basics · The Holy Shelf";
  app.innerHTML = `
    <div class="hero">
      <div class="kicker">🕊 Mennonite · Summary + links</div>
      <h1>Mennonites — the basics</h1>
      <p class="lede">Born in the Radical Reformation of the 1520s, named for
      <b>Menno Simons</b>, a Dutch priest who left the Catholic Church. Their core
      idea: baptism is for <b>believing adults</b>, not babies — which got thousands
      of them drowned, burned, and beheaded by both Catholics and other Protestants.
      The <b>Martyrs Mirror</b> on this shelf is largely their story.</p>
      <p class="lede"><b>What they learn:</b> the Bible read plainly, discipleship
      over doctrine, <b>nonresistance</b> — no war, no violence, love your enemies
      literally. Separation from the state, simple living, mutual aid: when disaster
      hits, Mennonite Central Committee shows up with relief before governments do.
      Their confessions — <b>Schleitheim (1527)</b> and <b>Dordrecht (1632)</b> —
      are short and readable.</p>
      <p class="lede">About 2 million worldwide. The spectrum runs from Old Order
      horse-and-buggy communities (cousins of the Amish, who split from them in 1693)
      to fully modern urban churches. The thread through all of it: peace as a way
      of life, not just a belief.</p>
      <div class="hero-actions">
        <a class="btn" href="https://en.wikipedia.org/wiki/Mennonites" target="_blank" rel="noopener">Wikipedia: Mennonites</a>
        <a class="btn ghost" href="https://en.wikipedia.org/wiki/Schleitheim_Confession" target="_blank" rel="noopener">Wikipedia: Schleitheim Confession</a>
      </div>
      <p class="lede"><a href="#/">← Back to the shelf</a></p>
    </div>`;
  window.scrollTo(0, 0);
}

function renderBaptist(){
  document.title = "Baptists — the basics · The Holy Shelf";
  app.innerHTML = `
    <div class="hero">
      <div class="kicker">💧 Baptist · Summary + links</div>
      <h1>Baptists — the basics</h1>
      <p class="lede">Born around 1609 among English Separatists in Amsterdam, shaped
      by <b>John Smyth</b> and <b>Thomas Helwys</b>. Two ideas define them:
      <b>believer's baptism</b> — only people who profess faith get baptized, by
      immersion — and <b>soul liberty</b> — no government or church can force
      anyone's conscience. Helwys told King James exactly that in 1612 and died in
      prison for it.</p>
      <p class="lede"><b>What they learn:</b> the Bible alone, every local church
      independent, no bishops over them. That independence is why Baptists range
      from tiny country churches to megachurches, and why they split and multiply
      constantly. About 100 million worldwide; in the US they're the largest
      Protestant family, and Black Baptist churches carried the civil rights
      movement — Martin Luther King Jr. was a Baptist preacher.</p>
      <p class="lede">Their classic book is already on this shelf:
      <b>The Pilgrim's Progress</b> by John Bunyan, a Baptist tinker who wrote it
      in prison for preaching without a license. The <b>1689 London Baptist
      Confession</b> is their Westminster-style statement of faith.</p>
      <div class="hero-actions">
        <a class="btn" href="https://en.wikipedia.org/wiki/Baptists" target="_blank" rel="noopener">Wikipedia: Baptists</a>
        <a class="btn ghost" href="https://en.wikipedia.org/wiki/1689_Baptist_Confession_of_Faith" target="_blank" rel="noopener">Wikipedia: 1689 Confession</a>
      </div>
      <p class="lede"><a href="#/">← Back to the shelf</a></p>
    </div>`;
  window.scrollTo(0, 0);
}

function renderOrthodox(){
  document.title = "Eastern Orthodoxy — the basics · The Holy Shelf";
  app.innerHTML = `
    <div class="hero">
      <div class="kicker">☦ Eastern Orthodox · Summary + links</div>
      <h1>Eastern Orthodoxy — the basics</h1>
      <p class="lede">The church of the Greek-speaking East, split from Rome in the
      <b>Great Schism of 1054</b> — over the pope's authority and one Latin word,
      <i>filioque</i>, added to the Creed. About 220 million people, mostly in
      Greece, Russia, Ukraine, the Balkans, and the Middle East. They call
      themselves simply <b>the Church</b>, unchanged since the apostles.</p>
      <p class="lede"><b>What they learn:</b> salvation is <b>theosis</b> — becoming
      by grace what God is by nature. Worship is the <b>Divine Liturgy</b> of St.
      John Chrysostom (4th century), sung start to finish, incense, icons
      everywhere — icons aren't decoration, they're "windows into heaven."
      Priests can marry. The spiritual path is <b>hesychasm</b>: stillness and the
      <b>Jesus Prayer</b> — "Lord Jesus Christ, Son of God, have mercy on me" —
      repeated until it prays itself in the heart.</p>
      <p class="lede">Their great prayer anthology is the <b>Philokalia</b>
      (compiled 1782 from centuries of desert fathers), and its story-form is
      <b>The Way of a Pilgrim</b>, a Russian wanderer learning unceasing prayer.
      The standard English Philokalia is still in copyright, so this card links
      out instead of shelving it.</p>
      <div class="hero-actions">
        <a class="btn" href="https://en.wikipedia.org/wiki/Eastern_Orthodox_Church" target="_blank" rel="noopener">Wikipedia: Eastern Orthodox Church</a>
        <a class="btn ghost" href="https://en.wikipedia.org/wiki/Philokalia" target="_blank" rel="noopener">Wikipedia: Philokalia</a>
      </div>
      <p class="lede"><a href="#/">← Back to the shelf</a></p>
    </div>`;
  window.scrollTo(0, 0);
}

function renderShinto(){
  document.title = "Shinto — the basics · The Holy Shelf";
  app.innerHTML = `
    <div class="hero">
      <div class="kicker">⛩ Shinto · Summary + links</div>
      <h1>Shinto — the basics</h1>
      <p class="lede">Japan's native way, older than Buddhism's arrival in the 6th
      century. No founder, no holy book in the Western sense, no commandments.
      The world is full of <b>kami</b> — spirits in mountains, rivers, trees,
      ancestors, even remarkable people. The sun goddess <b>Amaterasu</b> is
      ancestress of the imperial family.</p>
      <p class="lede"><b>What they learn:</b> purity over sin. <b>Tsumi</b> is
      pollution or misfortune, washed away by <b>harae</b> purification — water,
      salt, ritual. You visit a <b>jinja</b> (shrine), bow twice, clap twice, bow
      once, leave an offering. Festivals (<b>matsuri</b>) carry the kami through
      the streets. Most Japanese practice Shinto for beginnings (births, weddings,
      New Year) and Buddhism for endings (funerals) without seeing a contradiction.</p>
      <p class="lede">The two great chronicles are already on this shelf:
      <b>Kojiki</b> (712, the myths) and <b>Nihongi</b> (720, myths into history).
      The ritual prayers, the <b>norito</b>, survive in the Engi-shiki (927); the
      standard English translation is still in copyright, so this card links out.</p>
      <div class="hero-actions">
        <a class="btn" href="https://en.wikipedia.org/wiki/Shinto" target="_blank" rel="noopener">Wikipedia: Shinto</a>
        <a class="btn ghost" href="https://en.wikipedia.org/wiki/Kami" target="_blank" rel="noopener">Wikipedia: Kami</a>
      </div>
      <p class="lede"><a href="#/">← Back to the shelf</a></p>
    </div>`;
  window.scrollTo(0, 0);
}

function renderShaker(){
  document.title = "Shakers — the basics · The Holy Shelf";
  app.innerHTML = `
    <div class="hero">
      <div class="kicker">🪑 Shaker · Summary + links</div>
      <h1>Shakers — the basics</h1>
      <p class="lede">Officially the <b>United Society of Believers in Christ's
      Second Appearing</b>, founded by <b>Mother Ann Lee</b>, a Manchester factory
      worker who came to America in 1774. "Shakers" because worship meant shaking,
      dancing, singing, and speaking in tongues — ecstasy as a group exercise.</p>
      <p class="lede"><b>What they learn:</b> God is both Father and Mother; Christ
      returned in Mother Ann. <b>Celibacy</b> for everyone, communal property,
      confession of sins, pacifism, and radical equality — women led alongside men
      from day one. Their motto: "Hands to work, hearts to God." The furniture,
      architecture, and seed packets were so perfect that "Shaker style" still
      sells today; the song "Simple Gifts" is theirs.</p>
      <p class="lede">Celibacy plus no converts meant decline: from ~6,000 members
      in the 1840s to a handful today at Sabbathday Lake, Maine. They adopted
      orphans and took in anyone willing to live the life. No Shaker holy book
      beyond the Bible — their Millennial Laws governed daily life down to how to
      hang a chair.</p>
      <div class="hero-actions">
        <a class="btn" href="https://en.wikipedia.org/wiki/Shakers" target="_blank" rel="noopener">Wikipedia: Shakers</a>
        <a class="btn ghost" href="https://en.wikipedia.org/wiki/Ann_Lee" target="_blank" rel="noopener">Wikipedia: Ann Lee</a>
      </div>
      <p class="lede"><a href="#/">← Back to the shelf</a></p>
    </div>`;
  window.scrollTo(0, 0);
}

function renderCoptic(){
  document.title = "Coptic Christianity — the basics · The Holy Shelf";
  app.innerHTML = `
    <div class="hero">
      <div class="kicker">☥ Coptic Orthodox · Summary + links</div>
      <h1>Coptic Christianity — the basics</h1>
      <p class="lede">Egypt's church, founded by tradition by <b>St. Mark</b> in
      Alexandria around AD 42. "Copt" just means Egyptian. They split from the rest
      of Christendom at the <b>Council of Chalcedon (451)</b> over how to describe
      Christ's nature — a fight both sides now mostly admit was about words.</p>
      <p class="lede"><b>What they learn:</b> the ancient faith, unchanged. The
      <b>desert fathers</b> — Anthony the Great, Pachomius — invented Christian
      monasticism in Egypt's deserts; every monk and nun since is copying them.
      Liturgy in <b>Coptic</b>, the last stage of the ancient Egyptian language,
      plus Arabic. Fasting about 210 days a year. The <b>Agpeya</b> book of hours
      structures daily prayer. Pope Tawadros II leads from Alexandria — a pope
      older than Rome's claim.</p>
      <p class="lede">About 10-15 million, mostly in Egypt, where they've survived
      1,400 years as a minority with periodic persecution, martyrs included — the
      2015 ISIS beheading of 21 Coptic workers in Libya made them known worldwide.
      The <b>Nag Hammadi</b> texts on this shelf were buried by Coptic monks.</p>
      <div class="hero-actions">
        <a class="btn" href="https://en.wikipedia.org/wiki/Coptic_Orthodox_Church" target="_blank" rel="noopener">Wikipedia: Coptic Orthodox Church</a>
        <a class="btn ghost" href="https://en.wikipedia.org/wiki/Desert_Fathers" target="_blank" rel="noopener">Wikipedia: Desert Fathers</a>
      </div>
      <p class="lede"><a href="#/">← Back to the shelf</a></p>
    </div>`;
  window.scrollTo(0, 0);
}

function renderQuaker(){
  document.title = "Quakers — the basics · The Holy Shelf";
  app.innerHTML = `
    <div class="hero">
      <div class="kicker">🕯 Quaker · Summary + links</div>
      <h1>Quakers — the basics</h1>
      <p class="lede">The <b>Religious Society of Friends</b>, founded by
      <b>George Fox</b> in 1650s England. "Quaker" started as an insult — Fox told
      a judge to tremble at the word of God, and the judge mocked him as a quaker.
      They kept it.</p>
      <p class="lede"><b>What they learn:</b> the <b>Inner Light</b> — "that of God
      in everyone." No priests, no sacraments, no creed. Worship is <b>silent
      waiting</b> until someone is moved to speak. Testimonies: peace, equality,
      simplicity, integrity, community. They refused oaths and hat-honoring,
      called everyone "thee" and "thou" (plain speech — no flattery titles),
      and got jailed and beaten for it.</p>
      <p class="lede">William Penn founded Pennsylvania as a Quaker holy
      experiment. Quakers led abolition, prison reform, and women's suffrage;
      two Nobel Peace Prizes. About 400,000 today. <b>George Fox's Journal</b>
      is already on this shelf, both volumes.</p>
      <div class="hero-actions">
        <a class="btn" href="https://en.wikipedia.org/wiki/Quakers" target="_blank" rel="noopener">Wikipedia: Quakers</a>
        <a class="btn ghost" href="https://en.wikipedia.org/wiki/Inner_light" target="_blank" rel="noopener">Wikipedia: Inner Light</a>
      </div>
      <p class="lede"><a href="#/">← Back to the shelf</a></p>
    </div>`;
  window.scrollTo(0, 0);
}

function renderSamaritan(){
  document.title = "Samaritans — the basics · The Holy Shelf";
  app.innerHTML = `
    <div class="hero">
      <div class="kicker">⛰ Samaritan · Summary + links</div>
      <h1>Samaritans — the basics</h1>
      <p class="lede">Yes, the Good Samaritan people are still here — about
      <b>800 of them</b>, split between Mount Gerizim near Nablus and Holon,
      Israel. They claim descent from the northern Israelite tribes who never
      left when Assyria conquered the north in 722 BC. Jews historically said
      they were foreign settlers; genetics says both stories hold some truth.</p>
      <p class="lede"><b>What they learn:</b> only the <b>Torah</b> — their own
      Samaritan Pentateuch, in their own ancient Hebrew script — and nothing
      after it: no Prophets, no Talmud. The holy place isn't Jerusalem, it's
      <b>Mount Gerizim</b>, where they still slaughter the Passover lamb every
      year exactly as Exodus commands, white robes, roasted whole, eaten in
      haste. Their tenth commandment (in their counting) orders the Gerizim altar.</p>
      <p class="lede">Once maybe a million strong, they were nearly wiped out by
      Byzantine and later persecutions — down to 146 people in 1919. The
      comeback to 800 is one of the great survival stories. Their high priest
      still leads from Gerizim.</p>
      <div class="hero-actions">
        <a class="btn" href="https://en.wikipedia.org/wiki/Samaritans" target="_blank" rel="noopener">Wikipedia: Samaritans</a>
        <a class="btn ghost" href="https://en.wikipedia.org/wiki/Samaritan_Pentateuch" target="_blank" rel="noopener">Wikipedia: Samaritan Pentateuch</a>
      </div>
      <p class="lede"><a href="#/">← Back to the shelf</a></p>
    </div>`;
  window.scrollTo(0, 0);
}

function route(){
  const raw = location.hash.replace(/^#/, "") || "/";
  const [path, query] = raw.split("?");
  const params = new URLSearchParams(query || "");
  const parts = path.split("/").filter(Boolean);
  if (parts[0] === "read" && parts.length >= 5){
    renderReader(parts[1], parts[2], parts[3], +parts[4] || 1, params.get("v") ? +params.get("v") : null);
  } else if (parts[0] === "pentecostal"){
    renderPentecostal();
  } else if (parts[0] === "mennonite"){
    renderMennonite();
  } else if (parts[0] === "baptist"){
    renderBaptist();
  } else if (parts[0] === "orthodox"){
    renderOrthodox();
  } else if (parts[0] === "shinto"){
    renderShinto();
  } else if (parts[0] === "shaker"){
    renderShaker();
  } else if (parts[0] === "coptic"){
    renderCoptic();
  } else if (parts[0] === "quaker"){
    renderQuaker();
  } else if (parts[0] === "samaritan"){
    renderSamaritan();
  } else if (parts[0] === "nag-hammadi"){
    renderNagHammadi();
  } else if (parts[0] === "jw"){
    renderJW();
  } else if (parts[0] === "scientology"){
    renderScientology();
  } else if (parts[0] === "pizza"){
    renderPizza();
  } else if (parts[0] === "search"){
    renderSearch(params);
  } else if (parts[0] === "bookmarks"){
    renderBookmarks();
  } else {
    renderHome();
  }
}
window.addEventListener("hashchange", route);
document.addEventListener("keydown", e => {
  if (!readerState || /INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) return;
  const nav = document.querySelectorAll("#chapter-nav-top a").length
    ? document.querySelectorAll("#chapter-nav-top a")
    : document.querySelectorAll(".chapter-nav a");
  if (e.key === "ArrowLeft" && nav[0]) location.hash = nav[0].getAttribute("href");
  if (e.key === "ArrowRight" && nav[nav.length - 1]) location.hash = nav[nav.length - 1].getAttribute("href");
});
$("#btn-random").addEventListener("click", randomPassage);
function paintChrome(){
  $("#btn-random").textContent = t("Random");
  $("#btn-theme").textContent = t("Theme");
  $("#btn-lang").textContent = LANG === "es" ? "EN" : "ES";
  document.querySelectorAll(".top-link").forEach(a => {
    a.textContent = t(a.getAttribute("href") === "#/search" ? "Search" : "Bookmarks");
  });
  document.documentElement.lang = LANG;
  const brand = document.querySelector(".brand");
  if (brand) brand.innerHTML = `<span class="brand-mark" aria-hidden="true">✦</span> ${LANG === "es" ? "El Estante Sagrado" : "The Holy Shelf"}`;
}
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
syncLangUrl();
$("#btn-lang").addEventListener("click", () => {
  LANG = LANG === "es" ? "en" : "es";
  store.set("holy-shelf-lang", LANG);
  syncLangUrl();
  paintChrome(); route();
});
paintChrome();
$("#btn-theme").addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  store.set("holy-shelf-theme", next);
});
document.documentElement.dataset.theme = store.get("holy-shelf-theme", "light");
document.documentElement.style.setProperty("--read-size", store.get("holy-shelf-font", 1.16) + "rem");
route();
