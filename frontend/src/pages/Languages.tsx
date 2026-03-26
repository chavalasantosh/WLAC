import { useState, useRef } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { languagesApi } from '../api/scripts';
import { fmtSpeakers } from '../utils/formatters';
import { STATUS_META, REGION_COLORS } from '../utils/constants';
import Badge from '../components/ui/Badge';
import type { Language, PaginatedResponse, Envelope } from '../types';

export default function Languages() {
  const [page, setPage] = useState(1);
  const [region, setRegion] = useState('');
  const [status, setStatus] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');

  const { data, isLoading } = useQuery({
    queryKey: ['languages', page, region, status, sortBy, sortOrder],
    queryFn: () =>
      languagesApi.list({ page, page_size: 1000, region: region || undefined, status: status || undefined, sort_by: sortBy, sort_order: sortOrder }),
  });

  const response = data as Envelope<PaginatedResponse<Language>> | undefined;
  const result = response?.data;
  const languages = result?.items || [];
  const total = result?.total || 0;
  const totalPages = result?.total_pages || 1;

  const parentRef = useRef<HTMLDivElement>(null);
  
  const rowVirtualizer = useVirtualizer({
    count: languages.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 64, // estimated row height
    overscan: 5,
  });

  return (
    <div className="space-y-8">
      {/* ═══ HERO ═══ */}
      <div className="relative overflow-hidden rounded-2xl border border-zinc-800/40 bg-gradient-to-br from-blue-950/20 via-zinc-950 to-cyan-950/20 p-8 anim-fade-up">
        <div className="hero-orb -top-10 -right-10 h-60 w-60 bg-blue-600" />
        <div className="relative z-10">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-400">Database</p>
          <h1 className="mt-2 text-3xl font-black text-white lg:text-4xl">
            <span className="gradient-text">{total.toLocaleString()}</span> Languages
          </h1>
          <p className="mt-2 text-sm text-zinc-500">Every language with complete phonetics, grammar, vocabulary, and cultural data.</p>
        </div>
      </div>

      {/* ═══ FILTERS ═══ */}
      <div className="flex flex-wrap items-center gap-3 anim-fade-up" style={{animationDelay: '100ms'}}>
        <select className="input-field min-w-[130px]" value={region} onChange={e => { setRegion(e.target.value); setPage(1); }}>
          <option value="">All Regions</option>
          {['Asia','Europe','Africa','Americas','Oceania'].map(r => <option key={r} value={r}>{r}</option>)}
        </select>
        <select className="input-field min-w-[160px]" value={status} onChange={e => { setStatus(e.target.value); setPage(1); }}>
          <option value="">All Statuses</option>
          {['safe','vulnerable','endangered','severely_endangered','critically_endangered','extinct','dormant'].map(s => (
            <option key={s} value={s}>{STATUS_META[s]?.label || s}</option>
          ))}
        </select>
        <select className="input-field min-w-[130px]" value={sortBy} onChange={e => setSortBy(e.target.value)}>
          <option value="name">Sort: Name</option>
          <option value="speakers">Sort: Speakers</option>
          <option value="family">Sort: Family</option>
        </select>
        <button
          className="btn-ghost flex items-center gap-1.5 text-xs"
          onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
        >
          {sortOrder === 'asc' ? '↑ Ascending' : '↓ Descending'}
        </button>
        {(region || status) && (
          <button className="btn-ghost text-xs text-red-400 hover:text-red-300" onClick={() => { setRegion(''); setStatus(''); setPage(1); }}>
            ✕ Clear filters
          </button>
        )}
      </div>

      {/* ═══ VIRTUAL TABLE ═══ */}
      <div className="overflow-hidden rounded-2xl border border-zinc-800/40 anim-fade-up" style={{animationDelay: '200ms'}}>
        <div className="w-full text-left text-sm">
          {/* Virtual Table Header */}
          <div className="grid grid-cols-[2fr_1.5fr_1fr_1fr_1.5fr_1fr_1fr] border-b border-zinc-800/40 bg-zinc-900/60 text-[11px] uppercase tracking-wider text-zinc-500 font-semibold px-2">
            <div className="px-5 py-3.5">Language</div>
            <div className="px-5 py-3.5">Native</div>
            <div className="px-5 py-3.5">Script</div>
            <div className="px-5 py-3.5">Region</div>
            <div className="px-5 py-3.5">Family</div>
            <div className="px-5 py-3.5 text-right">Speakers</div>
            <div className="px-5 py-3.5">Status</div>
          </div>
          
          {/* Virtual Table Body Container */}
          <div ref={parentRef} className="h-[65vh] overflow-auto relative custom-scrollbar">
            {isLoading ? (
               <div className="p-10 text-center text-zinc-500 animate-pulse">Loading fast native data...</div>
            ) : (
                <div style={{ height: `${rowVirtualizer.getTotalSize()}px`, width: '100%', position: 'relative' }}>
                  {rowVirtualizer.getVirtualItems().map((virtualRow) => {
                    const lang = languages[virtualRow.index];
                    const sm = STATUS_META[lang.status] || { color: '#71717a', label: lang.status };
                    return (
                      <div
                        key={virtualRow.key}
                        className="absolute top-0 left-0 w-full hover:bg-zinc-800/30 transition-colors border-b border-zinc-800/30"
                        style={{
                          height: `${virtualRow.size}px`,
                          transform: `translateY(${virtualRow.start}px)`,
                        }}
                      >
                        <div className="grid grid-cols-[2fr_1.5fr_1fr_1fr_1.5fr_1fr_1fr] items-center h-full px-2">
                          <div className="px-5 py-3">
                            <Link to={`/languages/${lang.code}`} className="font-semibold text-white transition-colors hover:text-blue-400">
                              {lang.name}
                            </Link>
                            <span className="ml-2 font-mono text-[10px] text-zinc-600">{lang.code}</span>
                          </div>
                          <div className="px-5 py-3 unicode-display text-xs text-zinc-400 truncate">{lang.native_name}</div>
                          <div className="px-5 py-3 font-mono text-xs text-zinc-500">{lang.script}</div>
                          <div className="px-5 py-3">
                            <span className="flex items-center gap-1.5 text-xs text-zinc-400 whitespace-nowrap">
                              <span className="h-1.5 w-1.5 rounded-full" style={{ background: REGION_COLORS[lang.region] || '#71717a' }} />
                              {lang.region}
                            </span>
                          </div>
                          <div className="px-5 py-3 text-xs text-zinc-500 truncate">{lang.family}</div>
                          <div className="px-5 py-3 text-right font-mono text-xs font-medium text-zinc-300">{fmtSpeakers(lang.speakers)}</div>
                          <div className="px-5 py-3"><Badge label={sm.label} color={sm.color} /></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
            )}
          </div>
        </div>
      </div>

      {/* ═══ PAGINATION ═══ */}
      <div className="flex items-center justify-between anim-fade-up" style={{animationDelay: '300ms'}}>
        <p className="text-xs text-zinc-600">
          Page <span className="font-bold text-zinc-400">{page}</span> of {totalPages} · {total.toLocaleString()} total
        </p>
        <div className="flex gap-2">
          <button className="btn-secondary text-xs" disabled={page <= 1} onClick={() => setPage(p => p - 1)}>← Previous</button>
          <button className="btn-secondary text-xs" disabled={page >= totalPages} onClick={() => setPage(p => p + 1)}>Next →</button>
        </div>
      </div>
    </div>
  );
}
