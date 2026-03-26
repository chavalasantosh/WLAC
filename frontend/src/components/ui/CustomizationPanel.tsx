import { motion, AnimatePresence } from 'framer-motion';
import { Settings2, X } from 'lucide-react';
import { useState } from 'react';

interface CustomizationPanelProps {
  globeBaseColor: [number, number, number];
  globeMarkerColor: [number, number, number];
  globeGlowColor: [number, number, number];
  setGlobeColors: (base: [number, number, number], marker: [number, number, number], glow: [number, number, number]) => void;
  audioFreq: number;
  setAudioFreq: (f: number) => void;
}

const PRESETS = [
  { label: "Vercel White", baseColor: [0.3, 0.3, 0.3], markerColor: [0.1, 0.8, 1], glowColor: [1, 1, 1], freq: 55 },
  { label: "Deep Sea", baseColor: [0.1, 0.2, 0.3], markerColor: [0.2, 1, 0.8], glowColor: [0.1, 0.4, 0.8], freq: 40 },
  { label: "Neon Cyber", baseColor: [0.4, 0.1, 0.6], markerColor: [1, 0.1, 0.8], glowColor: [0.8, 0.1, 1], freq: 80 },
  { label: "Magma Core", baseColor: [0.6, 0.2, 0.1], markerColor: [1, 0.8, 0.1], glowColor: [1, 0.3, 0.1], freq: 35 },
];

export function CustomizationPanel({ setGlobeColors, audioFreq, setAudioFreq }: CustomizationPanelProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-zinc-900/50 border border-zinc-800 backdrop-blur-md text-white transition-all hover:bg-zinc-800 hover:scale-110 shadow-xl"
      >
        <Settings2 size={20} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, x: 300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 300 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 z-[100] h-full w-80 bg-[#0a0a0a]/90 backdrop-blur-2xl border-l border-white/10 shadow-2xl p-6 flex flex-col"
          >
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-lg font-bold text-white tracking-widest uppercase">Engine Controls</h3>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-zinc-500 hover:text-white transition-colors p-2"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-8">
              <div>
                <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-4">Visual Presets</h4>
                <div className="grid grid-cols-2 gap-3">
                  {PRESETS.map((p) => (
                    <button
                      key={p.label}
                      onClick={() => {
                        setGlobeColors(p.baseColor as [number,number,number], p.markerColor as [number,number,number], p.glowColor as [number,number,number]);
                        setAudioFreq(p.freq);
                      }}
                      className="flex flex-col items-center justify-center p-3 rounded-xl border border-white/5 bg-white/5 hover:bg-white/10 transition-colors"
                    >
                      <div className="w-8 h-8 rounded-full mb-2 border border-white/20" style={{ backgroundColor: `rgb(${p.glowColor[0]*255}, ${p.glowColor[1]*255}, ${p.glowColor[2]*255})` }} />
                      <span className="text-[10px] text-zinc-400 font-bold uppercase">{p.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="h-[1px] w-full bg-white/5" />

              <div>
                <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-4">WebAudio Synthesis</h4>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-xs mb-2">
                      <span className="text-zinc-400">Base Lowpass Frequency</span>
                      <span className="text-blue-400 font-mono">{audioFreq}Hz</span>
                    </div>
                    <input 
                      type="range" 
                      min="30" max="150" 
                      value={audioFreq}
                      onChange={(e) => setAudioFreq(parseInt(e.target.value))}
                      className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
                    />
                  </div>
                </div>
              </div>
              
              <div className="mt-8 p-4 rounded-xl bg-blue-500/10 border border-blue-500/20 text-xs text-blue-400 leading-relaxed font-mono">
                Real-time DOM rendering and native WebGL shader mutations executing perfectly at 60fps.
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
