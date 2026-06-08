import { motion } from 'framer-motion';
import {
  FaGithub,
  FaLinkedin,
  FaFacebook,
  FaDownload,
  FaEnvelope,
} from 'react-icons/fa';
import { ChevronDown } from 'lucide-react';
import { personal } from '../data/portfolioData';
import { useTypingEffect } from '../hooks/useAnimations';
import { scrollToSection } from '../utils/utils';

const typingWords = [
  'AI Researcher',
  'Full-Stack Developer',
  'Computer Vision Engineer',
  'Data Scientist',
  'ML Engineer',
];

const socialLinks = [
  { icon: FaGithub, href: personal.github, label: 'GitHub' },
  { icon: FaLinkedin, href: personal.linkedin, label: 'LinkedIn' },
  { icon: FaFacebook, href: personal.facebook, label: 'Facebook' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
} as const;

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
} as const;

export default function HeroSection() {
  const typed = useTypingEffect(typingWords, 80, 2200);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background orbs */}
      <div className="bg-blob w-[600px] h-[600px] bg-blue-50 -top-40 -left-40" />
      <div className="bg-blob w-[500px] h-[500px] bg-purple-50 -bottom-20 -right-20" />
      <div className="bg-blob w-[300px] h-[300px] bg-cyan-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,.1) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(0,0,0,.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid lg:grid-cols-2 gap-12 items-center"
        >
          {/* Left column — text */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            {/* Badge */}
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 mb-6">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
              </span>
              <span className="text-sm text-slate-500 font-medium">
                Open to opportunities · Class of 2026
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-800 mb-4 leading-tight"
            >
              Hi, I'm{' '}
              <span className="gradient-text block sm:inline">
                Paul Jake Yuson
              </span>
            </motion.h1>

            {/* Typing animation */}
            <motion.div
              variants={itemVariants}
              className="text-xl sm:text-2xl font-semibold text-slate-600 mb-6 h-10 flex items-center justify-center lg:justify-start"
            >
              <span className="text-blue-600 mr-2">{'>'}</span>
              <span className="typing-cursor">{typed}</span>
            </motion.div>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-slate-500 text-base sm:text-lg leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0"
            >
              {personal.description}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-3 justify-center lg:justify-start mb-8"
            >
              <a href={personal.resumeUrl} className="btn-primary">
                <FaDownload size={14} />
                Download Resume
              </a>
              <button
                onClick={() => scrollToSection('projects')}
                className="btn-outline"
              >
                View Projects
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm
                           border border-slate-200 text-slate-600 hover:text-blue-600 hover:border-blue-200 hover:bg-blue-50/50
                           transition-all duration-300 hover:-translate-y-0.5"
              >
                <FaEnvelope size={14} />
                Contact Me
              </button>
            </motion.div>

            {/* Socials */}
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-4 justify-center lg:justify-start"
            >
              <span className="text-xs text-slate-400 uppercase tracking-widest">Follow</span>
              <div className="h-px flex-1 max-w-[40px] bg-slate-200" />
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 glass rounded-xl flex items-center justify-center
                             text-slate-500 hover:text-blue-600 hover:border-blue-200 hover:bg-blue-50
                             transition-all duration-200 hover:-translate-y-1"
                >
                  <Icon size={16} />
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right column — avatar */}
          <motion.div
            variants={itemVariants}
            className="order-1 lg:order-2 flex justify-center"
          >
            <div className="relative">
              {/* Rotating ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-4 rounded-full border border-dashed border-blue-200"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-8 rounded-full border border-dashed border-purple-200"
              />

              {/* Avatar container */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="relative w-64 h-64 sm:w-80 sm:h-80"
              >
                <div
                  className="w-full h-full rounded-3xl glass gradient-border overflow-hidden
                              shadow-glow-blue flex items-center justify-center"
                >
                  {/* Profile Image */}
                  <img 
                    src="/Profile.png" 
                    alt="Paul Jake Yuson" 
                    className="w-full h-full object-cover rounded-3xl"
                    onError={(e) => {
                      // Fallback to placeholder if image isn't found
                      e.currentTarget.style.display = 'none';
                      const sibling = e.currentTarget.nextElementSibling as HTMLElement;
                      if (sibling) sibling.style.display = 'flex';
                    }}
                  />
                  {/* Fallback Placeholder (shows if profile.jpg is missing) */}
                  <div className="w-full h-full bg-gradient-to-br from-blue-50 via-purple-50 to-cyan-50 flex-col items-center justify-center hidden">
                    <div className="w-28 h-28 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mb-4 shadow-blue">
                      <span className="text-5xl font-black text-white font-mono">PJ</span>
                    </div>
                    <span className="text-slate-400 text-xs tracking-widest uppercase">Profile Photo</span>
                  </div>
                </div>

                {/* Floating badge — ISU */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8, type: 'spring', stiffness: 100, damping: 15 }}
                  className="absolute -right-6 top-6 bg-white/90 backdrop-blur-sm rounded-xl p-3 shadow-soft border border-slate-100"
                >
                  <div className="text-xs text-blue-600 font-bold">ISU</div>
                  <div className="text-[10px] text-slate-500 font-medium">Main Campus</div>
                </motion.div>

                {/* Floating badge — BSCS */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.0, type: 'spring', stiffness: 100, damping: 15 }}
                  className="absolute -left-6 bottom-10 bg-white/90 backdrop-blur-sm rounded-xl p-3 shadow-soft border border-slate-100"
                >
                  <div className="text-xs text-purple-600 font-bold">BSCS</div>
                  <div className="text-[10px] text-slate-500 font-medium">Class of 2026</div>
                </motion.div>

                {/* Floating badge — AI */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2, type: 'spring', stiffness: 100, damping: 15 }}
                  className="absolute -bottom-6 right-10 bg-white/90 backdrop-blur-sm rounded-xl px-3 py-2 shadow-soft border border-slate-100"
                >
                  <div className="text-xs text-cyan-600 font-bold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 inline-block animate-pulse-soft" />
                    AI Researcher
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs text-slate-400 uppercase tracking-widest font-semibold">Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ChevronDown size={18} className="text-blue-500" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
