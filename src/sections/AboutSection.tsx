import { motion } from 'framer-motion';
import { GraduationCap, Award, Users, Code2, Star } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { useScrollReveal, useCounter } from '../hooks/useAnimations';

const infoCards = [
  {
    icon: GraduationCap,
    title: 'Degree',
    value: 'BS Computer Science',
    sub: 'Data Mining Track',
    color: 'blue',
  },
  {
    icon: Award,
    title: 'Standing',
    value: 'College Scholar',
    sub: 'Top Academic Standing',
    color: 'purple',
  },
  {
    icon: Users,
    title: 'Leadership',
    value: 'CS Student Council',
    sub: '3rd Year Representative',
    color: 'cyan',
  },
  {
    icon: Star,
    title: 'Graduation',
    value: 'Expected 2026',
    sub: 'Isabela State University',
    color: 'blue',
  },
];

const colorMap: Record<string, { icon: string; bg: string; border: string }> = {
  blue: {
    icon: 'text-blue-400',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/20 hover:border-blue-400/40',
  },
  purple: {
    icon: 'text-purple-400',
    bg: 'bg-purple-500/10',
    border: 'border-purple-500/20 hover:border-purple-400/40',
  },
  cyan: {
    icon: 'text-cyan-400',
    bg: 'bg-cyan-500/10',
    border: 'border-cyan-500/20 hover:border-cyan-400/40',
  },
};

function StatCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const { ref, visible } = useScrollReveal();
  const count = useCounter(target, 1500, visible);
  return (
    <span ref={ref as React.RefObject<HTMLSpanElement>}>
      {count}
      {suffix}
    </span>
  );
}

export default function AboutSection() {
  return (
    <section id="about" className="relative pt-8 pb-16 md:pt-10 md:pb-20 overflow-hidden bg-slate-50">
      {/* Background */}
      <div className="bg-blob w-96 h-96 bg-blue-50 top-20 right-0" />
      <div className="bg-blob w-96 h-96 bg-purple-50 bottom-0 left-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="About Me"
          subtitle="Get to know who I am, my academic journey, and what drives my passion for technology."
        />

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left — bio */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="bg-white rounded-2xl p-8 border border-blue-100 shadow-sm hover:shadow-soft transition-all duration-300">
              <h3 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-2">
                <span className="text-blue-600">{'<'}</span>
                About Me
                <span className="text-blue-600">{'>'}</span>
              </h3>
              <p className="text-slate-600 text-base leading-relaxed mb-6">
                I am a highly motivated Computer Science student at Isabela State University with a strong passion for Artificial Intelligence, Computer Vision, and Full-Stack Web Development. I thrive at the intersection of data and design, building scalable web applications and intelligent systems that solve real-world problems.
              </p>
              <p className="text-slate-600 text-base leading-relaxed">
                As a graduating student (Class of 2026), I've actively engaged in impactful research, most notably developing Calamansi AI, an automated disease detection system using YOLOv8. My goal is to leverage technology to create innovative, efficient, and accessible solutions.
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-8">
                {['AI & ML', 'Computer Vision', 'YOLO', 'React', 'Python', 'Data Mining', 'Full-Stack'].map((t) => (
                  <span key={t} className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-medium">{t}</span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right — info cards + stats */}
          <div className="space-y-4">
            {/* Info cards */}
            <div className="grid grid-cols-2 gap-4">
              {infoCards.map((card, i) => {
                const c = colorMap[card.color];
                const Icon = card.icon;
                return (
                  <motion.div
                    key={card.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                    className={`bg-white rounded-2xl p-5 border ${c.border} shadow-sm transition-all duration-300 hover:-translate-y-1`}
                  >
                    <div className={`w-10 h-10 rounded-xl ${c.bg} flex items-center justify-center mb-3`}>
                      <Icon className={c.icon} size={18} />
                    </div>
                    <div className="text-xs text-slate-500 mb-1">{card.title}</div>
                    <div className="font-bold text-slate-800 text-sm leading-tight">{card.value}</div>
                    <div className="text-xs text-slate-400 mt-0.5">{card.sub}</div>
                  </motion.div>
                );
              })}
            </div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm"
            >
              <h4 className="text-sm font-semibold text-slate-400 mb-4 uppercase tracking-widest">
                At a Glance
              </h4>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: 'Projects', target: 10, suffix: '+' },
                  { label: 'Technologies', target: 20, suffix: '+' },
                  { label: 'Certs', target: 8, suffix: '' },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="text-2xl font-black text-slate-800 mb-1">
                      <StatCounter target={stat.target} suffix={stat.suffix} />
                    </div>
                    <div className="text-xs text-slate-500">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* ISU card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/20 flex items-center justify-center">
                  <GraduationCap className="text-blue-400" size={22} />
                </div>
                <div>
                  <div className="font-bold text-slate-800 text-sm">Isabela State University</div>
                  <div className="text-slate-500 text-xs">Main Campus · Echague, Isabela</div>
                  <div className="text-blue-600 font-medium text-xs mt-0.5">Expected Graduation: 2026</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
