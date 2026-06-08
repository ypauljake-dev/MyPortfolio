import { motion } from 'framer-motion';
import { Briefcase, MapPin, Calendar } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { experience } from '../data/portfolioData';

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative pt-8 pb-16 md:pt-10 md:pb-20 overflow-hidden">
      <div className="bg-blob w-96 h-96 bg-blue-50 top-10 left-0" />
      <div className="bg-blob w-96 h-96 bg-purple-50 bottom-0 right-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Experience"
          subtitle="Professional work experience and on-the-job training that shaped my technical skills."
        />

        <div className="max-w-3xl mx-auto">
          {experience.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative pl-10"
            >
              {/* Timeline line */}
              <div className="timeline-line" />

              {/* Timeline dot */}
              <div className="absolute left-0 top-6 w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-glow-blue z-10">
                <Briefcase size={14} className="text-white" />
              </div>

              <div className="bg-white rounded-2xl p-7 border border-slate-100 hover:border-blue-200 hover:shadow-soft transition-all duration-300 mb-6 shadow-sm">
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
                  <div>
                    <span className="tag mb-2 inline-flex">{exp.type}</span>
                    <h3 className="text-lg font-bold text-slate-800">{exp.role}</h3>
                    <p className="text-blue-600 font-semibold mt-0.5">{exp.company}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1.5 text-right">
                    <div className="flex items-center gap-1.5 text-slate-500 text-sm font-medium">
                      <Calendar size={13} />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-400 text-xs font-medium">
                      <MapPin size={12} />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                {/* Divider */}
                <div className="h-px bg-gradient-to-r from-blue-500/30 via-purple-500/20 to-transparent mb-5" />

                {/* Responsibilities */}
                <div>
                  <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">
                    Key Responsibilities
                  </h4>
                  <ul className="space-y-3">
                    {exp.responsibilities.map((resp, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-slate-600 leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0 mt-1.5" />
                        {resp}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
