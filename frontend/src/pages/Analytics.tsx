import { useQuery } from '@tanstack/react-query';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, AreaChart, Area, CartesianGrid } from 'recharts';
import { statsApi } from '../api/scripts';
import { fmtSpeakers } from '../utils/formatters';
import { STATUS_META, REGION_COLORS, TYPE_COLORS } from '../utils/constants';
import Skeleton from '../components/ui/Skeleton';

export default function Analytics() {
  const { data, isLoading } = useQuery({
    queryKey: ['stats'],
    queryFn: () => statsApi.get(),
  });

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-12 w-48 rounded-lg bg-zinc-800 animate-pulse" />
        <div className="grid grid-cols-3 gap-4">
          {[1,2,3].map(i => <Skeleton key={i} className="h-72 rounded-2xl" variant="rect" />)}
        </div>
      </div>
    );
  }

  const stats = (data as any)?.data;
  if (!stats) return null;

  // Prepare chart data
  const statusData = Object.entries(stats.status_breakdown || {}).map(([k, v]) => ({
    name: STATUS_META[k]?.label || k, value: v as number, color: STATUS_META[k]?.color || '#71717a',
  }));

  const regionData = (stats.regions || []).map((r: any) => ({
    name: r.region, languages: r.language_count, speakers: Math.round(r.total_speakers / 1_000_000),
    fill: REGION_COLORS[r.region] || '#71717a',
  }));

  const scriptData = (stats.script_types || []).map((t: any) => ({
    name: t.type, value: t.count, color: TYPE_COLORS[t.type] || '#71717a',
  }));

  const familyData = (stats.language_families || []).slice(0, 12).map((f: any) => ({
    name: f.family?.length > 12 ? f.family.slice(0, 12) + '…' : (f.family || '?'),
    count: f.count,
  }));

  const topLangs = (stats.top_languages_by_speakers || []).map((l: any) => ({
    name: l.name?.length > 10 ? l.name.slice(0, 10) + '…' : l.name,
    speakers: Math.round(l.speakers / 1_000_000),
  }));

  const tooltipStyle = { background: '#18181b', border: '1px solid #3f3f46', borderRadius: '12px', fontSize: '12px', color: '#fafafa' };

  return (
    <div className="space-y-8">
      {/* ═══ HERO ═══ */}
      <div className="relative overflow-hidden rounded-2xl border border-zinc-800/40 bg-gradient-to-br from-emerald-950/20 via-zinc-950 to-blue-950/20 p-8 anim-fade-up">
        <div className="hero-orb -top-10 -right-10 h-60 w-60 bg-emerald-600" />
        <div className="relative z-10">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-400">Analytics</p>
          <h1 className="mt-2 text-3xl font-black text-white lg:text-4xl">
            Database <span className="gradient-text">Insights</span>
          </h1>
          <p className="mt-2 text-sm text-zinc-500">Visual analytics across all {stats.total_languages} languages and {stats.total_scripts} scripts.</p>
        </div>
      </div>

      {/* ═══ ROW 1: Status + Script Types + Region Distribution ═══ */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 stagger">
        {/* Donut: Endangerment */}
        <div className="card p-5 anim-fade-up">
          <h3 className="mb-1 text-sm font-bold text-zinc-300">🛡️ Endangerment Distribution</h3>
          <p className="mb-3 text-xs text-zinc-600">Language vitality breakdown</p>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={statusData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} dataKey="value" strokeWidth={0} paddingAngle={2}>
                {statusData.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-2 flex flex-wrap justify-center gap-x-3 gap-y-1">
            {statusData.map((s, i) => (
              <span key={i} className="flex items-center gap-1 text-[10px] text-zinc-500">
                <span className="h-2 w-2 rounded-full" style={{ background: s.color }} /> {s.name}: {s.value}
              </span>
            ))}
          </div>
        </div>

        {/* Donut: Script types */}
        <div className="card p-5 anim-fade-up">
          <h3 className="mb-1 text-sm font-bold text-zinc-300">🔤 Script Type Breakdown</h3>
          <p className="mb-3 text-xs text-zinc-600">Writing system categories</p>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={scriptData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} dataKey="value" strokeWidth={0} paddingAngle={2}>
                {scriptData.map((e: any, i: number) => <Cell key={i} fill={e.color} />)}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-2 flex flex-wrap justify-center gap-x-3 gap-y-1">
            {scriptData.map((s: any, i: number) => (
              <span key={i} className="flex items-center gap-1 text-[10px] text-zinc-500 capitalize">
                <span className="h-2 w-2 rounded-full" style={{ background: s.color }} /> {s.name}: {s.value}
              </span>
            ))}
          </div>
        </div>

        {/* Bar: Region */}
        <div className="card p-5 anim-fade-up">
          <h3 className="mb-1 text-sm font-bold text-zinc-300">🌍 Regional Distribution</h3>
          <p className="mb-3 text-xs text-zinc-600">Languages per continent</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={regionData} layout="vertical">
              <XAxis type="number" hide />
              <YAxis type="category" dataKey="name" width={60} tick={{ fill: '#71717a', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="languages" radius={[0, 6, 6, 0]} barSize={16}>
                {regionData.map((e: any, i: number) => <Cell key={i} fill={e.fill} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ═══ ROW 2: Top Languages + Language Families ═══ */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 stagger">
        {/* Area: Top languages by speakers */}
        <div className="card p-5 anim-fade-up">
          <h3 className="mb-1 text-sm font-bold text-zinc-300">🏆 Top Languages (millions of speakers)</h3>
          <p className="mb-3 text-xs text-zinc-600">Native speaker population</p>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={topLangs}>
              <defs>
                <linearGradient id="speakerGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="#27272a" vertical={false} />
              <XAxis dataKey="name" tick={{ fill: '#71717a', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#52525b', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Area type="monotone" dataKey="speakers" stroke="#3b82f6" strokeWidth={2} fill="url(#speakerGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Horizontal bar: Language families */}
        <div className="card p-5 anim-fade-up">
          <h3 className="mb-1 text-sm font-bold text-zinc-300">🌿 Language Families</h3>
          <p className="mb-3 text-xs text-zinc-600">Top 12 by language count</p>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={familyData} layout="vertical">
              <XAxis type="number" hide />
              <YAxis type="category" dataKey="name" width={90} tick={{ fill: '#71717a', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <defs>
                <linearGradient id="familyGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#a78bfa" />
                  <stop offset="100%" stopColor="#3b82f6" />
                </linearGradient>
              </defs>
              <Bar dataKey="count" fill="url(#familyGrad)" radius={[0, 6, 6, 0]} barSize={14} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ═══ QUICK STATS FOOTER ═══ */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5 stagger">
        {[
          { label: 'Total Languages', val: stats.total_languages, icon: '🌍', color: '#3b82f6' },
          { label: 'Total Scripts', val: stats.total_scripts, icon: '🔤', color: '#a78bfa' },
          { label: 'Total Speakers', val: fmtSpeakers(stats.total_speakers || 0), icon: '👥', color: '#34d399' },
          { label: 'Endangered', val: stats.endangered_count || 0, icon: '⚠️', color: '#fb923c' },
          { label: 'Families', val: stats.language_families?.length || 0, icon: '🌿', color: '#f472b6' },
        ].map((s, i) => (
          <div key={i} className="stat-card text-center anim-fade-up">
            <span className="text-2xl">{s.icon}</span>
            <p className="mt-1 text-2xl font-black" style={{ color: s.color }}>{typeof s.val === 'number' ? s.val.toLocaleString() : s.val}</p>
            <p className="text-[10px] uppercase tracking-wider text-zinc-600">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
