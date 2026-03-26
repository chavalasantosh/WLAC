import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

// Essential Unicode mapping (abbreviated for the sandbox MVP)
const UNICODE_BLOCKS = [
  { start: 0x0000, end: 0x007F, block: 'Basic Latin', script: 'Latn' },
  { start: 0x0080, end: 0x00FF, block: 'Latin-1 Supplement', script: 'Latn' },
  { start: 0x0100, end: 0x017F, block: 'Latin Extended-A', script: 'Latn' },
  { start: 0x0370, end: 0x03FF, block: 'Greek and Coptic', script: 'Grek' },
  { start: 0x0400, end: 0x04FF, block: 'Cyrillic', script: 'Cyrl' },
  { start: 0x0590, end: 0x05FF, block: 'Hebrew', script: 'Hebr' },
  { start: 0x0600, end: 0x06FF, block: 'Arabic', script: 'Arab' },
  { start: 0x0900, end: 0x097F, block: 'Devanagari', script: 'Deva' },
  { start: 0x0980, end: 0x09FF, block: 'Bengali', script: 'Beng' },
  { start: 0x0A80, end: 0x0AFF, block: 'Gujarati', script: 'Gujr' },
  { start: 0x0B00, end: 0x0B7F, block: 'Oriya', script: 'Orya' },
  { start: 0x0B80, end: 0x0BFF, block: 'Tamil', script: 'Taml' },
  { start: 0x0C00, end: 0x0C7F, block: 'Telugu', script: 'Telu' },
  { start: 0x0C80, end: 0x0CFF, block: 'Kannada', script: 'Knda' },
  { start: 0x0D00, end: 0x0D7F, block: 'Malayalam', script: 'Mlym' },
  { start: 0x0E00, end: 0x0E7F, block: 'Thai', script: 'Thai' },
  { start: 0x10A0, end: 0x10FF, block: 'Georgian', script: 'Geor' },
  { start: 0x1100, end: 0x11FF, block: 'Hangul Jamo', script: 'Hang' },
  { start: 0x3040, end: 0x309F, block: 'Hiragana', script: 'Hira' },
  { start: 0x30A0, end: 0x30FF, block: 'Katakana', script: 'Kana' },
  { start: 0x4E00, end: 0x9FFF, block: 'CJK Unified Ideographs', script: 'Hani' },
  { start: 0xAC00, end: 0xD7AF, block: 'Hangul Syllables', script: 'Hang' },
];

function getUnicodeBlock(codePoint: number) {
  const block = UNICODE_BLOCKS.find(b => codePoint >= b.start && codePoint <= b.end);
  return block || { block: 'Unknown / Special', script: 'Zyyy' };
}

export default function Analyzer() {
  const [text, setText] = useState('こんにちは 世界\nनमस्ते العالم');

  const analysis = useMemo(() => {
    if (!text.trim()) return null;
    
    // Use Array.from to correctly handle Unicode surrogate pairs (Emojis, complex symbols)
    const chars = Array.from(text);
    const breakdown = chars.map((char) => {
      const hex = char.codePointAt(0)?.toString(16).toUpperCase().padStart(4, '0') || '0000';
      const info = getUnicodeBlock(char.codePointAt(0) || 0);
      return {
        char,
        hex: `U+${hex}`,
        block: info.block,
        script: info.script,
        isSpace: char.trim() === ''
      };
    }).filter(c => !c.isSpace);

    // Aggregate Script Density
    const scriptCounts = breakdown.reduce((acc, curr) => {
      acc[curr.block] = (acc[curr.block] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const totalChars = breakdown.length;
    const densities = Object.entries(scriptCounts)
      .map(([block, count]) => ({
        block,
        count,
        percentage: ((count / totalChars) * 100).toFixed(1)
      }))
      .sort((a, b) => b.count - a.count);

    return { breakdown, densities, totalChars };
  }, [text]);

  return (
    <div className="space-y-8 pb-20">
      {/* ═══ HERO ═══ */}
      <div className="relative overflow-hidden rounded-2xl border border-zinc-800/40 bg-gradient-to-br from-indigo-950/30 via-zinc-950 to-emerald-950/20 p-8 anim-fade-up">
        <div className="hero-orb -top-10 -right-10 h-60 w-60 bg-indigo-600" />
        <div className="hero-orb -bottom-10 -left-10 h-60 w-60 bg-emerald-600 outline-none" style={{animationDelay: '3s'}} />
        
        <div className="relative z-10 flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-indigo-400">Utility</p>
            <h1 className="mt-2 text-3xl font-black text-white lg:text-4xl">
              Universal Linguistic <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-emerald-400">Sandbox</span>
            </h1>
            <p className="mt-2 text-sm text-zinc-500 max-w-xl">
              Paste arbitrary text in any language. Our mathematical parser instantly intercepts the Unicode sequences, maps phonetic blocks, and identifies exact scripts in real time.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 anim-fade-up" style={{ animationDelay: '100ms' }}>
        
        {/* INPUT PANE */}
        <div className="lg:col-span-1 border border-zinc-800/60 bg-zinc-900/40 backdrop-blur-md rounded-2xl p-5 flex flex-col">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-bold text-white uppercase tracking-widest flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-blue-500 animate-pulse"></span>
              Input Sequence
            </h2>
            <button 
              onClick={() => setText('')} 
              className="text-xs text-zinc-500 hover:text-red-400 transition-colors"
            >
              Clear Buffer
            </button>
          </div>
          
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Initialize parser sequence..."
            className="w-full flex-1 min-h-[400px] bg-black/50 border border-zinc-800 rounded-xl p-4 text-sm font-mono text-zinc-300 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 resize-y"
            spellCheck="false"
          />
        </div>

        {/* ANALYSIS PANE */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* SCRIPT DENSITY METER */}
          <div className="border border-zinc-800/60 bg-zinc-900/40 backdrop-blur-md rounded-2xl p-6">
            <h2 className="text-sm font-bold text-white uppercase tracking-widest mb-4">Script Density Mapping</h2>
            
            {!analysis ? (
              <p className="text-sm text-zinc-600 italic">Awaiting input sequence...</p>
            ) : (
              <div className="space-y-4">
                {analysis.densities.map((d, i) => (
                  <div key={i} className="space-y-2">
                    <div className="flex justify-between text-xs font-semibold text-zinc-400">
                      <span>{d.block}</span>
                      <span>{d.percentage}% ({d.count} glyphs)</span>
                    </div>
                    <div className="h-2 w-full bg-black/50 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${d.percentage}%` }}
                        transition={{ duration: 1, type: "spring" }}
                        className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* CHARACTER BREAKDOWN ENGINE */}
          <div className="border border-zinc-800/60 bg-zinc-900/40 backdrop-blur-md rounded-2xl p-0 overflow-hidden">
            <div className="p-6 border-b border-zinc-800/60 flex items-center justify-between bg-zinc-900/80">
              <h2 className="text-sm font-bold text-white uppercase tracking-widest">Glyph Demultiplexer</h2>
              <span className="text-xs font-mono text-indigo-400">{analysis?.totalChars || 0} parsed</span>
            </div>
            
            <div className="overflow-x-auto max-h-[500px] custom-scrollbar">
              <table className="w-full text-left text-sm">
                <thead className="sticky top-0 bg-zinc-950/90 backdrop-blur-sm z-10 border-b border-zinc-800">
                  <tr className="text-xs uppercase tracking-widest text-zinc-500">
                    <th className="px-6 py-4 font-semibold">Glyph</th>
                    <th className="px-6 py-4 font-semibold">Hex Code</th>
                    <th className="px-6 py-4 font-semibold">Classification Block</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/40">
                  {!analysis ? (
                    <tr>
                      <td colSpan={3} className="px-6 py-10 text-center text-xs text-zinc-600">
                        System idle.
                      </td>
                    </tr>
                  ) : (
                    analysis.breakdown.map((item, idx) => (
                      <motion.tr 
                        key={`${item.hex}-${idx}`}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.02, duration: 0.2 }}
                        className="hover:bg-zinc-800/40 transition-colors group"
                      >
                        <td className="px-6 py-3">
                          <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-zinc-800/80 font-mono text-lg text-white group-hover:bg-indigo-500/20 group-hover:text-indigo-400 shadow-inner">
                            {item.char}
                          </span>
                        </td>
                        <td className="px-6 py-3 font-mono text-zinc-400 text-xs">
                          {item.hex}
                        </td>
                        <td className="px-6 py-3">
                          <span className="inline-flex items-center rounded-full bg-zinc-800/50 px-2.5 py-1 text-[10px] font-medium text-zinc-300 ring-1 ring-inset ring-zinc-700/50">
                            {item.block}
                          </span>
                        </td>
                      </motion.tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
