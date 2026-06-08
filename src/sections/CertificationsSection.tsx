import { motion } from 'framer-motion';
import { Award, Calendar, Building2 } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { certifications } from '../data/portfolioData';

const colorMap: Record<string, { border: string; icon: string; bg: string; dot: string }> = {
  blue: {
    border: 'border-blue-500/20 hover:border-blue-400/40',
    icon: 'text-blue-400',
    bg: 'bg-blue-500/10',
    dot: 'bg-blue-400',
  },
  purple: {
    border: 'border-purple-500/20 hover:border-purple-400/40',
    icon: 'text-purple-400',
    bg: 'bg-purple-500/10',
    dot: 'bg-purple-400',
  },
  cyan: {
    border: 'border-cyan-500/20 hover:border-cyan-400/40',
    icon: 'text-cyan-400',
    bg: 'bg-cyan-500/10',
    dot: 'bg-cyan-400',
  },
};

export default function CertificationsSection() {
  return (
    <section id="certifications" className="relative pt-8 pb-16 md:pt-10 md:pb-20 bg-slate-50 overflow-hidden">
      <div className="bg-blob w-80 h-80 bg-blue-50 top-40 right-0" />
      <div className="bg-blob w-80 h-80 bg-cyan-50 bottom-20 left-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Certifications & Seminars"
          subtitle="Continuous learning through recognized courses, certifications, and professional development activities."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {certifications.map((cert, i) => {
            return (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="group bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-soft hover:border-blue-200 transition-all duration-300 hover:-translate-y-1 flex flex-col h-full"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <Award size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 text-sm leading-snug group-hover:text-blue-600 transition-colors">
                      {cert.name}
                    </h3>
                    <div className="text-xs text-slate-500 mt-1">{cert.organization}</div>
                  </div>
                </div>

                <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">{cert.date}</div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
