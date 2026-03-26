import { NavLink } from 'react-router-dom';
import { useAppStore } from '../../store/useAppStore';
import { cn } from '../../utils/cn';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: '📊', desc: 'Overview & stats' },
  { path: '/scripts', label: 'Scripts', icon: '🔤', desc: '37+ writing systems' },
  { path: '/languages', label: 'Languages', icon: '🌍', desc: '8,800+ languages' },
  { path: '/sandbox', label: 'Analyzer', icon: '🔬', desc: 'Live Unicode Parsing' },
  { path: '/analytics', label: 'Analytics', icon: '📈', desc: 'Charts & insights' },
  { path: '/mappings', label: 'Mappings', icon: '🗺️', desc: 'Script-language map' },
  { path: '/export', label: 'Export', icon: '📦', desc: 'Download data' },
  { path: '/about', label: 'Why WLAC?', icon: '💡', desc: 'Purpose & Use Cases' },
];

export default function Sidebar() {
  const isOpen = useAppStore((s) => s.sidebarOpen);

  return (
    <aside
      className={cn(
        'fixed left-0 top-14 z-40 h-[calc(100vh-3.5rem)] w-60 border-r border-zinc-800/50 bg-zinc-950/95 backdrop-blur-sm transition-transform duration-300 ease-out',
        isOpen ? 'translate-x-0' : '-translate-x-full',
      )}
    >
      <div className="flex h-full flex-col p-3">
        <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-600">Navigation</p>
        <nav className="space-y-0.5">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                cn(
                  'group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-all duration-200',
                  isActive
                    ? 'bg-gradient-to-r from-blue-600/15 to-purple-600/10 text-blue-400 shadow-sm'
                    : 'text-zinc-500 hover:bg-zinc-800/40 hover:text-zinc-300',
                )
              }
            >
              <span className="text-base">{item.icon}</span>
              <div>
                <span className="text-sm font-medium">{item.label}</span>
                <p className="text-[10px] text-zinc-600 group-hover:text-zinc-500">{item.desc}</p>
              </div>
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto space-y-3 border-t border-zinc-800/50 pt-4">
          <a
            href="/docs"
            target="_blank"
            className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-zinc-600 transition-colors hover:bg-zinc-800/40 hover:text-zinc-400"
          >
            <span>📖</span> API Docs
          </a>

          {/* API quick reference */}
          <div className="rounded-xl border border-zinc-800/40 bg-zinc-900/50 p-3">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-600">Public API</p>
            <div className="mt-2 space-y-1.5">
              <div className="flex items-center gap-2 text-[11px]">
                <span className="rounded bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[9px] font-bold text-emerald-500">GET</span>
                <span className="font-mono text-zinc-500">/api/v1/scripts</span>
              </div>
              <div className="flex items-center gap-2 text-[11px]">
                <span className="rounded bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[9px] font-bold text-emerald-500">GET</span>
                <span className="font-mono text-zinc-500">/api/v1/languages</span>
              </div>
              <div className="flex items-center gap-2 text-[11px]">
                <span className="rounded bg-blue-500/10 px-1.5 py-0.5 font-mono text-[9px] font-bold text-blue-500">GET</span>
                <span className="font-mono text-zinc-500">/api/v1/search?q=</span>
              </div>
            </div>
          </div>

          {/* Version */}
          <div className="px-3 text-center">
            <span className="text-[10px] text-zinc-700">WLAC v1.0.0 · Open Source</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
