import React from 'react';
import { ArrowDownRight, ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolioData';
import { HeroCanvas } from './HeroCanvas';
import { DeveloperWorkspace3D } from './DeveloperWorkspace3D';
import { MagneticButton } from './MagneticButton';

export const Hero: React.FC = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-16 sm:pt-32 sm:pb-20 overflow-hidden"
    >
      {/* Ambient Grid & Radial Lighting (pure gradients — zero expensive Gaussian blur filter) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 emerald-grid-bg opacity-65"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.14)_0%,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/6 w-[440px] h-[440px] rounded-full bg-[radial-gradient(circle,rgba(16,26,21,0.65)_0%,transparent_70%)]"
      />

      {/* Interactive Canvas 2D Particle Field */}
      <HeroCanvas />

      <div className="relative z-10 mx-auto max-w-6xl w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Immediately visible for zero LCP render delay */}
          <div className="lg:col-span-6 text-left">
            {/* Subtle Status Indicator */}
            <div className="mb-6">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#34D399] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]" />
                </span>
                <span className="font-mono text-xs text-[#94A39A]">
                  {SITE_CONFIG.statusIndicator}
                </span>
              </div>
            </div>

            {/* Name */}
            <h1 className="font-display text-4xl sm:text-6xl xl:text-[4.25rem] font-bold text-[#F0FDF4] leading-[1.04] tracking-tight">
              {SITE_CONFIG.name}
            </h1>

            {/* Professional Title */}
            <p className="mt-4 font-display text-lg sm:text-2xl font-medium text-[#34D399]">
              {SITE_CONFIG.title}
            </p>

            {/* Tagline */}
            <p className="mt-3 font-mono text-sm sm:text-base text-[#F0FDF4]/90">
              &ldquo;{SITE_CONFIG.tagline}&rdquo;
            </p>

            {/* Short Introduction */}
            <p className="mt-5 text-base sm:text-lg text-[#94A39A] leading-relaxed max-w-xl">
              {SITE_CONFIG.heroIntro}
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <MagneticButton
                variant="primary"
                onClick={() => scrollTo('projects')}
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </MagneticButton>

              <MagneticButton
                variant="emeraldGlass"
                href={SITE_CONFIG.resumeUrl}
                download={SITE_CONFIG.resumeFilename}
                ariaLabel="Download Piyush Samanta Résumé PDF"
                className="group"
              >
                <Download
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
                <span>Download Résumé</span>
              </MagneticButton>

              <MagneticButton
                variant="secondary"
                onClick={() => scrollTo('contact')}
              >
                <span>Get In Touch</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </MagneticButton>
            </div>

            {/* Social Links */}
            <div className="mt-8 flex items-center gap-3">
              <span className="font-mono text-xs uppercase tracking-wider text-[#94A39A] mr-1">
                Connect
              </span>
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Piyush Samanta on GitHub"
                className="focus-ring glass-card w-10 h-10 rounded-xl flex items-center justify-center text-[#94A39A] hover:text-[#34D399]"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Piyush Samanta on LinkedIn"
                className="focus-ring glass-card w-10 h-10 rounded-xl flex items-center justify-center text-[#94A39A] hover:text-[#34D399]"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                aria-label="Email Piyush Samanta"
                className="focus-ring glass-card w-10 h-10 rounded-xl flex items-center justify-center text-[#94A39A] hover:text-[#34D399]"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Interactive 3D Developer Workspace */}
          <div className="lg:col-span-6">
            <DeveloperWorkspace3D />
          </div>
        </div>
      </div>
    </section>
  );
};
