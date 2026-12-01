import React, { useEffect, useRef } from 'react';

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  download?: string | boolean;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'emeraldGlass' | 'ghost';
  className?: string;
  target?: string;
  rel?: string;
  ariaLabel?: string;
  type?: 'button' | 'submit';
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  href,
  download,
  onClick,
  variant = 'primary',
  className = '',
  target,
  rel,
  ariaLabel,
  type = 'button',
}) => {
  const ref = useRef<HTMLElement | null>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMouseEnter = () => {
    if (!ref.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    rectRef.current = ref.current.getBoundingClientRect();
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = ref.current;
    const rect = rectRef.current;
    if (!el || !rect) return;

    const relX = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
    const relY = (e.clientY - (rect.top + rect.height / 2)) * 0.18;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      el.style.transition =
        'background-color 250ms ease, box-shadow 250ms ease, border-color 250ms ease';
      el.style.transform = `translate3d(${relX.toFixed(1)}px, ${relY.toFixed(1)}px, 0)`;
    });
  };

  const handleMouseLeave = () => {
    rectRef.current = null;
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    if (ref.current) {
      ref.current.style.transition =
        'transform 380ms cubic-bezier(0.22, 1, 0.36, 1), background-color 250ms ease, box-shadow 250ms ease, border-color 250ms ease';
      ref.current.style.transform = 'translate3d(0, 0, 0)';
    }
  };

  const baseStyles =
    'focus-ring relative inline-flex items-center justify-center gap-2.5 rounded-xl px-6 py-3.5 text-sm font-medium transition-all duration-300 select-none cursor-pointer';

  const variantStyles = {
    primary:
      'bg-[#10B981] text-[#070B09] font-semibold shadow-[0_8px_28px_-6px_rgba(16,185,129,0.5)] hover:bg-[#34D399] hover:shadow-[0_12px_34px_-6px_rgba(52,211,153,0.65)]',
    secondary:
      'glass-card text-[#F0FDF4] hover:text-[#34D399] border border-white/10 hover:border-[#10B981]/40',
    emeraldGlass:
      'bg-[#10B981]/15 backdrop-blur-md border border-[#10B981]/40 text-[#34D399] shadow-[0_8px_28px_-8px_rgba(16,185,129,0.35)] hover:bg-[#10B981]/25 hover:border-[#34D399]/70 hover:text-[#F0FDF4] hover:shadow-[0_12px_34px_-6px_rgba(52,211,153,0.5)]',
    ghost:
      'bg-transparent text-[#94A39A] hover:text-[#F0FDF4] hover:bg-white/[0.05] border border-transparent hover:border-white/10',
  }[variant];

  if (href) {
    return (
      <a
        ref={(el) => {
          ref.current = el;
        }}
        href={href}
        download={download}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`${baseStyles} ${variantStyles} ${className}`}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={(el) => {
        ref.current = el;
      }}
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`${baseStyles} ${variantStyles} ${className}`}
    >
      {children}
    </button>
  );
};
