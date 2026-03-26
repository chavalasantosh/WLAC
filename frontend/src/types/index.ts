/**
 * Standard TypeScript models for the WLAC platform.
 * All API responses must conform to these interfaces.
 */

export interface Envelope<T> {
  success: boolean;
  data: T;
  meta: {
    request_id: string;
    timestamp: string;
  };
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  page_size: number;
  total_pages: number;
}

export interface Script {
  [key: string]: any;
  _type: 'script';
  code: string;
  name: string;
  native_name?: string;
  type: string;
  group: string;
  direction: string;
  status?: string;
  description?: string;
  sample_text?: string;
  unicode_block?: string;
  language_count?: number;
  regions?: string[];
  characters?: Record<string, string>;
  transliteration?: {
    system?: string;
    vowel_map?: Record<string, string>;
    consonant_map?: Record<string, string>;
  };
  languages?: string[];
}

export interface Language {
  [key: string]: any;
  _type: 'language';
  code: string;
  iso_639_3: string;
  name: string;
  native_name?: string;
  script?: string;
  region: string;
  countries?: string[];
  alternate_names?: string[];
  speakers: number;
  status: string;
  endangerment_details?: string;
  family: string;
  sub_family?: string;
  glottocode?: string;
  description?: string;
  sample_sentence?: string;
  sample_translation?: string;
  // Deep taxonomy structures omitted for brevity in base lists
  sound_system?: any;
  writing_system?: any;
  grammar_system?: any;
  word_system?: any;
  meaning_system?: any;
  discourse_system?: any;
  social_system?: any;
  cognitive_system?: any;
  time_system?: any;
  extra_system?: any;
}
