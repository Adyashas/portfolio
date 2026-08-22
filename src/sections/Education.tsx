import { motion } from 'framer-motion';
import { GraduationCap, Book, Briefcase, Code } from 'lucide-react';
import TextReveal from '../components/TextReveal';
import { BotanicalOverlay } from '../components/Botanical';

const educationList = [
  {
    degree: 'Generative AI Intern',
    institution: 'Sopra Steria',
    year: 'May 2026 - Jul 2026',
    details: 'Implemented a RAG pipeline using LangChain, vector search, and LLMs. Developed a multi-agent AI workflow using LangGraph to orchestrate specialized agents for retrieval, reasoning, and response generation.',
    icon: Code,
  },
  {
    degree: 'Healthcare Research Analytics Intern',
    institution: 'WNS Global Services',
    year: 'May 2026 - Jun 2026',
    details: 'Analyzed healthcare datasets to identify trends and generate insights. Applied Python, SQL, and data analytics techniques to automate reporting and improve efficiency.',
    icon: Briefcase,
  },
  {
    degree: 'Information Technology Intern',
    institution: 'NHPC Ltd.',
    year: 'Dec 2025 - Jan 2026',
    details: 'Explored ERP systems, BI tools, and SIEM solutions. Gained hands-on experience in software debugging, testing, and data security practices.',
    icon: Briefcase,
  },
  {
    degree: 'B.S. in Data Science and Applications',
    institution: 'IIT Madras',
    year: 'Jul 2024 - Present',
    details: 'Relevant Coursework: Data Science, Machine Learning, Python Programming, Statistics, Linear Algebra, Business Analytics.',
    icon: GraduationCap,
  },
  {
    degree: 'B.Tech. in Computer Science and Engineering',
    institution: 'Manipal University Jaipur',
    year: 'Jul 2023 - Jul 2027',
    details: 'CGPA: 8.05/10. Core focus on computer science fundamentals, AI, and software engineering.',
    icon: GraduationCap,
  },
  {
    degree: 'Class XII & X (CBSE)',
    institution: 'High School',
    year: '2021 - 2023',
    details: 'Secured 98.6% in Class X (2021) and completed Class XII (2023) with a strong foundation in Science and Mathematics.',
    icon: Book,
  }
];

export default function Education() {
  return (
    <section id="education" className="py-32 relative overflow-hidden z-10">
      <BotanicalOverlay density="medium" position="education" />
      <div className="container mx-auto px-6 relative z-10">
        <TextReveal text="Experience & Education" className="text-4xl md:text-6xl font-pixel uppercase tracking-widest mb-24 text-center" />

        <div className="max-w-4xl mx-auto relative">
          {/* Path line */}
          <div className="absolute top-0 bottom-0 left-8 md:left-1/2 md:-translate-x-1/2 w-1 bg-white/10 rounded-none overflow-hidden">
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
                className="absolute left-8 md:left-1/2 -translate-x-1/2 w-12 h-12 rounded-none pixel-border border-2 border-white/20 flex items-center justify-center z-10 bg-black/50"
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
                <div className="glass p-6 rounded-none pixel-border hover:bg-white/5 transition-colors">
                  <span className="text-cyan-300 font-pixel text-sm mb-2 block">{item.year}</span>
                  <h3 className="text-xl md:text-2xl font-pixel uppercase mb-1">{item.degree}</h3>
                  <h4 className="text-white/60 mb-4 font-pixel">{item.institution}</h4>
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
