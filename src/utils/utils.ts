import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getColorClasses(color: string) {
  const map: Record<string, { text: string; bg: string; border: string; glow: string }> = {
    blue: {
      text: 'text-blue-700',
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      glow: 'shadow-blue',
    },
    purple: {
      text: 'text-purple-700',
      bg: 'bg-purple-50',
      border: 'border-purple-200',
      glow: 'shadow-purple',
    },
    cyan: {
      text: 'text-cyan-700',
      bg: 'bg-cyan-50',
      border: 'border-cyan-200',
      glow: 'shadow-soft',
    },
  };
  return map[color] ?? map.blue;
}

export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) {
    const offset = 80;
    const top = el.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}
