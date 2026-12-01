import React, { useEffect, useRef } from 'react';
import { m, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Code2,
  ExternalLink,
  FolderGit2,
  Github,
  Play,
} from 'lucide-react';
import { PROJECTS_DATA, ProjectItem } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

interface ProjectPreviewProps {
  project: ProjectItem;
}

const ProjectPreview: React.FC<ProjectPreviewProps> = ({ project }) => {
  const categories = project.placeholderCategories ?? ['Music', 'Cars', 'News', 'Coding'];

  return (
    <div
      className={`relative aspect-[16/9] w-full overflow-hidden rounded-2xl border bg-[#070B09]/80 transition-colors duration-300 ${
        project.screenshotUrl
          ? 'border-white/10 group-hover:border-[#10B981]/40'
          : 'border-dashed border-[#10B981]/25 group-hover:border-[#34D399]/50'
      }`}
    >
      {project.screenshotUrl ? (
        <>
          <picture className="block w-full h-full">
            {project.screenshotWebpUrl && (
              <source type="image/webp" srcSet={project.screenshotWebpUrl} />
            )}
            <img
              src={project.screenshotUrl}
              alt={project.screenshotAlt || `${project.title} screenshot`}
              width={project.screenshotWidth}
              height={project.screenshotHeight}
              loading="lazy"
              decoding="async"
              className={`w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
                project.screenshotFit === 'contain'
                  ? 'object-contain p-2'
                  : 'object-cover object-top'
              }`}
            />
          </picture>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070B09]/55 via-transparent to-transparent"
          />
        </>
      ) : (
        <div
          aria-label={project.screenshotAlt || `${project.title} technology preview placeholder`}
          className="relative w-full h-full flex flex-col justify-between p-4 sm:p-5 emerald-grid-bg"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.12)_0%,transparent_72%)] opacity-75 group-hover:opacity-100 transition-opacity duration-300"
          />

          {/* Browser window chrome */}
          <div className="relative z-10 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#34D399]/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#10B981]/10 border border-[#10B981]/25 text-[#34D399]">
              <Code2 className="w-3 h-3" aria-hidden="true" />
              <span>HTML Preview Placeholder</span>
            </span>
          </div>

          {/* Technology-themed static category grid */}
          <div className="relative z-10 my-auto py-2">
            <div className="flex items-center justify-between mb-2.5 px-0.5">
              <span className="font-mono text-[11px] text-[#F0FDF4]/85">
                &lt;section id=&quot;categories&quot;&gt;
              </span>
              <span className="font-mono text-[10px] text-[#94A39A]">
                Static Embeds
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {categories.map((category) => (
                <div
                  key={category}
                  className="rounded-xl bg-[#0B1410]/85 border border-white/10 group-hover:border-[#10B981]/30 px-2.5 py-2.5 flex flex-col items-center justify-center gap-1.5 transition-colors duration-300"
                >
                  <div className="w-7 h-7 rounded-lg bg-[#10B981]/15 border border-[#10B981]/30 flex items-center justify-center text-[#34D399] group-hover:scale-105 transition-transform duration-300">
                    <Play className="w-3 h-3 fill-current" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-[11px] text-[#F0FDF4]/90">
                    {category}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between font-mono text-[10px] text-[#94A39A]/80">
            <span>Static HTML Homepage</span>
            <span className="text-[#34D399]/80">Screenshot Pending</span>
          </div>
        </div>
      )}
    </div>
  );
};

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const cardRef = useRef<HTMLElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const rafRef = useRef<number>(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMouseEnter = () => {
    if (prefersReducedMotion || !cardRef.current) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    rectRef.current = cardRef.current.getBoundingClientRect();
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const card = cardRef.current;
    const rect = rectRef.current;
    if (prefersReducedMotion || !card || !rect) return;

    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateX = ((0.5 - y) * 5).toFixed(2);
    const rotateY = ((x - 0.5) * 5).toFixed(2);
    const glareX = (x * 100).toFixed(1);
    const glareY = (y * 100).toFixed(1);

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      card.style.transition = 'transform 80ms linear';
      card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      if (spotlightRef.current) {
        spotlightRef.current.style.background = `radial-gradient(400px circle at ${glareX}% ${glareY}%, rgba(16, 185, 129, 0.14), transparent 65%)`;
      }
    });
  };

  const handleMouseLeave = () => {
    rectRef.current = null;
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    if (cardRef.current) {
      cardRef.current.style.transition = 'transform 400ms cubic-bezier(0.22, 1, 0.36, 1)';
      cardRef.current.style.transform = 'rotateX(0deg) rotateY(0deg)';
    }
  };

  return (
    <m.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: '1000px' }}
      className="h-full"
    >
      <article
        ref={cardRef}
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="glass-card h-full rounded-3xl p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden group hover:-translate-y-1"
      >
        {/* Subtle cursor-following emerald spotlight */}
        <div
          ref={spotlightRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background:
              'radial-gradient(400px circle at 50% 50%, rgba(16, 185, 129, 0.14), transparent 65%)',
          }}
        />

        {/* Top Emerald Accent Hairline */}
        <div
          aria-hidden="true"
          className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-[#10B981]/55 to-transparent"
        />

        <div className="relative z-10 flex-1 flex flex-col">
          {/* Card Header */}
          <div className="flex items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#10B981]/15 border border-[#10B981]/25 flex items-center justify-center text-[#34D399] transition-transform duration-300 group-hover:scale-105">
                <FolderGit2 className="w-5 h-5" aria-hidden="true" />
              </div>
              <span className="font-mono text-xs text-[#94A39A]">
                PROJECT // {project.index}
              </span>
            </div>

            <span className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/10 text-[#34D399]">
              {project.statusLabel}
            </span>
          </div>

          {/* Screenshot / Preview Area */}
          <div className="mb-5">
            <ProjectPreview project={project} />
          </div>

          {/* Title */}
          <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F0FDF4] group-hover:text-[#34D399] transition-colors">
            {project.title}
          </h3>

          {/* Concise Description */}
          <p className="mt-2.5 text-sm text-[#94A39A] leading-relaxed">
            {project.description}
          </p>

          {/* Verified Highlights */}
          <ul className="mt-4 space-y-1.5">
            {project.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-xs sm:text-[13px] text-[#F0FDF4]/80"
              >
                <span
                  aria-hidden="true"
                  className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#34D399] shrink-0"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* Technology Stack */}
          <div className="mt-5 pt-1">
            <div className="font-mono text-[11px] uppercase tracking-wider text-[#94A39A]/80 mb-2">
              Technology Stack
            </div>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-xs px-2.5 py-1 rounded-lg bg-[#070B09]/70 border border-white/10 text-[#F0FDF4]/85 group-hover:border-[#10B981]/25 transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Links */}
        <div className="relative z-10 mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} on GitHub`}
            className="focus-ring inline-flex items-center gap-2 rounded-xl bg-[#10B981]/15 border border-[#10B981]/35 hover:bg-[#10B981]/25 hover:border-[#34D399]/60 px-4 py-2 text-xs font-medium text-[#34D399] shadow-[0_6px_20px_-8px_rgba(16,185,129,0.45)] transition-all duration-200 group/btn"
          >
            <Github className="w-4 h-4" aria-hidden="true" />
            <span>View on GitHub</span>
            <ArrowUpRight
              className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring inline-flex items-center gap-2 rounded-xl bg-white/[0.06] border border-white/10 hover:border-[#10B981]/40 px-3.5 py-2 text-xs font-medium text-[#F0FDF4] hover:text-[#34D399] transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Live Demo</span>
            </a>
          )}
        </div>
      </article>
    </m.div>
  );
};

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="below-fold-section relative py-24 sm:py-32 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="03 / Portfolio"
          title="Featured Projects"
          subtitle="Selected software projects across Python and MySQL CLI systems, static HTML, React and Node.js pipelines, and Next.js portals."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {PROJECTS_DATA.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
