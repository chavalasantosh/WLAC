"""Script models — Pydantic models for writing systems with complete Unicode character data."""

from datetime import datetime
from typing import Any, Dict, List, Optional
from pydantic import BaseModel, Field


class CharacterSet(BaseModel):
    """Complete character set for a writing system."""
    independent_vowels: Optional[str] = None
    vowel_marks: Optional[str] = None
    consonants_velar: Optional[str] = None
    consonants_palatal: Optional[str] = None
    consonants_retroflex: Optional[str] = None
    consonants_dental: Optional[str] = None
    consonants_labial: Optional[str] = None
    consonants_semivowels: Optional[str] = None
    consonants_sibilants: Optional[str] = None
    consonant_aspirate: Optional[str] = None
    consonants_special: Optional[str] = None
    conjunct_consonants: Optional[str] = None
    numerals: Optional[str] = None
    traditional_numerals: Optional[str] = None
    punctuation: Optional[str] = None
    ligatures: Optional[str] = None
    special_symbols: Optional[str] = None
    # For alphabets
    uppercase: Optional[str] = None
    lowercase: Optional[str] = None
    letters: Optional[str] = None
    # For logographic systems
    basic_radicals: Optional[str] = None
    common_characters: Optional[str] = None
    # For syllabaries
    syllable_chart: Optional[str] = None
    base_syllables: Optional[str] = None
    # For abjads
    base_letters: Optional[str] = None
    final_forms: Optional[str] = None
    medial_forms: Optional[str] = None
    initial_forms: Optional[str] = None
    isolated_forms: Optional[str] = None
    diacritics: Optional[str] = None
    # General
    tone_marks: Optional[str] = None
    currency_symbols: Optional[str] = None
    mathematical_symbols: Optional[str] = None


class Transliteration(BaseModel):
    """Transliteration/romanization mapping."""
    system: Optional[str] = None
    vowel_map: Optional[Dict[str, str]] = None
    consonant_map: Optional[Dict[str, str]] = None
    special_map: Optional[Dict[str, str]] = None


class ScriptDocument(BaseModel):
    """Full script document as stored in MongoDB."""
    code: str = Field(..., description="ISO 15924 script code (e.g., 'Telu')")
    name: str = Field(..., description="Script name (e.g., 'Telugu')")
    group: str = Field(..., description="Script family group (e.g., 'Dravidian')")
    type: str = Field(..., description="Script type: alphabet, abugida, abjad, syllabary, logography, mixed")
    direction: str = Field(..., description="Writing direction: LTR, RTL, TTB")
    unicode_version: Optional[str] = Field(None, description="Unicode version when added")
    unicode_block: Optional[str] = Field(None, description="Unicode block range (e.g., 'U+0C00–U+0C7F')")
    language_count: int = Field(0, description="Number of languages using this script")
    regions: List[str] = Field(default_factory=list, description="Geographic regions")
    description: str = Field("", description="Script description and history")
    sample_text: str = Field("", description="Sample text in this script")
    characters: CharacterSet = Field(default_factory=CharacterSet, description="Complete character set")
    transliteration: Optional[Transliteration] = Field(None, description="Transliteration mapping")
    languages: List[str] = Field(default_factory=list, description="Languages using this script")
    status: str = Field("active", description="Script status: active, historical, limited")
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)


class ScriptCreate(BaseModel):
    """Schema for creating a new script."""
    code: str
    name: str
    group: str
    type: str
    direction: str = "LTR"
    unicode_version: Optional[str] = None
    unicode_block: Optional[str] = None
    language_count: int = 0
    regions: List[str] = Field(default_factory=list)
    description: str = ""
    sample_text: str = ""
    characters: CharacterSet = Field(default_factory=CharacterSet)
    transliteration: Optional[Transliteration] = None
    languages: List[str] = Field(default_factory=list)
    status: str = "active"


class ScriptUpdate(BaseModel):
    """Schema for partially updating a script."""
    name: Optional[str] = None
    group: Optional[str] = None
    type: Optional[str] = None
    direction: Optional[str] = None
    unicode_version: Optional[str] = None
    unicode_block: Optional[str] = None
    language_count: Optional[int] = None
    regions: Optional[List[str]] = None
    description: Optional[str] = None
    sample_text: Optional[str] = None
    characters: Optional[CharacterSet] = None
    transliteration: Optional[Transliteration] = None
    languages: Optional[List[str]] = None
    status: Optional[str] = None


class ScriptResponse(BaseModel):
    """Script response for API output."""
    code: str
    name: str
    group: str
    type: str
    direction: str
    unicode_version: Optional[str] = None
    unicode_block: Optional[str] = None
    language_count: int = 0
    regions: List[str] = []
    description: str = ""
    sample_text: str = ""
    characters: CharacterSet = Field(default_factory=CharacterSet)
    transliteration: Optional[Transliteration] = None
    languages: List[str] = []
    status: str = "active"
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None

    model_config = {"from_attributes": True}


class ScriptSummary(BaseModel):
    """Lightweight script summary for lists."""
    code: str
    name: str
    group: str
    type: str
    direction: str
    language_count: int = 0
    regions: List[str] = []
    status: str = "active"
    sample_text: str = ""

    model_config = {"from_attributes": True}
