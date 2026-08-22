import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../utils/cn';

const sections = [
  { id: 'hero', number: '01', title: 'Home' },
  { id: 'about', number: '02', title: 'About' },
  { id: 'skills', number: '03', title: 'Skills' },
  { id: 'projects', number: '04', title: 'Projects' },
  { id: 'achievements', number: '05', title: 'Journey' },
  { id: 'certifications', number: '06', title: 'Certifications' },
  { id: 'contact', number: '07', title: 'Contact' },
];

export default function ScrollIndicator() {
  const [activeId, setActiveId] = useState('hero');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -60% 0px' }
    );

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 mix-blend-difference hidden lg:flex flex-col gap-4">
      {sections.map((section) => {
        const isActive = activeId === section.id;
        return (
          <div key={section.id} className="flex items-center justify-end gap-4 group">
            <span
              className={cn(
                'text-xs font-mono tracking-widest transition-all duration-300',
                isActive ? 'text-white font-bold' : 'text-white/30 opacity-0 group-hover:opacity-100 group-hover:text-white/70 translate-x-4 group-hover:translate-x-0'
              )}
            >
              {section.title}
            </span>
            <div className="relative flex items-center justify-center">
              <span
                className={cn(
                  'text-[10px] font-mono transition-colors duration-300 z-10 w-4 text-center',
                  isActive ? 'text-black' : 'text-white/50'
                )}
              >
                {section.number}
              </span>
              {isActive && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute inset-[-4px] bg-white rounded-full"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
