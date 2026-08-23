import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion';
import TextReveal from '../components/TextReveal';
import { BotanicalOverlay } from '../components/Botanical';

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [150, -150]);

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    setIsMobile(!mediaQuery.matches);
    
    const listener = (e: MediaQueryListEvent) => setIsMobile(!e.matches);
    mediaQuery.addEventListener('change', listener);
    return () => mediaQuery.removeEventListener('change', listener);
  }, []);

  const mouseX = useMotionValue(250);
  const mouseY = useMotionValue(250);

  const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);
  const maskOpacity = useSpring(0, { damping: 30, stiffness: 200 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isMobile) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleMouseEnter = () => {
    if (isMobile) return;
    maskOpacity.set(1);
  };

  const handleMouseLeave = () => {
    if (isMobile) return;
    maskOpacity.set(0);
    mouseX.set(250);
    mouseY.set(250);
  };

  const maskImage = useMotionTemplate`radial-gradient(circle 120px at ${smoothX}px ${smoothY}px, black 0%, black 85%, transparent 100%)`;

  return (
    <section id="about" ref={containerRef} className="min-h-screen flex items-center py-32 relative z-10 overflow-hidden">
      <BotanicalOverlay density="medium" position="about" />
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          <div className="order-2 lg:order-1">
            <TextReveal text="More than just code." className="text-5xl md:text-7xl font-pixel uppercase mb-10 leading-tight tracking-widest" />
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, delay: 0.4 }}
              className="space-y-8 text-xl text-white/70 font-light leading-relaxed"
            >
              <p>
                I am a Computer Science Engineering student specializing in Data Science, AI, and full-stack development, driven by a passion for building intelligent systems that solve real-world problems.
              </p>
              <p>
                My experience spans across developing multi-agent AI workflows, optimizing RAG pipelines, and building end-to-end web applications. Whether I'm crafting predictive ML models or designing pixel-perfect user interfaces, I focus on the intersection of analytical logic and creative engineering.
              </p>
              <p>
                Currently pursuing dual degrees at Manipal University Jaipur and IIT Madras, I'm always exploring the latest in Generative AI, natural language processing, and robust software architecture to build the next generation of digital products.
              </p>
            </motion.div>
          </div>

            <div className="flex justify-center items-center relative perspective-1000 order-1 lg:order-2">
              <motion.div
                style={{ y }}
                whileHover={{ rotateY: 15, rotateX: -5, scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                onMouseMove={handleMouseMove}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                className="relative w-full max-w-lg aspect-[4/5] rounded-none overflow-hidden glass pixel-border p-3 group will-change-transform cursor-crosshair"
              >
                {/* PIXELATED IMAGE (Default) */}
                <img 
                  src="/about-pixelated.jpg"
                  alt="Adyasha Pixelated"
                  className="w-full h-full object-cover rounded-none filter contrast-125 brightness-90 group-hover:scale-110 transition-transform duration-1000"
                />

                {/* ORIGINAL IMAGE (Revealed on hover inside circle) */}
                {!isMobile && (
                  <motion.div
                    className="absolute inset-3 z-10 pointer-events-none"
                    style={{ 
                      opacity: maskOpacity,
                      WebkitMaskImage: maskImage,
                      maskImage: maskImage,
                    }}
                  >
                    <img 
                      src="/about-original.jpg"
                      alt="Adyasha Original" 
                      className="w-full h-full object-cover rounded-none filter contrast-125 brightness-90 group-hover:scale-110 transition-transform duration-1000"
                    />
                  </motion.div>
                )}
                
                {/* Gradient overlay for ambient glow inside card */}
                <div className="absolute inset-0 bg-gradient-to-tr from-violet-500/30 to-cyan-500/30 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-20" />
              </motion.div>
            
            {/* Ambient glow behind image */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-violet-600/20 blur-[120px] -z-10 rounded-full" />
          </div>

        </div>
      </div>
    </section>
  );
}
