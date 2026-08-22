import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { BookOpen, Network, BrainCircuit, ExternalLink } from 'lucide-react';
import TextReveal from '../components/TextReveal';
import { BotanicalOverlay } from '../components/Botanical';

const researchItems = [
  {
    type: 'Publication',
    title: 'Springer LNNS: PM2.5 Forecasting',
    description: 'Research paper "Short-Term PM2.5 Forecasting Using Machine Learning" accepted at SCI-2026 (8th International Conference on Smart Computing and Informatics).',
    tech: ['Machine Learning', 'Time Series', 'Predictive Analytics'],
    icon: BookOpen,
    link: '#'
  },
  {
    type: 'Publication',
    title: 'Springer LNNS: Cold-Chain Waste Prevention',
    description: 'Research paper "Optimizing Cold-Chain Waste Prevention: An Interpretable AI Framework with Economic Impact Analysis" accepted at SCI-2026.',
    tech: ['Interpretable AI', 'Economic Analysis', 'Optimization'],
    icon: BookOpen,
    link: '#'
  },
  {
    type: 'Deep Learning Model',
    title: 'X-ray Bone Fracture Detection',
    description: 'Lightweight MobileNetV2-based DL model to classify X-ray images as fractured or normal. Integrated Grad-CAM to produce interpretable heatmaps highlighting fracture regions for clinical trust.',
    tech: ['Deep Learning', 'MobileNetV2', 'Grad-CAM', 'Python'],
    icon: BrainCircuit,
    link: '#'
  },
  {
    type: 'NLP System',
    title: 'Automated Resume Screening',
    description: 'NLP-based screening system using Transformers for automated candidate analysis. Developed a hybrid model (TF-IDF + BERT) and an XAI dashboard with PCA visualizations for interpretability.',
    tech: ['Python', 'Streamlit', 'Transformers', 'BERT', 'NLP'],
    icon: Network,
    link: '#'
  }
];

function ResearchItem({ item, index }: { item: typeof researchItems[0], index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 90%", "end center"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);
  const x = useTransform(scrollYProgress, [0, 0.5], [index % 2 === 0 ? -50 : 50, 0]);

  return (
    <motion.div 
      ref={ref}
      style={{ opacity, x }}
      className="relative flex flex-col md:flex-row gap-6 md:gap-12 w-full glass p-8 md:p-12 pixel-border rounded-none mb-12 hover:bg-white/[0.03] transition-colors group"
    >
      <div className="flex-shrink-0">
        <div className="w-16 h-16 bg-black pixel-border border-2 border-cyan-400 flex items-center justify-center relative">
          <item.icon size={28} className="text-cyan-400 group-hover:scale-110 transition-transform" />
          {/* Decorative pixel corners */}
          <div className="absolute -top-2 -left-2 w-2 h-2 bg-cyan-400 opacity-50" />
          <div className="absolute -bottom-2 -right-2 w-2 h-2 bg-cyan-400 opacity-50" />
        </div>
      </div>
      
      <div className="flex-grow">
        <div className="flex items-center gap-4 mb-3">
          <span className="text-cyan-400 font-pixel uppercase tracking-widest text-sm bg-white/5 px-3 py-1 pixel-border">
            {item.type}
          </span>
        </div>
        <h3 className="text-2xl md:text-4xl font-pixel uppercase tracking-widest mb-4">
          {item.title}
        </h3>
        <p className="text-white/70 text-lg leading-relaxed mb-6 max-w-3xl">
          {item.description}
        </p>
        
        <div className="flex flex-wrap gap-3">
          {item.tech.map(t => (
            <span key={t} className="px-4 py-1.5 bg-white/5 text-sm font-pixel uppercase tracking-widest text-white/60 pixel-border border border-white/10">
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="absolute top-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity">
        <a href={item.link} className="w-12 h-12 bg-white/10 flex items-center justify-center pixel-border hover:bg-white/20 transition-colors">
          <ExternalLink size={20} className="text-white" />
        </a>
      </div>
    </motion.div>
  );
}

export default function Research() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section id="research" ref={containerRef} className="py-32 min-h-screen relative overflow-hidden z-10">
      <BotanicalOverlay density="medium" position="projects" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-24">
          <TextReveal text="Research & Models" type="chars" className="text-5xl md:text-8xl font-pixel uppercase tracking-widest mb-6" />
          <p className="text-xl text-white/50 font-pixel uppercase tracking-widest max-w-2xl">
            Publications, Deep Learning architectures, and NLP pipelines.
          </p>
        </div>

        <div className="max-w-5xl mx-auto flex flex-col">
          {researchItems.map((item, idx) => (
            <ResearchItem key={idx} item={item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
