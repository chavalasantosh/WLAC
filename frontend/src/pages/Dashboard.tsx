import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { motion, Variants } from 'framer-motion';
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
        <Skeleton className="h-40 w-full rounded-3xl" variant="rect" />
        <div className="grid grid-cols-4 gap-4">
          {[1,2,3,4].map(i => <Skeleton key={i} className="h-32 rounded-2xl" variant="rect" />)}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-3xl border border-red-900/40 bg-gradient-to-br from-red-950/30 to-zinc-950 p-8 text-center">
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

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    show: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { type: 'spring', stiffness: 250, damping: 25, mass: 0.5 } 
    },
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-8"
    >
      {/* ═══ HERO SECTION ═══ */}
      <motion.div variants={itemVariants} className="relative overflow-hidden rounded-[2rem] border border-zinc-800/60 bg-gradient-to-br from-zinc-900 via-zinc-950 to-zinc-900 p-8 lg:p-14 shadow-2xl">
        <div className="hero-orb -top-20 -right-20 h-96 w-96 bg-blue-600 anim-float" />
        <div className="hero-orb -bottom-10 -left-10 h-80 w-80 bg-purple-600 anim-float" style={{animationDelay: '2s'}} />
        <div className="hero-orb top-1/2 left-1/3 h-60 w-60 bg-pink-600/30 anim-float" style={{animationDelay: '4s'}} />

        <div className="relative z-10">
          <motion.p 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-400"
          >
            World Language Alphabet Collection
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, type: 'spring' }}
            className="mt-4 text-5xl font-black leading-[1.1] tracking-tighter text-white lg:text-7xl"
          >
            Every Writing System.<br />
            <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent drop-shadow-sm">Every Language.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400"
          >
            A definitive cinematic reference platform for the world's {stats.total_languages?.toLocaleString()}+ languages
            and {stats.total_scripts}+ writing systems. Complete Unicode character sets, phonetics,
            grammar, vocabulary, and more.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-8 flex gap-4 delay-100"
          >
            <Link to="/scripts" className="btn-primary rounded-xl px-6 py-3 shadow-[0_0_40px_-10px_rgba(37,99,235,0.5)] transition-all hover:scale-105">Explore Scripts →</Link>
            <Link to="/languages" className="btn-secondary rounded-xl px-6 py-3 transition-all hover:scale-105">Browse Languages</Link>
          </motion.div>
        </div>
      </motion.div>

      {/* ═══ STAT COUNTERS ═══ */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <motion.div variants={itemVariants} className="stat-card rounded-3xl backdrop-blur-md bg-zinc-900/40 border border-zinc-800/50 hover:bg-zinc-800/50 transition-colors">
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/10 text-xl shadow-[inset_0_1px_rgba(255,255,255,0.1)]">🌍</span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">Languages</p>
              <CountUp value={stats.total_languages || 0} />
            </div>
          </div>
        </motion.div>
        <motion.div variants={itemVariants} className="stat-card rounded-3xl backdrop-blur-md bg-zinc-900/40 border border-zinc-800/50 hover:bg-zinc-800/50 transition-colors">
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-500/10 text-xl shadow-[inset_0_1px_rgba(255,255,255,0.1)]">🔤</span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">Scripts</p>
              <CountUp value={stats.total_scripts || 0} />
            </div>
          </div>
        </motion.div>
        <motion.div variants={itemVariants} className="stat-card rounded-3xl backdrop-blur-md bg-zinc-900/40 border border-zinc-800/50 hover:bg-zinc-800/50 transition-colors">
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/10 text-xl shadow-[inset_0_1px_rgba(255,255,255,0.1)]">👥</span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">Speakers</p>
              <CountUp value={stats.total_speakers || 0} suffix="" />
              <p className="text-xs text-zinc-500">{fmtSpeakers(stats.total_speakers || 0)}</p>
            </div>
          </div>
        </motion.div>
        <motion.div variants={itemVariants} className="stat-card rounded-3xl backdrop-blur-md bg-zinc-900/40 border border-orange-900/40 hover:bg-orange-900/20 transition-colors shadow-[0_0_30px_-10px_rgba(249,115,22,0.15)] glow-pulse">
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500/10 text-xl shadow-[inset_0_1px_rgba(255,255,255,0.1)]">⚠️</span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-orange-500/80">Endangered</p>
              <span className="text-4xl font-black tracking-tight text-white drop-shadow-[0_0_10px_rgba(249,115,22,0.8)]">{stats.endangered_count || 0}</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ═══ CHARTS SECTION ═══ */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Pie: Status breakdown */}
        <motion.div variants={itemVariants} className="card p-6 rounded-3xl border border-zinc-800/50 backdrop-blur-sm bg-zinc-900/30">
          <h2 className="mb-2 text-sm font-semibold text-zinc-300">Endangerment Status</h2>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={80}
                dataKey="value"
                strokeWidth={0}
              >
                {statusData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <RTooltip
                contentStyle={{ background: '#18181b', border: '1px solid #3f3f46', borderRadius: '16px', fontSize: '13px' }}
                itemStyle={{ color: '#fafafa' }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-2 flex flex-wrap gap-2">
            {statusData.map((s, i) => (
              <span key={i} className="flex items-center gap-1.5 text-xs text-zinc-400 transition-colors hover:text-zinc-200">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: s.color }} />
                {s.name} <span className="text-zinc-600">({s.value})</span>
              </span>
            ))}
          </div>
        </motion.div>

        {/* Pie: Script types */}
        <motion.div variants={itemVariants} className="card p-6 rounded-3xl border border-zinc-800/50 backdrop-blur-sm bg-zinc-900/30">
          <h2 className="mb-2 text-sm font-semibold text-zinc-300">Script Types</h2>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={scriptData}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={80}
                dataKey="value"
                strokeWidth={0}
              >
                {scriptData.map((entry: any, i: number) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <RTooltip
                contentStyle={{ background: '#18181b', border: '1px solid #3f3f46', borderRadius: '16px', fontSize: '13px' }}
                itemStyle={{ color: '#fafafa' }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-2 flex flex-wrap gap-2">
            {scriptData.map((s: any, i: number) => (
              <span key={i} className="flex items-center gap-1.5 text-xs text-zinc-400 capitalize transition-colors hover:text-zinc-200">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: s.color }} />
                {s.name} <span className="text-zinc-600">({s.value})</span>
              </span>
            ))}
          </div>
        </motion.div>

        {/* Bar: Regions */}
        <motion.div variants={itemVariants} className="card p-6 rounded-3xl border border-zinc-800/50 backdrop-blur-sm bg-zinc-900/30">
          <h2 className="mb-2 text-sm font-semibold text-zinc-300">Languages by Region</h2>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={regionData}>
              <XAxis dataKey="name" tick={{ fill: '#71717a', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <RTooltip
                contentStyle={{ background: '#18181b', border: '1px solid #3f3f46', borderRadius: '16px', fontSize: '13px' }}
                itemStyle={{ color: '#fafafa' }}
                cursor={{ fill: '#27272a' }}
              />
              <Bar dataKey="languages" radius={[6, 6, 0, 0]}>
                {regionData.map((entry: any, i: number) => (
                  <Cell key={i} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* ═══ TOP LANGUAGES + FAMILIES ═══ */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Top Languages */}
        <motion.div variants={itemVariants} className="card p-6 rounded-3xl border border-zinc-800/50 backdrop-blur-sm bg-zinc-900/30">
          <h2 className="mb-6 flex items-center gap-2 text-sm font-bold text-zinc-200">
            <span className="gradient-text-gold">🏆</span> Top Languages by Speakers
          </h2>
          <div className="space-y-1">
            {(stats.top_languages_by_speakers || []).map((lang: any, i: number) => {
              const maxSpeakers = stats.top_languages_by_speakers?.[0]?.speakers || 1;
              const pct = (lang.speakers / maxSpeakers) * 100;
              return (
                <div key={lang.code} className="group relative flex items-center gap-4 rounded-xl px-4 py-3 hover:bg-zinc-800/60 transition-colors">
                  {/* Bar behind */}
                  <div className="absolute inset-y-0 left-0 rounded-xl bg-gradient-to-r from-blue-600/10 to-transparent" style={{ width: `${pct}%` }} />
                  <span className="relative z-10 flex h-7 w-7 items-center justify-center rounded-lg bg-zinc-800/80 text-[11px] font-bold text-zinc-400 shadow-inner">
                    {i + 1}
                  </span>
                  <div className="relative z-10 flex flex-1 flex-col">
                    <span className="text-sm font-medium text-zinc-100">{lang.name}</span>
                    <span className="text-[10px] text-zinc-500 uppercase tracking-widest">{lang.family}</span>
                  </div>
                  <span className="relative z-10 text-sm font-mono font-bold text-white">{fmtSpeakers(lang.speakers)}</span>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Language Families */}
        <motion.div variants={itemVariants} className="card p-6 rounded-3xl border border-zinc-800/50 backdrop-blur-sm bg-zinc-900/30">
          <h2 className="mb-6 text-sm font-bold text-zinc-200">
            🌿 Language Family Distribution
          </h2>
          <div className="space-y-4">
            {(stats.language_families || []).slice(0, 10).map((f: any) => {
              const maxCount = stats.language_families?.[0]?.count || 1;
              const pct = (f.count / maxCount) * 100;
              return (
                <div key={f.family}>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="text-zinc-300 font-medium">{f.family || 'Unclassified'}</span>
                    <span className="font-mono text-zinc-500">{f.count}</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-zinc-800/50">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* ═══ STATUS STRIP ═══ */}
      <motion.div variants={itemVariants} className="card p-6 rounded-3xl border border-zinc-800/50 backdrop-blur-sm bg-zinc-900/30">
        <h2 className="mb-6 text-sm font-bold text-zinc-200">🛡️ Endangerment Overview</h2>
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {Object.entries(stats.status_breakdown || {}).map(([status, count]) => {
            const meta = STATUS_META[status] || { color: '#71717a', label: status, bg: 'bg-zinc-700/10' };
            return (
              <div
                key={status}
                className="flex min-w-[140px] flex-col items-center justify-center rounded-2xl border border-zinc-800/40 bg-zinc-900/50 px-6 py-5 transition-transform hover:-translate-y-1 hover:bg-zinc-800/50 shadow-sm"
              >
                <span className="h-3 w-3 rounded-full shadow-[0_0_10px_currentColor]" style={{ backgroundColor: meta.color, color: meta.color }} />
                <span className="mt-3 text-3xl font-black tracking-tight text-white">{(count as number).toLocaleString()}</span>
                <span className="mt-1 text-center text-[9px] font-bold uppercase tracking-[0.1em]" style={{ color: meta.color }}>
                  {meta.label}
                </span>
              </div>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
}
