import { motion, useScroll, useTransform, useSpring, MotionValue } from 'framer-motion';
import { useRef, type ElementType } from 'react';

interface TextRevealProps {
  text: string;
  className?: string;
  as?: ElementType;
  type?: 'chars' | 'words' | 'lines';
}

function RevealItem({ 
  children, 
  progress, 
  range, 
  isWord 
}: { 
  children: React.ReactNode, 
  progress: MotionValue<number>, 
  range: [number, number],
  isWord: boolean 
}) {
  const opacity = useTransform(progress, range, [0, 1]);
  const y = useTransform(progress, range, [30, 0]);

  return (
    <motion.span
      className="inline-block whitespace-pre"
      style={{ opacity, y, willChange: 'opacity, transform' }}
    >
      {children}{isWord ? ' ' : ''}
    </motion.span>
  );
}

export default function TextReveal({ text, className = "", as: Component = "h2", type = "words" }: TextRevealProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 90%", "center center"]
  });

  // Use a spring to make the scroll scrub feel more physical and smooth
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const elements = type === 'chars' ? text.split('') : type === 'words' ? text.split(' ') : [text];

  return (
    <Component ref={ref as any} className={className}>
      {elements.map((el, i) => {
        // Calculate the specific progress range for this element
        const start = i / elements.length;
        const end = start + (1 / elements.length);
        
        return (
          <RevealItem 
            key={i} 
            progress={smoothProgress} 
            range={[start, end]} 
            isWord={type === 'words'}
          >
            {el}
          </RevealItem>
        );
      })}
    </Component>
  );
}
