import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import TextReveal from '../components/TextReveal';

const certifications = [
  {
    title: 'Data Structures and Algorithms using Java',
    issuer: 'NPTEL',
    grade: 'Elite',
    date: '2024',
    link: '#',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80'
  },
  {
    title: 'Machine Learning Specialization',
    issuer: 'Coursera / Stanford',
    grade: 'Completed',
    date: '2025',
    link: '#',
    image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&q=80'
  },
  {
    title: 'Cloud Computing Foundations',
    issuer: 'AWS',
    grade: 'Certified',
    date: '2025',
    link: '#',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80'
  }
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-32 overflow-hidden relative z-10">
      <div className="container mx-auto px-6">
        <TextReveal text="Certifications" className="text-4xl md:text-6xl font-bold mb-24 text-center tracking-tighter" />

        {/* Horizontal scroll container */}
        <div className="flex overflow-x-auto pb-12 gap-8 snap-x snap-mandatory hide-scrollbar">
          {certifications.map((cert, idx) => (
            <motion.div
              key={idx}
              className="min-w-[300px] md:min-w-[400px] snap-center perspective-1000 flex-shrink-0"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
            >
              <motion.div
                whileHover={{ rotateY: 10, rotateX: -10, scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="glass rounded-3xl p-4 h-full relative group overflow-hidden cursor-pointer"
              >
                <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-6 relative">
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-500 z-10" />
                  <img src={cert.image} alt={cert.title} className="w-full h-full object-cover" />
                </div>

                <div className="relative z-20 px-2">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-cyan-300 text-sm font-medium">{cert.issuer}</span>
                    <span className="text-white/50 text-sm">{cert.date}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{cert.title}</h3>
                  <div className="flex justify-between items-center mt-4">
                    <span className="px-3 py-1 bg-white/10 rounded-full text-xs text-white/80">{cert.grade}</span>
                    <a href={cert.link} className="text-white/50 hover:text-cyan-300 transition-colors">
                      <ExternalLink size={20} />
                    </a>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
