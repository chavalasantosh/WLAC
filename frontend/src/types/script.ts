/** TypeScript interfaces matching backend Pydantic models */

export interface CharacterSet {
  independent_vowels?: string;
  vowel_marks?: string;
  consonants?: string;
  consonants_velar?: string;
  consonants_palatal?: string;
  consonants_retroflex?: string;
  consonants_dental?: string;
  consonants_labial?: string;
  consonants_semivowels?: string;
  consonants_sibilants?: string;
  consonant_aspirate?: string;
  consonants_special?: string;
  conjunct_consonants?: string;
  numerals?: string;
  traditional_numerals?: string;
  punctuation?: string;
  [key: string]: string | undefined;
}

export interface Transliteration {
  system?: string;
  vowel_map?: Record<string, string>;
  consonant_map?: Record<string, string>;
}

export interface Script {
  code: string;
  name: string;
  group: string;
  type: 'alphabet' | 'abugida' | 'abjad' | 'logography' | 'syllabary' | 'mixed';
  direction: string;
  unicode_version?: string;
  unicode_block?: string;
  language_count: number;
  regions: string[];
  description?: string;
  sample_text?: string;
  characters: CharacterSet;
  transliteration?: Transliteration;
  languages?: string[];
  status?: string;
  created_at?: string;
  updated_at?: string;
}
