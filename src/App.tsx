import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Credentials } from './components/Credentials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#070B09] text-[#F0FDF4] selection:bg-[#10B981]/30">
        {/* Top Scroll Progress Hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#10B981] via-[#34D399] to-[#10B981] origin-left z-[60]"
        />

        {/* Subtle Ambient Background Depth */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 overflow-hidden z-0"
        >
          <div className="absolute top-[38%] -left-48 w-[460px] h-[460px] rounded-full bg-[#101A15] blur-[140px] opacity-80" />
          <div className="absolute top-[68%] -right-40 w-[440px] h-[440px] rounded-full bg-[#10B981]/[0.06] blur-[140px]" />
        </div>

        <Navbar />

        <main className="relative z-10">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Education />
          <Credentials />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
