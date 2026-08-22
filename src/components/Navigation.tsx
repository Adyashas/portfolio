import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { cn } from '../utils/cn';

const navItems = [
  { name: 'Home', id: 'hero' },
  { name: 'About', id: 'about' },
  { name: 'Experience', id: 'education' },
  { name: 'Skills', id: 'skills' },
  { name: 'Projects', id: 'projects' },
  { name: 'Research', id: 'research' },
  { name: 'Achievements', id: 'achievements' },
  { name: 'Contact', id: 'contact' },
];

export default function Navigation() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
            if (entry.target.id !== 'hero') {
              setIsVisible(true);
            } else {
              setIsVisible(false);
            }
          }
        });
      },
      { rootMargin: '-40% 0px -40% 0px' }
    );

    navItems.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <motion.div
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 mix-blend-difference"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: isVisible ? 0 : -100, opacity: isVisible ? 1 : 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <nav className="glass px-6 py-3 rounded-full flex gap-6 items-center">
        {navItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={cn(
              'text-xl font-pixel uppercase transition-colors relative',
              activeSection === item.id ? 'text-white' : 'text-white/50 hover:text-white/80'
            )}
            onClick={(e) => {
              e.preventDefault();
              document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            {item.name}
            {activeSection === item.id && (
              <motion.div
                layoutId="activeNav"
                className="absolute -bottom-2 left-0 right-0 h-1 bg-white"
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              />
            )}
          </a>
        ))}
      </nav>
    </motion.div>
  );
}
