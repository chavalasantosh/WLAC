import { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { searchApi } from '../../api/scripts';
import { useAppStore } from '../../store/useAppStore';
import { TYPE_COLORS, STATUS_META } from '../../utils/constants';

export default function GlobalSearch() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const { searchOpen, toggleSearch } = useAppStore();

  // Cmd+K listener
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        toggleSearch();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [toggleSearch]);

  // Focus input when opened
  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      setQuery('');
      setResults([]);
      setSelectedIndex(0);
    }
  }, [searchOpen]);

  // Debounced search
  useEffect(() => {
    if (!query.trim()) { setResults([]); return; }
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const data = await searchApi.search(query, { page_size: 12 });
        setResults((data as any)?.data?.items || []);
      } catch {
        setResults([]);
      }
      setLoading(false);
    }, 250);
    return () => clearTimeout(timer);
  }, [query]);

  const handleSelect = useCallback((item: any) => {
    toggleSearch();
    if (item._type === 'script') {
      navigate(`/scripts/${item.code}`);
    } else {
      navigate(`/languages/${item.code}`);
    }
  }, [navigate, toggleSearch]);

  // Keyboard navigation
  useEffect(() => {
    if (!searchOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); setSelectedIndex(i => Math.min(i + 1, results.length - 1)); }
      if (e.key === 'ArrowUp') { e.preventDefault(); setSelectedIndex(i => Math.max(i - 1, 0)); }
      if (e.key === 'Enter' && results[selectedIndex]) { handleSelect(results[selectedIndex]); }
      if (e.key === 'Escape') toggleSearch();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [searchOpen, results, selectedIndex, handleSelect, toggleSearch]);

  if (!searchOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-start justify-center pt-[15vh]">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-md anim-fade-in" onClick={toggleSearch} />
      <div className="relative z-10 w-full max-w-2xl anim-fade-up">
        {/* Search Box */}
        <div className="overflow-hidden rounded-2xl border border-zinc-700/50 bg-zinc-900/95 shadow-2xl shadow-black/60">
          {/* Input */}
          <div className="flex items-center gap-3 border-b border-zinc-800 px-5 py-4">
            <svg className="h-5 w-5 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              ref={inputRef}
              className="flex-1 bg-transparent text-lg text-white placeholder-zinc-500 outline-none"
              placeholder="Search scripts, languages, characters..."
              value={query}
              onChange={e => { setQuery(e.target.value); setSelectedIndex(0); }}
            />
            {loading && (
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-zinc-700 border-t-blue-500" />
            )}
            <kbd className="rounded-md border border-zinc-700 bg-zinc-800 px-2 py-0.5 text-xs text-zinc-500">ESC</kbd>
          </div>

          {/* Results */}
          {results.length > 0 && (
            <div className="max-h-[400px] overflow-y-auto p-2">
              {results.map((item, i) => {
                const isScript = item._type === 'script';
                const color = isScript ? (TYPE_COLORS[item.type] || '#a78bfa') : (STATUS_META[item.status]?.color || '#71717a');
                return (
                  <button
                    key={`${item.code}-${i}`}
                    className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left transition-all ${
                      i === selectedIndex
                        ? 'bg-blue-600/10 ring-1 ring-blue-500/30'
                        : 'hover:bg-zinc-800/60'
                    }`}
                    onClick={() => handleSelect(item)}
                    onMouseEnter={() => setSelectedIndex(i)}
                  >
                    {/* Type icon */}
                    <span className={`flex h-10 w-10 items-center justify-center rounded-lg text-lg ${
                      isScript ? 'bg-purple-500/10' : 'bg-blue-500/10'
                    }`}>
                      {isScript ? '🔤' : '🌍'}
                    </span>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-white truncate">{item.name}</span>
                        <span className="font-mono text-xs text-zinc-500">{item.code}</span>
                        <span
                          className="badge text-[10px]"
                          style={{ color, backgroundColor: `${color}15` }}
                        >
                          {isScript ? item.type : item.status}
                        </span>
                      </div>
                      {item.native_name && (
                        <span className="unicode-display text-xs text-zinc-400">{item.native_name}</span>
                      )}
                      {item.description && (
                        <p className="mt-0.5 truncate text-xs text-zinc-500">{item.description}</p>
                      )}
                    </div>

                    {/* Category */}
                    <span className="shrink-0 text-xs text-zinc-500">
                      {isScript ? item.group : item.family}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Empty state */}
          {query.trim() && !loading && results.length === 0 && (
            <div className="p-8 text-center text-zinc-500">
              <p className="text-4xl">🔍</p>
              <p className="mt-2 text-sm">No results for "{query}"</p>
              <p className="mt-1 text-xs text-zinc-600">Try searching by language name, script code, or writing system</p>
            </div>
          )}

          {/* Quick shortcuts */}
          {!query.trim() && (
            <div className="p-4 text-center text-xs text-zinc-600">
              <div className="flex items-center justify-center gap-6">
                <span>↑↓ Navigate</span>
                <span>↵ Select</span>
                <span>ESC Close</span>
              </div>
              <p className="mt-3 text-zinc-500">Search across {'>'}37 scripts and {'>'}8,800 languages</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
