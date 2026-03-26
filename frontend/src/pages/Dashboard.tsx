import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip as RTooltip } from 'recharts';
import { statsApi } from '../api/scripts';
import { fmtSpeakers } from '../utils/formatters';
import { STATUS_META, REGION_COLORS, TYPE_COLORS } from '../utils/constants';
import Skeleton from '../components/ui/Skeleton';

function CountUp({ value, suffix = '' }: { value: number; suffix?: string }) {
  return (
    <span className="anim-counter inline-block text-4xl font-black tracking-tight text-white">
      {value.toLocaleString()}{suffix}
    </span>
  );
}

export default function Dashboard() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['stats'],
    queryFn: () => statsApi.get(),
  });

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-40 w-full rounded-2xl" variant="rect" />
        <div className="grid grid-cols-4 gap-4">
          {[1,2,3,4].map(i => <Skeleton key={i} className="h-32 rounded-xl" variant="rect" />)}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-red-900/40 bg-gradient-to-br from-red-950/30 to-zinc-950 p-8 text-center">
        <p className="text-5xl">⚠️</p>
        <h2 className="mt-4 text-xl font-bold text-red-400">Backend Unavailable</h2>
        <p className="mt-2 text-sm text-zinc-500">Start the API at <code className="font-mono text-zinc-400">/api/v1</code> or run <code className="font-mono text-zinc-400">docker-compose up</code></p>
      </div>
    );
  }

  const stats = (data as any)?.data;
  if (!stats) return null;

  const statusData = Object.entries(stats.status_breakdown || {}).map(([k, v]) => ({
    name: STATUS_META[k]?.label || k,
    value: v as number,
    color: STATUS_META[k]?.color || '#71717a',
  }));

  const regionData = (stats.regions || []).map((r: any) => ({
    name: r.region,
    languages: r.language_count,
    speakers: r.total_speakers,
    fill: REGION_COLORS[r.region] || '#71717a',
  }));

  const scriptData = (stats.script_types || []).map((t: any) => ({
    name: t.type,
    value: t.count,
    color: TYPE_COLORS[t.type] || '#71717a',
  }));

  return (
    <div className="space-y-8">
      {/* ═══ HERO SECTION ═══ */}
      <div className="relative overflow-hidden rounded-2xl border border-zinc-800/40 bg-gradient-to-br from-zinc-900 via-zinc-950 to-zinc-900 p-8 lg:p-12">
        {/* Background orbs */}
        <div className="hero-orb -top-20 -right-20 h-80 w-80 bg-blue-600 anim-float" />
        <div className="hero-orb -bottom-10 -left-10 h-60 w-60 bg-purple-600 anim-float" style={{animationDelay: '2s'}} />
        <div className="hero-orb top-1/2 left-1/3 h-40 w-40 bg-pink-600 anim-float" style={{animationDelay: '4s'}} />

        <div className="relative z-10">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-400 anim-fade-up">World Language Alphabet Collection</p>
          <h1 className="mt-3 text-4xl font-black leading-tight tracking-tight text-white lg:text-5xl anim-hero">
            Every Writing System.<br />
            <span className="gradient-text">Every Language.</span>
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-400 anim-fade-up" style={{animationDelay: '200ms'}}>
            A definitive reference platform for the world's {stats.total_languages?.toLocaleString()}+ languages
            and {stats.total_scripts}+ writing systems. Complete Unicode character sets, phonetics,
            grammar, vocabulary, and more.
          </p>
          <div className="mt-6 flex gap-3 anim-fade-up" style={{animationDelay: '400ms'}}>
            <Link to="/scripts" className="btn-primary">Explore Scripts →</Link>
            <Link to="/languages" className="btn-secondary">Browse Languages</Link>
          </div>
        </div>
      </div>

      {/* ═══ STAT COUNTERS ═══ */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 stagger">
        <div className="stat-card anim-fade-up">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-lg">🌍</span>
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">Languages</p>
              <CountUp value={stats.total_languages || 0} />
            </div>
          </div>
        </div>
        <div className="stat-card anim-fade-up">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/10 text-lg">🔤</span>
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">Scripts</p>
              <CountUp value={stats.total_scripts || 0} />
            </div>
          </div>
        </div>
        <div className="stat-card anim-fade-up">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-lg">👥</span>
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">Speakers</p>
              <CountUp value={stats.total_speakers || 0} suffix="" />
              <p className="text-xs text-zinc-500">{fmtSpeakers(stats.total_speakers || 0)}</p>
            </div>
          </div>
        </div>
        <div className="stat-card anim-fade-up anim-border-glow">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500/10 text-lg">⚠️</span>
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">Endangered</p>
              <span className="text-4xl font-black text-orange-400">{stats.endangered_count || 0}</span>
            </div>
          </div>
        </div>
      </div>

      {/* ═══ CHARTS SECTION ═══ */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Pie: Status breakdown */}
        <div className="card p-5 anim-fade-up" style={{animationDelay: '100ms'}}>
          <h2 className="mb-2 text-sm font-semibold text-zinc-300">Endangerment Status</h2>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                dataKey="value"
                strokeWidth={0}
              >
                {statusData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <RTooltip
                contentStyle={{ background: '#18181b', border: '1px solid #3f3f46', borderRadius: '12px', fontSize: '12px' }}
                itemStyle={{ color: '#fafafa' }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-2 flex flex-wrap gap-2">
            {statusData.map((s, i) => (
              <span key={i} className="flex items-center gap-1 text-xs text-zinc-500">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: s.color }} />
                {s.name} ({s.value})
              </span>
            ))}
          </div>
        </div>

        {/* Pie: Script types */}
        <div className="card p-5 anim-fade-up" style={{animationDelay: '200ms'}}>
          <h2 className="mb-2 text-sm font-semibold text-zinc-300">Script Types</h2>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={scriptData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                dataKey="value"
                strokeWidth={0}
              >
                {scriptData.map((entry: any, i: number) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <RTooltip
                contentStyle={{ background: '#18181b', border: '1px solid #3f3f46', borderRadius: '12px', fontSize: '12px' }}
                itemStyle={{ color: '#fafafa' }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-2 flex flex-wrap gap-2">
            {scriptData.map((s: any, i: number) => (
              <span key={i} className="flex items-center gap-1.5 text-xs text-zinc-500 capitalize">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: s.color }} />
                {s.name} ({s.value})
              </span>
            ))}
          </div>
        </div>

        {/* Bar: Regions */}
        <div className="card p-5 anim-fade-up" style={{animationDelay: '300ms'}}>
          <h2 className="mb-2 text-sm font-semibold text-zinc-300">Languages by Region</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={regionData}>
              <XAxis dataKey="name" tick={{ fill: '#71717a', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <RTooltip
                contentStyle={{ background: '#18181b', border: '1px solid #3f3f46', borderRadius: '12px', fontSize: '12px' }}
                itemStyle={{ color: '#fafafa' }}
              />
              <Bar dataKey="languages" radius={[6, 6, 0, 0]}>
                {regionData.map((entry: any, i: number) => (
                  <Cell key={i} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ═══ TOP LANGUAGES + FAMILIES ═══ */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Top Languages */}
        <div className="card p-5 anim-fade-up">
          <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold text-zinc-300">
            <span className="gradient-text-gold font-bold">🏆</span> Top Languages by Speakers
          </h2>
          <div className="space-y-1 stagger">
            {(stats.top_languages_by_speakers || []).map((lang: any, i: number) => {
              const maxSpeakers = stats.top_languages_by_speakers?.[0]?.speakers || 1;
              const pct = (lang.speakers / maxSpeakers) * 100;
              return (
                <div key={lang.code} className="group relative flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-zinc-800/50 anim-slide-right">
                  {/* Bar behind */}
                  <div className="absolute inset-y-0 left-0 rounded-lg bg-gradient-to-r from-blue-600/5 to-transparent" style={{ width: `${pct}%` }} />
                  <span className="relative z-10 flex h-6 w-6 items-center justify-center rounded-full bg-zinc-800 text-xs font-bold text-zinc-400">
                    {i + 1}
                  </span>
                  <span className="relative z-10 flex-1 text-sm font-medium text-zinc-200">{lang.name}</span>
                  <span className="relative z-10 text-xs text-zinc-500">{lang.family}</span>
                  <span className="relative z-10 text-sm font-mono font-bold text-white">{fmtSpeakers(lang.speakers)}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Language Families */}
        <div className="card p-5 anim-fade-up" style={{animationDelay: '100ms'}}>
          <h2 className="mb-4 text-sm font-semibold text-zinc-300">
            🌿 Language Family Distribution
          </h2>
          <div className="space-y-2.5">
            {(stats.language_families || []).slice(0, 10).map((f: any) => {
              const maxCount = stats.language_families?.[0]?.count || 1;
              const pct = (f.count / maxCount) * 100;
              return (
                <div key={f.family}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-zinc-400">{f.family || 'Unclassified'}</span>
                    <span className="font-mono text-zinc-500">{f.count}</span>
                  </div>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-zinc-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-700"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ═══ STATUS STRIP ═══ */}
      <div className="card p-5 anim-fade-up">
        <h2 className="mb-4 text-sm font-semibold text-zinc-300">🛡️ Language Endangerment Overview</h2>
        <div className="flex gap-2 overflow-x-auto stagger">
          {Object.entries(stats.status_breakdown || {}).map(([status, count]) => {
            const meta = STATUS_META[status] || { color: '#71717a', label: status, bg: 'bg-zinc-700/10' };
            return (
              <div
                key={status}
                className="anim-fade-up flex min-w-[120px] flex-col items-center rounded-xl border border-zinc-800/60 bg-gradient-to-b from-zinc-800/30 to-zinc-900/30 px-4 py-4"
              >
                <span className="h-3 w-3 rounded-full" style={{ backgroundColor: meta.color }} />
                <span className="mt-2 text-2xl font-black text-white">{(count as number).toLocaleString()}</span>
                <span className="mt-1 text-center text-[10px] font-medium uppercase tracking-wider" style={{ color: meta.color }}>
                  {meta.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
