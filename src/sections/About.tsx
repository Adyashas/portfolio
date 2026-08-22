import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import TextReveal from '../components/TextReveal';
import { BotanicalOverlay } from '../components/Botanical';

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [150, -150]);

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

          <div className="order-1 lg:order-2 flex justify-center relative perspective-1000">
            <motion.div
              style={{ y }}
              whileHover={{ rotateY: 15, rotateX: -5, scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="relative w-full max-w-lg aspect-[4/5] rounded-none overflow-hidden glass pixel-border p-3 group will-change-transform"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-violet-500/30 to-cyan-500/30 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <img 
                src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80" 
                alt="Adyasha" 
                className="w-full h-full object-cover rounded-none filter contrast-125 brightness-90 group-hover:scale-110 transition-transform duration-1000"
              />
            </motion.div>
            
            {/* Ambient glow behind image */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-violet-600/20 blur-[120px] -z-10 rounded-full" />
          </div>

        </div>
      </div>
    </section>
  );
}
