import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const VINE_MATRIX = [
  [0,1,0,0,0,0],
  [1,1,1,0,0,0],
  [0,1,1,1,0,0],
  [0,1,0,0,0,0],
  [0,1,0,0,0,0],
  [0,1,1,1,0,0],
  [1,1,1,0,0,0],
  [0,1,0,0,0,0],
  [0,1,0,0,0,0],
  [0,0,1,1,0,0],
  [0,1,1,1,1,0],
  [0,0,1,0,0,0],
  [0,1,0,0,0,0]
];

const FERN_MATRIX = [
  [0,0,1,1,0,0],
  [0,1,1,1,1,0],
  [1,1,0,0,1,1],
  [0,1,1,1,1,0],
  [0,0,1,1,0,0],
  [0,1,1,1,1,0],
  [1,1,0,0,1,1],
  [0,1,1,1,1,0],
  [0,0,1,1,0,0]
];

const LARGE_LEAF_MATRIX = [
  [0,0,1,1,1,0,0],
  [0,1,1,1,1,1,0],
  [1,1,1,1,1,1,1],
  [1,1,0,1,0,1,1],
  [1,1,1,1,1,1,1],
  [0,1,1,1,1,1,0],
  [0,0,1,1,1,0,0],
  [0,0,0,1,0,0,0]
];

function PixelShape({ matrix, className }: { matrix: number[][], className?: string }) {
  const w = matrix[0].length * 10;
  const h = matrix.length * 10;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={`fill-current ${className}`}>
      {matrix.map((row, y) => 
        row.map((cell, x) => 
          cell === 1 ? <rect key={`${x}-${y}`} x={x * 10} y={y * 10} width="10" height="10" /> : null
        )
      )}
    </svg>
  );
}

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
            <PixelShape matrix={VINE_MATRIX} className="absolute top-[-10%] left-[-2%] w-32 h-auto animate-leaf-sway" />
            <PixelShape matrix={VINE_MATRIX} className="absolute top-[20%] right-[-5%] w-48 h-auto -scale-x-100 animate-leaf-float" />
          </>
        )}
      </motion.div>

      {/* MIDGROUND LAYER (Medium speed, slightly brighter) */}
      <motion.div style={{ y: yMid }} className="absolute inset-0 opacity-40 text-[#122b1e]">
        {(density === 'medium' || density === 'dense') && (
          <>
            <PixelShape matrix={FERN_MATRIX} className="absolute bottom-[-5%] left-[-5%] w-64 h-auto rotate-[30deg] animate-leaf-sway" />
            <PixelShape matrix={FERN_MATRIX} className="absolute top-[-10%] right-[-2%] w-48 h-auto rotate-[150deg] animate-leaf-float" />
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
            <PixelShape matrix={LARGE_LEAF_MATRIX} className="absolute bottom-[-10%] right-[-5%] w-96 h-auto -rotate-45 animate-leaf-sway" />
            <PixelShape matrix={LARGE_LEAF_MATRIX} className="absolute top-[-5%] left-[-10%] w-72 h-auto rotate-45 animate-leaf-float" />
          </>
        )}
        
        {position === 'hero' && (
          <PixelShape matrix={VINE_MATRIX} className="absolute top-[-5%] right-[5%] w-24 h-auto animate-leaf-float opacity-50 text-[#193a28]" />
        )}
      </motion.div>

    </div>
  );
}
