import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Mail, Users, Code2, ArrowUpRight } from 'lucide-react';
import TextReveal from '../components/TextReveal';
import { BotanicalOverlay } from '../components/Botanical';

export default function Contact() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [100, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);

  return (
    <section id="contact" ref={containerRef} className="min-h-[120vh] relative flex items-center justify-center overflow-hidden z-10">
      <BotanicalOverlay density="dense" position="contact" />
      
      {/* Particles/Stars effect triggered by scroll */}
      <motion.div 
        className="absolute inset-0 z-0"
        style={{ opacity: useTransform(scrollYProgress, [0.5, 1], [0, 1]) }}
      >
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(1px 1px at 10% 20%, white, transparent), radial-gradient(1px 1px at 30% 50%, white, transparent), radial-gradient(2px 2px at 70% 80%, white, transparent), radial-gradient(1.5px 1.5px at 90% 10%, white, transparent)',
          backgroundSize: '200px 200px',
          opacity: 0.3
        }} />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
      </motion.div>

      <motion.div 
        style={{ opacity, y, scale }}
        className="container mx-auto px-6 relative z-10 text-center flex flex-col items-center"
      >
        <TextReveal text="Let's build something meaningful." type="words" className="text-5xl md:text-7xl lg:text-9xl font-pixel uppercase tracking-widest mb-8 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/40" />

        <div className="flex flex-col sm:flex-row gap-6 mt-12 flex-wrap justify-center">
          <a href="mailto:adyasha.manipal@gmail.com" className="group relative px-8 py-4 rounded-none pixel-border overflow-hidden glass hover:bg-white/10 transition-colors flex items-center gap-3">
            <Mail className="text-cyan-400 group-hover:scale-110 transition-transform" />
            <span className="font-pixel text-lg">adyasha.manipal@gmail.com</span>
            <ArrowUpRight size={18} className="opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all absolute right-4" />
          </a>
          
          <a href="tel:+919818862760" className="group relative px-8 py-4 rounded-none pixel-border overflow-hidden glass hover:bg-white/10 transition-colors flex items-center gap-3">
            <Users className="text-blue-400 group-hover:scale-110 transition-transform" />
            <span className="font-pixel text-lg">+91 9818862760</span>
            <ArrowUpRight size={18} className="opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all absolute right-4" />
          </a>

          <a href="https://github.com/Adyashas" target="_blank" rel="noreferrer" className="group relative px-8 py-4 rounded-none pixel-border overflow-hidden glass hover:bg-white/10 transition-colors flex items-center gap-3">
            <Code2 className="text-white group-hover:scale-110 transition-transform" />
            <span className="font-pixel text-lg">GitHub</span>
            <ArrowUpRight size={18} className="opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all absolute right-4" />
          </a>
        </div>
      </motion.div>

      {/* Footer minimal text */}
      <motion.div 
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-sm text-white/30 font-pixel uppercase tracking-widest"
        style={{ opacity: useTransform(scrollYProgress, [0.8, 1], [0, 1]) }}
      >
        © {new Date().getFullYear()} Adyasha. All rights reserved.
      </motion.div>

    </section>
  );
}
