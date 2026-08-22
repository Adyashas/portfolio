import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';


export default function Hero() {
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Check if the device supports hover
    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    setIsMobile(!mediaQuery.matches);
    
    const listener = (e: MediaQueryListEvent) => setIsMobile(!e.matches);
    mediaQuery.addEventListener('change', listener);
    return () => mediaQuery.removeEventListener('change', listener);
  }, []);

  // Motion values for tracking mouse position
  const mouseX = useMotionValue(250);
  const mouseY = useMotionValue(250);

  // Smooth springs for the mask position
  const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);
  const maskOpacity = useSpring(0, { damping: 30, stiffness: 200 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isMobile) return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseEnter = () => {
    if (isMobile) return;
    setIsHovered(true);
    maskOpacity.set(1);
  };

  const handleMouseLeave = () => {
    if (isMobile) return;
    setIsHovered(false);
    maskOpacity.set(0);
    mouseX.set(250);
    mouseY.set(250);
  };

  // Mask string using useMotionTemplate for robust Framer Motion string interpolation
  const maskImage = useMotionTemplate`radial-gradient(circle 70px at ${smoothX}px ${smoothY}px, black 0%, black 85%, transparent 100%)`;

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden z-10">
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center h-full">
        
        {/* LEFT: Text Content */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left z-20 order-2 lg:order-1">
          <motion.h1 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, ease: 'easeOut', delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-bold tracking-tighter mb-6 text-white will-change-transform"
          >
            Hi, I'm Adyasha.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, ease: 'easeOut', delay: 0.6 }}
            className="text-xl md:text-3xl text-white/80 font-mono mb-12 tracking-wide max-w-2xl"
          >
            Computer Science Engineer • Developer • AI Enthusiast
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, delay: 1, ease: 'easeOut' }}
            className="glass px-8 py-5 rounded-3xl"
          >
            <p className="text-lg md:text-xl text-white/90 font-medium">
              I build intelligent, interactive and meaningful digital experiences.
            </p>
          </motion.div>
        </div>

        {/* RIGHT: Interactive Photo */}
        <div className="flex justify-center items-center z-20 order-1 lg:order-2 perspective-1000">
          <motion.div
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className={`relative w-full max-w-[280px] md:max-w-md lg:max-w-lg aspect-[3/4] rounded-[2rem] sm:rounded-[3rem] lg:rounded-[4rem] overflow-hidden cursor-crosshair transform-gpu shadow-xl`}
          >
            {/* PIXELATED IMAGE (Default) */}
            <img 
              src="/profile-animated.jpg"
              alt="Adyasha Pixelated"
              onError={(e) => {
                (e.target as HTMLImageElement).src = '/profile.jpg';
              }}
              className="absolute inset-0 w-full h-full object-cover"
              style={{ transform: 'scale(1.08) translate(0px, 30px)' }}
            />
            
            {/* ORIGINAL IMAGE (Revealed on hover inside circle) */}
            {!isMobile && (
              <motion.div
                className="absolute inset-0 z-10 pointer-events-none"
                style={{ 
                  opacity: maskOpacity,
                  WebkitMaskImage: maskImage,
                  maskImage: maskImage,
                }}
              >
                <img 
                  src="/profile.jpg"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80';
                  }}
                  alt="Adyasha Original" 
                  className="w-full h-full object-cover"
                  style={{ transform: 'scale(1.08) translate(0px, 30px)' }}
                />
              </motion.div>
            )}
            
            {/* Retro border */}
            <div className="absolute inset-0 rounded-[2rem] sm:rounded-[3rem] lg:rounded-[4rem] border-2 border-white/20 pointer-events-none z-30" />
            
          </motion.div>
        </div>

      </div>

      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 z-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <span className="text-xs uppercase tracking-widest text-white/50">Scroll to Explore</span>
        <div className="w-px h-24 bg-gradient-to-b from-cyan-400 to-transparent animate-pulse-line" />
      </motion.div>
    </section>
  );
}
