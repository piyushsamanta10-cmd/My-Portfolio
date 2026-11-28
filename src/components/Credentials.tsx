import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, BookOpen, ChevronDown, Trophy, Zap } from 'lucide-react';
import { CREDENTIAL_CATEGORIES, CredentialCategory } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const CATEGORY_ICONS: Record<CredentialCategory['id'], React.ElementType> = {
  certifications: Award,
  courses: BookOpen,
  hackathons: Zap,
  achievements: Trophy,
};

export const Credentials: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState<CredentialCategory['id']>('certifications');

  const activeCategory =
    CREDENTIAL_CATEGORIES.find((cat) => cat.id === activeTab) ?? CREDENTIAL_CATEGORIES[0];

  return (
    <section id="credentials" className="relative py-16 sm:py-24 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div className="[&>div]:mb-0">
            <SectionHeader
              eyebrow="05 / Credentials"
              title="Certifications & Achievements"
              subtitle="An expandable archive reserved for verified certifications, coursework, hackathons, and technical milestones."
            />
          </div>

          <button
            type="button"
            onClick={() => setIsExpanded((prev) => !prev)}
            aria-expanded={isExpanded}
            aria-controls="credentials-expandable-panel"
            className="focus-ring self-start md:self-auto inline-flex items-center gap-2.5 px-5 py-3 rounded-xl glass-card text-sm font-medium text-[#F0FDF4] hover:text-[#34D399]"
          >
            <span>{isExpanded ? 'Collapse Archive' : 'Explore Archive'}</span>
            <ChevronDown
              className={`w-4 h-4 text-[#10B981] transition-transform duration-300 ${
                isExpanded ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Summary Pill Strip (always visible) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {CREDENTIAL_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.id];
            const isSelected = isExpanded && activeTab === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => {
                  setActiveTab(category.id);
                  setIsExpanded(true);
                }}
                className={`focus-ring glass-card rounded-2xl p-4 sm:p-5 text-left transition-all ${
                  isSelected ? 'border-[#10B981]/50 bg-[#10B981]/[0.08]' : ''
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="w-9 h-9 rounded-xl bg-[#10B981]/12 border border-[#10B981]/25 flex items-center justify-center text-[#34D399]">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xs text-[#94A39A]">
                    {category.items.length} entries
                  </span>
                </div>
                <div className="font-display text-base font-semibold text-[#F0FDF4]">
                  {category.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Expandable Panel */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              id="credentials-expandable-panel"
              initial={{ opacity: 0, height: 0, marginTop: 0 }}
              animate={{ opacity: 1, height: 'auto', marginTop: 20 }}
              exit={{ opacity: 0, height: 0, marginTop: 0 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="glass-panel rounded-3xl p-6 sm:p-8">
                {/* Category Tabs */}
                <div
                  className="flex flex-wrap gap-2 pb-6 mb-6 border-b border-white/10"
                  role="tablist"
                  aria-label="Credential Categories"
                >
                  {CREDENTIAL_CATEGORIES.map((cat) => {
                    const selected = activeTab === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveTab(cat.id)}
                        className={`focus-ring px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors ${
                          selected
                            ? 'bg-[#10B981]/20 text-[#34D399] border border-[#10B981]/35'
                            : 'bg-white/[0.03] text-[#94A39A] hover:text-[#F0FDF4] border border-white/10'
                        }`}
                      >
                        {cat.title}
                      </button>
                    );
                  })}
                </div>

                {/* Empty / Placeholder State */}
                {activeCategory.items.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-white/15 bg-[#070B09]/50 p-6 sm:p-8 text-center">
                    <div className="mx-auto w-11 h-11 rounded-2xl bg-[#10B981]/12 border border-[#10B981]/25 flex items-center justify-center text-[#34D399] mb-4">
                      {React.createElement(CATEGORY_ICONS[activeCategory.id], {
                        className: 'w-5 h-5',
                        'aria-hidden': true,
                      })}
                    </div>
                    <h4 className="font-display text-lg font-semibold text-[#F0FDF4]">
                      {activeCategory.title} — Ready for Updates
                    </h4>
                    <p className="mt-2 text-sm text-[#94A39A] max-w-lg mx-auto leading-relaxed">
                      {activeCategory.description}
                    </p>
                    <p className="mt-4 font-mono text-xs text-[#34D399]/85">
                      Add verified records in src/data/portfolioData.ts → CREDENTIAL_CATEGORIES
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {activeCategory.items.map((item, idx) => (
                      <div
                        key={idx}
                        className="rounded-2xl bg-white/[0.04] border border-white/10 p-5"
                      >
                        <div className="font-display font-semibold text-[#F0FDF4]">
                          {item.title}
                        </div>
                        <div className="mt-1 text-sm text-[#94A39A]">
                          {item.issuer} · {item.date}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
