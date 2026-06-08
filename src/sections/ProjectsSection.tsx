import { motion } from 'framer-motion';
import { ExternalLink, Star, Zap } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import SectionHeader from '../components/SectionHeader';
import { projects } from '../data/portfolioData';

const colorStyles: Record<string, { border: string; tag: string; badge: string; glow: string }> = {
  blue: {
    border: 'border-blue-200 hover:border-blue-300',
    tag: 'tag',
    badge: 'bg-blue-50 text-blue-700 border-blue-200',
    glow: 'hover:shadow-soft-lg hover:shadow-blue/20',
  },
  purple: {
    border: 'border-purple-200 hover:border-purple-300',
    tag: 'tag-purple',
    badge: 'bg-purple-50 text-purple-700 border-purple-200',
    glow: 'hover:shadow-soft-lg hover:shadow-purple/20',
  },
};

export default function ProjectsSection() {
  return (
    <section id="projects" className="relative pt-8 pb-16 md:pt-10 md:pb-20 bg-slate-50 overflow-hidden">
      <div className="bg-blob w-[500px] h-[500px] bg-blue-50 top-20 left-0" />
      <div className="bg-blob w-[500px] h-[500px] bg-cyan-50 bottom-0 right-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Projects"
          subtitle="Intelligent systems and full-stack applications I've designed and built from the ground up."
        />

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, i) => {
            const c = colorStyles[project.color];
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className={`bg-white rounded-2xl overflow-hidden border shadow-sm transition-all duration-300 hover:-translate-y-2 ${c.border} ${c.glow}`}
              >
                {/* Screenshot placeholder */}
                <div className="relative h-48 bg-gradient-to-br from-slate-100 to-slate-50 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-200 via-transparent to-transparent opacity-60 z-10" />
                  
                  {/* Floating badges */}
                  <div className="absolute top-4 left-4 z-20 flex flex-col gap-2">
                    {project.featured && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-700 text-xs font-bold shadow-soft">
                        <Star size={12} className="fill-amber-500 text-amber-500" />
                        Featured
                      </span>
                    )}
                  </div>

                  {/* Decorative grid */}
                  <div
                    className="absolute inset-0 opacity-10"
                    style={{
                      backgroundImage: `linear-gradient(rgba(0,0,0,.1) 1px, transparent 1px),
                                        linear-gradient(90deg, rgba(0,0,0,.1) 1px, transparent 1px)`,
                      backgroundSize: '30px 30px',
                    }}
                  />

                  {/* Center icon */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div
                      className={`w-20 h-20 rounded-2xl border flex items-center justify-center mb-3 ${c.badge}`}
                    >
                      {project.category === 'AI / Computer Vision' ? (
                        <Zap size={32} />
                      ) : (
                        <Star size={32} />
                      )}
                    </div>
                    <span className="text-slate-500 font-semibold text-xs tracking-widest uppercase">
                      {project.category}
                    </span>
                  </div>

                  {/* Gradient overlay */}
                  <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-slate-100 to-transparent" />
                </div>

                {/* Card body */}
                <div className="p-6">
                  {/* Category tag */}
                  <span className={`text-[10px] font-semibold px-2.5 py-1 rounded-full border inline-flex mb-3 ${c.badge}`}>
                    {project.category}
                  </span>

                  <h3 className="text-lg font-bold text-slate-900 mb-2 leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Highlights */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.highlights.map((h) => (
                      <span key={h} className="text-[10px] text-slate-600 bg-slate-100 px-2 py-0.5 rounded-full border border-slate-200">
                        ✦ {h}
                      </span>
                    ))}
                  </div>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.technologies.map((tech) => (
                      <span key={tech} className={c.tag}>{tech}</span>
                    ))}
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline flex-1 justify-center text-xs py-2"
                    >
                      <FaGithub size={14} />
                      GitHub
                    </a>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary flex-1 justify-center text-xs py-2"
                    >
                      <ExternalLink size={14} />
                      Live Demo
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* More projects CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12"
        >
          <a
            href="https://github.com/pauljakeyuson"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline inline-flex"
          >
            <FaGithub size={16} />
            View All Projects on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
}
