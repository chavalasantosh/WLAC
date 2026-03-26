"""Language models — Expanded Pydantic models covering all 30 linguistic data categories."""

from datetime import datetime
from typing import Any, Dict, List, Optional
from pydantic import BaseModel, Field


# ═══════════════════════════════════════════════════════════
# LINGUISTIC DATA LAYER MODELS
# ═══════════════════════════════════════════════════════════


class PhoneticSystem(BaseModel):
    """1. Phonetics & Phonology — Sound system of the language."""
    vowel_inventory: Optional[str] = Field(None, description="All vowel phonemes (IPA)")
    consonant_inventory: Optional[str] = Field(None, description="All consonant phonemes (IPA)")
    phoneme_count: Optional[int] = Field(None, description="Total distinct phonemes")
    tonal: Optional[bool] = Field(None, description="Whether the language is tonal")
    tone_count: Optional[int] = Field(None, description="Number of tones (if tonal)")
    stress_system: Optional[str] = Field(None, description="How word stress works")
    syllable_structure: Optional[str] = Field(None, description="Common syllable patterns (e.g., CV, CVC)")
    phonological_rules: Optional[List[str]] = Field(None, description="Key phonological rules")
    voiced_consonants: Optional[str] = None
    voiceless_consonants: Optional[str] = None
    place_of_articulation: Optional[Dict[str, str]] = None
    manner_of_articulation: Optional[Dict[str, str]] = None
    intonation_patterns: Optional[List[str]] = None


class WritingSystemInfo(BaseModel):
    """2. Writing System (Graphology) — How the language is written."""
    script_code: Optional[str] = Field(None, description="Primary script ISO 15924 code")
    script_name: Optional[str] = Field(None, description="Primary script name")
    script_type: Optional[str] = Field(None, description="alphabet/abugida/abjad/syllabary/logographic")
    direction: Optional[str] = Field(None, description="LTR/RTL/TTB")
    has_uppercase: Optional[bool] = Field(None, description="Whether case distinction exists")
    romanization_system: Optional[str] = Field(None, description="Standard romanization system")
    orthography_notes: Optional[str] = Field(None, description="Spelling conventions and rules")
    alternate_scripts: Optional[List[str]] = Field(None, description="Other scripts used")
    ligatures: Optional[str] = Field(None, description="Common ligatures")
    punctuation: Optional[str] = Field(None, description="Punctuation marks used")
    capitalization_rules: Optional[str] = None
    hyphenation_rules: Optional[str] = None


class MorphologySystem(BaseModel):
    """3. Morphology — Word formation and structure."""
    morphological_type: Optional[str] = Field(None, description="analytic/synthetic/agglutinative/fusional/polysynthetic")
    root_structure: Optional[str] = Field(None, description="How roots/stems work")
    affixation: Optional[Dict[str, List[str]]] = Field(None, description="Prefix, suffix, infix examples")
    compounding: Optional[List[str]] = Field(None, description="Examples of compound words")
    reduplication: Optional[List[str]] = Field(None, description="Examples of reduplication")
    derivation_examples: Optional[List[str]] = Field(None, description="Word derivation examples")
    inflection_summary: Optional[str] = Field(None, description="How words change form")
    morpheme_examples: Optional[Dict[str, str]] = Field(None, description="Key morphemes and meanings")


class GrammarSystem(BaseModel):
    """4. Grammar — Syntax, morphosyntax, and sentence structure."""
    word_order: Optional[str] = Field(None, description="Primary word order (SVO, SOV, etc.)")
    case_system: Optional[Dict[str, str]] = Field(None, description="Cases and their uses")
    case_count: Optional[int] = Field(None, description="Number of grammatical cases")
    agreement: Optional[str] = Field(None, description="Subject-verb, gender, number agreement")
    gender_system: Optional[str] = Field(None, description="Grammatical gender details")
    number_system: Optional[str] = Field(None, description="Singular/plural/dual/etc.")
    tense_system: Optional[List[str]] = Field(None, description="List of tenses")
    aspect_system: Optional[List[str]] = Field(None, description="Perfective, imperfective, etc.")
    mood_system: Optional[List[str]] = Field(None, description="Indicative, subjunctive, etc.")
    parts_of_speech: Optional[List[str]] = Field(None, description="All parts of speech in language")
    sentence_types: Optional[Dict[str, str]] = Field(None, description="Declarative, interrogative, etc.")
    negation_strategy: Optional[str] = Field(None, description="How negation works")
    question_formation: Optional[str] = Field(None, description="How questions are formed")
    relative_clauses: Optional[str] = None
    passive_voice: Optional[str] = None
    honorific_system: Optional[str] = None


class VocabularySystem(BaseModel):
    """5. Lexicon / Vocabulary — Word inventory and number systems."""
    estimated_word_count: Optional[int] = Field(None, description="Estimated vocabulary size")
    loanword_sources: Optional[Dict[str, str]] = Field(None, description="Major loanword sources")
    numeral_system: Optional[str] = Field(None, description="Decimal, vigesimal, etc.")
    number_words: Optional[Dict[str, str]] = Field(None, description="1-10 in the language")
    basic_greetings: Optional[Dict[str, str]] = Field(None, description="Common greetings")
    basic_colors: Optional[Dict[str, str]] = Field(None, description="Color terms")
    kinship_terms: Optional[Dict[str, str]] = Field(None, description="Family relationship terms")
    core_vocabulary: Optional[Dict[str, str]] = Field(None, description="Key everyday words")
    classifier_system: Optional[str] = Field(None, description="Classifier/counter words (if any)")


class SemanticsInfo(BaseModel):
    """6. Semantics & Pragmatics — Meaning and contextual usage."""
    politeness_levels: Optional[List[str]] = Field(None, description="Politeness/formality levels")
    honorific_details: Optional[str] = Field(None, description="How honorifics work")
    common_idioms: Optional[Dict[str, str]] = Field(None, description="Common idioms with meanings")
    proverbs: Optional[Dict[str, str]] = Field(None, description="Notable proverbs")
    deixis_system: Optional[str] = Field(None, description="How deixis works")
    speech_act_conventions: Optional[str] = None
    metaphor_patterns: Optional[List[str]] = None


class SociolinguisticInfo(BaseModel):
    """7. Sociolinguistics — Social and cultural variation."""
    dialects: Optional[List[str]] = Field(None, description="Major dialects")
    dialect_count: Optional[int] = Field(None, description="Number of known dialects")
    register_levels: Optional[List[str]] = Field(None, description="Formal/informal registers")
    code_switching: Optional[str] = Field(None, description="Common code-switching patterns")
    gender_differences: Optional[str] = Field(None, description="Gender-based language differences")
    age_based_variation: Optional[str] = None
    slang_examples: Optional[Dict[str, str]] = None
    taboo_language: Optional[str] = None


class HistoricalInfo(BaseModel):
    """8. Historical & Typological — Language history and evolution."""
    origin_period: Optional[str] = Field(None, description="Approximate origin period")
    ancestor_language: Optional[str] = Field(None, description="Proto-language ancestor")
    notable_changes: Optional[List[str]] = Field(None, description="Major historical changes")
    literary_tradition: Optional[str] = Field(None, description="Literary tradition description")
    earliest_texts: Optional[str] = Field(None, description="Earliest known texts/inscriptions")
    language_classification: Optional[str] = None
    related_languages: Optional[List[str]] = None
    borrowing_history: Optional[str] = None


class TypologicalFeatures(BaseModel):
    """9. Typological Features — Cross-linguistic typological classification."""
    word_order_type: Optional[str] = None
    morphological_type: Optional[str] = None
    head_direction: Optional[str] = Field(None, description="Head-initial or head-final")
    noun_phrase_order: Optional[str] = None
    adposition_type: Optional[str] = Field(None, description="Preposition/postposition")
    relative_clause_type: Optional[str] = None
    verb_system_type: Optional[str] = None
    evidentiality: Optional[bool] = None
    inclusivity_distinction: Optional[bool] = Field(None, description="Inclusive/exclusive we")


class DiscourseInfo(BaseModel):
    """10. Discourse — Text and conversation structure."""
    text_structure: Optional[str] = None
    common_connectors: Optional[Dict[str, str]] = None
    turn_taking_rules: Optional[str] = None
    narrative_style: Optional[str] = None
    rhetorical_devices: Optional[List[str]] = None


# ═══════════════════════════════════════════════════════════
# MAIN LANGUAGE MODEL
# ═══════════════════════════════════════════════════════════


class LanguageDocument(BaseModel):
    """Full language document as stored in MongoDB — covering all 30 linguistic categories."""

    # ─── Core Identifiers ─────────────────────────────────
    code: str = Field(..., description="ISO 639-3 language code")
    name: str = Field(..., description="English name")
    native_name: str = Field("", description="Name in the language itself")
    script: str = Field("Latn", description="Primary script ISO 15924 code")
    alternate_scripts: List[str] = Field(default_factory=list)
    region: str = Field("", description="Primary geographic region")
    countries: List[str] = Field(default_factory=list, description="Countries where spoken")
    speakers: int = Field(0, description="Estimated number of speakers")
    status: str = Field("safe", description="Endangerment status: safe/vulnerable/endangered/severely_endangered/critical/extinct")
    family: str = Field("", description="Language family")
    sub_family: str = Field("", description="Language sub-family/branch")
    iso_639_3: str = Field("", description="ISO 639-3 code")
    glottocode: str = Field("", description="Glottolog identifier")
    alternate_names: List[str] = Field(default_factory=list)
    description: str = Field("", description="Overview description")

    # ─── Linguistic Data Layers ───────────────────────────
    phonetics: Optional[PhoneticSystem] = Field(None, description="Sound system")
    writing_system: Optional[WritingSystemInfo] = Field(None, description="Writing system details")
    morphology: Optional[MorphologySystem] = Field(None, description="Word formation")
    grammar: Optional[GrammarSystem] = Field(None, description="Grammar rules")
    vocabulary: Optional[VocabularySystem] = Field(None, description="Lexicon & vocabulary")
    semantics: Optional[SemanticsInfo] = Field(None, description="Meaning & pragmatics")
    sociolinguistics: Optional[SociolinguisticInfo] = Field(None, description="Social variation")
    history: Optional[HistoricalInfo] = Field(None, description="Historical background")
    typology: Optional[TypologicalFeatures] = Field(None, description="Typological features")
    discourse: Optional[DiscourseInfo] = Field(None, description="Discourse & text structure")

    # ─── Samples ──────────────────────────────────────────
    sample_sentence: str = Field("", description="Sample sentence in the language")
    sample_translation: str = Field("", description="English translation of sample")
    endangerment_details: str = Field("", description="Detailed endangerment information")
    writing_system_notes: str = Field("", description="Notes on writing system usage")

    # ─── Metadata ─────────────────────────────────────────
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)


class LanguageCreate(BaseModel):
    """Schema for creating a new language."""
    code: str
    name: str
    native_name: str = ""
    script: str = "Latn"
    alternate_scripts: List[str] = Field(default_factory=list)
    region: str = ""
    countries: List[str] = Field(default_factory=list)
    speakers: int = 0
    status: str = "safe"
    family: str = ""
    sub_family: str = ""
    iso_639_3: str = ""
    glottocode: str = ""
    alternate_names: List[str] = Field(default_factory=list)
    description: str = ""
    phonetics: Optional[PhoneticSystem] = None
    writing_system: Optional[WritingSystemInfo] = None
    morphology: Optional[MorphologySystem] = None
    grammar: Optional[GrammarSystem] = None
    vocabulary: Optional[VocabularySystem] = None
    semantics: Optional[SemanticsInfo] = None
    sociolinguistics: Optional[SociolinguisticInfo] = None
    history: Optional[HistoricalInfo] = None
    typology: Optional[TypologicalFeatures] = None
    discourse: Optional[DiscourseInfo] = None
    sample_sentence: str = ""
    sample_translation: str = ""
    endangerment_details: str = ""
    writing_system_notes: str = ""


class LanguageResponse(BaseModel):
    """Language response for API output."""
    code: str
    name: str
    native_name: str = ""
    script: str = "Latn"
    alternate_scripts: List[str] = []
    region: str = ""
    countries: List[str] = []
    speakers: int = 0
    status: str = "safe"
    family: str = ""
    sub_family: str = ""
    iso_639_3: str = ""
    glottocode: str = ""
    alternate_names: List[str] = []
    description: str = ""
    phonetics: Optional[PhoneticSystem] = None
    writing_system: Optional[WritingSystemInfo] = None
    morphology: Optional[MorphologySystem] = None
    grammar: Optional[GrammarSystem] = None
    vocabulary: Optional[VocabularySystem] = None
    semantics: Optional[SemanticsInfo] = None
    sociolinguistics: Optional[SociolinguisticInfo] = None
    history: Optional[HistoricalInfo] = None
    typology: Optional[TypologicalFeatures] = None
    discourse: Optional[DiscourseInfo] = None
    sample_sentence: str = ""
    sample_translation: str = ""
    endangerment_details: str = ""
    writing_system_notes: str = ""
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None

    model_config = {"from_attributes": True}


class LanguageSummary(BaseModel):
    """Lightweight language summary for lists."""
    code: str
    name: str
    native_name: str = ""
    script: str = "Latn"
    region: str = ""
    speakers: int = 0
    status: str = "safe"
    family: str = ""
    countries: List[str] = []

    model_config = {"from_attributes": True}
