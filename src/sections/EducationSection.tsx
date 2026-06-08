import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Calendar, BookOpen, Trophy, CheckCircle2 } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { education } from '../data/portfolioData';

export default function EducationSection() {
  return (
    <section id="education" className="relative pt-8 pb-16 md:pt-10 md:pb-20 overflow-hidden">
      <div className="bg-blob w-80 h-80 bg-purple-50 top-0 left-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Education"
          subtitle="My academic foundation and the learning journey that built my technical expertise."
        />

        <div className="max-w-3xl mx-auto">
          {education.map((edu, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="mb-8"
            >
              <div className="bg-white rounded-2xl p-7 border border-slate-100 hover:border-purple-200 transition-all duration-300 shadow-sm hover:shadow-soft">
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
                  <div className="flex items-start gap-4">
                    <div className="hidden sm:flex w-12 h-12 rounded-xl bg-purple-50 border border-purple-200 items-center justify-center text-purple-600 flex-shrink-0">
                      <GraduationCap size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-800">{edu.degree}</h3>
                      <p className="text-purple-600 font-semibold mt-1">{edu.institution}</p>
                      <div className="text-purple-600 text-sm mt-0.5">{edu.track}</div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1.5 text-right">
                    <div className="flex items-center gap-1.5 text-slate-500 text-sm font-medium">
                      <Calendar size={13} />
                      <span>{edu.period}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-400 text-xs font-medium">
                      <MapPin size={12} />
                      <span>{edu.location}</span>
                    </div>
                  </div>
                </div>

                {/* Achievements */}
                {edu.achievements.length > 0 && (
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-slate-800 uppercase tracking-widest mb-3 flex items-center gap-2">
                      <Trophy size={14} className="text-amber-500" />
                      Key Achievements
                    </h4>
                    <ul className="space-y-2 text-sm text-slate-600">
                      {edu.achievements.map((achieve, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 size={14} className="text-amber-500 mt-0.5 flex-shrink-0" />
                          <span dangerouslySetInnerHTML={{ __html: achieve.replace('GWA: 1.25', '<strong class="text-amber-600">GWA: 1.25</strong>') }} />
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Courses */}
                {edu.relevantCourses && (
                  <div className="pt-5 border-t border-slate-100">
                    <h4 className="text-sm font-semibold text-slate-800 uppercase tracking-widest mb-3 flex items-center gap-2">
                      <BookOpen size={14} className="text-purple-600" />
                      Relevant Coursework
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {edu.relevantCourses.map((course) => (
                        <span key={course} className="px-3 py-1 bg-slate-50 border border-slate-200 text-slate-600 rounded-md text-xs font-medium">{course}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
