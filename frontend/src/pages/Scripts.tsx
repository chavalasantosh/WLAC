import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { scriptsApi } from '../api/scripts';
import { TYPE_COLORS, GROUP_COLORS } from '../utils/constants';
import Badge from '../components/ui/Badge';
import type { Script, PaginatedResponse, Envelope } from '../types';

export default function Scripts() {
  const { data, isLoading } = useQuery({
    queryKey: ['scripts'],
    queryFn: () => scriptsApi.list({ page_size: 200 }),
  });

  const response = data as Envelope<PaginatedResponse<Script>> | undefined;
  const scripts = response?.data?.items || [];

  return (
    <div className="space-y-8">
      {/* ═══ HERO ═══ */}
      <div className="relative overflow-hidden rounded-2xl border border-zinc-800/40 bg-gradient-to-br from-purple-950/20 via-zinc-950 to-blue-950/20 p-8 anim-fade-up">
        <div className="hero-orb -top-10 -right-10 h-60 w-60 bg-purple-600" />
        <div className="relative z-10">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-purple-400">Writing Systems</p>
          <h1 className="mt-2 text-3xl font-black text-white lg:text-4xl">
            <span className="gradient-text">{scripts.length}</span> Scripts
          </h1>
          <p className="mt-2 max-w-xl text-sm text-zinc-500">
            Complete Unicode character sets for every major writing system — abugidas, abjads, alphabets, logographies, and syllabaries.
          </p>
        </div>
      </div>

      {/* ═══ SCRIPT GRID ═══ */}
      {isLoading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1,2,3,4,5,6].map(i => (
            <div key={i} className="h-48 animate-pulse rounded-2xl border border-zinc-800/40 bg-zinc-900/30" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 stagger">
          {scripts.map((script: Script) => (
            <Link
              key={script.code}
              to={`/scripts/${script.code}`}
              className="card-interactive group overflow-hidden rounded-2xl p-5 anim-fade-up"
            >
              {/* Top: Name & badges */}
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-bold text-white transition-colors group-hover:text-blue-400">
                    {script.name}
                  </h3>
                  <p className="font-mono text-xs text-zinc-600">{script.code}</p>
                </div>
                <Badge label={script.type} color={TYPE_COLORS[script.type]} />
              </div>

              {/* Group & direction */}
              <div className="mt-3 flex items-center gap-2">
                <Badge label={script.group} color={GROUP_COLORS[script.group]} />
                <span className="text-[10px] text-zinc-600">{script.direction}</span>
                {(script.language_count || 0) > 0 && (
                  <span className="ml-auto text-xs text-zinc-600">
                    {script.language_count} lang{script.language_count !== 1 && 's'}
                  </span>
                )}
              </div>

              {/* Sample text - cinematic Unicode strip */}
              {script.sample_text && (
                <div className="mt-4 overflow-hidden rounded-xl bg-zinc-800/30 p-3">
                  <p className="unicode-display truncate text-base text-zinc-300 opacity-70 transition-opacity group-hover:opacity-100">
                    {script.sample_text}
                  </p>
                </div>
              )}

              {/* Regions */}
              <div className="mt-3 flex flex-wrap gap-1">
                {(script.regions || []).map((r: string) => (
                  <span key={r} className="rounded-full bg-zinc-800/50 px-2 py-0.5 text-[10px] text-zinc-500">
                    {r}
                  </span>
                ))}
              </div>

              {/* Hover arrow */}
              <div className="mt-3 flex items-center text-xs text-zinc-600 transition-all group-hover:text-blue-400">
                <span>View characters</span>
                <svg className="ml-1 h-3 w-3 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
