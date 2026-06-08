import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Brain, Code2, Monitor, Server, Database, Wrench } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { skills } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useAnimations';

const iconMap: Record<string, React.ElementType> = {
  brain: Brain,
  code: Code2,
  monitor: Monitor,
  server: Server,
  database: Database,
  tool: Wrench,
};

const colorStyles: Record<string, { bar: string; tag: string }> = {
  blue: {
    bar: 'from-blue-500 to-blue-400',
    tag: 'text-blue-600',
  },
  purple: {
    bar: 'from-purple-500 to-purple-400',
    tag: 'text-purple-600',
  },
  cyan: {
    bar: 'from-cyan-500 to-cyan-400',
    tag: 'text-cyan-600',
  },
};

type SkillGroup = (typeof skills)[number];

function SkillBar({
  name,
  level,
  color,
  delay,
}: {
  name: string;
  level: number;
  color: string;
  delay: number;
}) {
  const { ref, visible } = useScrollReveal();
  const c = colorStyles[color] ?? colorStyles.blue;

  return (
    <div ref={ref as React.RefObject<HTMLDivElement>} className="mb-4 last:mb-0">
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm text-slate-600 font-medium">{name}</span>
        <span className={`text-xs font-bold ${c.tag}`}>{level}%</span>
      </div>
      <div className="progress-bar">
        <motion.div
          className={`h-full rounded-full bg-gradient-to-r ${c.bar}`}
          initial={{ width: 0 }}
          animate={{ width: visible ? `${level}%` : 0 }}
          transition={{ duration: 1, delay, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const categories = Array.from(new Set(skills.map((s) => s.category)));

  const displayed: SkillGroup[] = useMemo(() => {
    return activeCategory
      ? skills.filter((s) => s.category === activeCategory)
      : [...skills];
  }, [activeCategory]);

  return (
    <section id="skills" className="relative pt-8 pb-16 md:pt-10 md:pb-20 overflow-hidden">
      <div className="bg-blob w-72 h-72 bg-blue-50 top-40 left-0" />
      <div className="bg-blob w-72 h-72 bg-cyan-50 bottom-20 right-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Skills & Expertise"
          subtitle="A comprehensive overview of the technologies and tools I use to build intelligent systems and modern applications."
        />

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          <button
            onClick={() => setActiveCategory(null)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              activeCategory === null
                ? 'bg-blue-600 text-white shadow-blue'
                : 'bg-white border border-slate-200 text-slate-600 hover:border-blue-300 hover:text-blue-600'
            }`}
          >
            All
          </button>
          {categories.map((cat: string) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-blue-600 text-white shadow-blue'
                  : 'bg-white border border-slate-200 text-slate-600 hover:border-blue-300 hover:text-blue-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skill cards */}
        <motion.div
          layout
          className="grid md:grid-cols-2 xl:grid-cols-3 gap-6"
        >
          {displayed.map((group: SkillGroup, gi: number) => {
            const Icon = iconMap[group.icon] ?? Code2;
            return (
              <motion.div
                key={group.category}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: gi * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300"
              >
                {/* Category header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-blue-600">
                    <Icon size={18} />
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm">{group.category}</h3>
                </div>

                {/* Skill bars */}
                {group.items.map((item: { name: string; level: number }, ii: number) => (
                  <SkillBar
                    key={item.name}
                    name={item.name}
                    level={item.level}
                    color={group.color}
                    delay={ii * 0.1}
                  />
                ))}
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
