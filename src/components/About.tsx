import React from 'react';
import { m } from 'framer-motion';
import { Braces, Compass, Layers, TerminalSquare } from 'lucide-react';
import { ABOUT_CONTENT } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const HIGHLIGHTS = [
  {
    icon: TerminalSquare,
    label: 'Core Focus',
    value: 'Software Development',
  },
  {
    icon: Braces,
    label: 'Approach',
    value: 'Problem Solving',
  },
  {
    icon: Layers,
    label: 'Craft',
    value: 'Practical Digital Builds',
  },
  {
    icon: Compass,
    label: 'Trajectory',
    value: 'Continuous Learning',
  },
];

export const About: React.FC = () => {
  return (
    <section id="about" className="below-fold-section relative py-24 sm:py-32 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="01 / About"
          title={ABOUT_CONTENT.heading}
        />

        <m.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="glass-panel rounded-3xl p-6 sm:p-10 lg:p-12 relative overflow-hidden"
        >
          {/* Subtle internal ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#10B981]/10 blur-[90px]"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
            {/* Bio Narrative */}
            <div className="lg:col-span-7 space-y-5">
              {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={`leading-relaxed ${
                    index === 0
                      ? 'text-lg sm:text-xl text-[#F0FDF4] font-normal'
                      : 'text-base sm:text-lg text-[#94A39A]'
                  }`}
                >
                  {paragraph}
                </p>
              ))}

              <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {HIGHLIGHTS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="rounded-2xl bg-white/[0.03] border border-white/10 px-4 py-3.5 flex items-center gap-3.5 hover:border-[#10B981]/30 transition-colors"
                    >
                      <div className="w-9 h-9 rounded-xl bg-[#10B981]/12 border border-[#10B981]/25 flex items-center justify-center text-[#34D399] shrink-0">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <div>
                        <div className="font-mono text-[11px] uppercase tracking-wider text-[#94A39A]">
                          {item.label}
                        </div>
                        <div className="text-sm font-medium text-[#F0FDF4]">
                          {item.value}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Subtle Decorative Developer Visual */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-[#070B09]/75 border border-white/10 p-5 sm:p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-white/10">
                  <span className="font-mono text-xs text-[#34D399]">
                    developer.profile.json
                  </span>
                  <span className="font-mono text-[11px] px-2 py-0.5 rounded-md bg-[#10B981]/15 text-[#34D399] border border-[#10B981]/25">
                    CSE
                  </span>
                </div>

                <pre className="font-mono text-xs sm:text-[13px] leading-6 text-[#94A39A] overflow-x-auto">
                  <code>
                    <span className="text-[#94A39A]">{'{'}</span>
                    {'\n  '}
                    <span className="text-[#34D399]">&quot;name&quot;</span>
                    <span className="text-[#94A39A]">: </span>
                    <span className="text-[#F0FDF4]">&quot;Piyush Samanta&quot;</span>,
                    {'\n  '}
                    <span className="text-[#34D399]">&quot;discipline&quot;</span>
                    <span className="text-[#94A39A]">: </span>
                    <span className="text-[#F0FDF4]">&quot;Computer Science &amp; Eng.&quot;</span>,
                    {'\n  '}
                    <span className="text-[#34D399]">&quot;interests&quot;</span>
                    <span className="text-[#94A39A]">: [</span>
                    {'\n    '}
                    <span className="text-[#6EE7B7]">&quot;Software Engineering&quot;</span>,
                    {'\n    '}
                    <span className="text-[#6EE7B7]">&quot;Problem Solving&quot;</span>,
                    {'\n    '}
                    <span className="text-[#6EE7B7]">&quot;Practical Digital Experiences&quot;</span>
                    {'\n  '}
                    <span className="text-[#94A39A]">],</span>
                    {'\n  '}
                    <span className="text-[#34D399]">&quot;mindset&quot;</span>
                    <span className="text-[#94A39A]">: </span>
                    <span className="text-[#F0FDF4]">&quot;Learn. Build. Iterate.&quot;</span>
                    {'\n'}
                    <span className="text-[#94A39A]">{'}'}</span>
                  </code>
                </pre>

                <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-[#94A39A]">
                  <span>status: active learner</span>
                  <span className="inline-flex items-center gap-1.5 text-[#34D399]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
                    verified
                  </span>
                </div>
              </div>
            </div>
          </div>
        </m.div>
      </div>
    </section>
  );
};
