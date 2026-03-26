import { Link } from 'react-router-dom';
import { useAppStore } from '../../store/useAppStore';

export default function Nav() {
  const toggleSidebar = useAppStore((s) => s.toggleSidebar);
  const toggleSearch = useAppStore((s) => s.toggleSearch);

  return (
    <nav className="glass fixed top-0 left-0 right-0 z-50 flex h-14 items-center justify-between border-b border-zinc-800/50 px-4">
      <div className="flex items-center gap-3">
        <button
          onClick={toggleSidebar}
          className="rounded-lg p-2 text-zinc-400 transition-colors hover:bg-zinc-800/60 hover:text-zinc-200"
          aria-label="Toggle sidebar"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <Link to="/" className="flex items-center gap-2.5 group">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 text-sm font-bold text-white shadow-lg shadow-blue-500/20">
            W
          </span>
          <div>
            <span className="text-sm font-bold text-white tracking-wide">WLAC</span>
            <span className="ml-2 hidden text-[10px] font-medium uppercase tracking-[0.15em] text-zinc-500 lg:inline">
              World Language Collection
            </span>
          </div>
        </Link>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={toggleSearch}
          className="flex items-center gap-2.5 rounded-xl border border-zinc-700/50 bg-zinc-800/30 px-4 py-2 text-sm text-zinc-500 transition-all hover:border-zinc-600 hover:bg-zinc-800/60 hover:text-zinc-300"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <span className="hidden sm:inline">Search languages & scripts...</span>
          <kbd className="hidden rounded-md bg-zinc-700/60 px-1.5 py-0.5 text-[10px] font-medium text-zinc-400 sm:inline">⌘K</kbd>
        </button>

        <a
          href="/docs"
          target="_blank"
          className="rounded-lg p-2 text-zinc-500 transition-colors hover:bg-zinc-800/60 hover:text-zinc-300"
          title="API Documentation"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
          </svg>
        </a>
      </div>
    </nav>
  );
}
