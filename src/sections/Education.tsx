import { motion } from 'framer-motion';
import { GraduationCap, Book } from 'lucide-react';
import TextReveal from '../components/TextReveal';

const educationList = [
  {
    degree: 'B.Tech / Computer Science Engineering',
    institution: 'University Name (Replace)',
    year: '2023 - 2027',
    details: 'Focusing on core computer science fundamentals, AI, and practical software engineering.',
    icon: GraduationCap,
  },
  {
    degree: 'High School / Class XII',
    institution: 'School Name (Replace)',
    year: '2021 - 2023',
    details: 'Science stream with a strong foundation in Mathematics and Physics.',
    icon: Book,
  }
];

export default function Education() {
  return (
    <section id="education" className="py-32 relative z-10">
      <div className="container mx-auto px-6">
        <TextReveal text="Education Path" className="text-4xl md:text-6xl font-bold mb-24 text-center tracking-tighter" />

        <div className="max-w-4xl mx-auto relative">
          {/* Path line */}
          <div className="absolute top-0 bottom-0 left-8 md:left-1/2 md:-translate-x-1/2 w-1 bg-white/10 rounded-full overflow-hidden">
            <motion.div 
              className="w-full h-full bg-gradient-to-b from-cyan-400 via-blue-500 to-violet-500 origin-top"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
          </div>

          {educationList.map((item, index) => (
            <div key={index} className="relative flex flex-col md:flex-row items-center mb-16 last:mb-0">
              
              {/* Timeline Node */}
              <motion.div 
                className="absolute left-8 md:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full glass border border-white/20 flex items-center justify-center z-10 bg-black/50"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + index * 0.2, type: "spring" }}
              >
                <item.icon size={20} className="text-white" />
              </motion.div>

              {/* Content Card */}
              <motion.div 
                className={`w-full pl-24 md:pl-0 md:w-[45%] ${index % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:ml-auto md:pl-16 md:text-left'}`}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + index * 0.2, duration: 0.5 }}
              >
                <div className="glass p-6 rounded-2xl hover:bg-white/5 transition-colors">
                  <span className="text-cyan-300 font-mono text-sm mb-2 block">{item.year}</span>
                  <h3 className="text-xl md:text-2xl font-bold mb-1">{item.degree}</h3>
                  <h4 className="text-white/60 mb-4">{item.institution}</h4>
                  <p className="text-white/80 text-sm leading-relaxed">{item.details}</p>
                </div>
              </motion.div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
