import { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import Nav from './components/layout/Nav';
import Sidebar from './components/layout/Sidebar';
import GlobalSearch from './components/search/GlobalSearch';
import { useAppStore } from './store/useAppStore';
import { ErrorBoundary } from './components/layout/ErrorBoundary';

const Dashboard = lazy(() => import('./pages/Dashboard'));
const Scripts = lazy(() => import('./pages/Scripts'));
const ScriptDetail = lazy(() => import('./pages/ScriptDetail'));
const Languages = lazy(() => import('./pages/Languages'));
const LanguageDetail = lazy(() => import('./pages/LanguageDetail'));
const Analytics = lazy(() => import('./pages/Analytics'));
const Mappings = lazy(() => import('./pages/Mappings'));
const Export = lazy(() => import('./pages/Export'));
const About = lazy(() => import('./pages/About'));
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

  return (
    <div className="min-h-screen bg-background">
      {/* Particle background */}
      <div className="particles">
        <div className="particle" style={{ width: '300px', height: '300px', top: '15%', left: '10%', animationDelay: '0s' }} />
        <div className="particle" style={{ width: '200px', height: '200px', top: '60%', right: '5%', animationDelay: '3s' }} />
        <div className="particle" style={{ width: '150px', height: '150px', bottom: '10%', left: '40%', animationDelay: '6s' }} />
      </div>

      <Nav />
      <GlobalSearch />
      <div className="relative z-10 flex pt-14">
        <Sidebar />
        <main
          className={`flex-1 transition-all duration-300 ease-out ${
            sidebarOpen ? 'ml-60' : 'ml-0'
          }`}
        >
          <div className="mx-auto max-w-content p-6 lg:p-8">
            <ErrorBoundary>
              <Suspense fallback={<LoadingFallback />}>
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/scripts" element={<Scripts />} />
                  <Route path="/scripts/:code" element={<ScriptDetail />} />
                  <Route path="/languages" element={<Languages />} />
                  <Route path="/languages/:code" element={<LanguageDetail />} />
                  <Route path="/analytics" element={<Analytics />} />
                  <Route path="/mappings" element={<Mappings />} />
                  <Route path="/export" element={<Export />} />
                  <Route path="/about" element={<About />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </ErrorBoundary>
          </div>
        </main>
      </div>
    </div>
  );
}
