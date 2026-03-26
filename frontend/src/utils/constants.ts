// Script type badge colors
export const TYPE_COLORS: Record<string, string> = {
  alphabet: '#60a5fa',
  abugida: '#a78bfa',
  abjad: '#f472b6',
  logography: '#fb923c',
  syllabary: '#34d399',
  mixed: '#fbbf24',
};

// Endangerment status colors and labels
export const STATUS_META: Record<string, { color: string; label: string; bg: string }> = {
  safe: { color: '#34d399', label: 'Safe', bg: 'bg-emerald-500/10' },
  vulnerable: { color: '#fbbf24', label: 'Vulnerable', bg: 'bg-amber-500/10' },
  endangered: { color: '#fb923c', label: 'Endangered', bg: 'bg-orange-500/10' },
  severely_endangered: { color: '#f87171', label: 'Severely Endangered', bg: 'bg-red-500/10' },
  critical: { color: '#ef4444', label: 'Critical', bg: 'bg-red-600/10' },
  critically_endangered: { color: '#ef4444', label: 'Critically Endangered', bg: 'bg-red-600/10' },
  extinct: { color: '#6b7280', label: 'Extinct', bg: 'bg-gray-500/10' },
};

// Region colors for charts
export const REGION_COLORS: Record<string, string> = {
  Asia: '#3b82f6',
  Europe: '#8b5cf6',
  Africa: '#f59e0b',
  Americas: '#10b981',
  Oceania: '#06b6d4',
};

// Script group colors
export const GROUP_COLORS: Record<string, string> = {
  Dravidian: '#a78bfa',
  Indic: '#f472b6',
  European: '#60a5fa',
  Semitic: '#fbbf24',
  'East Asian': '#34d399',
  African: '#fb923c',
  'Southeast Asian': '#e879f9',
  'Central Asian': '#38bdf8',
  Americas: '#4ade80',
  Ancient: '#94a3b8',
};
