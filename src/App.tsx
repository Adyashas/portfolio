import { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import CustomCursor from './components/CustomCursor';
import ScrollIndicator from './components/ScrollIndicator';
import Navigation from './components/Navigation';
import BackgroundStory from './components/BackgroundStory';

import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Research from './sections/Research';
import Achievements from './sections/Achievements';
import Contact from './sections/Contact';
import Certifications from './sections/Certifications';
import Education from './sections/Education';

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <CustomCursor />
      <ScrollIndicator />
      <Navigation />
      <BackgroundStory />
      
      <main className="relative z-10 text-white">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Research />
        <Achievements />
        <Certifications />
        <Education />
        <Contact />
      </main>
    </>
  );
}
