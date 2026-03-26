import { useEffect, useRef, useState } from 'react';

export function useCinematicSound() {
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const baseFreqRef = useRef(55); // Default A1

  useEffect(() => {
    return () => {
      // 🐛 BUG 2 FIXED: Immediate memory cleanup on unmount
      if (oscillatorRef.current) {
         try { oscillatorRef.current.stop(); } catch(e) {}
      }
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
         audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const initAudio = () => {
    if (audioCtxRef.current) return;
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.value = baseFreqRef.current; 

    const gain = ctx.createGain();
    gain.gain.value = 0; 

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 300;
    filter.Q.value = 2;

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start();

    audioCtxRef.current = ctx;
    oscillatorRef.current = osc;
    gainNodeRef.current = gain;
    
    setIsPlaying(true);
  };

  const updateScrollIntensity = (progress: number) => {
    if (!gainNodeRef.current || !audioCtxRef.current) return;
    const targetVolume = Math.min(0.4, progress * 0.5);
    gainNodeRef.current.gain.setTargetAtTime(targetVolume, audioCtxRef.current.currentTime, 0.1);
    
    if (oscillatorRef.current) {
        oscillatorRef.current.frequency.setTargetAtTime(baseFreqRef.current + progress * 30, audioCtxRef.current.currentTime, 0.1);
    }
  };

  const updateBaseFrequency = (newFreq: number) => {
    baseFreqRef.current = newFreq;
    if (oscillatorRef.current && audioCtxRef.current) {
      oscillatorRef.current.frequency.setTargetAtTime(newFreq + 30, audioCtxRef.current.currentTime, 0.2);
    }
  };

  const toggleSound = () => {
    if (!audioCtxRef.current) {
      initAudio();
    } else {
      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume();
        setIsPlaying(true);
      } else {
        audioCtxRef.current.suspend();
        setIsPlaying(false);
      }
    }
  };

  return { toggleSound, isPlaying, updateScrollIntensity, updateBaseFrequency };
}
