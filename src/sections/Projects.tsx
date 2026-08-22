import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink, Code2 } from 'lucide-react';
import TextReveal from '../components/TextReveal';

const projects = [
  {
    title: 'Indian Stock Market Prediction Web Application',
    description: 'An advanced web application utilizing machine learning models to analyze and predict trends in the Indian stock market. Features real-time data visualization and sentiment analysis.',
    tech: ['Python', 'Machine Learning', 'Streamlit', 'Data Analysis'],
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&q=80',
    github: '#',
    demo: '#'
  },
  {
    title: 'AI Research Platform',
    description: 'A comprehensive platform designed to facilitate AI research, allowing researchers to run models, track experiments, and share results collaboratively.',
    tech: ['React', 'Python', 'Generative AI', 'SQL'],
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80',
    github: '#',
    demo: '#'
  },
  {
    title: 'Interactive Fruit Ninja (Computer Vision)',
    description: 'A computer vision-based game where players use hand gestures captured via webcam to slice virtual fruits. Built using OpenCV and MediaPipe.',
    tech: ['Python', 'OpenCV', 'MediaPipe', 'C++'],
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80',
    github: '#',
    demo: '#'
  },
  {
    title: 'Intelligent Chatbot',
    description: 'A context-aware chatbot capable of answering domain-specific queries, integrated with advanced NLP techniques for natural conversation flow.',
    tech: ['Python', 'NLP', 'Machine Learning', 'API'],
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80',
    github: '#',
    demo: '#'
  }
];

function clamp(val: number) {
  return Math.max(0, Math.min(1, val));
}

function ProjectImage({ 
  project, 
  idx, 
  total, 
  progress 
}: { 
  project: typeof projects[0]; 
  idx: number; 
  total: number; 
  progress: any 
}) {
  const start = idx / total;
  const end = (idx + 1) / total;
  
  const opacity = useTransform(progress, 
    [clamp(start - 0.1), clamp(start), clamp(end - 0.05), clamp(end)], 
    [0, 1, 1, 0]
  );

  const y = useTransform(progress,
    [clamp(start - 0.1), clamp(start)],
    [100, 0]
  );

  const scale = useTransform(progress,
    [clamp(start), clamp(end)],
    [1, 1.1]
  );

  return (
    <motion.div
      className="absolute inset-2 rounded-2xl overflow-hidden will-change-transform"
      style={{ opacity, y, zIndex: total - idx }}
    >
      <motion.img 
        src={project.image} 
        alt={project.title}
        className="w-full h-full object-cover"
        style={{ scale }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
    </motion.div>
  );
}

function ProjectInfo({ 
  project, 
  idx, 
  total, 
  progress 
}: { 
  project: typeof projects[0]; 
  idx: number; 
  total: number; 
  progress: any 
}) {
  const start = idx / total;
  const end = (idx + 1) / total;
  
  const opacity = useTransform(progress, 
    [clamp(start - 0.05), clamp(start + 0.05), clamp(end - 0.1), clamp(end)], 
    [0, 1, 1, 0]
  );
  const y = useTransform(progress,
    [clamp(start - 0.05), clamp(start + 0.05), clamp(end - 0.1), clamp(end)],
    [50, 0, 0, -50]
  );

  return (
    <motion.div
      className="absolute inset-0 flex flex-col justify-center pointer-events-none"
      style={{ opacity, y, zIndex: total - idx }}
    >
      <span className="text-cyan-400 font-mono text-2xl mb-4">0{idx + 1}</span>
      <h3 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60 mb-6">
        {project.title}
      </h3>
      
      <p className="text-lg text-white/70 leading-relaxed mb-8">
        {project.description}
      </p>
      
      <div className="flex flex-wrap gap-3 mb-8">
        {project.tech.map(t => (
          <span key={t} className="px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-sm font-medium text-cyan-100/80 backdrop-blur-md">
            {t}
          </span>
        ))}
      </div>

      <div className="flex gap-4 pointer-events-auto">
        <a href={project.github} className="flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-semibold hover:scale-105 transition-transform">
          <Code2 size={18} />
          GitHub
        </a>
        <a href={project.demo} className="flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 hover:bg-white/10 transition-colors">
          <ExternalLink size={18} />
          Live Demo
        </a>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <section id="projects" ref={containerRef} className="h-[400vh] relative z-10">
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center overflow-hidden">
        
        <div className="container mx-auto px-6 h-full flex flex-col justify-center relative">
          
          <div className="absolute top-10 md:top-20 left-6">
            <TextReveal text="Selected Works" className="text-xl md:text-3xl font-bold tracking-widest uppercase text-white/50" />
          </div>

          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-20 h-[70vh]">
            
            <div className="w-full lg:w-[60%] h-full relative rounded-3xl overflow-hidden glass p-2">
              {projects.map((project, idx) => (
                <ProjectImage 
                  key={`img-${idx}`} 
                  project={project} 
                  idx={idx} 
                  total={projects.length} 
                  progress={scrollYProgress} 
                />
              ))}
            </div>

            <div className="w-full lg:w-[40%] h-full flex flex-col justify-center relative">
              {projects.map((project, idx) => (
                <ProjectInfo 
                  key={`info-${idx}`} 
                  project={project} 
                  idx={idx} 
                  total={projects.length} 
                  progress={scrollYProgress} 
                />
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
