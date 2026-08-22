import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

// Reusable SVG Paths for Elegant Botanical Elements
const paths = {
  // Delicate trailing vine with small leaves
  vine: "M10 0 C 20 50, -10 150, 15 250 C 40 350, 0 450, 20 550 M15 50 Q 30 40, 25 20 M15 50 Q 0 40, 5 20 M0 150 Q -20 130, -10 100 M0 150 Q 20 130, 10 100 M10 250 Q 30 240, 25 220 M10 250 Q -10 240, -5 220 M15 350 Q 35 330, 25 300 M15 350 Q -5 330, 5 300 M10 450 Q 25 440, 20 420 M10 450 Q -5 440, 0 420",
  // Sharp, elegant fern frond
  fern: "M50 200 Q 50 100, 100 0 Q 60 50, 50 100 Q 40 50, 0 0 Q 50 100, 50 200 Z",
  // Large tropical-style statement leaf (Monstera-esque silhouette)
  largeLeaf: "M50 200 C 0 150, -20 50, 50 0 C 120 50, 100 150, 50 200 Z M50 200 Q 40 100, 50 0"
};

interface OverlayProps {
  density: 'sparse' | 'medium' | 'dense' | 'particles';
  position: 'hero' | 'about' | 'skills' | 'projects' | 'achievements' | 'contact' | 'education';
}

export function BotanicalOverlay({ density, position }: OverlayProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  // Parallax layers (different speeds)
  const yBack = useTransform(scrollYProgress, [0, 1], [-100, 100]);
  const yMid = useTransform(scrollYProgress, [0, 1], [-50, 50]);
  const yFront = useTransform(scrollYProgress, [0, 1], [0, 0]);

  return (
    <div ref={ref} className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-0">
      
      {/* BACKGROUND LAYER (Slow, blurred, dark) */}
      <motion.div style={{ y: yBack }} className="absolute inset-0 opacity-20 blur-[2px] text-[#0a1811]">
        {density !== 'particles' && (
          <>
            <svg viewBox="0 0 100 600" className="absolute top-[-10%] left-[-2%] w-32 h-[800px] animate-leaf-sway fill-none stroke-current stroke-2">
              <path d={paths.vine} />
            </svg>
            <svg viewBox="0 0 100 600" className="absolute top-[20%] right-[-5%] w-48 h-[1000px] -scale-x-100 animate-leaf-float fill-none stroke-current stroke-2">
              <path d={paths.vine} />
            </svg>
          </>
        )}
      </motion.div>

      {/* MIDGROUND LAYER (Medium speed, slightly brighter) */}
      <motion.div style={{ y: yMid }} className="absolute inset-0 opacity-40 text-[#122b1e]">
        {(density === 'medium' || density === 'dense') && (
          <>
            <svg viewBox="0 0 100 200" className="absolute bottom-[-5%] left-[-5%] w-64 h-96 rotate-[30deg] animate-leaf-sway fill-current">
              <path d={paths.fern} />
            </svg>
            <svg viewBox="0 0 100 200" className="absolute top-[-10%] right-[-2%] w-48 h-72 rotate-[150deg] animate-leaf-float fill-current">
              <path d={paths.fern} />
            </svg>
          </>
        )}
        
        {density === 'particles' && (
          <div className="absolute inset-0">
            {/* Tiny glowing particles for Skills section */}
            {[...Array(15)].map((_, i) => (
              <div 
                key={i} 
                className="absolute w-1 h-1 rounded-full bg-emerald-400 blur-[1px] animate-leaf-float"
                style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 5}s`,
                  opacity: Math.random() * 0.5 + 0.1
                }}
              />
            ))}
          </div>
        )}
      </motion.div>

      {/* FOREGROUND LAYER (Sharpest, darkest edges, minimal parallax) */}
      <motion.div style={{ y: yFront }} className="absolute inset-0 opacity-80 text-[#07160e]">
        {density === 'dense' && (
          <>
            <svg viewBox="0 0 100 200" className="absolute bottom-[-10%] right-[-5%] w-96 h-[500px] -rotate-45 animate-leaf-sway fill-current">
              <path d={paths.largeLeaf} />
            </svg>
            <svg viewBox="0 0 100 200" className="absolute top-[-5%] left-[-10%] w-72 h-[400px] rotate-45 animate-leaf-float fill-current">
              <path d={paths.largeLeaf} />
            </svg>
          </>
        )}
        
        {position === 'hero' && (
          <svg viewBox="0 0 100 600" className="absolute top-[-5%] right-[5%] w-24 h-[500px] animate-leaf-float fill-none stroke-current stroke-[1.5] opacity-50 text-[#193a28]">
            <path d={paths.vine} />
          </svg>
        )}
      </motion.div>

    </div>
  );
}
