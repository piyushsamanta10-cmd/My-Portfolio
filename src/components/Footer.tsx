import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/10 bg-[#070B09]/90 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Logo & Copyright */}
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 text-center sm:text-left">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
              className="focus-ring rounded-lg px-2 py-1 font-display text-xl font-bold text-[#F0FDF4]"
            >
              PS<span className="text-[#10B981]">.</span>
            </a>
            <span className="hidden sm:inline-block h-4 w-px bg-white/10" />
            <p className="text-xs sm:text-sm text-[#94A39A]">
              &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. Crafted under{' '}
              <span className="text-[#34D399] font-mono text-xs">
                {SITE_CONFIG.projectIdentity}
              </span>
              .
            </p>
          </div>

          {/* Socials & Back-to-top */}
          <div className="flex items-center gap-2.5">
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="focus-ring glass-card w-10 h-10 rounded-xl flex items-center justify-center text-[#94A39A] hover:text-[#34D399]"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={SITE_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="focus-ring glass-card w-10 h-10 rounded-xl flex items-center justify-center text-[#94A39A] hover:text-[#34D399]"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              aria-label="Email"
              className="focus-ring glass-card w-10 h-10 rounded-xl flex items-center justify-center text-[#94A39A] hover:text-[#34D399]"
            >
              <Mail className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="focus-ring ml-1 inline-flex items-center gap-2 px-3.5 h-10 rounded-xl glass-card text-xs font-mono text-[#F0FDF4] hover:text-[#34D399]"
            >
              <span>Top</span>
              <ArrowUp className="w-3.5 h-3.5 text-[#34D399]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
