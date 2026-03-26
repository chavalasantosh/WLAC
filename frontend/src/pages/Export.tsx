import { useState } from 'react';
import Button from '../components/ui/Button';

const FORMATS = [
  { id: 'json', label: 'JSON', desc: 'Full structured data with all fields', icon: '{ }', color: '#fbbf24' },
  { id: 'csv', label: 'CSV', desc: 'Spreadsheet-compatible tabular format', icon: '📊', color: '#34d399' },
  { id: 'sql', label: 'SQL', desc: 'Database INSERT statements', icon: '🗄️', color: '#3b82f6' },
  { id: 'unicode', label: 'Unicode', desc: 'Character-only text file', icon: '🔤', color: '#a78bfa' },
];

const INCLUDES = [
  { id: 'all', label: 'Everything', icon: '📂' },
  { id: 'scripts', label: 'Scripts Only', icon: '🔤' },
  { id: 'languages', label: 'Languages Only', icon: '🌍' },
];

export default function Export() {
  const [format, setFormat] = useState('json');
  const [include, setInclude] = useState('all');
  const [downloading, setDownloading] = useState(false);

  const handleDownload = async () => {
    setDownloading(true);
    try {
      const res = await fetch(`/api/v1/export/${format}?include=${include}`);
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `wlac_export.${format === 'unicode' ? 'txt' : format}`;
      a.click();
      URL.revokeObjectURL(url);
    } catch { /* silent */ }
    setDownloading(false);
  };

  const selFmt = FORMATS.find(f => f.id === format)!;

  return (
    <div className="space-y-8">
      {/* ═══ HERO ═══ */}
      <div className="relative overflow-hidden rounded-2xl border border-zinc-800/40 bg-gradient-to-br from-amber-950/20 via-zinc-950 to-emerald-950/20 p-8 anim-fade-up">
        <div className="hero-orb -top-10 -right-10 h-60 w-60 bg-amber-600" />
        <div className="relative z-10">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-400">Export</p>
          <h1 className="mt-2 text-3xl font-black text-white lg:text-4xl">
            Download <span className="gradient-text-gold">Data</span>
          </h1>
          <p className="mt-2 text-sm text-zinc-500">
            Export the complete WLAC dataset for research, integration, or offline use.
          </p>
        </div>
      </div>

      {/* ═══ FORMAT SELECTION ═══ */}
      <div className="anim-fade-up" style={{animationDelay: '100ms'}}>
        <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-500">Format</h2>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 stagger">
          {FORMATS.map((f) => (
            <button
              key={f.id}
              onClick={() => setFormat(f.id)}
              className={`card-interactive rounded-2xl p-5 text-left anim-fade-up ${
                format === f.id
                  ? 'border-blue-500/40 bg-blue-500/5 ring-1 ring-blue-500/20'
                  : ''
              }`}
            >
              <span className="text-3xl">{f.icon}</span>
              <p className="mt-3 text-sm font-bold text-white">{f.label}</p>
              <p className="mt-1 text-[11px] leading-relaxed text-zinc-500">{f.desc}</p>
            </button>
          ))}
        </div>
      </div>

      {/* ═══ INCLUDE ═══ */}
      <div className="anim-fade-up" style={{animationDelay: '200ms'}}>
        <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-500">What to include</h2>
        <div className="flex gap-3">
          {INCLUDES.map((inc) => (
            <button
              key={inc.id}
              onClick={() => setInclude(inc.id)}
              className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm transition-all ${
                include === inc.id
                  ? 'border-blue-500/40 bg-blue-500/10 text-blue-400'
                  : 'border-zinc-800 text-zinc-500 hover:border-zinc-700 hover:text-zinc-300'
              }`}
            >
              <span>{inc.icon}</span>
              {inc.label}
            </button>
          ))}
        </div>
      </div>

      {/* ═══ DOWNLOAD ═══ */}
      <div className="anim-fade-up" style={{animationDelay: '300ms'}}>
        <div className="flex items-center gap-4">
          <Button
            variant="primary"
            size="lg"
            loading={downloading}
            onClick={handleDownload}
            icon={
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            }
          >
            Download {selFmt.label}
          </Button>
          <p className="text-xs text-zinc-600">
            {include === 'all' ? 'Scripts + Languages' : include === 'scripts' ? 'Scripts only' : 'Languages only'}
            {' · '}
            {selFmt.label} format
          </p>
        </div>
      </div>

      {/* ═══ API REFERENCE ═══ */}
      <div className="card p-6 anim-fade-up" style={{animationDelay: '400ms'}}>
        <h3 className="mb-4 flex items-center gap-2 text-sm font-bold text-zinc-300">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-blue-500/10 text-xs">💡</span>
          Public API Access
        </h3>
        <p className="mb-4 text-xs text-zinc-500">Access WLAC data programmatically with our REST API:</p>
        <div className="space-y-2 rounded-xl bg-zinc-900/60 p-4 font-mono text-xs">
          {[
            ['GET', '/api/v1/scripts', '← all writing systems'],
            ['GET', '/api/v1/scripts/{code}', '← script detail + characters'],
            ['GET', '/api/v1/languages', '← paginated, filtered'],
            ['GET', '/api/v1/languages/{code}', '← full language profile'],
            ['GET', '/api/v1/search?q=telugu', '← Elasticsearch full-text'],
            ['GET', '/api/v1/export/json', '← download full dataset'],
          ].map(([method, path, desc], i) => (
            <div key={i} className="flex items-center gap-3">
              <span className={`rounded px-1.5 py-0.5 text-[9px] font-bold ${
                method === 'GET' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-blue-500/10 text-blue-500'
              }`}>{method}</span>
              <span className="text-zinc-300">{path}</span>
              <span className="text-zinc-600">{desc}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
