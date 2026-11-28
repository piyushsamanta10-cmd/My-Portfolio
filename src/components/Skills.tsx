import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ChevronDown, Layers } from 'lucide-react';
import { SKILL_CATEGORIES, SkillCategory } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';
import { TechIcon } from './TechIcons';

interface CategoryBlockProps {
  category: SkillCategory;
  index: number;
  prefersReducedMotion: boolean | null;
  animateImmediately?: boolean;
}

const CategoryBlock: React.FC<CategoryBlockProps> = ({
  category,
  index,
  prefersReducedMotion,
  animateImmediately = false,
}) => (
  <motion.div
    initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
    {...(animateImmediately
      ? { animate: { opacity: 1, y: 0 } }
      : {
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: '-60px' },
      })}
    transition={{
      duration: 0.45,
      delay: animateImmediately ? index * 0.05 : index * 0.06,
      ease: [0.22, 1, 0.36, 1],
    }}
    className="glass-panel rounded-3xl p-5 sm:p-7"
  >
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-4 sm:pb-5 mb-5 border-b border-white/10">
      <div>
        <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#F0FDF4]">
          {category.title}
        </h3>
        <p className="mt-1 text-sm text-[#94A39A]">{category.subtitle}</p>
      </div>
      <span className="self-start sm:self-center shrink-0 font-mono text-xs px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[#34D399]">
        {category.items.length}{' '}
        {category.items.length === 1 ? 'Technology' : 'Technologies'}
      </span>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 items-stretch">
      {category.items.map((skill) => (
        <motion.div
          key={skill.id}
          whileHover={prefersReducedMotion ? undefined : { y: -4 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="h-full min-h-[184px] rounded-2xl p-5 sm:p-6 flex flex-col justify-between group relative overflow-hidden bg-gradient-to-br from-white/[0.065] via-white/[0.035] to-[#101A15]/45 backdrop-blur-xl border border-white/[0.11] shadow-[0_12px_32px_-14px_rgba(0,0,0,0.72),0_4px_22px_-12px_rgba(16,185,129,0.12),inset_0_1px_0_0_rgba(255,255,255,0.09)] hover:border-[#10B981]/45 hover:bg-white/[0.07] hover:shadow-[0_18px_40px_-14px_rgba(0,0,0,0.8),0_8px_30px_-10px_rgba(16,185,129,0.28),inset_0_1px_0_0_rgba(52,211,153,0.22)] transition-[border-color,background-color,box-shadow] duration-300"
        >
          {/* Subtle emerald hover glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 w-36 h-36 rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.22)_0%,rgba(52,211,153,0.06)_48%,transparent_72%)] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          />

          <div className="relative z-10 flex flex-col h-full justify-between">
            <div>
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="w-11 h-11 shrink-0 rounded-xl bg-[#070B09]/75 border border-white/10 group-hover:border-[#10B981]/45 group-hover:bg-[#10B981]/10 group-hover:shadow-[0_0_18px_-4px_rgba(16,185,129,0.35)] flex items-center justify-center transition-all duration-300">
                  <TechIcon iconKey={skill.iconKey} className="w-6 h-6" />
                </div>
                <span className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-[#94A39A] group-hover:text-[#34D399] group-hover:border-[#10B981]/30 transition-colors duration-300 text-right">
                  {skill.tag}
                </span>
              </div>

              <h4 className="font-display text-lg font-semibold text-[#F0FDF4] group-hover:text-[#34D399] transition-colors duration-300">
                {skill.name}
              </h4>
            </div>

            <p className="mt-2 text-sm text-[#94A39A] leading-relaxed">
              {skill.summary}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  </motion.div>
);

export const Skills: React.FC = () => {
  const [showAdditionalCategories, setShowAdditionalCategories] = useState(true);
  const [isAnimatingCollapse, setIsAnimatingCollapse] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const primaryCategories = SKILL_CATEGORIES.slice(0, 1);
  const additionalCategories = SKILL_CATEGORIES.slice(1);

  const handleToggleCategories = () => {
    setIsAnimatingCollapse(true);
    setShowAdditionalCategories((prev) => !prev);
  };

  return (
    <section id="skills" className="relative py-20 sm:py-24 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-9 sm:mb-10">
          <div className="[&>div]:mb-0">
            <SectionHeader
              eyebrow="02 / Technical Stack"
              title="Technologies I Work With"
              subtitle="Core languages, backend runtime, and databases I use as I build and refine software projects."
            />
          </div>

          <button
            type="button"
            onClick={handleToggleCategories}
            aria-expanded={showAdditionalCategories}
            aria-controls="additional-skill-categories"
            className="focus-ring self-start md:self-auto inline-flex items-center gap-2.5 min-h-[42px] px-4 py-2 rounded-xl glass-card text-xs font-mono text-[#94A39A] hover:text-[#34D399] active:scale-[0.98]"
          >
            <Layers className="w-3.5 h-3.5 text-[#10B981]" aria-hidden="true" />
            <span>
              {showAdditionalCategories ? 'Collapse Stack' : 'Expandable Stack'}
            </span>
            <span className="px-1.5 py-0.5 rounded bg-[#10B981]/15 border border-[#10B981]/25 text-[10px] text-[#34D399]">
              +{additionalCategories.length}
            </span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-300 ${showAdditionalCategories ? 'rotate-180 text-[#34D399]' : ''
                }`}
              aria-hidden="true"
            />
          </button>
        </div>

        <div className="space-y-6 sm:space-y-7">
          {primaryCategories.map((category, catIdx) => (
            <CategoryBlock
              key={category.id}
              category={category}
              index={catIdx}
              prefersReducedMotion={prefersReducedMotion}
            />
          ))}

          <AnimatePresence initial={false}>
            {showAdditionalCategories && (
              <motion.div
                id="additional-skill-categories"
                initial={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 0, height: 0 }
                }
                animate={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 1, height: 'auto' }
                }
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, height: 0 }
                }
                transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                onAnimationComplete={() => setIsAnimatingCollapse(false)}
                style={{ overflow: isAnimatingCollapse ? 'hidden' : 'visible' }}
              >
                <div className="space-y-6 sm:space-y-7 pt-0.5">
                  {additionalCategories.map((category, catIdx) => (
                    <CategoryBlock
                      key={category.id}
                      category={category}
                      index={catIdx}
                      prefersReducedMotion={prefersReducedMotion}
                      animateImmediately
                    />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
