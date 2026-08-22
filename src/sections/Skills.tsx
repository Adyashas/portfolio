import { motion } from 'framer-motion';
import { useState } from 'react';
import { cn } from '../utils/cn';
import TextReveal from '../components/TextReveal';
import { BotanicalOverlay } from '../components/Botanical';

const skillCategories = [
  {
    title: 'Languages',
    skills: ['C', 'C++', 'Java', 'Python', 'Kotlin', 'XML', 'JavaScript', 'SQL', 'HTML5', 'CSS'],
    color: 'from-blue-400 to-cyan-400'
  },
  {
    title: 'Technologies & Tools',
    skills: ['ReactJS', 'Docker', 'Power BI', 'Oracle Database', 'Git', 'GitHub', 'Android Studio', 'Linux', 'Windows', 'AWS'],
    color: 'from-violet-400 to-purple-400'
  },
  {
    title: 'Domains & Concepts',
    skills: ['Machine Learning', 'Predictive Analytics', 'Computer Vision', 'NLP', 'SDLC', 'Debugging', 'Unit Testing', 'Modular Design'],
    color: 'from-pink-400 to-rose-400'
  },
  {
    title: 'Soft Skills',
    skills: ['Problem-solving', 'Team collaboration', 'Agile Methodology', 'Adaptability', 'French (A2)'],
    color: 'from-emerald-400 to-teal-400'
  }
];

export default function Skills() {
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

  return (
    <section id="skills" className="min-h-screen py-32 flex flex-col justify-center relative z-10 overflow-hidden">
      <BotanicalOverlay density="particles" position="skills" />
      <div className="container mx-auto px-6 relative z-10">
        <TextReveal text="Technical Arsenal" className="text-4xl md:text-7xl font-pixel uppercase mb-24 text-center tracking-widest" />

        <div className="flex flex-wrap justify-center gap-8 md:gap-16 max-w-5xl mx-auto">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              className="relative group flex flex-col items-center"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, type: "spring" }}
              onMouseEnter={() => setHoveredCategory(category.title)}
              onMouseLeave={() => setHoveredCategory(null)}
            >
              {/* Central Category Node */}
              <motion.div 
                className={cn(
                  "w-24 h-24 md:w-32 md:h-32 rounded-full flex items-center justify-center glass cursor-pointer relative z-10 transition-transform duration-300 animate-float border-2 border-white/10",
                  hoveredCategory === category.title ? "scale-110" : ""
                )}
                style={{ animationDelay: `${idx * 0.5}s` }}
              >
                <div className={cn("absolute inset-0 rounded-full opacity-20 bg-gradient-to-r transition-opacity duration-300", category.color, hoveredCategory === category.title ? "opacity-60" : "")} />
                <span className="font-pixel uppercase text-center text-sm md:text-base px-2 z-10 tracking-wider">{category.title}</span>
              </motion.div>

              {/* Orbiting / Floating Skills */}
              <div className={cn(
                "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none transition-all duration-500",
                hoveredCategory === category.title ? "opacity-100 scale-100" : "opacity-0 scale-50"
              )}>
                {category.skills.map((skill, sIdx) => {
                  const angle = (sIdx / category.skills.length) * Math.PI * 2;
                  const radius = 120; // distance from center
                  const x = Math.cos(angle) * radius;
                  const y = Math.sin(angle) * radius;

                  return (
                    <motion.div
                      key={skill}
                      className="absolute top-1/2 left-1/2 glass border border-white/10 px-3 py-1 rounded-full text-xs md:text-sm whitespace-nowrap"
                      initial={{ x: "-50%", y: "-50%" }}
                      animate={
                        hoveredCategory === category.title 
                          ? { x: `calc(-50% + ${x}px)`, y: `calc(-50% + ${y}px)` }
                          : { x: "-50%", y: "-50%" }
                      }
                      transition={{ type: "spring", stiffness: 200, damping: 20, delay: sIdx * 0.05 }}
                    >
                      <span className={cn("bg-clip-text text-transparent bg-gradient-to-r font-pixel uppercase tracking-widest", category.color)}>
                        {skill}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
