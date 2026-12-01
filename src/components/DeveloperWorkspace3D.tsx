import React, { useEffect, useRef, useState } from 'react';
import { Terminal, Code2, Cpu, Database } from 'lucide-react';
import { TechIcon } from './TechIcons';

type TabKey = 'js' | 'py' | 'c';

const CODE_TABS: Record<
  TabKey,
  {
    filename: string;
    langLabel: string;
    lines: Array<{ num: string; tokens: Array<{ text: string; color: string }> }>;
    terminalOutput: string[];
  }
> = {
  js: {
    filename: 'nexus.js',
    langLabel: 'JavaScript · Node.js',
    lines: [
      {
        num: '01',
        tokens: [
          { text: 'const ', color: 'text-[#34D399]' },
          { text: 'developer ', color: 'text-[#F0FDF4]' },
          { text: '= {', color: 'text-[#94A39A]' },
        ],
      },
      {
        num: '02',
        tokens: [
          { text: '  name: ', color: 'text-[#94A39A]' },
          { text: "'Piyush Samanta'", color: 'text-[#6EE7B7]' },
          { text: ',', color: 'text-[#94A39A]' },
        ],
      },
      {
        num: '03',
        tokens: [
          { text: '  focus: ', color: 'text-[#94A39A]' },
          { text: "['Software Dev', 'Problem Solving']", color: 'text-[#6EE7B7]' },
          { text: ',', color: 'text-[#94A39A]' },
        ],
      },
      {
        num: '04',
        tokens: [
          { text: '  build', color: 'text-[#34D399]' },
          { text: '(idea) => ', color: 'text-[#94A39A]' },
          { text: 'shipDigitalExperience(idea)', color: 'text-[#F0FDF4]' },
        ],
      },
      {
        num: '05',
        tokens: [{ text: '};', color: 'text-[#94A39A]' }],
      },
    ],
    terminalOutput: [
      '$ node nexus.js',
      '▸ runtime: Node.js active',
      '▸ status: building digital experiences',
    ],
  },
  py: {
    filename: 'bridge.py',
    langLabel: 'Python 3',
    lines: [
      {
        num: '01',
        tokens: [
          { text: 'def ', color: 'text-[#34D399]' },
          { text: 'transform_idea', color: 'text-[#F0FDF4]' },
          { text: '(concept: str) -> dict:', color: 'text-[#94A39A]' },
        ],
      },
      {
        num: '02',
        tokens: [
          { text: '    pipeline ', color: 'text-[#F0FDF4]' },
          { text: '= ', color: 'text-[#94A39A]' },
          { text: "['design', 'code', 'iterate']", color: 'text-[#6EE7B7]' },
        ],
      },
      {
        num: '03',
        tokens: [
          { text: '    return ', color: 'text-[#34D399]' },
          { text: "{ 'idea': concept, 'steps': pipeline }", color: 'text-[#F0FDF4]' },
        ],
      },
      {
        num: '04',
        tokens: [
          { text: 'print(', color: 'text-[#94A39A]' },
          { text: "transform_idea('Emerald Nexus')", color: 'text-[#6EE7B7]' },
          { text: ')', color: 'text-[#94A39A]' },
        ],
      },
    ],
    terminalOutput: [
      '$ python3 bridge.py',
      "▸ {'idea': 'Emerald Nexus', 'steps': 3}",
      '▸ process exited with code 0',
    ],
  },
  c: {
    filename: 'core.c',
    langLabel: 'C · Foundations',
    lines: [
      {
        num: '01',
        tokens: [
          { text: '#include ', color: 'text-[#34D399]' },
          { text: '<stdio.h>', color: 'text-[#6EE7B7]' },
        ],
      },
      {
        num: '02',
        tokens: [
          { text: 'int ', color: 'text-[#34D399]' },
          { text: 'main(void) {', color: 'text-[#F0FDF4]' },
        ],
      },
      {
        num: '03',
        tokens: [
          { text: '    printf(', color: 'text-[#F0FDF4]' },
          { text: '"Emerald Nexus Ready\\n"', color: 'text-[#6EE7B7]' },
          { text: ');', color: 'text-[#94A39A]' },
        ],
      },
      {
        num: '04',
        tokens: [
          { text: '    return ', color: 'text-[#34D399]' },
          { text: '0;', color: 'text-[#F0FDF4]' },
        ],
      },
      {
        num: '05',
        tokens: [{ text: '}', color: 'text-[#94A39A]' }],
      },
    ],
    terminalOutput: [
      '$ gcc core.c -o core && ./core',
      '▸ Emerald Nexus Ready',
      '▸ memory check: clean',
    ],
  },
};

export const DeveloperWorkspace3D: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabKey>('js');
  const [isPaused, setIsPaused] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsPaused(!entry?.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(wrapper);

    const handleVisibility = () => {
      if (document.visibilityState === 'hidden') {
        setIsPaused(true);
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMouseEnter = () => {
    if (!wrapperRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    rectRef.current = wrapperRef.current.getBoundingClientRect();
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    const rect = rectRef.current;
    if (!stage || !rect) return;

    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    const rotY = (normX * 14).toFixed(2);
    const rotX = (-normY * 11).toFixed(2);

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      stage.style.transition = 'transform 120ms ease-out';
      stage.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
    });
  };

  const handleMouseLeave = () => {
    rectRef.current = null;
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    if (stageRef.current) {
      stageRef.current.style.transition = 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1)';
      stageRef.current.style.transform = 'rotateX(0deg) rotateY(0deg)';
    }
  };

  const currentTab = CODE_TABS[activeTab];

  return (
    <div
      ref={wrapperRef}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative w-full max-w-[560px] mx-auto lg:ml-auto lg:mr-0 py-4 sm:py-8 ${
        isPaused ? 'animation-paused' : ''
      }`}
      style={{ perspective: '1200px' }}
    >
      {/* Ambient Emerald Halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-full bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.20)_0%,rgba(16,185,129,0.05)_48%,transparent_72%)]"
      />

      {/* 3D Interactive Stage */}
      <div
        ref={stageRef}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative"
      >
        {/* Floating Language Badges (Desktop / Tablet 3D Layer) */}
        <div
          aria-hidden="true"
          className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl glass-panel border border-[#10B981]/30 absolute -top-5 -left-4 z-20 shadow-[0_10px_28px_-10px_rgba(16,185,129,0.35)]"
          style={{ transform: 'translateZ(46px)' }}
        >
          <TechIcon iconKey="python" className="w-4 h-4" />
          <span className="font-mono text-xs text-[#F0FDF4]">Python</span>
        </div>

        <div
          className="hidden sm:flex items-center gap-2.5 px-3.5 py-2 rounded-xl glass-panel border border-white/15 absolute -top-4 right-4 z-20 animate-float-up"
          style={{ transform: 'translateZ(56px)' }}
        >
          <span className="w-2 h-2 rounded-full bg-[#34D399] animate-pulse" />
          <span className="font-mono text-[11px] text-[#94A39A]">
            {currentTab.langLabel}
          </span>
        </div>

        {/* Main Code Editor Window */}
        <div
          className="glass-panel rounded-2xl overflow-hidden border border-white/15 relative z-10"
          style={{ transform: 'translateZ(18px)' }}
        >
          {/* Window Top Chrome */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-[#070B09]/65">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#34D399]/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
            </div>

            {/* Interactive File Tabs */}
            <div className="flex items-center gap-1" role="tablist" aria-label="Workspace Code Samples">
              {(Object.keys(CODE_TABS) as TabKey[]).map((key) => {
                const isSelected = activeTab === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveTab(key)}
                    className={`focus-ring px-2.5 py-1 rounded-lg font-mono text-[11px] transition-all ${
                      isSelected
                        ? 'bg-[#10B981]/20 text-[#34D399] border border-[#10B981]/35'
                        : 'text-[#94A39A] hover:text-[#F0FDF4] hover:bg-white/[0.04] border border-transparent'
                    }`}
                  >
                    {CODE_TABS[key].filename}
                  </button>
                );
              })}
            </div>

            <Code2 className="w-4 h-4 text-[#94A39A] hidden sm:block" aria-hidden="true" />
          </div>

          {/* Code Body */}
          <div className="p-4 sm:p-6 bg-[#070B09]/55 font-mono text-xs sm:text-[13px] leading-6 overflow-x-auto">
            {currentTab.lines.map((line) => (
              <div key={line.num} className="flex items-start gap-4 whitespace-pre">
                <span className="select-none text-[#94A39A]/45 w-5 text-right">{line.num}</span>
                <span>
                  {line.tokens.map((token, idx) => (
                    <span key={idx} className={token.color}>
                      {token.text}
                    </span>
                  ))}
                </span>
              </div>
            ))}
          </div>

          {/* Subtle Bottom Bar */}
          <div className="px-4 py-2.5 border-t border-white/10 bg-[#101A15]/60 flex items-center justify-between text-[11px] font-mono text-[#94A39A]">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 text-[#34D399]">
                <Cpu className="w-3.5 h-3.5" aria-hidden="true" />
                <span>workspace: ready</span>
              </span>
              <span className="hidden sm:inline text-white/15">|</span>
              <span className="hidden sm:inline-flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5 text-[#10B981]" aria-hidden="true" />
                <span>MongoDB · MySQL</span>
              </span>
            </div>
            <span>UTF-8</span>
          </div>
        </div>

        {/* Floating Terminal Card */}
        <div
          className="mt-3 sm:mt-0 sm:w-[78%] sm:ml-auto sm:-mt-5 relative z-20 glass-panel rounded-xl border border-[#10B981]/30 p-3.5 sm:p-4 shadow-[0_20px_45px_-16px_rgba(0,0,0,0.85),0_8px_28px_-10px_rgba(16,185,129,0.28)] sm:animate-float-down"
          style={{ transform: 'translateZ(42px)' }}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Terminal className="w-3.5 h-3.5 text-[#34D399]" aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#94A39A]">
                Terminal
              </span>
            </div>
            <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-[#10B981]/15 text-[#34D399] border border-[#10B981]/25">
              active
            </span>
          </div>
          <div className="font-mono text-[11px] sm:text-xs space-y-1 text-[#F0FDF4]/90">
            {currentTab.terminalOutput.map((line, i) => (
              <div
                key={i}
                className={i === 0 ? 'text-[#34D399]' : 'text-[#94A39A]'}
              >
                {line}
              </div>
            ))}
          </div>
        </div>

        {/* Floating Tech Cluster Card (Desktop 3D accent) */}
        <div
          aria-hidden="true"
          className="hidden sm:flex items-center gap-2.5 px-3 py-2 rounded-xl glass-panel border border-white/10 absolute -bottom-3 left-2 z-20"
          style={{ transform: 'translateZ(50px)' }}
        >
          <TechIcon iconKey="c" className="w-4 h-4" />
          <TechIcon iconKey="javascript" className="w-4 h-4" />
          <TechIcon iconKey="nodejs" className="w-4 h-4" />
          <TechIcon iconKey="mongodb" className="w-4 h-4" />
          <TechIcon iconKey="mysql" className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
};
