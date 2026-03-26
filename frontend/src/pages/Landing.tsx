import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useEffect, useState, useRef } from 'react';
import { Volume2, VolumeX, ArrowDown } from 'lucide-react';
import { CinematicGlobe } from '../components/ui/CinematicGlobe';
import { useCinematicSound } from '../hooks/useCinematicSound';
import { CustomizationPanel } from '../components/ui/CustomizationPanel';

const CHAR_RANGES = [
  [0x0041, 0x005A], [0x0600, 0x06FF], [0x0900, 0x097F],
  [0x4E00, 0x9FFF], [0x0370, 0x03FF], [0x0E00, 0x0E7F],
];

function getRandomChar() {
  const range = CHAR_RANGES[Math.floor(Math.random() * CHAR_RANGES.length)];
  return String.fromCharCode(Math.floor(Math.random() * (range[1] - range[0] + 1)) + range[0]);
}

function FloatingCharacters() {
  const [chars, setChars] = useState<Array<{ id: number; char: string; x: number; delay: number; duration: number; size: number }>>([]);
  useEffect(() => {
    setChars(Array.from({ length: 40 }).map((_, i) => ({
      id: i, char: getRandomChar(), x: Math.random() * 100, delay: Math.random() * 20, duration: 15 + Math.random() * 20, size: 10 + Math.random() * 40,
    })));
  }, []);
  return (
    <div className="absolute inset-0 z-0 overflow-hidden opacity-10 pointer-events-none mix-blend-screen">
      {chars.map((char) => (
        <motion.div key={char.id} className="absolute text-zinc-500 font-bold blur-[1px]" style={{ left: `${char.x}%`, fontSize: `${char.size}px`, bottom: '-10%' }}
          animate={{ y: ['0vh', '-120vh'], rotate: [0, 360], opacity: [0, 1, 0] }}
          transition={{ duration: char.duration, repeat: Infinity, delay: char.delay, ease: 'linear' }}
        >{char.char}</motion.div>
      ))}
    </div>
  );
}

export default function Landing() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const { toggleSound, isPlaying, updateScrollIntensity, updateBaseFrequency } = useCinematicSound();
  
  // Customization State
  const [globeBaseColor, setGlobeBaseColor] = useState<[number, number, number]>([0.3, 0.3, 0.3]);
  const [globeMarkerColor, setGlobeMarkerColor] = useState<[number, number, number]>([0.1, 0.8, 1]);
  const [globeGlowColor, setGlobeGlowColor] = useState<[number, number, number]>([1, 1, 1]);
  const [audioFreq, setAudioFreq] = useState(55);

  const setGlobeColors = (b: [number,number,number], m: [number,number,number], g: [number,number,number]) => {
    setGlobeBaseColor(b);
    setGlobeMarkerColor(m);
    setGlobeGlowColor(g);
  };

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    updateScrollIntensity(latest);
  });

  useEffect(() => {
    updateBaseFrequency(audioFreq);
  }, [audioFreq]);

  // KINEMATICS - Velocity mapped to Viewport Units (vh/vw) for massive cinematic sweeps
  const globeScale = useTransform(scrollYProgress, [0, 0.25, 0.6, 1], [1.2, 1, 0.7, 0.5]);
  const globeX = useTransform(scrollYProgress, [0, 0.25, 0.6, 1], ['0%', '35%', '-30%', '0%']);
  const globeY = useTransform(scrollYProgress, [0, 0.25, 0.6, 1], ['15vh', '0vh', '15vh', '0vh']);
  const globeOpacity = useTransform(scrollYProgress, [0, 0.8, 1], [0.8, 0.6, 0.4]);

  // SCENE 1 - The Void (Explosive exit upwards)
  const scene1Opacity = useTransform(scrollYProgress, [0, 0.15, 0.25], [1, 1, 0]);
  const scene1Y = useTransform(scrollYProgress, [0, 0.25], ["0vh", "-60vh"]);

  // SCENE 2 - The Data (Swoops in from left, exits right)
  const scene2Opacity = useTransform(scrollYProgress, [0.2, 0.35, 0.5, 0.65], [0, 1, 1, 0]);
  const scene2X = useTransform(scrollYProgress, [0.2, 0.35], ["-40vw", "0vw"]);
  const scene2Y = useTransform(scrollYProgress, [0.5, 0.65], ["0vh", "-60vh"]);

  // SCENE 3 - The Engine (Surges from below)
  const scene3Opacity = useTransform(scrollYProgress, [0.6, 0.7, 0.9, 1], [0, 1, 1, 1]);
  const scene3Y = useTransform(scrollYProgress, [0.6, 0.7], ["40vh", "0vh"]);
  const scene3PointerEvents = useTransform(scrollYProgress, (v) => v > 0.6 ? "auto" : "none");

  return (
    <div className="relative bg-[#050505] selection:bg-blue-500/30 font-sans">
      <CustomizationPanel 
        globeBaseColor={globeBaseColor} 
        globeMarkerColor={globeMarkerColor} 
        globeGlowColor={globeGlowColor} 
        setGlobeColors={setGlobeColors} 
        audioFreq={audioFreq} 
        setAudioFreq={setAudioFreq} 
      />

      {/* KINEMATIC TIMELINE TRACK */}
      <div ref={containerRef} className="relative h-[300vh]">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
        
        {/* Background Mesh */}
        <div className="absolute inset-0 z-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
        <motion.div 
          animate={{ backgroundColor: `rgba(${globeGlowColor[0]*255}, ${globeGlowColor[1]*255}, ${globeGlowColor[2]*255}, 0.1)` }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[120px] pointer-events-none transition-colors duration-1000" 
        />
        <FloatingCharacters />

        {/* 3D GLOBE */}
        <motion.div style={{ x: globeX, y: globeY, scale: globeScale, opacity: globeOpacity }} className="absolute inset-0 flex items-center justify-center pointer-events-none mix-blend-screen z-[5]">
          <CinematicGlobe baseColor={globeBaseColor} markerColor={globeMarkerColor} glowColor={globeGlowColor} />
        </motion.div>

        {/* HUD */}
        <div className="absolute top-8 right-8 z-50">
          <button onClick={toggleSound} className="group flex items-center gap-3 rounded-full border border-white/10 bg-black/50 px-5 py-2.5 text-[10px] font-bold tracking-[0.2em] text-zinc-400 backdrop-blur-md transition-all hover:border-white/30 hover:text-white">
            {isPlaying ? <Volume2 size={14} className="text-blue-500" /> : <VolumeX size={14} />}
            AUDIO SYNTH
          </button>
        </div>

        <motion.div style={{ opacity: scene1Opacity }} className="absolute bottom-12 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-600">Scroll to Initiate</span>
          <ArrowDown size={14} className="text-zinc-600 animate-bounce" />
        </motion.div>

        {/* SCENE 1 */}
        <motion.div style={{ opacity: scene1Opacity, y: scene1Y }} className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-4 pointer-events-none">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-bold tracking-widest text-zinc-300 backdrop-blur-md uppercase">
            <span className="flex h-1.5 w-1.5 rounded-full bg-blue-500 animate-pulse"></span>
            8,800+ Dialects Monitored
          </div>
          <h1 className="mt-4 text-6xl sm:text-8xl md:text-[10rem] font-black leading-none tracking-tighter text-white">
            Language,<br/>Engineered.
          </h1>
          <p className="mt-10 max-w-xl text-lg text-zinc-400 font-medium tracking-wide">
            Scroll to initialize the global cinematic data engine.<br/>100% Native Architecture.
          </p>
        </motion.div>

        {/* SCENE 2 */}
        <motion.div style={{ opacity: scene2Opacity, x: scene2X, y: scene2Y }} className="absolute inset-y-0 left-0 z-20 flex w-full md:w-1/2 flex-col justify-center px-8 sm:px-16 md:px-24 pointer-events-none">
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-white mb-6 leading-tight">
            Global Analytics,<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Zero Latency.</span>
          </h2>
          <p className="text-lg md:text-xl text-zinc-400 font-medium leading-relaxed max-w-md">
            Our multi-threaded Python core processes 8,800 records simultaneously across an asynchronous WebGL pipeline.
          </p>
        </motion.div>

        {/* SCENE 3 */}
        <motion.div style={{ opacity: scene3Opacity, y: scene3Y, pointerEvents: scene3PointerEvents as any }} className="absolute inset-0 z-30 flex flex-col items-center justify-center text-center px-4">
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-white mb-10">Access the Core.</h2>
          <Link to="/dashboard" className="group relative inline-flex h-16 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-white px-12 font-bold tracking-wide text-black transition-all hover:scale-[1.02] active:scale-95">
            <span className="relative flex items-center gap-3">
              Launch Intelligence Interface
              <motion.span animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}>→</motion.span>
            </span>
          </Link>
        </motion.div>
      </div>
    </div>
      
    {/* POST-SCROLL BENTOS - Rendered naturally beneath the 300vh track */}
    <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-40 border-t border-white/5 bg-[#050505]">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#0a0a0a] p-10 hover:bg-[#111] transition-colors">
            <h3 className="text-3xl md:text-4xl font-bold tracking-tight text-white leading-tight">0ms Database<br/>Latency.</h3>
            <p className="mt-6 text-zinc-400 font-medium">Bypasses traditional HTTP DB calls for immediate in-memory rendering via native Python.</p>
          </div>
          <div className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#0a0a0a] p-10 hover:bg-[#111] transition-colors">
            <h3 className="text-5xl font-black text-white tracking-tighter">8.8k+</h3>
            <p className="mt-4 text-xs font-bold text-blue-500 uppercase tracking-widest">Languages Indexed</p>
            <p className="mt-6 text-zinc-400 font-medium">Mathematically structured morphologies mapped in real-time.</p>
          </div>
        </div>
      </div>

    </div>
  );
}
