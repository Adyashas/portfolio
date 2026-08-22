import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink, Code2 } from 'lucide-react';
import TextReveal from '../components/TextReveal';
import { BotanicalOverlay } from '../components/Botanical';

const projects = [
  {
    title: 'Helix – Multi-Agent Platform',
    description: 'Built a multi-agent software engineering platform with an orchestrator for parallel agent execution, approval workflows, and persistent state. Automated project planning, code generation, and debugging.',
    tech: ['LangGraph', 'FastAPI', 'React', 'Docker', 'PostgreSQL', 'Qdrant'],
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80',
    github: '#',
    demo: '#'
  },
  {
    title: 'QuizMUJ - Real-Time LMS',
    description: 'Full-stack role-based examination platform. Features a real-time Live Exam Room with Socket.io, browser tab-switch monitoring for proctoring, admin dashboards, and CSV bulk uploads.',
    tech: ['Node.js', 'Express', 'MongoDB', 'Socket.io', 'Docker'],
    image: 'https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?auto=format&fit=crop&q=80',
    github: '#',
    demo: '#'
  },
  {
    title: 'Web Accessibility Analyzer',
    description: 'WCAG 2.1-compliant web app to detect accessibility issues. Built a headless DOM crawler and rule-based system to detect contrast, ARIA, and navigation issues with a scoring algorithm.',
    tech: ['DOM Crawler', 'JavaScript', 'Web Accessibility'],
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80',
    github: '#',
    demo: '#'
  },
  {
    title: 'ELARA - Context-Aware Engine',
    description: 'ELARA is an explainable, context-aware recommendation engine powered by Large Language Models and Retrieval-Augmented Generation (RAG). Provides transparent recommendations using semantic retrieval and natural language reasoning.',
    tech: ['LLMs', 'RAG', 'Semantic Retrieval', 'Natural Language Reasoning'],
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80',
    github: 'https://github.com/Adyashas/ELARA',
    demo: '#'
  },
  {
    title: 'LexAI - Legal Assistant',
    description: 'Agentic Legal Rights & Guidance Assistant using Hybrid RAG. Empowers users with context-aware, easy-to-understand legal information and automated guidance.',
    tech: ['Python', 'Hybrid RAG', 'Agentic AI', 'Legal Tech'],
    image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80',
    github: 'https://github.com/Adyashas/LexAI',
    demo: '#'
  },
  {
    title: 'Hangman Game',
    description: 'A modern Hangman game built with HTML, CSS, and JavaScript featuring SVG animations, responsive design, and an interactive keyboard.',
    tech: ['HTML', 'CSS', 'JavaScript', 'SVG Animations'],
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80',
    github: 'https://github.com/Adyashas/Hangman-Game',
    demo: '#'
  },
  {
    title: 'Cafe-Hop',
    description: 'A modern web application built with TypeScript, designed to help users discover, review, and hop between local cafes with an elegant and interactive user interface.',
    tech: ['TypeScript', 'Web App', 'UI/UX'],
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80',
    github: 'https://github.com/Adyashas/Cafe-Hop',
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
  
  const margin = (1 / total) * 0.2;
  
  const opacity = useTransform(progress, 
    [clamp(start - margin), clamp(start), clamp(end - margin), clamp(end)], 
    [0, 1, 1, 0]
  );

  const y = useTransform(progress,
    [clamp(start - margin), clamp(start)],
    [100, 0]
  );

  const scale = useTransform(progress,
    [clamp(start), clamp(end)],
    [1, 1.1]
  );

  return (
    <motion.div
      className="absolute inset-2 rounded-none pixel-border overflow-hidden will-change-transform"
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
  
  const margin = (1 / total) * 0.2;
  
  const opacity = useTransform(progress, 
    [clamp(start - margin), clamp(start + margin), clamp(end - margin), clamp(end)], 
    [0, 1, 1, 0]
  );
  const y = useTransform(progress,
    [clamp(start - margin), clamp(start + margin), clamp(end - margin), clamp(end)],
    [50, 0, 0, -50]
  );

  return (
    <motion.div
      className="absolute inset-0 flex flex-col justify-center pointer-events-none"
      style={{ opacity, y, zIndex: total - idx }}
    >
      <span className="text-cyan-400 font-mono text-2xl mb-4">0{idx + 1}</span>
      <h3 className="text-3xl md:text-5xl font-pixel uppercase tracking-widest bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60 mb-6">
        {project.title}
      </h3>
      
      <p className="text-lg text-white/70 leading-relaxed mb-8">
        {project.description}
      </p>
      
      <div className="flex flex-wrap gap-3 mb-8">
        {project.tech.map(t => (
          <span key={t} className="px-4 py-1.5 rounded-none pixel-border bg-white/5 text-sm font-pixel uppercase tracking-widest text-cyan-100/80 backdrop-blur-md">
            {t}
          </span>
        ))}
      </div>

      <div className="flex gap-4 pointer-events-auto">
        <a href={project.github} className="flex items-center gap-2 px-6 py-3 rounded-none pixel-border bg-white text-black font-pixel uppercase tracking-widest hover:scale-105 transition-transform">
          <Code2 size={18} />
          GitHub
        </a>
        <a href={project.demo} className="flex items-center gap-2 px-6 py-3 rounded-none pixel-border border border-white/20 hover:bg-white/10 transition-colors font-pixel uppercase tracking-widest">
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
    <section id="projects" ref={containerRef} className="h-[800vh] relative z-10">
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center overflow-hidden">
        <BotanicalOverlay density="sparse" position="projects" />
        <div className="container mx-auto px-6 h-full flex flex-col justify-center relative">
          
          <div className="absolute top-10 md:top-20 left-6">
            <TextReveal text="Programs" className="text-xl md:text-3xl font-pixel tracking-widest uppercase text-white/50" />
          </div>

          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-20 h-[70vh]">
            
            <div className="w-full lg:w-[60%] h-full relative rounded-none pixel-border overflow-hidden glass p-2">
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
