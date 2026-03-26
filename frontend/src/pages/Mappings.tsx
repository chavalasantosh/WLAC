import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { scriptsApi } from '../api/scripts';
import { TYPE_COLORS, GROUP_COLORS } from '../utils/constants';

export default function Mappings() {
  const { data, isLoading } = useQuery({
    queryKey: ['scripts-mappings'],
    queryFn: () => scriptsApi.list({ page_size: 200 }),
  });

  const scripts = (data as any)?.data?.items || [];

  // Group by script group
  const groups: Record<string, any[]> = {};
  scripts.forEach((s: any) => {
    const g = s.group || 'Other';
    if (!groups[g]) groups[g] = [];
    groups[g].push(s);
  });

  return (
    <div className="space-y-8">
      {/* ═══ HERO ═══ */}
      <div className="relative overflow-hidden rounded-2xl border border-zinc-800/40 bg-gradient-to-br from-pink-950/20 via-zinc-950 to-amber-950/20 p-8 anim-fade-up">
        <div className="hero-orb -top-10 -right-10 h-60 w-60 bg-pink-600" />
        <div className="hero-orb -bottom-8 left-20 h-40 w-40 bg-amber-600" />
        <div className="relative z-10">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-pink-400">Mappings</p>
          <h1 className="mt-2 text-3xl font-black text-white lg:text-4xl">
            Script ↔ Language <span className="gradient-text">Map</span>
          </h1>
          <p className="mt-2 max-w-xl text-sm text-zinc-500">
            Visual mapping of how writing systems connect to the languages that use them, grouped by script family.
          </p>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-2 gap-4">
          {[1,2,3,4].map(i => <div key={i} className="h-64 animate-pulse rounded-2xl bg-zinc-900/30" />)}
        </div>
      ) : (
        /* ═══ GROUP CARDS ═══ */
        <div className="space-y-8 stagger">
          {Object.entries(groups).map(([group, groupScripts]) => {
            const groupColor = GROUP_COLORS[group] || '#71717a';
            return (
              <div key={group} className="anim-fade-up">
                {/* Group header */}
                <div className="mb-4 flex items-center gap-3">
                  <span className="h-3 w-3 rounded-full" style={{ backgroundColor: groupColor }} />
                  <h2 className="text-lg font-bold text-white">{group}</h2>
                  <span className="rounded-full bg-zinc-800 px-2 py-0.5 text-xs text-zinc-500">
                    {groupScripts.length} script{groupScripts.length !== 1 && 's'}
                  </span>
                </div>

                {/* Script → Languages flow */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {groupScripts.map((script: any) => (
                    <div
                      key={script.code}
                      className="card overflow-hidden rounded-2xl anim-fade-up"
                    >
                      {/* Script header bar */}
                      <div className="border-b border-zinc-800/40 px-5 py-3" style={{ background: `linear-gradient(135deg, ${groupColor}08, transparent)` }}>
                        <div className="flex items-center justify-between">
                          <Link to={`/scripts/${script.code}`} className="font-bold text-white hover:text-blue-400 transition-colors">
                            {script.name}
                          </Link>
                          <span
                            className="badge text-[10px]"
                            style={{ color: TYPE_COLORS[script.type], backgroundColor: `${TYPE_COLORS[script.type]}15` }}
                          >
                            {script.type}
                          </span>
                        </div>
                        <p className="font-mono text-[10px] text-zinc-600">{script.code} · {script.direction}</p>
                      </div>

                      {/* Sample text */}
                      {script.sample_text && (
                        <div className="border-b border-zinc-800/20 bg-zinc-800/10 px-5 py-2">
                          <p className="unicode-display truncate text-xs text-zinc-400">
                            {script.sample_text}
                          </p>
                        </div>
                      )}

                      {/* Languages list */}
                      <div className="px-5 py-3">
                        {script.languages && script.languages.length > 0 ? (
                          <div className="flex flex-wrap gap-1.5">
                            {script.languages.slice(0, 8).map((lang: string) => (
                              <span key={lang} className="rounded-lg bg-zinc-800/50 px-2 py-0.5 text-[10px] text-zinc-400 transition-colors hover:bg-blue-500/10 hover:text-blue-400">
                                {lang}
                              </span>
                            ))}
                            {script.languages.length > 8 && (
                              <span className="rounded-lg bg-zinc-800/50 px-2 py-0.5 text-[10px] text-zinc-500">
                                +{script.languages.length - 8} more
                              </span>
                            )}
                          </div>
                        ) : (
                          <p className="text-xs text-zinc-600">
                            {script.language_count || 0} language{script.language_count !== 1 && 's'}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ═══ LEGEND / KEY ═══ */}
      <div className="card p-5 anim-fade-up">
        <h3 className="mb-3 text-sm font-bold text-zinc-400">Script Type Key</h3>
        <div className="flex flex-wrap gap-4">
          {Object.entries(TYPE_COLORS).map(([type, color]) => (
            <div key={type} className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full" style={{ backgroundColor: color }} />
              <span className="text-xs capitalize text-zinc-400">{type}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
