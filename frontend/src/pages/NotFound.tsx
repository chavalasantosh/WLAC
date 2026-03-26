import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center py-24 anim-fade-up">
      {/* Animated floating globe */}
      <div className="relative">
        <span className="text-8xl anim-float inline-block">🌐</span>
        <div className="absolute -inset-8 rounded-full bg-blue-500/5 blur-2xl" />
      </div>

      <h1 className="mt-8 text-5xl font-black">
        <span className="gradient-text">404</span>
      </h1>
      <p className="mt-3 text-lg font-medium text-zinc-400">Page not found</p>
      <p className="mt-1 text-sm text-zinc-600">The page you're looking for doesn't exist in our collection.</p>

      <div className="mt-8 flex gap-3">
        <Link to="/" className="btn-primary">
          ← Dashboard
        </Link>
        <Link to="/scripts" className="btn-secondary">
          Browse Scripts
        </Link>
      </div>
    </div>
  );
}
