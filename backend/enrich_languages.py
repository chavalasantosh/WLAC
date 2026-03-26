"""
Enrich top languages with full 10-system linguistic profiles.
Reads existing JSON files, patches specific languages, writes back.
Run AFTER generate_full_dataset.py
"""
import json, os

DATA_DIR = os.path.join(os.path.dirname(__file__), "app", "data", "languages")

# ═══════════════════════════════════════════════════════════
# Full 10-system profiles for top languages
# ═══════════════════════════════════════════════════════════

ENRICHMENTS = {
    "eng": {
        "sound_system": {
            "phonetics": {
                "vowel_inventory": "11-15 monophthongs + 8 diphthongs (varies by dialect)",
                "consonant_inventory": "24 consonants including dental fricatives /θ, ð/",
                "phoneme_count": 44,
                "unique_sounds": ["/θ/ (th in thin)", "/ð/ (th in this)", "/ɹ/ (r)", "/w/ (w)"],
                "articulation_notes": "Rhotic R, aspiration of voiceless stops, dark-L in coda"
            },
            "phonology": {
                "tonal": False,
                "syllable_structure": "(C)(C)(C)V(C)(C)(C)(C) — very permissive",
                "phonological_rules": ["Final devoicing in some dialects", "T-flapping in American English", "H-dropping in Cockney"],
                "sound_changes": ["Great Vowel Shift (1400-1700)", "Rhotacism in American English"]
            },
            "prosody": {
                "stress_system": "Unpredictable lexical stress — must be memorized per word",
                "intonation_patterns": ["Rising for questions", "Falling for statements", "Rise-fall for emphasis"],
                "rhythm_type": "stress-timed",
                "pitch_accent": False
            }
        },
        "writing_system": {
            "script": {
                "name": "Latin",
                "code": "Latn",
                "type": "alphabet",
                "direction": "left-to-right",
                "character_count": 26,
                "unicode_block": "Basic Latin (U+0041–U+005A, U+0061–U+007A)"
            },
            "orthography": {
                "spelling_system": "Deep (complex, many irregularities)",
                "romanization": "N/A (already Latin-based)",
                "diacritics": ["Rare: naïve, café, résumé"],
                "special_rules": ["Silent letters (knife, doubt)", "Same letters, different sounds (cough, though, through, thought)"]
            },
            "punctuation": {
                "symbols": [".", ",", "!", "?", ";", ":", "'", "\"", "-", "—", "()", "..."],
                "unique_marks": ["Oxford comma debate", "Quotation marks style varies ('' vs \"\")"],
                "notes": "Period/full stop at end of sentences"
            }
        },
        "word_system": {
            "morphemes": {
                "morphological_type": "Weakly fusional (mostly analytic)",
                "root_structure": "Free roots, many monosyllabic (run, think, love)",
                "affixation_types": ["Prefixes (un-, re-, pre-)", "Suffixes (-ness, -tion, -able, -ing, -ed)", "Zero derivation (run → a run)"]
            },
            "word_formation": {
                "compounding": ["Noun+Noun: football, blackboard", "Adj+Noun: software, highway"],
                "derivation_rules": ["happy → unhappy → unhappiness", "compute → computer → computerize"],
                "reduplication": "Informal only (so-so, no-no, hush-hush)",
                "blending": ["breakfast + lunch = brunch", "smoke + fog = smog", "web + log = blog"]
            },
            "vocabulary": {
                "numeral_system": "Base-10 (decimal)",
                "number_words": {"1":"one","2":"two","3":"three","4":"four","5":"five","6":"six","7":"seven","8":"eight","9":"nine","10":"ten"},
                "basic_greetings": {"hello":"Hello / Hi","goodbye":"Goodbye / Bye","thank you":"Thank you / Thanks","please":"Please","yes":"Yes","no":"No"},
                "basic_colors": {"red":"red","blue":"blue","green":"green","yellow":"yellow","white":"white","black":"black","orange":"orange","purple":"purple","pink":"pink","brown":"brown","gray":"gray"},
                "kinship_terms": {"mother":"mother/mom","father":"father/dad","brother":"brother","sister":"sister","son":"son","daughter":"daughter"},
                "loanword_sources": ["French (beef, justice, parliament)", "Latin (education, legal, medical)", "Greek (philosophy, democracy)", "Norse (sky, window, egg)", "Hindi (jungle, shampoo)", "Arabic (algebra, algorithm, zero)"],
                "vocabulary_size_estimate": "~170,000 active words; 600,000+ total in Oxford English Dictionary"
            }
        },
        "grammar_system": {
            "parts_of_speech": {
                "categories": ["Noun", "Verb", "Adjective", "Adverb", "Pronoun", "Preposition", "Conjunction", "Interjection", "Determiner", "Auxiliary"],
                "noun_classes": 0,
                "classifier_system": "None (uses articles: a, an, the)"
            },
            "syntax": {
                "word_order": "SVO (Subject–Verb–Object)",
                "clause_types": ["Main (independent)", "Subordinate (dependent)", "Relative", "Adverbial", "Conditional"],
                "relative_clause": "Postnominal: 'the man who came'",
                "coordination": "and, but, or, nor, for, yet, so"
            },
            "agreement_and_case": {
                "case_count": 2,
                "case_system": {"subjective": "I, he, she, we, they", "objective": "me, him, her, us, them"},
                "agreement_rules": ["Subject-verb agreement (3rd person -s)", "Pronoun-antecedent agreement"],
                "gender_system": "Natural gender only (he/she/it/they)",
                "number_system": "Singular and plural (-s, -es, irregular: mice, children)"
            },
            "tense_aspect_mood": {
                "tense_system": ["Present simple", "Past simple", "Future (will)", "Present continuous", "Past continuous", "Present perfect", "Past perfect", "Future perfect"],
                "aspect_markers": ["-ing (progressive)", "have + past participle (perfect)"],
                "mood_types": ["Indicative", "Imperative", "Subjunctive (rare: 'if I were')"],
                "evidentiality": "None (no grammatical evidentiality)",
                "negation_strategy": "Auxiliary + not (don't, didn't, won't, can't)"
            }
        },
        "meaning_system": {
            "semantics": {
                "semantic_fields": ["Germanic core vocabulary (body, family, nature)", "Romance vocabulary (law, cuisine, art)", "Greek/Latin vocabulary (science, medicine)"],
                "metaphor_patterns": ["TIME IS MONEY (spend time, waste time)", "ARGUMENT IS WAR (defend, attack a point)", "LIFE IS A JOURNEY (crossroads, dead end)"],
                "color_terms_count": 11,
                "spatial_relations": "Prepositional (in, on, at, under, above, between)"
            },
            "pragmatics": {
                "speech_acts": ["Requesting (could you...?)", "Apologizing (sorry, I apologize)", "Thanking (thanks, cheers)", "Complimenting (nice job!)"],
                "politeness_strategies": ["Hedging (sort of, kind of, maybe)", "Indirect requests (would you mind...?)", "Tag questions (isn't it?)", "Please and thank you"],
                "indirectness_level": "Moderately indirect — polite forms preferred",
                "context_dependence": "Low-context culture — explicit communication valued"
            },
            "idioms": {
                "common_idioms": {
                    "break the ice": "start a conversation in a social setting",
                    "piece of cake": "something very easy",
                    "hit the nail on the head": "be exactly right",
                    "under the weather": "feeling ill",
                    "bite the bullet": "endure a painful situation bravely"
                },
                "proverbs": {
                    "Actions speak louder than words": "What you do matters more than what you say",
                    "The early bird catches the worm": "Those who act first have an advantage"
                },
                "figurative_language_notes": "Very rich in metaphor, simile, hyperbole, and irony"
            }
        },
        "discourse_system": {
            "text_structure": {
                "paragraph_conventions": "Topic sentence → supporting details → transition",
                "narrative_style": "Linear, chronological preferred; in medias res in literature",
                "topic_marking": "First-mention with indefinite article, subsequent with definite"
            },
            "conversation": {
                "turn_taking": "Overlapping tolerated; completions common",
                "greeting_rituals": "Hi → How are you? → Fine, thanks (ritualized)",
                "leave_taking": "Well, I should go → Bye → See you later",
                "repair_strategies": "What? / Sorry? / Pardon? / Could you repeat that?"
            },
            "coherence": {
                "connectors": ["however", "therefore", "moreover", "furthermore", "in addition", "on the other hand", "consequently"],
                "discourse_markers": ["well", "so", "actually", "basically", "you know", "I mean", "like"],
                "anaphora_system": "Pronoun reference (he, she, it, they, this, that)"
            }
        },
        "social_system": {
            "dialects": {
                "major_dialects": ["American English", "British English", "Australian English", "South African English", "Indian English", "Nigerian English", "Singlish"],
                "dialect_continuum": "Global spread — no continuum, but regional standards",
                "mutual_intelligibility": "High across standard varieties; lower with creoles/pidgins"
            },
            "register": {
                "register_levels": ["Frozen (constitutional text)", "Formal (academic, legal)", "Consultative (professional)", "Casual (friends)", "Intimate (family, close)"],
                "slang_examples": {"ghosting": "suddenly cutting off communication", "flex": "show off", "slay": "do extremely well", "salty": "upset or bitter", "cap/no cap": "lie / no lie"},
                "taboo_language": "Extensive taboo vocabulary (profanity); varies by culture",
                "code_switching": "Common among multilingual speakers (Spanglish, Hinglish)"
            },
            "culture": {
                "cultural_concepts": {"fair play": "sense of justice and equality", "privacy": "high value on personal space", "time is money": "punctuality valued"},
                "honorific_system": "Minimal — Mr./Mrs./Ms./Dr. + last name",
                "gendered_language": "Evolving — singular 'they', gender-neutral titles (Mx.)",
                "oral_traditions": ["Nursery rhymes", "Stand-up comedy", "Rap/spoken word"]
            }
        },
        "cognitive_system": {
            "processing": {
                "reading_direction_effect": "Left-to-right spatial bias in cognitive tasks",
                "cognitive_complexity": "Medium — simple grammar, complex spelling",
                "ambiguity_tolerance": "High — context-dependent meanings common"
            },
            "acquisition": {
                "learning_difficulty": "Category I (for native speakers of related languages)",
                "fsi_category": "N/A (reference language)",
                "common_challenges": ["Spelling irregularities", "Phrasal verbs (get up, look after)", "Articles (a/an/the)", "Prepositions (in/on/at)"],
                "typical_learning_hours": 0
            },
            "memory": {
                "mnemonic_features": ["Rhyming aids", "Acronyms (ASAP, NASA)", "Spelling mnemonics (I before E)"],
                "regularity_score": "Low — highly irregular spelling",
                "orthographic_depth": "Deep — poor phoneme-grapheme correspondence"
            }
        },
        "time_system": {
            "evolution": {
                "language_family_tree": "Indo-European → Germanic → West Germanic → Anglo-Frisian → English",
                "ancestor_language": "Proto-Germanic (reconstructed)",
                "origin_period": "~450 CE (Anglo-Saxon settlers)",
                "major_periods": ["Old English (450-1100)", "Middle English (1100-1500)", "Early Modern English (1500-1700)", "Modern English (1700-present)"]
            },
            "historical_changes": {
                "sound_shifts": ["Great Vowel Shift (1400-1700)", "Loss of /x/ (night, knight)", "Rhotic split (British vs American)"],
                "grammar_changes": ["Loss of grammatical gender", "Loss of case system (except pronouns)", "Loss of V2 word order", "Rise of do-support"],
                "vocabulary_changes": ["Viking loanwords (1000+ Norse words)", "Norman French influx (10,000+ words)", "Latin/Greek scientific terms", "Global borrowings (20th century)"],
                "script_changes": ["Runic → Latin alphabet", "Loss of þ (thorn) → th", "Standardized spelling (Samuel Johnson, 1755)"]
            },
            "neologisms": {
                "new_word_strategies": ["Compounding", "Affixation", "Abbreviation", "Borrowing", "Blending", "Semantic shift"],
                "recent_additions": {"doomscrolling": "obsessively reading negative news", "gaslighting": "manipulating someone's reality", "deepfake": "AI-generated fake media"},
                "purist_vs_borrowing": "Borrowing-friendly — actively absorbs from all languages",
                "technology_terms": {"Wi-Fi": "wireless internet", "selfie": "self-portrait photo", "emoji": "pictographic symbols (from Japanese)"}
            }
        },
        "extra_system": {
            "nonverbal": {
                "gesture_importance": "Moderate — hand gestures supplement speech",
                "facial_expressions": ["Smile = friendly", "Eye contact = confidence/respect", "Nod = agreement"],
                "body_language_notes": "Personal space varies: ~1.5 ft (intimate) to 4+ ft (public)",
                "tone_of_voice_role": "Important for sarcasm, emphasis, and questions"
            },
            "technology": {
                "keyboard_layout": "QWERTY (dominant worldwide)",
                "unicode_support": "Complete — ASCII forms the base of Unicode",
                "ai_nlp_status": "Most advanced NLP models available; primary training language for GPT/BERT/etc.",
                "internet_presence": "~60% of web content in English",
                "digital_resources": ["Massive corpora", "Full spell-check/grammar tools", "Voice assistants", "Machine translation baseline"]
            },
            "translation": {
                "translation_difficulty": "Low — extensive resources, well-studied",
                "untranslatable_concepts": {"serendipity": "finding valuable things by chance", "awkward": "socially uncomfortable (no exact equivalent in many languages)"},
                "machine_translation_quality": "Excellent — used as pivot language in many MT systems",
                "interpreter_availability": "Highest in the world"
            }
        }
    },

    "hin": {
        "sound_system": {
            "phonetics": {
                "vowel_inventory": "11 vowels (oral) + nasalized counterparts",
                "consonant_inventory": "33 consonants with 4-way voicing distinction (voiceless, voiced, aspirated, breathy)",
                "phoneme_count": 52,
                "unique_sounds": ["Retroflex consonants /ʈ, ɖ, ɳ/", "Aspirated stops /kʰ, gʱ, tʰ, dʱ/", "Breathy voiced /bʱ, dʱ, gʱ/"],
                "articulation_notes": "Retroflex consonants produced by curling tongue back"
            },
            "phonology": {
                "tonal": False,
                "syllable_structure": "(C)(C)V(C)(C)",
                "phonological_rules": ["Schwa deletion in word-final positions", "Nasalization of vowels before nasal consonants"]
            },
            "prosody": {
                "stress_system": "Weight-sensitive — heavy syllables attract stress",
                "rhythm_type": "syllable-timed"
            }
        },
        "writing_system": {
            "script": {
                "name": "Devanagari",
                "code": "Deva",
                "type": "abugida",
                "direction": "left-to-right",
                "character_count": 47,
                "unicode_block": "Devanagari (U+0900–U+097F)"
            },
            "orthography": {
                "spelling_system": "Shallow (mostly phonemic — what you see is what you hear)",
                "romanization": "IAST, Hunterian, ISO 15919",
                "diacritics": ["Chandrabindu (ँ — nasalization)", "Anusvara (ं)", "Visarga (ः)", "Halant (् — vowel suppressor)"],
                "special_rules": ["Inherent /a/ vowel in each consonant", "Conjunct consonants (ligatures)", "Nukta (dots for borrowed sounds)"]
            }
        },
        "grammar_system": {
            "parts_of_speech": {
                "categories": ["Noun", "Verb", "Adjective", "Adverb", "Pronoun", "Postposition", "Conjunction", "Particle"],
                "noun_classes": 0,
                "classifier_system": "Optional classifiers for counting"
            },
            "syntax": {
                "word_order": "SOV (Subject–Object–Verb)",
                "clause_types": ["Main", "Subordinate", "Relative (correlative: जो...वो)", "Conditional"],
                "relative_clause": "Correlative strategy: जो लड़का आया वो मेरा भाई है",
                "coordination": "और (and), या (or), लेकिन (but)"
            },
            "agreement_and_case": {
                "case_count": 3,
                "case_system": {"direct":"subject (unmarked)","oblique":"before postpositions","vocative":"address"},
                "agreement_rules": ["Verb agrees with subject in gender/number", "In perfective, verb agrees with object if subject takes ने"],
                "gender_system": "Two genders: masculine, feminine (grammatical)",
                "number_system": "Singular and plural"
            },
            "tense_aspect_mood": {
                "tense_system": ["Present habitual", "Past habitual", "Future", "Present progressive", "Past progressive", "Present perfect", "Past perfect"],
                "aspect_markers": ["रहा (progressive)", "चुका (completive)", "ता (habitual)"],
                "mood_types": ["Indicative", "Imperative (3 levels of politeness)", "Subjunctive", "Presumptive"],
                "negation_strategy": "नहीं (nahīṃ) before verb; मत (mat) for prohibitions"
            }
        },
        "social_system": {
            "dialects": {
                "major_dialects": ["Khariboli (Standard)", "Braj Bhasha", "Awadhi", "Bhojpuri", "Marwari", "Chhattisgarhi", "Rajasthani"],
                "mutual_intelligibility": "High among major dialects; lower with distant varieties"
            },
            "register": {
                "register_levels": ["Formal (आप — aap)", "Informal (तुम — tum)", "Intimate (तू — tū)"],
                "slang_examples": {"yaar": "dude/buddy", "bakwas": "nonsense", "jugaad": "creative hack/workaround"},
                "code_switching": "Extremely common — Hinglish (Hindi-English mixing)"
            },
            "culture": {
                "cultural_concepts": {"jugaad": "frugal innovation/creative problem-solving", "atithi devo bhava": "guest is God", "dharma": "righteous duty"},
                "honorific_system": "Complex: ji suffix, āp/tum/tū pronouns encode respect",
                "oral_traditions": ["Ramayana recitations", "Kavita (poetry)", "Bollywood songs"]
            }
        },
        "cognitive_system": {
            "acquisition": {
                "learning_difficulty": "Category IV for English speakers",
                "fsi_category": "Hard",
                "common_challenges": ["Gender assignment (memorize per noun)", "Postpositions instead of prepositions", "Verb at end of sentence", "Retroflex sounds"],
                "typical_learning_hours": 1100
            }
        },
        "time_system": {
            "evolution": {
                "language_family_tree": "Indo-European → Indo-Iranian → Indo-Aryan → Central Zone → Western Hindi → Hindustani → Hindi",
                "ancestor_language": "Shauraseni Prakrit → Apabhramsha",
                "origin_period": "~7th century CE (Apabhramsha stage)",
                "major_periods": ["Old Hindi/Apabhramsha (7-11c)", "Early Hindi (11-16c)", "Mughal-era Hindi (16-18c)", "Modern Standard Hindi (19c-present)"]
            },
            "historical_changes": {
                "sound_shifts": ["Loss of Sanskrit consonant clusters", "Development of retroflex flap /ɽ/"],
                "grammar_changes": ["Loss of Sanskrit case system (8→3)", "Development of postpositions from nouns", "Ergative-absolutive alignment in perfective"],
                "vocabulary_changes": ["Sanskrit tatsama (borrowed directly)", "Prakritic tadbhava (evolved naturally)", "Perso-Arabic loanwords (Mughal era)", "English loanwords (modern)"]
            }
        },
        "extra_system": {
            "technology": {
                "keyboard_layout": "InScript (standard), Phonetic (Google/Microsoft)",
                "unicode_support": "Complete — Devanagari block well-supported",
                "ai_nlp_status": "Growing — included in multilingual models; Hindi-specific BERT variants exist",
                "internet_presence": "~1.5% of web content; rapidly growing"
            }
        }
    },

    "cmn": {
        "sound_system": {
            "phonetics": {
                "vowel_inventory": "6 basic vowels + diphthongs",
                "consonant_inventory": "21 initial consonants + 2 special",
                "phoneme_count": 32,
                "unique_sounds": ["Retroflex initials (zh, ch, sh, r)", "Aspirated vs unaspirated distinction", "No voiced stops"]
            },
            "phonology": {
                "tonal": True,
                "tone_count": 4,
                "tone_description": "1st: high level (55), 2nd: rising (35), 3rd: dipping (214), 4th: falling (51), plus neutral tone",
                "syllable_structure": "(C)V(N/ŋ) — very restricted; ~400 unique syllables × 4 tones ≈ 1,600",
                "phonological_rules": ["3rd tone sandhi (two 3rd tones → 2nd + 3rd)", "Erhua (retroflexion in Beijing dialect)"]
            },
            "prosody": {
                "stress_system": "No fixed stress — tones carry lexical meaning",
                "rhythm_type": "syllable-timed",
                "pitch_accent": False
            }
        },
        "writing_system": {
            "script": {
                "name": "Simplified Chinese (Hanzi)",
                "code": "Hans",
                "type": "logographic",
                "direction": "left-to-right (modern); top-to-bottom (traditional)",
                "character_count": 3500,
                "unicode_block": "CJK Unified Ideographs (U+4E00–U+9FFF): 20,992 characters"
            },
            "orthography": {
                "spelling_system": "Logographic — characters represent morphemes, not sounds",
                "romanization": "Pinyin (official); Wade-Giles (historical); Zhuyin/Bopomofo (Taiwan)",
                "special_rules": ["Each character = one syllable = one morpheme", "Simplified vs Traditional variants", "No spaces between words"]
            },
            "punctuation": {
                "symbols": ["。(period)", "，(comma)", "！(exclamation)", "？(question)", "、(enumeration comma)", "《》(book title marks)", "「」(quotation marks)"],
                "unique_marks": ["Book title marks 《》", "Enumeration comma 、(uniquely Chinese)"]
            }
        },
        "grammar_system": {
            "syntax": {
                "word_order": "SVO (Subject–Verb–Object)",
                "clause_types": ["Main", "Relative (prenominal with 的)", "Serial verb constructions"],
                "relative_clause": "Prenominal: '来的人' (the person who came)"
            },
            "agreement_and_case": {
                "case_count": 0,
                "gender_system": "No grammatical gender",
                "number_system": "No obligatory plural marking; 们 (men) for pronouns only"
            },
            "tense_aspect_mood": {
                "tense_system": ["No tense marking — context and time words indicate time"],
                "aspect_markers": ["了 (le) — completed action", "着 (zhe) — ongoing state", "过 (guo) — experienced", "在 (zài) — currently doing"],
                "mood_types": ["Declarative", "Interrogative (吗 particle)", "Imperative"],
                "negation_strategy": "不 (bù) for habitual; 没 (méi) for past/completed"
            }
        },
        "word_system": {
            "morphemes": {
                "morphological_type": "Isolating (analytic)",
                "root_structure": "Mostly monosyllabic morphemes; modern words often disyllabic",
                "affixation_types": ["Minimal — word formation through compounding", "Some prefixes: 老 (lǎo), 第 (dì)", "Some suffixes: 子 (zi), 化 (huà)"]
            },
            "vocabulary": {
                "numeral_system": "Base-10; unique units for 万 (10,000) and 亿 (100,000,000)",
                "number_words": {"1":"一 (yī)","2":"二 (èr)","3":"三 (sān)","4":"四 (sì)","5":"五 (wǔ)","6":"六 (liù)","7":"七 (qī)","8":"八 (bā)","9":"九 (jiǔ)","10":"十 (shí)"},
                "basic_greetings": {"hello":"你好 (nǐ hǎo)","goodbye":"再见 (zàijiàn)","thank you":"谢谢 (xièxie)","please":"请 (qǐng)"},
                "vocabulary_size_estimate": "~50,000 common characters; ~6,000 needed for literacy"
            }
        },
        "cognitive_system": {
            "acquisition": {
                "learning_difficulty": "Category V (Super-hard for English speakers)",
                "fsi_category": "Super-Hard",
                "common_challenges": ["Tonal system", "Character memorization (thousands)", "Measure words/classifiers", "No cognates with English"],
                "typical_learning_hours": 2200
            },
            "memory": {
                "mnemonic_features": ["Radical system aids character learning", "Phonetic components hint at pronunciation"],
                "regularity_score": "Low (character-sound mapping)",
                "orthographic_depth": "Very deep — logographic"
            }
        },
        "time_system": {
            "evolution": {
                "language_family_tree": "Sino-Tibetan → Sinitic → Mandarin",
                "ancestor_language": "Old Chinese / Middle Chinese",
                "origin_period": "~3,000 years of continuous written history",
                "major_periods": ["Old Chinese (1250-200 BCE)", "Middle Chinese (200-1200 CE)", "Early Mandarin (1200-1600)", "Modern Standard Chinese (1900s-present)"]
            }
        },
        "extra_system": {
            "technology": {
                "keyboard_layout": "Pinyin input (phonetic); Wubi (structural); handwriting recognition",
                "unicode_support": "Complete — CJK blocks",
                "ai_nlp_status": "Excellent — major Chinese LLMs (Qwen, Ernie, GLM)",
                "internet_presence": "~1.5% of web; largest internet user population"
            }
        }
    },

    "spa": {
        "sound_system": {
            "phonetics": {
                "vowel_inventory": "5 vowels (a, e, i, o, u) — one of the simplest systems",
                "consonant_inventory": "18-20 consonants (varies by dialect)",
                "phoneme_count": 25,
                "unique_sounds": ["Trilled /r/ (rr)", "ñ /ɲ/", "Interdental /θ/ (Spain only)"]
            },
            "phonology": {
                "tonal": False,
                "syllable_structure": "(C)(C)V(C)(C)",
                "sound_changes": ["Seseo vs Distinción (Latin America vs Spain)", "Yeísmo (ll/y merger)"]
            },
            "prosody": {
                "stress_system": "Predictable with rules — penultimate default; accent marks override",
                "rhythm_type": "syllable-timed"
            }
        },
        "grammar_system": {
            "syntax": {"word_order": "SVO (flexible, pro-drop)"},
            "agreement_and_case": {
                "case_count": 0,
                "gender_system": "Two genders: masculine (-o), feminine (-a)",
                "number_system": "Singular and plural (-s, -es)"
            },
            "tense_aspect_mood": {
                "tense_system": ["Present", "Preterite", "Imperfect", "Future", "Conditional", "Present Perfect", "Pluperfect"],
                "mood_types": ["Indicative", "Subjunctive (extensively used)", "Imperative"],
                "negation_strategy": "no before verb"
            }
        },
        "social_system": {
            "dialects": {
                "major_dialects": ["Castilian (Spain)", "Mexican", "Rioplatense (Argentina)", "Caribbean", "Andean", "Chilean"]
            },
            "register": {
                "register_levels": ["usted (formal)", "tú (informal)", "vos (Argentina, Central America)"]
            },
            "culture": {
                "cultural_concepts": {"sobremesa": "time spent chatting at the table after a meal", "mañana": "relaxed approach to time", "duende": "a heightened state of emotion/expression in art"},
                "honorific_system": "usted/tú/vos distinction"
            }
        }
    },

    "ara": {
        "sound_system": {
            "phonetics": {
                "vowel_inventory": "3 short + 3 long vowels + 2 diphthongs",
                "consonant_inventory": "28 consonants including pharyngeals and emphatics",
                "phoneme_count": 34,
                "unique_sounds": ["Pharyngeal /ʕ/ (ع ain)", "Uvular /q/ (ق qaf)", "Emphatic consonants (ص ض ط ظ)"]
            },
            "phonology": {
                "tonal": False,
                "syllable_structure": "CV, CVC, CVCC",
                "phonological_rules": ["Sun letter assimilation (ال + ش → الشّ)", "Emphasis spreading"]
            }
        },
        "writing_system": {
            "script": {
                "name": "Arabic",
                "code": "Arab",
                "type": "abjad",
                "direction": "right-to-left",
                "character_count": 28,
                "unicode_block": "Arabic (U+0600–U+06FF)"
            },
            "orthography": {
                "spelling_system": "Abjad — primarily consonants written; short vowels optional (diacritics)",
                "special_rules": ["Letters change shape based on position (initial, medial, final, isolated)", "Short vowels usually omitted in writing", "Hamza rules complex"]
            }
        },
        "grammar_system": {
            "syntax": {"word_order": "VSO (classical), SVO (modern)"},
            "agreement_and_case": {
                "case_count": 3,
                "case_system": {"nominative": "-u (مرفوع)", "accusative": "-a (منصوب)", "genitive": "-i (مجرور)"},
                "gender_system": "Two genders: masculine, feminine",
                "number_system": "Singular, dual, plural (broken + sound plurals)"
            },
            "tense_aspect_mood": {
                "tense_system": ["Perfect (past)", "Imperfect (non-past)"],
                "mood_types": ["Indicative", "Subjunctive", "Jussive", "Imperative"],
                "negation_strategy": "لا (lā), ما (mā), لم (lam), لن (lan) — different negation particles for different tenses"
            }
        },
        "word_system": {
            "morphemes": {
                "morphological_type": "Nonconcatenative (root-and-pattern/templatic)",
                "root_structure": "Triconsonantal roots (e.g., k-t-b → kitāb 'book', kātib 'writer', maktaba 'library')",
                "affixation_types": ["Internal vowel change", "Prefixes", "Suffixes", "Circumfixes"]
            },
            "vocabulary": {
                "number_words": {"1":"واحد","2":"اثنان","3":"ثلاثة","4":"أربعة","5":"خمسة","6":"ستة","7":"سبعة","8":"ثمانية","9":"تسعة","10":"عشرة"},
                "basic_greetings": {"hello":"السلام عليكم (as-salāmu ʿalaykum)","goodbye":"مع السلامة (maʿa s-salāma)","thank you":"شكراً (shukran)"}
            }
        },
        "social_system": {
            "dialects": {
                "major_dialects": ["Egyptian", "Levantine", "Gulf", "Maghrebi", "Iraqi", "Sudanese", "Yemeni"],
                "mutual_intelligibility": "Limited between distant dialects (e.g., Moroccan vs Iraqi)"
            },
            "culture": {
                "cultural_concepts": {"tarab": "musical ecstasy/enchantment", "inshallah": "God willing (future plans)", "wallahi": "by God (oath)"},
                "honorific_system": "Complex — titles, religious honorifics, formal address"
            }
        },
        "time_system": {
            "evolution": {
                "language_family_tree": "Afroasiatic → Semitic → Central Semitic → Arabic",
                "origin_period": "~1st century CE (earliest inscriptions)",
                "major_periods": ["Pre-Islamic Arabic", "Classical Arabic (Quran, 7th c)", "Medieval Arabic (golden age)", "Modern Standard Arabic"]
            }
        }
    },

    "jpn": {
        "sound_system": {
            "phonetics": {
                "vowel_inventory": "5 vowels (a, i, u, e, o) — same as Spanish",
                "consonant_inventory": "15 consonants",
                "phoneme_count": 22,
                "unique_sounds": ["Moraic nasal /N/ (ん)", "Geminate consonants (長音)", "Palatalized consonants"]
            },
            "phonology": {
                "tonal": False,
                "syllable_structure": "(C)V(N) — very restricted; mora-based",
                "phonological_rules": ["Rendaku (sequential voicing)", "Vowel devoicing"]
            },
            "prosody": {
                "stress_system": "Pitch accent — not stress-based",
                "rhythm_type": "mora-timed",
                "pitch_accent": True
            }
        },
        "writing_system": {
            "script": {
                "name": "Mixed (Kanji + Hiragana + Katakana)",
                "code": "Jpan",
                "type": "mixed (logographic + syllabary)",
                "direction": "left-to-right (modern); top-to-bottom (traditional)",
                "character_count": 2136,
                "unicode_block": "Hiragana, Katakana, CJK Unified Ideographs"
            },
            "orthography": {
                "spelling_system": "Three scripts used simultaneously",
                "romanization": "Hepburn, Kunrei-shiki, Nihon-shiki",
                "special_rules": ["Kanji for content words", "Hiragana for grammar/native words", "Katakana for foreign words/emphasis", "No spaces between words"]
            }
        },
        "grammar_system": {
            "syntax": {"word_order": "SOV (strict verb-final)"},
            "agreement_and_case": {
                "case_count": 0,
                "case_system": {"subject": "が (ga)", "topic": "は (wa)", "object": "を (wo)", "direction": "に (ni)/へ (e)"},
                "gender_system": "No grammatical gender"
            },
            "tense_aspect_mood": {
                "tense_system": ["Non-past (present/future)", "Past"],
                "mood_types": ["Indicative", "Volitional", "Imperative", "Conditional", "Potential"],
                "negation_strategy": "Negative verb conjugation (-ない / -ません)"
            }
        },
        "social_system": {
            "culture": {
                "honorific_system": "Extremely complex — keigo (敬語) with 3 levels: sonkeigo (尊敬語), kenjōgo (謙譲語), teineigo (丁寧語)",
                "cultural_concepts": {"wabi-sabi": "beauty in imperfection", "ikigai": "life purpose", "omotenashi": "selfless hospitality", "mono no aware": "bittersweet awareness of transience"}
            }
        },
        "cognitive_system": {
            "acquisition": {
                "learning_difficulty": "Category V (Super-hard for English speakers)",
                "fsi_category": "Super-Hard",
                "common_challenges": ["Three writing systems", "Kanji readings (on'yomi vs kun'yomi)", "Honorific system", "SOV word order"],
                "typical_learning_hours": 2200
            }
        }
    },

    "kor": {
        "writing_system": {
            "script": {
                "name": "Hangul (한글)",
                "code": "Kore",
                "type": "featural alphabet (unique worldwide)",
                "direction": "left-to-right",
                "character_count": 40,
                "unicode_block": "Hangul Syllables (U+AC00–U+D7AF): 11,172 precomposed syllable blocks"
            },
            "orthography": {
                "spelling_system": "Shallow — mostly phonemic with morphophonemic elements",
                "special_rules": ["Letters grouped into syllable blocks", "Consonant shapes reflect articulatory position", "Vowel shapes based on philosophical principles (heaven, earth, human)"]
            }
        },
        "grammar_system": {
            "syntax": {"word_order": "SOV (strict verb-final)"},
            "agreement_and_case": {
                "case_system": {"subject": "이/가 (i/ga)", "topic": "은/는 (eun/neun)", "object": "을/를 (eul/reul)"},
                "gender_system": "No grammatical gender"
            }
        },
        "social_system": {
            "culture": {
                "honorific_system": "7 speech levels — from intimate to ultra-formal",
                "cultural_concepts": {"han": "deep sorrow and resentment", "jeong": "deep emotional bond", "nunchi": "ability to read social situations"}
            }
        }
    },

    "tam": {
        "sound_system": {
            "phonetics": {
                "vowel_inventory": "12 vowels (5 short + 5 long + 2 diphthongs)",
                "consonant_inventory": "18 consonants (no aspirated stops)",
                "phoneme_count": 30,
                "unique_sounds": ["Retroflex consonants /ʈ, ɖ, ɳ, ɭ, ɻ/", "Alveolar trill /r/ vs tap /ɾ/ vs retroflex approximant /ɻ/"]
            }
        },
        "writing_system": {
            "script": {
                "name": "Tamil",
                "code": "Taml",
                "type": "abugida",
                "direction": "left-to-right",
                "character_count": 247,
                "unicode_block": "Tamil (U+0B80–U+0BFF)"
            }
        },
        "grammar_system": {
            "syntax": {"word_order": "SOV"},
            "agreement_and_case": {
                "case_count": 8,
                "case_system": {"nominative":"எழுவாய் (direct)","accusative":"செயப்படுபொருள் (-ஐ)","dative":"கொடை (-க்கு)","genitive":"உடைமை (-உடைய)","instrumental":"கருவி (-ஆல்)","sociative":"உடன்(-ஓடு)","locative":"இடம்(-இல்)","ablative":"நீக்கம்(-இலிருந்து)"},
                "gender_system": "Three: masculine, feminine, neuter (rational/irrational distinction)"
            }
        },
        "time_system": {
            "evolution": {
                "language_family_tree": "Dravidian → South Dravidian I → Tamil-Kannada → Tamil",
                "origin_period": "~300 BCE (Sangam literature, earliest Dravidian literature)",
                "major_periods": ["Sangam Tamil (300 BCE–300 CE)", "Middle Tamil (700-1600)", "Modern Tamil (1600-present)"]
            }
        },
        "social_system": {
            "culture": {
                "cultural_concepts": {"aaram": "comfort/ease", "anbu": "unconditional love"},
                "honorific_system": "Pronoun-based: நீ (nī, intimate) / நீங்கள் (nīṅkaḷ, formal)",
                "oral_traditions": ["Sangam poetry", "Bharatanatyam song", "Tamil film lyrics"]
            }
        }
    }
}


# ═══════════════════════════════════════════════════════════
# Apply enrichments
# ═══════════════════════════════════════════════════════════

for fn in sorted(os.listdir(DATA_DIR)):
    if not fn.endswith(".json"):
        continue
    filepath = os.path.join(DATA_DIR, fn)
    with open(filepath, "r", encoding="utf-8") as f:
        languages = json.load(f)

    modified = False
    for lang in languages:
        code = lang.get("code")
        if code in ENRICHMENTS:
            for key, value in ENRICHMENTS[code].items():
                lang[key] = value
            modified = True
            print(f"  ✅ Enriched {code} ({lang.get('name')}) with 10-system data")

    if modified:
        with open(filepath, "w", encoding="utf-8") as f:
            json.dump(languages, f, ensure_ascii=False, indent=None)

print("\n✅ Done! Enrichment complete.")
