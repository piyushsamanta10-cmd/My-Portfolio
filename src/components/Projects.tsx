import React, { useRef, useState } from 'react';
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  ExternalLink,
  FolderGit2,
  Github,
  Image as ImageIcon,
  Info,
  Sparkles,
} from 'lucide-react';
import { PROJECTS_DATA, ProjectItem } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

interface ProjectScreenshotSlotProps {
  project: ProjectItem;
  isFeatured?: boolean;
}

const ProjectScreenshotSlot: React.FC<ProjectScreenshotSlotProps> = ({
  project,
  isFeatured = false,
}) => {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border bg-[#070B09]/70 transition-colors duration-300 ${project.screenshotUrl
          ? 'border-white/10 group-hover:border-[#10B981]/35'
          : 'border-dashed border-white/15 group-hover:border-[#10B981]/40'
        } ${isFeatured
          ? 'h-56 sm:h-64 lg:h-full lg:min-h-[280px]'
          : 'aspect-[16/9] w-full'
        }`}
    >
      {project.screenshotUrl ? (
        <>
          <img
            src={project.screenshotUrl}
            alt={project.screenshotAlt || `${project.title} screenshot`}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070B09]/65 via-transparent to-transparent"
          />
        </>
      ) : (
        <div className="relative w-full h-full flex flex-col justify-between p-4 emerald-grid-bg">
          {/* Subtle corner radial tint */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.09)_0%,transparent_70%)] opacity-60 group-hover:opacity-100 transition-opacity duration-300"
          />

          {/* Mini window chrome */}
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#34D399]/60" />
              <span className="w-2 h-2 rounded-full bg-white/15" />
              <span className="w-2 h-2 rounded-full bg-white/15" />
            </div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#94A39A]/80">
              Preview Slot
            </span>
          </div>

          {/* Center screenshot placeholder cue */}
          <div className="relative z-10 flex flex-col items-center justify-center text-center py-2">
            <div className="w-10 h-10 rounded-xl bg-[#10B981]/10 border border-[#10B981]/25 flex items-center justify-center text-[#34D399] mb-2.5 group-hover:scale-105 transition-transform duration-300">
              <ImageIcon className="w-4 h-4" aria-hidden="true" />
            </div>
            <span className="font-mono text-xs text-[#F0FDF4]/85">
              Project Screenshot Space
            </span>
            <span className="mt-1 font-mono text-[10px] text-[#94A39A]">
              Add <code className="text-[#34D399]">screenshotUrl</code> in data file
            </span>
          </div>

          <div className="relative z-10 flex items-center justify-between font-mono text-[10px] text-[#94A39A]/70">
            <span>{isFeatured ? '16:10 · Featured' : '16:9 · Preview'}</span>
            <span>Ready</span>
          </div>
        </div>
      )}
    </div>
  );
};

interface ProjectCardActionsProps {
  project: ProjectItem;
  showPlaceholderHint: boolean;
  onToggleHint: () => void;
  isFeatured?: boolean;
}

const ProjectCardActions: React.FC<ProjectCardActionsProps> = ({
  project,
  showPlaceholderHint,
  onToggleHint,
  isFeatured = false,
}) => (
  <div className={isFeatured ? 'mt-7 pt-5 border-t border-white/10' : 'relative z-10 mt-6 pt-4 border-t border-white/10'}>
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex flex-wrap items-center gap-2.5">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`GitHub Repository for ${project.title}`}
          className={`focus-ring inline-flex items-center gap-2 rounded-xl bg-[#10B981]/15 border border-[#10B981]/35 hover:bg-[#10B981]/25 hover:border-[#34D399]/60 text-xs font-medium text-[#34D399] shadow-[0_6px_20px_-8px_rgba(16,185,129,0.45)] transition-all duration-200 group/btn ${isFeatured ? 'px-4 py-2.5' : 'px-3.5 py-2'
            }`}
        >
          <Github className="w-4 h-4" aria-hidden="true" />
          <span>GitHub Repository</span>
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
            className={`focus-ring inline-flex items-center gap-2 rounded-xl bg-white/[0.06] border border-white/10 hover:border-[#10B981]/40 text-xs font-medium text-[#F0FDF4] hover:text-[#34D399] transition-colors ${isFeatured ? 'px-3.5 py-2.5' : 'px-3.5 py-2'
              }`}
          >
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Live Demo</span>
          </a>
        )}
      </div>

      {project.isPlaceholder && (
        <button
          type="button"
          onClick={onToggleHint}
          aria-expanded={showPlaceholderHint}
          aria-label={`Edit Info for ${project.title}`}
          className="focus-ring inline-flex items-center gap-1.5 text-xs font-mono text-[#34D399]/80 hover:text-[#34D399]"
        >
          <Info className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Edit Info</span>
        </button>
      )}
    </div>

    <AnimatePresence>
      {showPlaceholderHint && project.isPlaceholder && (
        <motion.div
          initial={{ opacity: 0, height: 0, marginTop: 0 }}
          animate={{ opacity: 1, height: 'auto', marginTop: 12 }}
          exit={{ opacity: 0, height: 0, marginTop: 0 }}
          className="overflow-hidden"
        >
          <div className="rounded-xl bg-[#070B09]/80 border border-[#10B981]/25 p-3 text-xs font-mono text-[#94A39A]">
            Edit <code className="text-[#34D399]">description</code>,{' '}
            <code className="text-[#34D399]">techStack</code>,{' '}
            <code className="text-[#34D399]">screenshotUrl</code>, and optional{' '}
            <code className="text-[#34D399]">liveUrl</code> for{' '}
            <span className="text-[#F0FDF4]">{project.title}</span> in{' '}
            <code className="text-[#34D399]">src/data/portfolioData.ts</code>.
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  isFeatured?: boolean;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  index,
  isFeatured = false,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
  const [showPlaceholderHint, setShowPlaceholderHint] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const tiltStrength = isFeatured ? 4.5 : 6.5;
    setTilt({
      rotateX: (0.5 - y) * tiltStrength,
      rotateY: (x - 0.5) * tiltStrength,
      glareX: x * 100,
      glareY: y * 100,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
  };

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: '1000px' }}
      className="h-full"
    >
      <article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          prefersReducedMotion
            ? undefined
            : {
              transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
              transition:
                tilt.rotateX === 0 && tilt.rotateY === 0
                  ? 'transform 400ms cubic-bezier(0.22, 1, 0.36, 1)'
                  : 'transform 80ms linear',
            }
        }
        className={`glass-card h-full rounded-3xl flex flex-col justify-between relative overflow-hidden group ${isFeatured
            ? 'p-6 sm:p-8 lg:p-9 border-[#10B981]/25 hover:border-[#10B981]/50'
            : 'p-6 sm:p-7'
          }`}
      >
        {/* Subtle cursor-following emerald spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: `radial-gradient(${isFeatured ? '460px' : '360px'} circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(16, 185, 129, 0.14), transparent 65%)`,
          }}
        />

        {/* Top Emerald Accent Hairline */}
        <div
          aria-hidden="true"
          className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-[#10B981]/55 to-transparent"
        />

        {isFeatured ? (
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch h-full">
            {/* Featured Project Details */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-[#10B981]/15 border border-[#10B981]/30 flex items-center justify-center text-[#34D399]">
                      <FolderGit2 className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs text-[#94A39A]">
                      PROJECT // {project.index}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] px-2.5 py-1 rounded-full bg-[#10B981]/15 border border-[#10B981]/30 text-[#34D399]">
                      <Sparkles className="w-3 h-3" aria-hidden="true" />
                      <span>Featured</span>
                    </span>
                    <span className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/10 text-[#94A39A]">
                      {project.statusLabel}
                    </span>
                  </div>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F0FDF4] group-hover:text-[#34D399] transition-colors">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm sm:text-[15px] text-[#94A39A] leading-relaxed">
                  {project.description}
                </p>

                <div className="mt-6">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[#94A39A]/80 mb-2.5">
                    Technology Stack
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech, idx) => (
                      <span
                        key={idx}
                        className="font-mono text-xs px-3 py-1 rounded-lg bg-[#070B09]/70 border border-white/10 text-[#F0FDF4]/85"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <ProjectCardActions
                project={project}
                showPlaceholderHint={showPlaceholderHint}
                onToggleHint={() => setShowPlaceholderHint((prev) => !prev)}
                isFeatured
              />
            </div>

            {/* Featured Screenshot Area */}
            <div className="lg:col-span-5">
              <ProjectScreenshotSlot project={project} isFeatured />
            </div>
          </div>
        ) : (
          <>
            <div className="relative z-10">
              {/* Card Header */}
              <div className="flex items-center justify-between gap-3 mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#10B981]/15 border border-[#10B981]/25 flex items-center justify-center text-[#34D399]">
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

              {/* Screenshot Preview Slot */}
              <div className="mb-5">
                <ProjectScreenshotSlot project={project} />
              </div>

              {/* Title */}
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F0FDF4] group-hover:text-[#34D399] transition-colors">
                {project.title}
              </h3>

              {/* Editable Placeholder Description */}
              <p className="mt-2.5 text-sm text-[#94A39A] leading-relaxed">
                {project.description}
              </p>

              {/* Tech Stack Slot */}
              <div className="mt-5">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#94A39A]/80 mb-2">
                  Technology Stack
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech, idx) => (
                    <span
                      key={idx}
                      className="font-mono text-xs px-3 py-1 rounded-lg bg-[#070B09]/70 border border-white/10 text-[#F0FDF4]/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Links & Actions */}
            <ProjectCardActions
              project={project}
              showPlaceholderHint={showPlaceholderHint}
              onToggleHint={() => setShowPlaceholderHint((prev) => !prev)}
            />
          </>
        )}
      </article>
    </motion.div>
  );
};

export const Projects: React.FC = () => {
  const featuredProject =
    PROJECTS_DATA.find((project) => project.featured) ?? PROJECTS_DATA[0];
  const remainingProjects = PROJECTS_DATA.filter(
    (project) => project.id !== featuredProject?.id
  );

  return (
    <section id="projects" className="relative py-24 sm:py-32 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="03 / Portfolio"
          title="Featured Projects"
          subtitle="Connected GitHub repositories with space reserved for project screenshots, descriptions, and final stack details."
        />

        {/* Featured Project Card */}
        {featuredProject && (
          <div className="mb-6 lg:mb-8">
            <ProjectCard project={featuredProject} index={0} isFeatured />
          </div>
        )}

        {/* Remaining Projects in Balanced Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {remainingProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index + 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
