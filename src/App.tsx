import { Suspense, lazy, useEffect, useRef } from 'react';
import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';

const loadAbout = () => import('./components/About').then((m) => ({ default: m.About }));
const loadSkills = () => import('./components/Skills').then((m) => ({ default: m.Skills }));
const loadProjects = () => import('./components/Projects').then((m) => ({ default: m.Projects }));
const loadEducation = () => import('./components/Education').then((m) => ({ default: m.Education }));
const loadCredentials = () => import('./components/Credentials').then((m) => ({ default: m.Credentials }));
const loadContact = () => import('./components/Contact').then((m) => ({ default: m.Contact }));
const loadFooter = () => import('./components/Footer').then((m) => ({ default: m.Footer }));

const About = lazy(loadAbout);
const Skills = lazy(loadSkills);
const Projects = lazy(loadProjects);
const Education = lazy(loadEducation);
const Credentials = lazy(loadCredentials);
const Contact = lazy(loadContact);
const Footer = lazy(loadFooter);

const SectionFallback = () => (
  <div className="min-h-[420px]" aria-hidden="true" />
);

export function App() {
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const updateProgress = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const el = progressRef.current;
        if (!el) return;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const progress = maxScroll > 0 ? Math.min(Math.max(window.scrollY / maxScroll, 0), 1) : 0;
        el.style.transform = `scaleX(${progress.toFixed(4)})`;
      });
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  useEffect(() => {
    const prefetchBelowFold = () => {
      void loadAbout();
      void loadSkills();
      void loadProjects();
      void loadEducation();
      void loadCredentials();
      void loadContact();
      void loadFooter();
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (win.requestIdleCallback) {
      const id = win.requestIdleCallback(prefetchBelowFold, { timeout: 2200 });
      return () => win.cancelIdleCallback?.(id);
    }

    const timer = window.setTimeout(prefetchBelowFold, 1200);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <div className="relative min-h-screen bg-[#070B09] text-[#F0FDF4] selection:bg-[#10B981]/30">
          {/* Top Scroll Progress Hairline (GPU transform without Framer scroll-measure reflow) */}
          <div
            ref={progressRef}
            aria-hidden="true"
            style={{ transform: 'scaleX(0)' }}
            className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#10B981] via-[#34D399] to-[#10B981] origin-left z-[60] will-change-transform"
          />

          {/* Subtle Ambient Background Depth (radial gradients — zero expensive blur filter) */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 overflow-hidden z-0"
          >
            <div className="absolute top-[38%] -left-48 w-[560px] h-[560px] rounded-full bg-[radial-gradient(circle,rgba(16,26,21,0.75)_0%,transparent_70%)]" />
            <div className="absolute top-[68%] -right-40 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.08)_0%,transparent_70%)]" />
          </div>

          <Navbar />

          <main className="relative z-10">
            <Hero />
            <Suspense fallback={<SectionFallback />}>
              <About />
            </Suspense>
            <Suspense fallback={<SectionFallback />}>
              <Skills />
            </Suspense>
            <Suspense fallback={<SectionFallback />}>
              <Projects />
            </Suspense>
            <Suspense fallback={<SectionFallback />}>
              <Education />
            </Suspense>
            <Suspense fallback={<SectionFallback />}>
              <Credentials />
            </Suspense>
            <Suspense fallback={<SectionFallback />}>
              <Contact />
            </Suspense>
          </main>

          <Suspense fallback={null}>
            <Footer />
          </Suspense>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}

export default App;
