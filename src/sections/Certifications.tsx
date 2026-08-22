import { motion } from 'framer-motion';
import TextReveal from '../components/TextReveal';

const certifications = [
  {
    title: 'Red Hat System Administration II (RH134 - RHA) - Ver. 9.3',
    issuer: 'Red Hat',
    date: 'Mar 2025'
  },
  {
    title: 'Red Hat System Administration I (RH124 - RHA) - Ver. 9.3',
    issuer: 'Red Hat',
    date: 'Mar 2025'
  },
  {
    title: 'Introduction to Containers w/ Docker, Kubernetes & OpenShift',
    issuer: 'IBM',
    date: 'Mar 2026'
  },
  {
    title: 'Introduction to DevOps and Git for Beginners',
    issuer: 'Simplilearn',
    date: 'Mar 2026'
  },
  {
    title: 'AWS Cloud Practitioner Essentials',
    issuer: 'Amazon Web Services (AWS)',
    date: 'Jul 2026'
  },
  {
    title: 'Network Fundamentals',
    issuer: 'Cisco',
    date: ''
  },
  {
    title: 'Data Analytics Workshop',
    issuer: 'Coding Ninjas 10X Club',
    date: ''
  },
  {
    title: 'Java Programming for Beginners',
    issuer: 'IBM',
    date: 'Jul 2025'
  },
  {
    title: 'Database Design',
    issuer: 'Oracle',
    date: 'Nov 2024'
  },
  {
    title: 'Smart India Hackathon (Internal Round)',
    issuer: 'Manipal University Jaipur',
    date: 'Sep 2024'
  },
  {
    title: 'Database Programming with SQL',
    issuer: 'Oracle',
    date: 'Nov 2024'
  },
  {
    title: 'Data Structures & Algorithms lab',
    issuer: 'CodeChef',
    date: 'Nov 2024'
  },
  {
    title: 'Object Oriented Programming Using JAVA',
    issuer: 'GeeksforGeeks',
    date: ''
  },
  {
    title: 'Design and analysis of algorithms',
    issuer: 'NPTEL',
    date: 'Apr 2025'
  },
  {
    title: 'Data Structures and Algorithms using Java',
    issuer: 'NPTEL',
    date: 'Nov 2024'
  }
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-32 overflow-hidden relative z-10">
      <div className="container mx-auto px-6">
        <TextReveal text="Certifications" className="text-4xl md:text-6xl font-pixel uppercase mb-24 text-center tracking-widest" />

        {/* Horizontal scroll container */}
        <div className="flex overflow-x-auto pb-12 gap-8 snap-x snap-mandatory hide-scrollbar">
          {certifications.map((cert, idx) => (
            <motion.div
              key={idx}
              className="min-w-[300px] md:min-w-[400px] snap-center flex-shrink-0"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <div
                className="glass rounded-none pixel-border p-6 h-full relative group overflow-hidden cursor-crosshair hover:bg-white/[0.05] transition-colors flex flex-col justify-between"
              >
                <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="relative z-20">
                  <div className="flex justify-between items-start mb-4 gap-4">
                    <span className="text-cyan-300 text-sm font-pixel uppercase tracking-widest">{cert.issuer}</span>
                    <span className="text-white/50 text-xs font-pixel uppercase tracking-widest whitespace-nowrap">{cert.date}</span>
                  </div>
                  <h3 className="text-xl md:text-2xl font-pixel uppercase tracking-widest mb-4">{cert.title}</h3>
                </div>

                <div className="relative z-20 mt-4 flex items-center gap-2">
                  <div className="w-2 h-2 bg-white/20 pixel-border" />
                  <div className="w-full h-px bg-white/10" />
                  <div className="w-2 h-2 bg-white/20 pixel-border" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
