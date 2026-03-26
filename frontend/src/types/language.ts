/** ═══════════════════════════════════════════════════════════
 *  WLAC 10-System Linguistic Taxonomy
 *  Every language is analyzed across 10 core systems.
 *  ═══════════════════════════════════════════════════════════ */

// ── 1. SOUND SYSTEM ──
export interface SoundSystem {
  phonetics?: {
    vowel_inventory?: string;
    consonant_inventory?: string;
    phoneme_count?: number;
    unique_sounds?: string[];
    articulation_notes?: string;
  };
  phonology?: {
    tonal?: boolean;
    tone_count?: number;
    tone_description?: string;
    syllable_structure?: string;
    phonological_rules?: string[];
    sound_changes?: string[];
  };
  prosody?: {
    stress_system?: string;
    intonation_patterns?: string[];
    rhythm_type?: string; // 'stress-timed' | 'syllable-timed' | 'mora-timed'
    pitch_accent?: boolean;
  };
}

// ── 2. WRITING SYSTEM ──
export interface WritingSystem {
  script?: {
    name?: string;
    code?: string;
    type?: string; // alphabet, abugida, abjad, logographic, syllabary
    direction?: string;
    character_count?: number;
    unicode_block?: string;
  };
  orthography?: {
    spelling_system?: string;
    romanization?: string;
    diacritics?: string[];
    special_rules?: string[];
  };
  punctuation?: {
    symbols?: string[];
    unique_marks?: string[];
    notes?: string;
  };
}

// ── 3. WORD SYSTEM ──
export interface WordSystem {
  morphemes?: {
    morphological_type?: string; // agglutinative, fusional, isolating, polysynthetic
    root_structure?: string;
    affixation_types?: string[];
  };
  word_formation?: {
    compounding?: string[];
    derivation_rules?: string[];
    reduplication?: string;
    blending?: string[];
  };
  vocabulary?: {
    numeral_system?: string;
    number_words?: Record<string, string>;
    basic_greetings?: Record<string, string>;
    basic_colors?: Record<string, string>;
    kinship_terms?: Record<string, string>;
    loanword_sources?: string[];
    vocabulary_size_estimate?: string;
  };
}

// ── 4. GRAMMAR SYSTEM ──
export interface GrammarSystem {
  parts_of_speech?: {
    categories?: string[];
    noun_classes?: number;
    classifier_system?: string;
  };
  syntax?: {
    word_order?: string;
    clause_types?: string[];
    relative_clause?: string;
    coordination?: string;
  };
  agreement_and_case?: {
    case_count?: number;
    case_system?: Record<string, string>;
    agreement_rules?: string[];
    gender_system?: string;
    number_system?: string;
  };
  tense_aspect_mood?: {
    tense_system?: string[];
    aspect_markers?: string[];
    mood_types?: string[];
    evidentiality?: string;
    negation_strategy?: string;
  };
}

// ── 5. MEANING SYSTEM ──
export interface MeaningSystem {
  semantics?: {
    semantic_fields?: string[];
    metaphor_patterns?: string[];
    color_terms_count?: number;
    spatial_relations?: string;
  };
  pragmatics?: {
    speech_acts?: string[];
    politeness_strategies?: string[];
    indirectness_level?: string;
    context_dependence?: string;
  };
  idioms?: {
    common_idioms?: Record<string, string>;
    proverbs?: Record<string, string>;
    figurative_language_notes?: string;
  };
}

// ── 6. DISCOURSE SYSTEM ──
export interface DiscourseSystem {
  text_structure?: {
    paragraph_conventions?: string;
    narrative_style?: string;
    topic_marking?: string;
  };
  conversation?: {
    turn_taking?: string;
    greeting_rituals?: string;
    leave_taking?: string;
    repair_strategies?: string;
  };
  coherence?: {
    connectors?: string[];
    discourse_markers?: string[];
    anaphora_system?: string;
  };
}

// ── 7. SOCIAL SYSTEM ──
export interface SocialSystem {
  dialects?: {
    major_dialects?: string[];
    dialect_continuum?: string;
    mutual_intelligibility?: string;
  };
  register?: {
    register_levels?: string[];
    slang_examples?: Record<string, string>;
    taboo_language?: string;
    code_switching?: string;
  };
  culture?: {
    cultural_concepts?: Record<string, string>;
    honorific_system?: string;
    gendered_language?: string;
    oral_traditions?: string[];
  };
}

// ── 8. COGNITIVE SYSTEM ──
export interface CognitiveSystem {
  processing?: {
    reading_direction_effect?: string;
    cognitive_complexity?: string;
    ambiguity_tolerance?: string;
  };
  acquisition?: {
    learning_difficulty?: string;
    fsi_category?: string;
    common_challenges?: string[];
    typical_learning_hours?: number;
  };
  memory?: {
    mnemonic_features?: string[];
    regularity_score?: string;
    orthographic_depth?: string;
  };
}

// ── 9. TIME SYSTEM ──
export interface TimeSystem {
  evolution?: {
    language_family_tree?: string;
    ancestor_language?: string;
    origin_period?: string;
    major_periods?: string[];
  };
  historical_changes?: {
    sound_shifts?: string[];
    grammar_changes?: string[];
    vocabulary_changes?: string[];
    script_changes?: string[];
  };
  neologisms?: {
    new_word_strategies?: string[];
    recent_additions?: Record<string, string>;
    purist_vs_borrowing?: string;
    technology_terms?: Record<string, string>;
  };
}

// ── 10. EXTRA SYSTEMS ──
export interface ExtraSystem {
  nonverbal?: {
    gesture_importance?: string;
    facial_expressions?: string[];
    body_language_notes?: string;
    tone_of_voice_role?: string;
  };
  technology?: {
    keyboard_layout?: string;
    unicode_support?: string;
    ai_nlp_status?: string;
    internet_presence?: string;
    digital_resources?: string[];
  };
  translation?: {
    translation_difficulty?: string;
    untranslatable_concepts?: Record<string, string>;
    machine_translation_quality?: string;
    interpreter_availability?: string;
  };
}

// ── FULL LANGUAGE MODEL ──
export interface Language {
  // Identity
  code: string;
  name: string;
  native_name?: string;
  script: string;
  alternate_scripts?: string[];
  region: string;
  countries: string[];
  speakers: number;
  status: 'safe' | 'vulnerable' | 'endangered' | 'severely_endangered' | 'critically_endangered' | 'extinct';
  family: string;
  sub_family?: string;
  iso_639_3?: string;
  glottocode?: string;
  alternate_names?: string[];
  description?: string;

  // 10 Linguistic Systems
  sound_system?: SoundSystem;
  writing_system?: WritingSystem;
  word_system?: WordSystem;
  grammar_system?: GrammarSystem;
  meaning_system?: MeaningSystem;
  discourse_system?: DiscourseSystem;
  social_system?: SocialSystem;
  cognitive_system?: CognitiveSystem;
  time_system?: TimeSystem;
  extra_system?: ExtraSystem;

  // Legacy fields (backward compat)
  phonetics?: Record<string, unknown>;
  grammar?: Record<string, unknown>;
  morphology?: Record<string, unknown>;
  vocabulary?: Record<string, unknown>;
  sociolinguistics?: Record<string, unknown>;
  history?: Record<string, unknown>;
  typology?: Record<string, unknown>;
  semantics?: Record<string, unknown>;
  discourse?: Record<string, unknown>;

  // Samples & meta
  sample_sentence?: string;
  sample_translation?: string;
  endangerment_details?: string;
  created_at?: string;
  updated_at?: string;
}
