import React from 'react';
import { m } from 'framer-motion';
import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION_DATA } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export const Education: React.FC = () => {
  return (
    <section id="education" className="below-fold-section relative py-24 sm:py-32 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="04 / Academic Path"
          title="Education"
          subtitle="Academic foundation in Computer Science and Engineering."
        />

        <div className="relative pl-6 sm:pl-10">
          {/* Vertical Timeline Spine */}
          <div
            aria-hidden="true"
            className="absolute left-2 sm:left-3 top-2 bottom-2 w-px bg-gradient-to-b from-[#34D399] via-[#10B981]/40 to-transparent"
          />

          <div className="space-y-8">
            {EDUCATION_DATA.map((edu, index) => (
              <m.div
                key={edu.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                {/* Timeline Node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[22px] sm:-left-[34px] top-8 w-3.5 h-3.5 rounded-full bg-[#070B09] border-2 border-[#34D399] shadow-[0_0_12px_rgba(52,211,153,0.75)]"
                />

                <div className="glass-panel rounded-3xl p-6 sm:p-9 relative overflow-hidden">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-20 -right-20 w-64 h-64 rounded-full bg-[#10B981]/10 blur-[80px]"
                  />

                  <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                    <div className="space-y-2.5">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10B981]/12 border border-[#10B981]/25 text-[#34D399] font-mono text-xs">
                        <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{edu.status}</span>
                      </div>

                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F0FDF4]">
                        {edu.degree}
                      </h3>

                      <p className="text-lg font-medium text-[#34D399]">
                        {edu.field}
                      </p>

                      <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#94A39A]">
                        <span className="inline-flex items-center gap-2 text-[#F0FDF4]/90">
                          <MapPin className="w-4 h-4 text-[#10B981]" aria-hidden="true" />
                          <span>{edu.institution}</span>
                        </span>
                        <span className="inline-flex items-center gap-2 font-mono text-xs sm:text-sm">
                          <Calendar className="w-4 h-4 text-[#10B981]" aria-hidden="true" />
                          <span>{edu.expectedGraduation}</span>
                        </span>
                      </div>
                    </div>

                    <div className="shrink-0 rounded-2xl bg-[#070B09]/65 border border-white/10 px-5 py-4 text-left lg:text-right">
                      <div className="font-mono text-[11px] uppercase tracking-wider text-[#94A39A]">
                        Graduation Target
                      </div>
                      <div className="font-display text-3xl font-bold text-[#F0FDF4] mt-1">
                        2029
                      </div>
                    </div>
                  </div>
                </div>
              </m.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
