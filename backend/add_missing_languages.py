"""
Add important missing languages to the dataset.
These are well-known languages that users will search for.
Run: python add_missing_languages.py
"""
import json, os

DATA_DIR = os.path.join(os.path.dirname(__file__), "app", "data", "languages")

# Important languages to add — real ISO codes, real data
MISSING = [
    {
        "code": "san", "name": "Sanskrit", "native_name": "संस्कृतम्",
        "script": "Deva", "region": "Asia", "countries": ["India", "Nepal"],
        "speakers": 25000, "status": "endangered", "family": "Indo-European",
        "sub_family": "Indo-Aryan", "iso_639_3": "san",
        "description": "Sanskrit is the classical language of Indian civilization and the liturgical language of Hinduism, Buddhism, and Jainism. It is one of the oldest documented members of the Indo-European family.",
        "sample_sentence": "अहं संस्कृतं पठामि।",
        "sample_translation": "I study Sanskrit.",
        "sound_system": {
            "phonetics": {
                "vowel_inventory": "14 vowels (short/long pairs + diphthongs)",
                "consonant_inventory": "33 consonants organized by place and manner of articulation",
                "phoneme_count": 48,
                "unique_sounds": ["Retroflex stops /ʈ, ɖ/", "Aspirated series /kʰ, gʱ/", "Visarga /h/", "Anusvara /m̃/"]
            },
            "phonology": {
                "tonal": False,
                "syllable_structure": "(C)(C)(C)V(C)(C)",
                "phonological_rules": ["Sandhi (external and internal)", "Vowel gradation (guṇa/vṛddhi)", "Retroflexion spreading"]
            }
        },
        "writing_system": {
            "script": {
                "name": "Devanagari (historically also Brahmi, Grantha, Siddham)",
                "code": "Deva", "type": "abugida", "direction": "left-to-right",
                "character_count": 47
            },
            "orthography": {
                "spelling_system": "Perfectly phonemic — every sound has one symbol",
                "diacritics": ["Chandrabindu (nasalization)", "Anusvara", "Visarga", "Virama"]
            }
        },
        "grammar_system": {
            "syntax": {"word_order": "SOV (free word order due to case system)"},
            "agreement_and_case": {
                "case_count": 8,
                "case_system": {
                    "nominative": "kartā (subject)",
                    "accusative": "karma (direct object)",
                    "instrumental": "karaṇa (by/with)",
                    "dative": "sampradāna (to/for)",
                    "ablative": "apādāna (from)",
                    "genitive": "sambandha (of/possessive)",
                    "locative": "adhikaraṇa (in/on/at)",
                    "vocative": "sambodhana (address)"
                },
                "gender_system": "Three genders: masculine, feminine, neuter",
                "number_system": "Three numbers: singular, dual, plural"
            },
            "tense_aspect_mood": {
                "tense_system": ["Present (laṭ)", "Past (laṅ)", "Perfect (liṭ)", "Aorist (luṅ)", "Future (lṛṭ)", "Periphrastic future (luṭ)"],
                "mood_types": ["Indicative", "Imperative (loṭ)", "Optative (liṅ)", "Benedictive (āśīrliṅ)", "Conditional (lṛṅ)"],
                "negation_strategy": "na (not) — preverbal particle"
            }
        },
        "word_system": {
            "morphemes": {
                "morphological_type": "Highly fusional with agglutinative compounds",
                "root_structure": "Root (dhātu) + suffix system; ~2,000 verbal roots",
                "affixation_types": ["Prefixes (upasarga)", "Suffixes (pratyaya)", "Verb conjugation paradigms"]
            },
            "vocabulary": {
                "numeral_system": "Base-10 (decimal)",
                "number_words": {"1": "एकम् (ekam)", "2": "द्वे (dve)", "3": "त्रीणि (trīṇi)", "4": "चत्वारि (catvāri)", "5": "पञ्च (pañca)", "10": "दश (daśa)", "100": "शतम् (śatam)", "1000": "सहस्रम् (sahasram)"},
                "basic_greetings": {"hello": "नमस्ते (namaste)", "goodbye": "पुनर्मिलामः (punarmilāmaḥ)", "thank you": "धन्यवादः (dhanyavādaḥ)"},
                "loanword_sources": ["Vedic Sanskrit", "Prakrits (borrowed back)", "Modern coinages for technology"]
            }
        },
        "time_system": {
            "evolution": {
                "language_family_tree": "Indo-European → Indo-Iranian → Indo-Aryan → Sanskrit",
                "ancestor_language": "Proto-Indo-Iranian → Proto-Indo-European",
                "origin_period": "~1500 BCE (Rigveda, oldest text)",
                "major_periods": ["Vedic Sanskrit (1500-500 BCE)", "Classical Sanskrit (500 BCE-1000 CE)", "Medieval Sanskrit (1000-1800)", "Modern Sanskrit revival"]
            }
        },
        "social_system": {
            "culture": {
                "cultural_concepts": {
                    "dharma": "cosmic law and duty",
                    "karma": "action and its consequences",
                    "moksha": "liberation from the cycle of rebirth",
                    "yoga": "discipline/union"
                },
                "oral_traditions": ["Vedic chanting", "Shloka recitation", "Sanskrit drama (Kalidasa)"]
            }
        },
        "cognitive_system": {
            "acquisition": {
                "learning_difficulty": "Very difficult for English speakers",
                "common_challenges": ["8-case system", "Sandhi rules", "Dual number", "Complex verb conjugation", "Compound words (samāsa)"],
                "typical_learning_hours": 2200
            }
        }
    },
    {
        "code": "lat", "name": "Latin", "native_name": "Lingua Latīna",
        "script": "Latn", "region": "Europe", "countries": ["Vatican City", "Italy"],
        "speakers": 0, "status": "extinct", "family": "Indo-European",
        "sub_family": "Italic", "iso_639_3": "lat",
        "description": "Latin is the classical language of ancient Rome and the ancestor of all Romance languages. It remains the official language of the Vatican and is widely studied in academia.",
        "sample_sentence": "Veni, vidi, vici.",
        "sample_translation": "I came, I saw, I conquered.",
        "grammar_system": {
            "syntax": {"word_order": "SOV (free word order due to case system)"},
            "agreement_and_case": {
                "case_count": 6,
                "case_system": {"nominative": "subject", "genitive": "possession", "dative": "indirect object", "accusative": "direct object", "ablative": "separation/means", "vocative": "address"},
                "gender_system": "Three genders: masculine, feminine, neuter",
                "number_system": "Singular and plural"
            },
            "tense_aspect_mood": {
                "tense_system": ["Present", "Imperfect", "Future", "Perfect", "Pluperfect", "Future Perfect"],
                "mood_types": ["Indicative", "Subjunctive", "Imperative"],
                "negation_strategy": "nōn (not)"
            }
        },
        "time_system": {
            "evolution": {
                "language_family_tree": "Indo-European → Italic → Latino-Faliscan → Latin",
                "origin_period": "~7th century BCE",
                "major_periods": ["Old Latin (7-2c BCE)", "Classical Latin (1c BCE–2c CE)", "Late Latin (3-6c CE)", "Medieval Latin (6-14c CE)", "Renaissance Latin", "New Latin"]
            }
        }
    },
    {
        "code": "grc", "name": "Ancient Greek", "native_name": "Ἑλληνική",
        "script": "Grek", "region": "Europe", "countries": ["Greece"],
        "speakers": 0, "status": "extinct", "family": "Indo-European",
        "sub_family": "Hellenic", "iso_639_3": "grc",
        "description": "Ancient Greek was the language of Homer, Plato, and Aristotle. It is the foundation of Western philosophy, science, and democracy.",
        "sample_sentence": "γνῶθι σεαυτόν",
        "sample_translation": "Know thyself"
    },
    {
        "code": "pli", "name": "Pali", "native_name": "पालि",
        "script": "Deva", "region": "Asia", "countries": ["India", "Sri Lanka", "Myanmar", "Thailand"],
        "speakers": 0, "status": "extinct", "family": "Indo-European",
        "sub_family": "Indo-Aryan", "iso_639_3": "pli",
        "description": "Pali is the liturgical language of Theravada Buddhism and the language of the Pali Canon (Tipitaka).",
        "sample_sentence": "सब्बे सत्ता सुखी होन्तु।",
        "sample_translation": "May all beings be happy."
    },
    {
        "code": "lzh", "name": "Classical Chinese", "native_name": "文言文",
        "script": "Hant", "region": "Asia", "countries": ["China", "Japan", "Korea", "Vietnam"],
        "speakers": 0, "status": "extinct", "family": "Sino-Tibetan",
        "sub_family": "Sinitic", "iso_639_3": "lzh",
        "description": "Classical Chinese (Literary Chinese) was the written standard used across East Asia for over 2,000 years, from the Spring and Autumn period to the early 20th century."
    },
    {
        "code": "ang", "name": "Old English", "native_name": "Englisc",
        "script": "Latn", "region": "Europe", "countries": ["United Kingdom"],
        "speakers": 0, "status": "extinct", "family": "Indo-European",
        "sub_family": "Germanic", "iso_639_3": "ang",
        "description": "Old English (Anglo-Saxon) was spoken from the 5th to 11th century. It is the ancestor of Modern English, with heavy Germanic grammar including cases and grammatical gender.",
        "sample_sentence": "Hwæt! Wē Gārdena in ġēardagum...",
        "sample_translation": "Lo! We of the Spear-Danes in days of yore..."
    },
    {
        "code": "arc", "name": "Aramaic", "native_name": "ܐܪܡܝܐ",
        "script": "Syrc", "region": "Asia", "countries": ["Iraq", "Syria", "Iran", "Turkey"],
        "speakers": 500000, "status": "endangered", "family": "Afroasiatic",
        "sub_family": "Semitic", "iso_639_3": "arc",
        "description": "Aramaic was the lingua franca of the ancient Near East. It was the everyday language of Jesus Christ and remains spoken by Assyrian communities."
    },
    {
        "code": "cop", "name": "Coptic", "native_name": "ⲙⲉⲧⲣⲉⲙⲛ̀ⲭⲏⲙⲓ",
        "script": "Copt", "region": "Africa", "countries": ["Egypt"],
        "speakers": 0, "status": "extinct", "family": "Afroasiatic",
        "sub_family": "Egyptian", "iso_639_3": "cop",
        "description": "Coptic is the final stage of the ancient Egyptian language. It is still used as the liturgical language of the Coptic Orthodox Church."
    },
    {
        "code": "sux", "name": "Sumerian", "native_name": "𒅴𒂠",
        "script": "Xsux", "region": "Asia", "countries": ["Iraq"],
        "speakers": 0, "status": "extinct", "family": "Isolate",
        "sub_family": "Language isolate", "iso_639_3": "sux",
        "description": "Sumerian is the oldest known written language, first attested around 3100 BCE in Mesopotamia. It is a language isolate with no known relatives."
    },
    {
        "code": "akk", "name": "Akkadian", "native_name": "𒀝𒅗𒁺𒌑",
        "script": "Xsux", "region": "Asia", "countries": ["Iraq", "Syria"],
        "speakers": 0, "status": "extinct", "family": "Afroasiatic",
        "sub_family": "Semitic", "iso_639_3": "akk",
        "description": "Akkadian was the language of ancient Mesopotamia including the Babylonian and Assyrian empires. Written in cuneiform script."
    },
    {
        "code": "fas", "name": "Persian", "native_name": "فارسی",
        "script": "Arab", "region": "Asia", "countries": ["Iran", "Afghanistan", "Tajikistan"],
        "speakers": 110000000, "status": "safe", "family": "Indo-European",
        "sub_family": "Iranian", "iso_639_3": "fas",
        "description": "Persian (Farsi) is the most widely spoken Iranian language, with a rich literary tradition spanning over 1,000 years including poets like Rumi, Hafez, and Ferdowsi.",
        "sample_sentence": "سلام، حال شما چطور است؟",
        "sample_translation": "Hello, how are you?"
    },
    {
        "code": "glg", "name": "Galician", "native_name": "Galego",
        "script": "Latn", "region": "Europe", "countries": ["Spain"],
        "speakers": 2400000, "status": "vulnerable", "family": "Indo-European",
        "sub_family": "Romance", "iso_639_3": "glg",
        "description": "Galician is a Romance language spoken in Galicia, northwestern Spain. It shares a common origin with Portuguese."
    },
    {
        "code": "epo", "name": "Esperanto", "native_name": "Esperanto",
        "script": "Latn", "region": "Europe", "countries": ["Worldwide"],
        "speakers": 2000000, "status": "safe", "family": "Constructed",
        "sub_family": "International auxiliary", "iso_639_3": "epo",
        "description": "Esperanto is the most widely spoken constructed language, created by L.L. Zamenhof in 1887. It features a regular grammar with no exceptions.",
        "sample_sentence": "Mi parolas Esperanton.",
        "sample_translation": "I speak Esperanto."
    },
    {
        "code": "mri", "name": "Maori", "native_name": "Te Reo Māori",
        "script": "Latn", "region": "Oceania", "countries": ["New Zealand"],
        "speakers": 185000, "status": "vulnerable", "family": "Austronesian",
        "sub_family": "Polynesian", "iso_639_3": "mri",
        "description": "Māori is the indigenous language of New Zealand and an official language alongside English and NZ Sign Language.",
        "sample_sentence": "Kia ora!",
        "sample_translation": "Hello! / Be well!"
    },
    {
        "code": "grn", "name": "Guarani", "native_name": "Avañe'ẽ",
        "script": "Latn", "region": "Americas", "countries": ["Paraguay", "Bolivia", "Argentina", "Brazil"],
        "speakers": 6500000, "status": "safe", "family": "Tupian",
        "sub_family": "Tupi-Guaraní", "iso_639_3": "grn",
        "description": "Guarani is a co-official language of Paraguay alongside Spanish, spoken by about 90% of the population — one of the rare indigenous languages with majority-language status."
    },
    {
        "code": "ful", "name": "Fula", "native_name": "Fulfulde",
        "script": "Latn", "region": "Africa", "countries": ["Nigeria", "Guinea", "Senegal", "Mali", "Cameroon", "Niger", "Burkina Faso", "Chad"],
        "speakers": 40000000, "status": "safe", "family": "Niger-Congo",
        "sub_family": "Atlantic", "iso_639_3": "ful",
        "description": "Fula (Fulfulde/Pulaar) is spoken across West and Central Africa by the Fula people. It has one of the most complex noun class systems in Africa with over 20 noun classes."
    }
]

# Load all existing data
all_data = {}
for fn in sorted(os.listdir(DATA_DIR)):
    if fn.endswith(".json"):
        with open(os.path.join(DATA_DIR, fn), "r", encoding="utf-8") as f:
            all_data[fn] = json.load(f)

# Map region to filename
REGION_FILE = {
    "Asia": "asia.json",
    "Europe": "europe.json",
    "Africa": "africa.json",
    "Americas": "americas.json",
    "Oceania": "oceania.json",
}

# Add missing languages
added = 0
for lang in MISSING:
    region = lang.get("region", "Other")
    fn = REGION_FILE.get(region, "other.json")
    
    # Check if code already exists
    exists = any(l["code"] == lang["code"] for l in all_data.get(fn, []))
    if exists:
        print(f"  ⚠️  {lang['name']} ({lang['code']}) already exists in {fn}")
        continue
    
    lang["_type"] = "language"
    if fn not in all_data:
        all_data[fn] = []
    all_data[fn].append(lang)
    added += 1
    print(f"  ✅ Added {lang['name']} ({lang['code']}) → {fn}")

# Write back
for fn, langs in all_data.items():
    langs.sort(key=lambda x: x.get("speakers", 0), reverse=True)
    with open(os.path.join(DATA_DIR, fn), "w", encoding="utf-8") as f:
        json.dump(langs, f, ensure_ascii=False, indent=None)

print(f"\n✅ Added {added} languages. Total entries across all files:")
for fn in sorted(all_data.keys()):
    print(f"  {fn}: {len(all_data[fn])}")
