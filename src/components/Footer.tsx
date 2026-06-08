import { FaGithub, FaLinkedin, FaFacebook } from 'react-icons/fa';
import { personal, navLinks } from '../data/portfolioData';
import { scrollToSection } from '../utils/utils';
import { Heart } from 'lucide-react';

const socials = [
  { icon: FaGithub, href: personal.github, label: 'GitHub' },
  { icon: FaLinkedin, href: personal.linkedin, label: 'LinkedIn' },
  { icon: FaFacebook, href: personal.facebook, label: 'Facebook' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-slate-200 py-12 overflow-hidden bg-white">
      {/* Subtle gradient top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-9 h-9 rounded-lg glass gradient-border flex items-center justify-center">
                <span className="text-sm font-bold gradient-text font-mono">PJ</span>
              </div>
              <span className="font-bold text-slate-800 text-sm">Paul Jake Yuson</span>
            </div>
            <p className="text-slate-500 text-xs leading-relaxed">
              CS Student · AI Researcher · Full-Stack Developer
              <br />
              Isabela State University, Philippines
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">
              Quick Links
            </h4>
            <ul className="space-y-1.5">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollToSection(link.href.replace('#', ''))}
                    className="text-slate-500 hover:text-blue-400 transition-colors text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">
              Contact
            </h4>
            <div className="space-y-1.5 text-sm text-slate-600">
              <p>{personal.email}</p>
              <p>{personal.phone}</p>
              <p>{personal.location}</p>
            </div>
            <div className="flex gap-3 mt-4">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-8 h-8 glass rounded-lg flex items-center justify-center
                             text-slate-500 hover:text-blue-600 hover:border-blue-200
                             hover:bg-blue-50 transition-all duration-200"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-slate-500 text-xs flex items-center gap-1">
            © {year} Paul Jake Yuson. Built with
            <Heart size={11} className="text-red-500 fill-red-500 mx-0.5" />
            using React + Vite + Tailwind CSS.
          </p>
          <p className="text-slate-400 text-xs">
            Designed &amp; Developed by Paul Jake Yuson
          </p>
        </div>
      </div>
    </footer>
  );
}
