import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, SITE_CONFIG } from '../data/portfolioData';

export const Navbar: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const nextScrolled = window.scrollY > 24;
        setScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 pt-4 pointer-events-none">
      <nav
        aria-label="Primary Navigation"
        className={`pointer-events-auto mx-auto max-w-5xl rounded-2xl transition-all duration-300 ${
          scrolled
            ? 'bg-[#070B09]/85 backdrop-blur-md md:backdrop-blur-xl border border-white/10 shadow-[0_12px_40px_-14px_rgba(0,0,0,0.8),0_4px_24px_-12px_rgba(16,185,129,0.22)]'
            : 'bg-white/[0.04] backdrop-blur-md md:backdrop-blur-lg border border-white/[0.08] shadow-[0_8px_32px_-12px_rgba(0,0,0,0.5)]'
        }`}
      >
        <div className="flex items-center justify-between px-4 sm:px-5 h-14 sm:h-16">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="focus-ring rounded-lg px-2 py-1 flex items-center gap-2.5 group"
            aria-label="PS. Emerald Nexus — Home"
          >
            <span className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#F0FDF4]">
              PS<span className="text-[#10B981] group-hover:text-[#34D399] transition-colors">.</span>
            </span>
            <span className="hidden md:inline-block h-4 w-px bg-white/10" />
            <span className="hidden md:inline-block font-mono text-[11px] tracking-widest uppercase text-[#94A39A] group-hover:text-[#F0FDF4] transition-colors">
              {SITE_CONFIG.projectIdentity}
            </span>
          </a>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`focus-ring relative px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 border ${
                      isActive
                        ? 'text-[#F0FDF4] bg-[#10B981]/15 border-[#10B981]/30 shadow-[0_0_20px_-6px_rgba(16,185,129,0.45)]'
                        : 'text-[#94A39A] hover:text-[#F0FDF4] border-transparent'
                    }`}
                  >
                    <span className="relative z-10">{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="focus-ring md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/[0.05] border border-white/10 text-[#F0FDF4] hover:border-[#10B981]/40 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div
            id="mobile-nav-menu"
            className="md:hidden overflow-hidden border-t border-white/10"
          >
            <ul className="px-3 py-3 space-y-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.id);
                      }}
                      className={`focus-ring flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#10B981]/15 text-[#34D399] border border-[#10B981]/30'
                          : 'text-[#94A39A] hover:text-[#F0FDF4] hover:bg-white/[0.04]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
};
