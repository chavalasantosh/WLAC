import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';

// Random Unicode ranges for the floating background effect
const CHAR_RANGES = [
  [0x0041, 0x005A], // Basic Latin
  [0x0600, 0x06FF], // Arabic
  [0x0900, 0x097F], // Devanagari
  [0x4E00, 0x9FFF], // CJK Ideographs
  [0x0370, 0x03FF], // Greek
  [0x0590, 0x05FF], // Hebrew
  [0x0E00, 0x0E7F], // Thai
];

function getRandomChar() {
  const range = CHAR_RANGES[Math.floor(Math.random() * CHAR_RANGES.length)];
  const code = Math.floor(Math.random() * (range[1] - range[0] + 1)) + range[0];
  return String.fromCharCode(code);
}

function FloatingCharacters() {
  const [chars, setChars] = useState<Array<{ id: number; char: string; x: number; delay: number; duration: number; size: number }>>([]);

  useEffect(() => {
    // Generate 40 initial floating characters
    const initialChars = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      char: getRandomChar(),
      x: Math.random() * 100,
      delay: Math.random() * 20,
      duration: 15 + Math.random() * 20,
      size: 10 + Math.random() * 40,
    }));
    setChars(initialChars);
  }, []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden opacity-20 pointer-events-none mix-blend-screen">
      {chars.map((char) => (
        <motion.div
          key={char.id}
          className="absolute text-zinc-500/50 font-bold blur-[1px]"
          style={{
            left: `${char.x}%`,
            fontSize: `${char.size}px`,
            bottom: '-10%',
          }}
          animate={{
            y: ['0vh', '-120vh'],
            rotate: [0, 360],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: char.duration,
            repeat: Infinity,
            delay: char.delay,
            ease: 'linear',
          }}
        >
          {char.char}
        </motion.div>
      ))}
    </div>
  );
}

export default function Landing() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, -200]);
  const y2 = useTransform(scrollY, [0, 1000], [0, 200]);
  const opacityFade = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center overflow-x-hidden bg-[#050505]">
      {/* Dynamic Deep Mesh Gradients */}
      <div className="fixed left-1/2 top-1/4 z-0 h-[800px] w-[1000px] -translate-x-1/2 -translate-y-1/2 rounded-[100%] bg-[conic-gradient(at_top_right,_var(--tw-gradient-stops))] from-blue-900/30 via-indigo-900/20 to-purple-900/30 blur-[140px]" />
      
      <FloatingCharacters />

      {/* ═══ HERO SECTION ═══ */}
      <motion.div 
        style={{ y: y1, opacity: opacityFade }}
        className="relative z-10 flex min-h-screen flex-col items-center justify-center text-center px-4 pt-20"
      >
        <motion.div
           initial={{ opacity: 0, scale: 0.8, y: 20 }}
           animate={{ opacity: 1, scale: 1, y: 0 }}
           transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
           className="mb-10 rounded-full border border-zinc-800/80 bg-zinc-900/40 px-6 py-2 backdrop-blur-xl shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)]"
        >
          <span className="flex items-center gap-3 text-xs font-bold tracking-[0.2em] text-zinc-300 uppercase">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            Architecture 2.0 Live
          </span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 40, filter: 'blur(20px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ delay: 0.2, duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-6xl text-6xl font-black leading-[1.02] tracking-tighter text-white sm:text-7xl md:text-8xl lg:text-[10rem]"
        >
          Language,<br />
          <span className="bg-gradient-to-br from-white via-zinc-400 to-zinc-800 bg-clip-text text-transparent">Engineered.</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 max-w-2xl text-lg font-medium tracking-tight text-zinc-400 md:text-2xl"
        >
          Compute the morphology of over <strong className="text-white bg-white/10 px-2 py-0.5 rounded-md">8,800</strong> human languages.
          Built for the next generation of Multilingual Foundation Models.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 flex flex-col gap-5 sm:flex-row pb-32"
        >
          <Link 
            to="/dashboard" 
            className="group relative flex items-center justify-center overflow-hidden rounded-full border border-blue-500/50 bg-blue-600/90 px-10 py-5 font-bold tracking-wide text-white transition-all hover:scale-[1.02] hover:bg-blue-500 hover:shadow-[0_0_60px_-15px_rgba(37,99,235,1)]"
          >
            <span className="relative z-10 flex items-center gap-3 text-lg">
              Launch Platform 
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </span>
            <div className="absolute inset-0 z-0 bg-gradient-to-r from-blue-400/0 via-white/20 to-blue-400/0 translate-x-[-100%] transition-transform duration-1000 group-hover:translate-x-[100%]" />
          </Link>
          
          <Link 
            to="/about" 
            className="flex items-center justify-center rounded-full border border-zinc-700 bg-zinc-900/30 px-10 py-5 font-bold tracking-wide text-zinc-300 backdrop-blur-md transition-all hover:border-zinc-500 hover:bg-zinc-800/80 hover:text-white"
          >
            Read the Specs
          </Link>
        </motion.div>
      </motion.div>

      {/* ═══ BENTO GRID SECTION ═══ */}
      <motion.div 
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-40"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: 0ms Latency */}
          <div className="group relative col-span-1 md:col-span-2 overflow-hidden rounded-[2.5rem] border border-zinc-800 bg-[#0a0a0a] p-10 transition-colors hover:bg-[#111] shadow-[inset_0_1px_1px_0_rgba(255,255,255,0.05)]">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-500/10 blur-[80px] transition-all group-hover:bg-blue-500/20" />
            <h3 className="relative z-10 text-3xl font-black text-white md:text-5xl">0ms Database<br/>Latency.</h3>
            <p className="relative z-10 mt-6 max-w-sm text-lg text-zinc-400">
              Powered by a native Python in-memory engine and `asyncio.to_thread`. Bypasses traditional HTTP DB calls for immediate rendering.
            </p>
            <div className="absolute bottom-10 right-10 text-8xl opacity-10 grayscale transition-all duration-500 group-hover:scale-110 group-hover:grayscale-0 group-hover:opacity-40">⚡</div>
          </div>

          {/* Card 2: 8800 Languages */}
          <div className="group relative col-span-1 overflow-hidden rounded-[2.5rem] border border-zinc-800 bg-[#0a0a0a] p-10 transition-colors hover:bg-[#111] shadow-[inset_0_1px_1px_0_rgba(255,255,255,0.05)]">
            <h3 className="text-6xl font-black text-white tracking-tighter">8.8k+</h3>
            <p className="mt-4 text-lg font-medium text-purple-400 uppercase tracking-widest">Languages</p>
            <p className="mt-6 text-zinc-400">Mathematically structured morphologies protected by strict TS Interfaces.</p>
          </div>

          {/* Card 3: 60FPS Virtual */}
          <div className="group relative col-span-1 overflow-hidden rounded-[2.5rem] border border-zinc-800 bg-[#0a0a0a] p-10 transition-colors hover:bg-[#111] shadow-[inset_0_1px_1px_0_rgba(255,255,255,0.05)]">
            <h3 className="text-4xl font-black text-white">60 FPS DOM</h3>
            <p className="mt-6 text-zinc-400">Utilizing <strong className="text-blue-400">@tanstack/react-virtual</strong>, millions of DOM nodes are truncated to exactly what the eye can see.</p>
          </div>

          {/* Card 4: 240Hz Animation */}
          <div className="group relative col-span-1 md:col-span-2 overflow-hidden rounded-[2.5rem] border border-zinc-800 bg-[#0a0a0a] p-10 transition-colors hover:bg-[#111] shadow-[inset_0_1px_1px_0_rgba(255,255,255,0.05)]">
            <div className="absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-purple-500/10 blur-[80px] transition-all group-hover:bg-purple-500/30" />
            <h3 className="relative z-10 text-3xl font-black text-white md:text-5xl">GPU Accelerated<br/>Kinetics.</h3>
            <p className="relative z-10 mt-6 max-w-sm text-lg text-zinc-400">
              Capable of flawless 240fps physics rendering completely offloaded to the GPU compositor via Framer Motion.
            </p>
            <div className="absolute bottom-10 right-10 flex gap-2">
               <div className="h-24 w-6 rounded-full bg-blue-500/20 group-hover:bg-blue-500/80 transition-colors delay-75" />
               <div className="h-32 w-6 rounded-full bg-indigo-500/20 group-hover:bg-indigo-500/80 transition-colors delay-100" />
               <div className="h-40 w-6 rounded-full bg-purple-500/20 group-hover:bg-purple-500/80 transition-colors delay-150" />
            </div>
          </div>

        </div>
      </motion.div>
    </div>
  );
}
