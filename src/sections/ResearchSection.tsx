import { motion } from 'framer-motion';
import { Microscope, Brain, FlaskConical, TrendingUp, Target, Lightbulb, Clock, CheckCircle2 } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { research } from '../data/portfolioData';

const metricColors: Record<string, string> = {
  blue: 'text-blue-600 bg-blue-50 border-blue-200',
  purple: 'text-purple-600 bg-purple-50 border-purple-200',
  cyan: 'text-cyan-600 bg-cyan-50 border-cyan-200',
};

export default function ResearchSection() {
  return (
    <section id="research" className="relative pt-8 pb-16 md:pt-10 md:pb-20 bg-slate-50 overflow-hidden">
      <div className="bg-blob w-[500px] h-[500px] bg-green-50 top-0 left-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Featured Research"
          subtitle="Advancing computer vision through deep learning for real-world agricultural applications."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white rounded-3xl p-8 lg:p-10 border border-slate-200 shadow-sm"
        >
          {/* Header */}
          <div className="flex items-start gap-4 mb-8">
            <div className="w-14 h-14 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center flex-shrink-0">
              <FlaskConical className="text-slate-600" size={26} />
            </div>
            <div>
              <div className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">Undergraduate Research</div>
              <h3 className="text-xl lg:text-2xl font-bold text-slate-900 leading-snug">
                {research.title}
              </h3>
            </div>
          </div>

          {/* Abstract */}
          <div className="bg-white rounded-3xl p-1 overflow-hidden border border-green-200 shadow-soft-lg">
            <div className="relative p-6 sm:p-10 bg-white rounded-[22px] overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-green-50 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/3" />
              <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">
                Abstract
              </h4>
              <p className="text-slate-600 leading-relaxed text-sm">{research.abstract}</p>
            </div>
          </div>

          {/* Grid: metrics + tech + contributions */}
          <div className="grid lg:grid-cols-3 gap-6 mb-8 mt-8">
            {/* Performance metrics */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="text-slate-400" size={16} />
                <h4 className="text-sm font-semibold text-slate-800">Performance Metrics</h4>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {research.metrics.map((m) => (
                  <div
                    key={m.label}
                    className={`rounded-xl p-3 border text-center ${metricColors[m.color]}`}
                  >
                    <div className="text-xl font-black mb-0.5">{m.value}</div>
                    <div className="text-[10px] font-medium opacity-80">{m.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Technologies */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <FlaskConical className="text-slate-400" size={16} />
                <h4 className="text-sm font-semibold text-slate-800">Technologies Used</h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {research.technologies.map((t) => (
                  <span key={t} className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-medium">{t}</span>
                ))}
              </div>
            </div>

            {/* Key contributions */}
            <div>
              <h4 className="text-sm font-semibold text-slate-800 uppercase tracking-widest mb-4 flex items-center gap-2">
                <Target size={16} className="text-green-600" />
                Key Contributions
              </h4>
              <ul className="space-y-3">
                {research.contributions.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 size={16} className="text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-600 text-sm leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Timeline */}
          <div>
            <div className="flex items-center gap-2 mb-5">
              <Clock className="text-slate-400" size={16} />
              <h4 className="text-sm font-semibold text-slate-800">Research Timeline</h4>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {research.timeline.map((phase, i) => (
                <motion.div
                  key={phase.phase}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="relative p-4 rounded-xl bg-white border border-slate-100 hover:border-green-200 transition-colors shadow-sm"
                >
                  <div className="text-[10px] text-green-600 font-bold mb-1 uppercase tracking-wider">{phase.date}</div>
                  <div className="text-xs font-bold text-slate-900 mb-1">{phase.phase}</div>
                  <div className="text-[10px] text-slate-500 leading-relaxed">
                    {phase.description}
                  </div>
                  <div className="absolute -top-2 -left-2 w-5 h-5 rounded-full bg-slate-900 flex items-center justify-center">
                    <span className="text-[9px] font-bold text-white">{i + 1}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
