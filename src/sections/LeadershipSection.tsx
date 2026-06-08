import { motion } from 'framer-motion';
import { Users, CheckCircle2, Star } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { leadership } from '../data/portfolioData';

export default function LeadershipSection() {
  return (
    <section id="leadership" className="relative pt-8 pb-16 md:pt-10 md:pb-20 bg-slate-50 overflow-hidden">
      <div className="bg-blob w-96 h-96 bg-cyan-50 top-10 right-0" />
      <div className="bg-blob w-96 h-96 bg-blue-50 bottom-0 left-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Leadership"
          subtitle="Beyond academics — driving change and representing the student community."
        />

        <div className="max-w-3xl mx-auto space-y-6">
          {leadership.map((role, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-soft transition-all duration-300"
            >
              {/* Header */}
              <div className="flex flex-wrap items-start gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-cyan-50 border border-cyan-100 flex items-center justify-center flex-shrink-0">
                  <Users className="text-cyan-600" size={24} />
                </div>
                <div className="flex-1">
                  <div className="tag mb-2 inline-flex bg-cyan-50 text-cyan-700 border border-cyan-100">Student Leadership</div>
                  <h3 className="text-xl font-bold text-slate-800">{role.position}</h3>
                  <p className="text-cyan-600 font-semibold">{role.organization}</p>
                  <p className="text-slate-500 text-sm mt-0.5">{role.period}</p>
                </div>

                {/* Star badge */}
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-50 border border-purple-100">
                  <Star className="text-purple-600" size={14} />
                  <span className="text-purple-600 text-xs font-semibold">Leader</span>
                </div>
              </div>

              {/* Divider */}
              <div className="h-px bg-slate-100 mb-6" />

              {/* Contributions */}
              <div>
                <h4 className="text-xs font-semibold text-slate-800 uppercase tracking-widest mb-4">
                  Contributions & Activities
                </h4>
                <div className="grid sm:grid-cols-2 gap-3">
                  {role.contributions.map((c, ci) => (
                    <motion.div
                      key={ci}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: ci * 0.1 }}
                      className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100"
                    >
                      <CheckCircle2 className="text-cyan-600 mt-0.5 flex-shrink-0" size={14} />
                      <span className="text-slate-600 text-sm leading-snug">{c}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Impact summary */}
              <div className="mt-6 pt-5 border-t border-slate-100">
                <div className="grid grid-cols-3 gap-4 text-center">
                  {[
                    { label: 'Academic Year', value: '2024–25' },
                    { label: 'Year Level', value: '3rd Year' },
                    { label: 'Role Type', value: 'Representative' },
                  ].map((stat) => (
                    <div key={stat.label}>
                      <div className="text-sm font-bold text-cyan-600">{stat.value}</div>
                      <div className="text-[10px] text-slate-500 mt-0.5 font-bold uppercase tracking-widest">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
