import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useRef } from 'react';
import { Trophy, Star, BookOpen } from 'lucide-react';
import TextReveal from '../components/TextReveal';
import { BotanicalOverlay } from '../components/Botanical';

const achievements = [
  {
    year: '2026',
    title: 'Springer LNNS: PM2.5 Forecasting',
    description: 'Research paper "Short-Term PM2.5 Forecasting Using Machine Learning" accepted at SCI-2026 (8th International Conference on Smart Computing and Informatics).',
    icon: BookOpen,
  },
  {
    year: '2026',
    title: 'Springer LNNS: Cold-Chain Waste Prevention',
    description: 'Research paper "Optimizing Cold-Chain Waste Prevention: An Interpretable AI Framework with Economic Impact Analysis" accepted at SCI-2026.',
    icon: BookOpen,
  },
  {
    year: '2026',
    title: 'Amazon ML Summer School',
    description: 'Selected for Amazon\'s flagship ML program covering Deep Learning, LLMs, Generative AI, NLP, and Reinforcement Learning.',
    icon: Star,
  },
  {
    year: '2026',
    title: 'PwC Advisory Launchpad',
    description: 'Data Analytics Program covering GenAI, SQL, Cloud Technologies, ETL, BI, and Enterprise Data Systems.',
    icon: Star,
  },
  {
    year: '2024 & 2025',
    title: 'Smart India Hackathon',
    description: 'Qualified at College level, ranked among the top 50 out of 300+ teams. Idea pre-incubated by the college E-Cell.',
    icon: Trophy,
  }
];

function Milestone({ achievement, index }: { achievement: typeof achievements[0], index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  
  // We track when this specific milestone hits the center of the viewport
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"]
  });

  // Also track when it leaves the center to fade it into the background
  const { scrollYProgress: leaveProgress } = useScroll({
    target: ref,
    offset: ["center center", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const smoothLeave = useSpring(leaveProgress, { stiffness: 100, damping: 30 });

  // Entrance animations
  const y = useTransform(smoothProgress, [0, 1], [100, 0]);
  const scaleIn = useTransform(smoothProgress, [0, 1], [0.8, 1]);
  const opacityIn = useTransform(smoothProgress, [0, 1], [0, 1]);
  
  // Exit animations (fading into background)
  const scaleOut = useTransform(smoothLeave, [0, 1], [1, 0.9]);
  const opacityOut = useTransform(smoothLeave, [0, 1], [1, 0.3]);

  // Combine entrance and exit
  const scale = useTransform(() => leaveProgress.get() > 0 ? scaleOut.get() : scaleIn.get());
  const opacity = useTransform(() => leaveProgress.get() > 0 ? opacityOut.get() : opacityIn.get());

  const glow = useTransform(smoothProgress, [0, 1], ['0px 0px 0px rgba(0,255,255,0)', '0px 0px 30px rgba(0,255,255,0.6)']);

  const isEven = index % 2 === 0;

  return (
    <div ref={ref} className="relative flex justify-center items-center w-full min-h-[50vh]">
      
      {/* Central Node */}
      <motion.div 
        style={{ boxShadow: glow, scale, opacity }}
        className="absolute left-1/2 -translate-x-1/2 w-14 h-14 rounded-none pixel-border bg-black flex items-center justify-center z-20 will-change-transform"
      >
        <achievement.icon size={24} className="text-cyan-400" />
      </motion.div>

      {/* Content Card */}
      <motion.div 
        style={{ y, scale, opacity, x: isEven ? -50 : 50, willChange: 'opacity, transform' }}
        className={`w-[85%] md:w-[45%] glass p-8 rounded-none pixel-border relative z-10 ${
          isEven ? 'mr-auto md:mr-[52%] text-right' : 'ml-auto md:ml-[52%] text-left'
        }`}
      >
        {/* Connector Line */}
        <div className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-[calc(100%-2rem)] h-0.5 bg-gradient-to-r from-transparent to-cyan-400/50 ${
          isEven ? '-right-[calc(100%-2rem)] bg-gradient-to-l' : '-left-[calc(100%-2rem)]'
        }`} />

        <span className="inline-block px-4 py-1.5 bg-white/10 rounded-none pixel-border text-cyan-300 font-pixel uppercase tracking-widest text-sm mb-4 backdrop-blur-md">
          {achievement.year}
        </span>
        <h3 className="text-2xl md:text-4xl font-pixel uppercase tracking-widest mb-4">{achievement.title}</h3>
        <p className="text-white/70 text-lg leading-relaxed">{achievement.description}</p>
      </motion.div>
    </div>
  );
}

export default function Achievements() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const height = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section id="achievements" ref={containerRef} className="py-32 relative min-h-[300vh] overflow-hidden">
      <BotanicalOverlay density="medium" position="achievements" />
      <div className="container mx-auto px-6 relative z-10">
        
        <div className="flex justify-center mb-40">
          <TextReveal text="My Journey." type="chars" className="text-5xl md:text-8xl font-pixel uppercase tracking-widest" />
        </div>

        <div className="relative max-w-6xl mx-auto flex flex-col">
          
          {/* Background Track Line */}
          <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-1 bg-white/5 rounded-none" />
          
          {/* Scroll-Reactive Drawing Line */}
          <motion.div 
            className="absolute top-0 left-1/2 -translate-x-1/2 w-1 bg-gradient-to-b from-cyan-400 via-blue-500 to-violet-500 origin-top rounded-none z-10"
            style={{ height }}
          />

          {achievements.map((achievement, idx) => (
            <Milestone key={idx} achievement={achievement} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
