import { motion } from 'framer-motion';

import Navbar from './components/Navbar';
import BackToTop from './components/BackToTop';
import Footer from './components/Footer';

import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import SkillsSection from './sections/SkillsSection';
import ResearchSection from './sections/ResearchSection';
import ExperienceSection from './sections/ExperienceSection';
import ProjectsSection from './sections/ProjectsSection';
import EducationSection from './sections/EducationSection';
import CertificationsSection from './sections/CertificationsSection';
import LeadershipSection from './sections/LeadershipSection';
import ContactSection from './sections/ContactSection';

const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.6 } },
};

export default function App() {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      className="min-h-screen bg-background"
    >
      {/* Sticky navbar */}
      <Navbar />

      {/* Page sections */}
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ResearchSection />
        <ExperienceSection />
        <ProjectsSection />
        <EducationSection />
        <CertificationsSection />
        <LeadershipSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Back to top button */}
      <BackToTop />
    </motion.div>
  );
}
