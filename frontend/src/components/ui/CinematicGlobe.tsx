import { useEffect, useRef } from 'react';
import createGlobe from 'cobe';

interface CinematicGlobeProps {
  baseColor?: [number, number, number];
  markerColor?: [number, number, number];
  glowColor?: [number, number, number];
}

export function CinematicGlobe({ 
  baseColor = [0.3, 0.3, 0.3], 
  markerColor = [0.1, 0.8, 1], 
  glowColor = [1, 1, 1] 
}: CinematicGlobeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerInteracting = useRef<number | null>(null);
  const pointerInteractionMovement = useRef(0);
  
  useEffect(() => {
    let phi = 0;
    let width = 0;

    if (!canvasRef.current) return;

    // Guaranteed ResizeObserver to exactly match the DOM constraints without 0x0 crashes.
    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        width = entry.contentRect.width;
      }
    });
    
    // Safely observe the parent wrapper
    resizeObserver.observe(canvasRef.current.parentElement as Element);

    const globe = createGlobe(canvasRef.current, {
      devicePixelRatio: 2,
      width: 2000, 
      height: 2000,
      phi: 0,
      theta: 0.2,
      dark: 1, 
      diffuse: 1.2,
      mapSamples: 16000, 
      mapBrightness: 6,
      baseColor, 
      markerColor, 
      glowColor, 
      markers: [],
      // @ts-ignore
      onRender: (state: any) => {
        // Only update bounds if width is safely parsed (> 100px)
        if (width > 50) {
            state.width = width * 2;
            state.height = width * 2;
        }
        
        // Add smooth manual interaction math
        state.phi = phi + pointerInteractionMovement.current;
        phi += 0.003; 
      },
    });

    return () => {
      globe.destroy();
      resizeObserver.disconnect();
    };
  }, [baseColor, markerColor, glowColor]);

  return (
    <div className="w-full max-w-[1000px] aspect-square flex items-center justify-center pointer-events-auto cursor-grab active:cursor-grabbing"
         onPointerDown={(e) => {
           pointerInteracting.current = e.clientX;
         }}
         onPointerUp={() => {
           pointerInteracting.current = null;
         }}
         onPointerOut={() => {
           pointerInteracting.current = null;
         }}
         onMouseMove={(e) => {
           if (pointerInteracting.current !== null) {
             const delta = e.clientX - pointerInteracting.current;
             pointerInteractionMovement.current += delta * 0.005;
             pointerInteracting.current = e.clientX;
           }
         }}
         onTouchMove={(e) => {
           if (pointerInteracting.current !== null && e.touches[0]) {
             const delta = e.touches[0].clientX - pointerInteracting.current;
             pointerInteractionMovement.current += delta * 0.005;
             pointerInteracting.current = e.touches[0].clientX;
           }
         }}
    >
      <canvas
        ref={canvasRef}
        style={{
          width: '100%',
          height: '100%',
          contain: 'layout paint size',
          opacity: 1,
          transition: 'opacity 1s ease',
        }}
      />
    </div>
  );
}
