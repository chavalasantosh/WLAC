import { Link } from 'react-router-dom';

/* ═══════════════════════════════════════════════════════════
   PREMIUM "WHY WLAC" / ABOUT PAGE
   Answers the core value proposition questions.
   ═══════════════════════════════════════════════════════════ */

export default function About() {
  const faqs = [
    {
      q: 'Why does this website exist now?',
      a: 'We are living in an era of rapid AI expansion and globalization, yet most of the world\'s 8,800+ languages lack structured, machine-readable documentation. WLAC exists to bridge this gap, acting as a "Digital Ark" that preserves dying languages and provides the clean, strict data structures required to train the next generation of multilingual Foundation Models (LLMs) and global software.',
      icon: '🕰️',
    },
    {
      q: 'Who is this platform for?',
      a: 'WLAC is built for AI Researchers training language models, Translators, Linguists, Anthropologists, and global Software Engineers who need to understand complex typographical and grammatical rules for localizing their applications.',
      icon: '🎯',
    },
    {
      q: 'What exactly is the use of this data?',
      a: 'The data serves three massive purposes: 1) Training AI to understand and translate low-resource languages. 2) Allowing UI/UX engineers to properly render complex RTL scripts and fonts. 3) Preserving the morphological and syntactical heritage of endangered human languages before they go extinct.',
      icon: '🚀',
    },
    {
      q: 'Who can use WLAC?',
      a: 'Anyone! WLAC is an open-source, highly accessible API and platform. Whether you are a student exploring ancient scripts, a developer pulling JSON data via our FAST Native API, or a researcher building NLP tools, the platform is entirely at your disposal.',
      icon: '👨‍💻',
    },
    {
      q: 'What are the core benefits and what do you get?',
      a: 'You get instant access to a 10-System Linguistic Taxonomy. Instead of parsing messy Wikipedia pages or outdated linguistic PDFs, you get instant, 60fps navigable data on Phonetics, Grammar, Writing Systems, Sociolinguistics, and precise Endangerment statuses for every single language on Earth in a strict, native format.',
      icon: '💎',
    },
  ];

  return (
    <div className="space-y-8 pb-12">
      {/* ═══ HERO SECTION ═══ */}
      <div className="relative overflow-hidden rounded-2xl border border-zinc-800/40 bg-gradient-to-br from-zinc-900 via-zinc-950 to-zinc-900 p-8 lg:p-16 anim-fade-up">
        <div className="hero-orb -top-20 -right-20 h-96 w-96 bg-blue-600 anim-float" />
        <div className="hero-orb -bottom-20 -left-20 h-72 w-72 bg-purple-600 anim-float" style={{ animationDelay: '2s' }} />

        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-500"></span>
            </span>
            The Purpose
          </p>
          <h1 className="mt-6 text-4xl font-black leading-tight tracking-tight text-white lg:text-6xl anim-hero">
            Why We Built <br />
            <span className="gradient-text">WLAC.</span>
          </h1>
          <p className="mx-auto mt-6 text-base leading-relaxed text-zinc-400 lg:text-lg">
            A definitive answer to the ultimate question: What is the point of mapping 8,800+ languages in the modern era?
          </p>
        </div>
      </div>

      {/* ═══ FAST FACTS GRID ═══ */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 stagger">
        <div className="rounded-2xl border border-zinc-800/40 bg-zinc-900/40 p-6 text-center anim-fade-up transition-all hover:bg-zinc-800/50">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-2xl">🤖</div>
          <h3 className="mt-4 text-sm font-bold text-zinc-200">AI Foundation</h3>
          <p className="mt-2 text-xs leading-relaxed text-zinc-500">Provide the missing structured data needed to train global LLMs.</p>
        </div>
        <div className="rounded-2xl border border-zinc-800/40 bg-zinc-900/40 p-6 text-center anim-fade-up transition-all hover:bg-zinc-800/50">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-2xl">🏛️</div>
          <h3 className="mt-4 text-sm font-bold text-zinc-200">Digital Preservation</h3>
          <p className="mt-2 text-xs leading-relaxed text-zinc-500">Archiving morphological structures before endangered tongues vanish.</p>
        </div>
        <div className="rounded-2xl border border-zinc-800/40 bg-zinc-900/40 p-6 text-center anim-fade-up transition-all hover:bg-zinc-800/50">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-2xl">⚡</div>
          <h3 className="mt-4 text-sm font-bold text-zinc-200">Engineering Scale</h3>
          <p className="mt-2 text-xs leading-relaxed text-zinc-500">Delivering complex linguistic data via a 20x fast native API.</p>
        </div>
      </div>

      {/* ═══ FAQ SECTION ═══ */}
      <div className="mx-auto max-w-4xl px-2">
        <h2 className="mb-8 mt-12 text-center text-2xl font-bold tracking-tight text-white lg:text-3xl anim-fade-up">
          Frequently Asked Questions
        </h2>
        
        <div className="space-y-4 stagger">
          {faqs.map((faq, idx) => (
            <div 
              key={idx} 
              className="group overflow-hidden rounded-2xl border border-zinc-800/50 bg-zinc-900/30 transition-all hover:border-zinc-700/50 hover:bg-zinc-900/60 anim-fade-up"
            >
              <div className="p-6 lg:p-8 flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-zinc-800/80 text-xl shadow-inner border border-zinc-700/50">
                  {faq.icon}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-zinc-200 transition-colors group-hover:text-blue-400">
                    {faq.q}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {faq.a}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ═══ CTA ═══ */}
      <div className="mt-12 rounded-2xl border border-blue-900/30 bg-gradient-to-tr from-blue-900/10 to-transparent p-10 text-center anim-fade-up">
        <h2 className="text-xl font-bold text-white">Ready to explore the data?</h2>
        <p className="mt-2 text-sm text-zinc-400">Dive right into the high-performance database.</p>
        <div className="mt-6 flex justify-center gap-4">
          <Link to="/languages" className="btn-primary">Browse 8,800+ Languages</Link>
          <a href="/docs" target="_blank" className="btn-secondary">View API Docs</a>
        </div>
      </div>
    </div>
  );
}
