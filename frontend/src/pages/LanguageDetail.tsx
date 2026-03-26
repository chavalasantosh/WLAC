import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { languagesApi } from '../api/scripts';
import { fmtSpeakers, capitalize } from '../utils/formatters';
import { STATUS_META, REGION_COLORS } from '../utils/constants';
import Badge from '../components/ui/Badge';
import type { Language, Envelope } from '../types';

/* ═══════════════════════════════════════════════════════════
   10-SYSTEM LINGUISTIC TAXONOMY
   Each tab maps to one of the 10 core systems
   ═══════════════════════════════════════════════════════════ */

const SYSTEMS = [
  { key: 'sound_system',     label: '🔊 Sound',      color: '#3b82f6', legacy: ['phonetics'] },
  { key: 'writing_system',   label: '✍️ Writing',     color: '#f59e0b', legacy: ['writing_system'] },
  { key: 'word_system',      label: '🧩 Word',       color: '#10b981', legacy: ['morphology', 'vocabulary'] },
  { key: 'grammar_system',   label: '📐 Grammar',    color: '#a78bfa', legacy: ['grammar'] },
  { key: 'meaning_system',   label: '💡 Meaning',    color: '#f472b6', legacy: ['semantics'] },
  { key: 'discourse_system', label: '💬 Discourse',   color: '#38bdf8', legacy: ['discourse'] },
  { key: 'social_system',    label: '🗣️ Social',     color: '#fb923c', legacy: ['sociolinguistics'] },
  { key: 'cognitive_system', label: '🧠 Cognitive',   color: '#e879f9', legacy: [] },
  { key: 'time_system',      label: '📜 Time',       color: '#34d399', legacy: ['history'] },
  { key: 'extra_system',     label: '🌐 Extra',      color: '#94a3b8', legacy: ['typology'] },
];

/* ── Generic recursive renderer ── */
function RenderData({ data, depth = 0 }: { data: unknown; depth?: number }) {
  if (!data || (typeof data === 'object' && Object.keys(data as Record<string, unknown>).length === 0)) {
    return <p className="text-xs text-zinc-600 italic">No data available for this subsystem.</p>;
  }

  if (typeof data === 'string' || typeof data === 'number' || typeof data === 'boolean') {
    return <span className="text-sm text-zinc-300">{String(data)}</span>;
  }

  if (Array.isArray(data)) {
    return (
      <div className="flex flex-wrap gap-1.5">
        {data.map((item, i) => (
          <span key={i} className="rounded-lg bg-zinc-800/60 px-2.5 py-1 text-xs text-zinc-300 border border-zinc-700/30">
            {typeof item === 'object' ? JSON.stringify(item) : String(item)}
          </span>
        ))}
      </div>
    );
  }

  return (
    <div className={`space-y-3 ${depth > 0 ? 'pl-3 border-l border-zinc-800/40' : ''}`}>
      {Object.entries(data as Record<string, unknown>).map(([key, value]) => (
        <div key={key}>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 mb-1">
            {capitalize(key.replace(/_/g, ' '))}
          </p>
          {typeof value === 'object' && value !== null && !Array.isArray(value) ? (
            <div className="rounded-xl bg-zinc-900/40 p-3 border border-zinc-800/20">
              <RenderData data={value} depth={depth + 1} />
            </div>
          ) : (
            <RenderData data={value} depth={depth + 1} />
          )}
        </div>
      ))}
    </div>
  );
}

/* ── System Section Card ── */
function SystemSection({ system, data, lang }: { system: typeof SYSTEMS[0]; data: unknown; lang: Language }) {
  // Also check legacy fields
  let mergedData = data;
  if (!mergedData || Object.keys(mergedData as Record<string, unknown>).length === 0) {
    // Try legacy fields
    const legacyData: Record<string, unknown> = {};
    for (const lk of system.legacy) {
      if (lang[lk] && typeof lang[lk] === 'object' && Object.keys(lang[lk]).length > 0) {
        Object.assign(legacyData, lang[lk]);
      }
    }
    if (Object.keys(legacyData).length > 0) mergedData = legacyData;
  }

  const hasData = Boolean(mergedData && typeof mergedData === 'object' && Object.keys(mergedData as Record<string, unknown>).length > 0);

  return (
    <div className={`card overflow-hidden anim-fade-up transition-all ${hasData ? '' : 'opacity-50'}`}>
      <div
        className="border-b border-zinc-800/30 px-5 py-3 flex items-center justify-between"
        style={{ background: `linear-gradient(135deg, ${system.color}08, transparent)` }}
      >
        <h3 className="flex items-center gap-2 text-sm font-bold text-zinc-200">
          <span className="text-lg">{system.label.split(' ')[0]}</span>
          {system.label.split(' ').slice(1).join(' ')} System
        </h3>
        {hasData && (
          <span className="rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider"
            style={{ background: `${system.color}15`, color: system.color }}>
            Data Available
          </span>
        )}
      </div>
      <div className="p-5">
        <RenderData data={mergedData} />
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   MAIN COMPONENT
   ═══════════════════════════════════════════════════════════ */
export default function LanguageDetail() {
  const { code } = useParams<{ code: string }>();
  const [activeTab, setActiveTab] = useState(0);

  const { data, isLoading } = useQuery({
    queryKey: ['language', code],
    queryFn: () => languagesApi.get(code!),
    enabled: !!code,
  });

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-48 animate-pulse rounded-2xl bg-zinc-900/30" />
        <div className="grid grid-cols-2 gap-4">
          {[1,2,3,4].map(i => <div key={i} className="h-40 animate-pulse rounded-2xl bg-zinc-900/30" />)}
        </div>
      </div>
    );
  }

  const response = data as Envelope<Language> | undefined;
  const lang = response?.data;
  if (!lang) {
    return (
      <div className="flex flex-col items-center justify-center py-20 anim-fade-up">
        <p className="text-6xl">🌍</p>
        <h2 className="mt-4 text-xl font-bold text-zinc-300">Language Not Found</h2>
        <Link to="/languages" className="btn-primary mt-6">← Back</Link>
      </div>
    );
  }

  const sm = STATUS_META[lang.status] || { color: '#71717a', label: lang.status };

  // Count available systems
  const availableSystems = SYSTEMS.filter(s => {
    const d = lang[s.key];
    if (d && typeof d === 'object' && Object.keys(d).length > 0) return true;
    return s.legacy.some(lk => lang[lk] && typeof lang[lk] === 'object' && Object.keys(lang[lk]).length > 0);
  });

  return (
    <div className="space-y-8">
      <Link to="/languages" className="inline-flex items-center gap-1 text-sm text-zinc-500 hover:text-blue-400 transition-colors">
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
        Languages
      </Link>

      {/* ═══ HERO HEADER ═══ */}
      <div className="relative overflow-hidden rounded-2xl border border-zinc-800/40 bg-gradient-to-br from-zinc-900 via-zinc-950 to-zinc-900 p-8 anim-fade-up">
        <div className="hero-orb -top-16 -right-16 h-64 w-64" style={{ background: REGION_COLORS[lang.region] || '#3b82f6' }} />
        <div className="hero-orb -bottom-8 left-10 h-40 w-40 bg-purple-600" />

        <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <div className="flex flex-wrap gap-2">
              <Badge label={sm.label} color={sm.color} glow />
              <Badge label={lang.region} color={REGION_COLORS[lang.region]} />
              <Badge label={lang.family} color="#71717a" />
              {lang.sub_family && <Badge label={lang.sub_family} color="#52525b" />}
            </div>
            <h1 className="mt-4 text-4xl font-black text-white lg:text-5xl">{lang.name}</h1>
            {lang.native_name && lang.native_name !== lang.name && (
              <p className="unicode-display mt-1 text-2xl text-zinc-400">{lang.native_name}</p>
            )}
            <p className="mt-2 font-mono text-xs text-zinc-600">
              {lang.code} · ISO 639-3: {lang.iso_639_3 || lang.code}
              {lang.glottocode && ` · Glottocode: ${lang.glottocode}`}
            </p>
          </div>

          {/* Stats column */}
          <div className="flex gap-4 lg:flex-col lg:items-end">
            <div className="stat-card text-center">
              <p className="text-3xl font-black text-white">{fmtSpeakers(lang.speakers)}</p>
              <p className="mt-1 text-[10px] uppercase tracking-wider text-zinc-500">speakers</p>
            </div>
            <div className="stat-card text-center">
              <p className="text-2xl font-bold text-blue-400">{availableSystems.length}<span className="text-zinc-600">/10</span></p>
              <p className="mt-1 text-[10px] uppercase tracking-wider text-zinc-500">systems documented</p>
            </div>
            {lang.script && (
              <Link to={`/scripts/${lang.script}`} className="stat-card text-center group">
                <p className="font-mono text-lg font-bold text-white group-hover:text-blue-400">{lang.script}</p>
                <p className="mt-1 text-[10px] uppercase tracking-wider text-zinc-500">writing system</p>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* ═══ DESCRIPTION ═══ */}
      {lang.description && (
        <div className="card p-6 anim-fade-up" style={{animationDelay: '100ms'}}>
          <p className="text-sm leading-relaxed text-zinc-400">{lang.description}</p>
        </div>
      )}

      {/* ═══ SAMPLE SENTENCE ═══ */}
      {lang.sample_sentence && (
        <div className="card p-6 anim-fade-up" style={{animationDelay: '150ms'}}>
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-600 mb-2">Sample</p>
          <p className="unicode-display text-xl text-white lg:text-2xl">{lang.sample_sentence}</p>
          {lang.sample_translation && (
            <p className="mt-2 text-sm italic text-zinc-500">"{lang.sample_translation}"</p>
          )}
        </div>
      )}

      {/* ═══ 10-SYSTEM LINGUISTIC TAXONOMY ═══ */}
      <div>
        <h2 className="mb-2 text-xl font-bold anim-fade-up">
          <span className="gradient-text">10-System Linguistic Profile</span>
        </h2>
        <p className="mb-5 text-xs text-zinc-600 anim-fade-up">
          Comprehensive analysis across Sound · Writing · Word · Grammar · Meaning · Discourse · Social · Cognitive · Time · Extra systems
        </p>

        {/* ── Tab strip ── */}
        <div className="mb-6 flex flex-wrap gap-1.5 rounded-xl bg-zinc-900/40 p-1.5 border border-zinc-800/30 anim-fade-up">
          {SYSTEMS.map((sys, i) => {
            const hasData = (() => {
              const typedLang = lang as Record<string, unknown>;
              const d = typedLang[sys.key];
              if (d && typeof d === 'object' && Object.keys(d as Record<string, unknown>).length > 0) return true;
              return sys.legacy.some(lk => typedLang[lk] && typeof typedLang[lk] === 'object' && Object.keys(typedLang[lk] as Record<string, unknown>).length > 0);
            })();

            return (
              <button
                key={sys.key}
                onClick={() => setActiveTab(i)}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium transition-all ${
                  activeTab === i
                    ? 'bg-zinc-800 text-white shadow-lg'
                    : hasData
                      ? 'text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-200'
                      : 'text-zinc-700 cursor-default'
                }`}
                style={activeTab === i ? { boxShadow: `0 0 20px ${sys.color}15` } : {}}
              >
                <span>{sys.label.split(' ')[0]}</span>
                <span className="hidden sm:inline">{sys.label.split(' ').slice(1).join(' ')}</span>
                {hasData && <span className="h-1.5 w-1.5 rounded-full" style={{ background: sys.color }} />}
              </button>
            );
          })}
        </div>

        {/* ── Active system content ── */}
        <div key={activeTab} className="anim-fade-up">
          <SystemSection
            system={SYSTEMS[activeTab]}
            data={lang[SYSTEMS[activeTab].key]}
            lang={lang}
          />
        </div>
      </div>

      {/* ═══ ALL SYSTEMS GRID (compact overview) ═══ */}
      <div>
        <h2 className="mb-4 text-lg font-bold anim-fade-up">
          <span className="gradient-text">Systems Overview</span>
        </h2>
        <div className="grid grid-cols-2 gap-2 lg:grid-cols-5 anim-fade-up">
          {SYSTEMS.map((sys, i) => {
            const hasData = (() => {
              const d = lang[sys.key];
              if (d && typeof d === 'object' && Object.keys(d).length > 0) return true;
              return sys.legacy.some(lk => lang[lk] && typeof lang[lk] === 'object' && Object.keys(lang[lk]).length > 0);
            })();

            return (
              <button
                key={sys.key}
                onClick={() => setActiveTab(i)}
                className={`rounded-xl border p-3 text-left transition-all hover:scale-[1.02] ${
                  hasData
                    ? 'border-zinc-700/40 bg-zinc-900/40 hover:border-zinc-600/40'
                    : 'border-zinc-800/20 bg-zinc-950/20 opacity-40'
                } ${activeTab === i ? 'ring-1' : ''}`}
                style={activeTab === i ? { borderColor: sys.color + '40', outline: `1px solid ${sys.color}30` } : {}}
              >
                <span className="text-2xl">{sys.label.split(' ')[0]}</span>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-wider" style={{ color: hasData ? sys.color : '#52525b' }}>
                  {sys.label.split(' ').slice(1).join(' ')}
                </p>
                <p className="mt-0.5 text-[9px] text-zinc-600">{hasData ? '✓ Documented' : '—'}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* ═══ METADATA FOOTER ═══ */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 stagger">
        {(lang.countries?.length ?? 0) > 0 && (
          <div className="stat-card anim-fade-up">
            <p className="text-[10px] uppercase tracking-wider text-zinc-600">Countries</p>
            <p className="mt-1 text-sm text-zinc-300">{lang.countries?.join(', ')}</p>
          </div>
        )}
        {(lang.alternate_names?.length ?? 0) > 0 && (
          <div className="stat-card anim-fade-up">
            <p className="text-[10px] uppercase tracking-wider text-zinc-600">Alternate Names</p>
            <p className="mt-1 text-sm text-zinc-300">{lang.alternate_names?.join(', ')}</p>
          </div>
        )}
        {lang.endangerment_details && (
          <div className="stat-card anim-fade-up lg:col-span-2">
            <p className="text-[10px] uppercase tracking-wider text-zinc-600">Endangerment Details</p>
            <p className="mt-1 text-sm text-zinc-300">{lang.endangerment_details}</p>
          </div>
        )}
      </div>
    </div>
  );
}
