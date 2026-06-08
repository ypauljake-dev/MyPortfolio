import { motion } from 'framer-motion';
import { cn } from '../utils/utils';

interface SectionHeaderProps {
  title: string;
  subtitle: string;
  className?: string;
}

export default function SectionHeader({ title, subtitle, className }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={cn('text-center mb-12 md:mb-14', className)}
    >
      <h2 className="section-title">{title}</h2>
      <div className="gradient-divider" />
      <p className="section-subtitle max-w-2xl mx-auto">{subtitle}</p>
    </motion.div>
  );
}
