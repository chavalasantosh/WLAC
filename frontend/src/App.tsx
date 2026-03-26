import { Suspense, lazy, useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import PageTransition from './components/layout/PageTransition';
import Nav from './components/layout/Nav';
import Sidebar from './components/layout/Sidebar';
import GlobalSearch from './components/search/GlobalSearch';
import { useAppStore } from './store/useAppStore';
import { ErrorBoundary } from './components/layout/ErrorBoundary';

const Landing = lazy(() => import('./pages/Landing'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Scripts = lazy(() => import('./pages/Scripts'));
const ScriptDetail = lazy(() => import('./pages/ScriptDetail'));
const Languages = lazy(() => import('./pages/Languages'));
const LanguageDetail = lazy(() => import('./pages/LanguageDetail'));
const Analytics = lazy(() => import('./pages/Analytics'));
const Mappings = lazy(() => import('./pages/Mappings'));
const Export = lazy(() => import('./pages/Export'));
const About = lazy(() => import('./pages/About'));
const Analyzer = lazy(() => import('./pages/Analyzer'));
const NotFound = lazy(() => import('./pages/NotFound'));

function LoadingFallback() {
  return (
    <div className="flex h-64 items-center justify-center">
      <div className="relative h-12 w-12">
        <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-blue-500" />
        <div className="absolute inset-1 animate-spin rounded-full border-2 border-transparent border-t-purple-500" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }} />
        <div className="absolute inset-2 animate-spin rounded-full border-2 border-transparent border-t-pink-500" style={{ animationDuration: '2s' }} />
      </div>
    </div>
  );
}

export default function App() {
  const sidebarOpen = useAppStore((s) => s.sidebarOpen);
  const location = useLocation();

  const isLanding = location.pathname === '/';

  // Premium cursor-tracking glow effect
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isLanding) return; // Optional: Disable on landing if you prefer
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isLanding]);

  return (
    <div 
      className="min-h-screen bg-background text-zinc-50 font-sans selection:bg-blue-500/30 overflow-x-clip"
      style={{ '--mouse-x': `${mousePos.x}px`, '--mouse-y': `${mousePos.y}px` } as any}
    >
      {!isLanding && (
        <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_800px_at_var(--mouse-x)_var(--mouse-y),rgba(29,78,216,0.12),transparent)] transition-[background] duration-500 ease-out" />
      )}
      
      {!isLanding && (
        <div className="particles opacity-50">
          <div className="particle" style={{ width: '300px', height: '300px', top: '15%', left: '10%', animationDelay: '0s' }} />
          <div className="particle" style={{ width: '200px', height: '200px', top: '60%', right: '5%', animationDelay: '3s' }} />
          <div className="particle" style={{ width: '150px', height: '150px', bottom: '10%', left: '40%', animationDelay: '6s' }} />
        </div>
      )}

      {!isLanding && <Nav />}
      {!isLanding && <GlobalSearch />}
      
      <div className={`relative z-10 flex ${!isLanding ? 'pt-14' : ''} min-h-screen`}>
        {!isLanding && <Sidebar />}
        <main
          className={`flex-1 transition-all duration-300 ease-out ${
            !isLanding && sidebarOpen ? 'ml-60' : 'ml-0'
          }`}
        >
          <div className={!isLanding ? "mx-auto max-w-content p-6 lg:p-8" : "w-full min-h-screen"}>
            <ErrorBoundary>
              <Suspense fallback={<LoadingFallback />}>
                <AnimatePresence mode="wait">
                  <Routes location={location} key={location.pathname}>
                    <Route path="/" element={<PageTransition><Landing /></PageTransition>} />
                    <Route path="/dashboard" element={<PageTransition><Dashboard /></PageTransition>} />
                    <Route path="/scripts" element={<PageTransition><Scripts /></PageTransition>} />
                    <Route path="/scripts/:code" element={<PageTransition><ScriptDetail /></PageTransition>} />
                    <Route path="/languages" element={<PageTransition><Languages /></PageTransition>} />
                    <Route path="/languages/:code" element={<PageTransition><LanguageDetail /></PageTransition>} />
                    <Route path="/analytics" element={<PageTransition><Analytics /></PageTransition>} />
                    <Route path="/mappings" element={<PageTransition><Mappings /></PageTransition>} />
                    <Route path="/export" element={<PageTransition><Export /></PageTransition>} />
                    <Route path="/sandbox" element={<PageTransition><Analyzer /></PageTransition>} />
                    <Route path="/about" element={<PageTransition><About /></PageTransition>} />
                    <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
                  </Routes>
                </AnimatePresence>
              </Suspense>
            </ErrorBoundary>
          </div>
        </main>
      </div>
    </div>
  );
}
