import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { scriptsApi } from '../api/scripts';
import { TYPE_COLORS, GROUP_COLORS } from '../utils/constants';
import { capitalize } from '../utils/formatters';
import CharacterTable from '../components/scripts/CharacterTable';
import Badge from '../components/ui/Badge';

export default function ScriptDetail() {
  const { code } = useParams<{ code: string }>();

  const { data, isLoading, error } = useQuery({
    queryKey: ['script', code],
    queryFn: () => scriptsApi.get(code!),
    enabled: !!code,
  });

  if (isLoading) {
    return (
      <div className="space-y-6 anim-fade-up">
        <div className="h-10 w-48 rounded-lg bg-zinc-800 animate-pulse" />
        <div className="h-64 rounded-2xl bg-zinc-900 animate-pulse" />
        <div className="grid grid-cols-2 gap-4">
          <div className="h-48 rounded-2xl bg-zinc-900 animate-pulse" />
          <div className="h-48 rounded-2xl bg-zinc-900 animate-pulse" />
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="flex flex-col items-center justify-center py-20 anim-fade-up">
        <p className="text-6xl">🔤</p>
        <h2 className="mt-4 text-xl font-bold text-zinc-300">Script Not Found</h2>
        <p className="mt-2 text-sm text-zinc-500">The script "{code}" doesn't exist in the database.</p>
        <Link to="/scripts" className="btn-primary mt-6">← Back to Scripts</Link>
      </div>
    );
  }

  const script = (data as any)?.data;
  if (!script) return null;

  return (
    <div className="space-y-8">
      {/* Breadcrumb */}
      <Link to="/scripts" className="inline-flex items-center gap-1 text-sm text-zinc-500 transition-colors hover:text-blue-400">
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
        Scripts
      </Link>

      {/* ═══ HERO HEADER ═══ */}
      <div className="relative overflow-hidden rounded-2xl border border-zinc-800/40 bg-gradient-to-br from-zinc-900 via-zinc-950 to-zinc-900 p-8 anim-fade-up">
        <div className="hero-orb -top-16 -right-16 h-64 w-64" style={{ background: TYPE_COLORS[script.type] || '#3b82f6' }} />
        <div className="hero-orb -bottom-8 left-10 h-40 w-40" style={{ background: GROUP_COLORS[script.group] || '#a78bfa' }} />

        <div className="relative z-10">
          <div className="flex flex-wrap items-start gap-3">
            <Badge label={script.type} color={TYPE_COLORS[script.type]} />
            <Badge label={script.group} color={GROUP_COLORS[script.group]} />
            <Badge label={script.direction} color="#71717a" />
            {script.unicode_block && <Badge label={script.unicode_block} color="#52525b" />}
          </div>

          <h1 className="mt-4 text-4xl font-black text-white lg:text-5xl">{script.name}</h1>
          <p className="mt-1 font-mono text-sm text-zinc-500">{script.code}</p>

          {script.description && (
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400">{script.description}</p>
          )}

          {/* Quick stats */}
          <div className="mt-6 flex flex-wrap gap-4 text-xs">
            {script.language_count > 0 && (
              <span className="flex items-center gap-1.5 text-zinc-400">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                {script.language_count} languages
              </span>
            )}
            {script.regions?.length > 0 && (
              <span className="flex items-center gap-1.5 text-zinc-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                {script.regions.join(', ')}
              </span>
            )}
            {script.status && (
              <span className="flex items-center gap-1.5 text-zinc-400">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                {capitalize(script.status)}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* ═══ SAMPLE TEXT ═══ */}
      {script.sample_text && (
        <div className="card p-6 anim-fade-up" style={{animationDelay: '100ms'}}>
          <h2 className="mb-1 text-xs font-semibold uppercase tracking-wider text-zinc-500">Sample Text</h2>
          <p className="unicode-display text-2xl leading-relaxed text-white lg:text-3xl">
            {script.sample_text}
          </p>
        </div>
      )}

      {/* ═══ CHARACTER TABLE ═══ */}
      {script.characters && Object.keys(script.characters).length > 0 && (
        <div className="anim-fade-up" style={{animationDelay: '200ms'}}>
          <h2 className="mb-4 flex items-center gap-2 text-xl font-bold">
            <span className="gradient-text">Complete Character Set</span>
          </h2>
          <CharacterTable characters={script.characters} scriptName={script.name} />
        </div>
      )}

      {/* ═══ TRANSLITERATION ═══ */}
      {script.transliteration && (
        <div className="card p-6 anim-fade-up" style={{animationDelay: '300ms'}}>
          <h2 className="mb-1 text-lg font-bold text-white">Transliteration</h2>
          {script.transliteration.system && (
            <p className="mb-4 text-xs text-zinc-500">System: {script.transliteration.system}</p>
          )}

          {script.transliteration.vowel_map && (
            <div className="mb-6">
              <h3 className="mb-3 flex items-center gap-2 text-sm font-medium text-blue-400">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                Vowel Map
              </h3>
              <div className="flex flex-wrap gap-2">
                {Object.entries(script.transliteration.vowel_map).map(([char, roman]) => (
                  <div key={char} className="group flex items-center gap-2 rounded-xl border border-zinc-800/60 bg-zinc-900/40 px-3 py-2 transition-all hover:border-blue-500/30 hover:bg-blue-500/5">
                    <span className="text-lg text-white">{char}</span>
                    <svg className="h-3 w-3 text-zinc-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                    <span className="font-mono text-sm text-blue-400">{roman as string}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {script.transliteration.consonant_map && (
            <div>
              <h3 className="mb-3 flex items-center gap-2 text-sm font-medium text-purple-400">
                <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
                Consonant Map
              </h3>
              <div className="flex flex-wrap gap-2">
                {Object.entries(script.transliteration.consonant_map).map(([char, roman]) => (
                  <div key={char} className="group flex items-center gap-2 rounded-xl border border-zinc-800/60 bg-zinc-900/40 px-3 py-2 transition-all hover:border-purple-500/30 hover:bg-purple-500/5">
                    <span className="text-lg text-white">{char}</span>
                    <svg className="h-3 w-3 text-zinc-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                    <span className="font-mono text-sm text-purple-400">{roman as string}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ═══ LANGUAGES USING THIS SCRIPT ═══ */}
      {script.languages && script.languages.length > 0 && (
        <div className="card p-6 anim-fade-up" style={{animationDelay: '400ms'}}>
          <h2 className="mb-4 text-lg font-bold">
            Languages Using {script.name} ({script.languages.length})
          </h2>
          <div className="flex flex-wrap gap-2 stagger">
            {script.languages.map((lang: string) => (
              <span
                key={lang}
                className="anim-fade-up rounded-xl border border-zinc-700/40 bg-zinc-800/40 px-3 py-1.5 text-sm text-zinc-300 transition-all hover:border-blue-500/30 hover:bg-blue-500/5 hover:text-white cursor-default"
              >
                {lang}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
