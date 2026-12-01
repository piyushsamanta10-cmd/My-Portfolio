import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  z: number;
  color: string;
  size: number;
}

/**
 * Lightweight Canvas 2D perspective particle field replacing Three.js.
 * Pauses automatically when off-screen or when the browser tab is hidden,
 * and respects prefers-reduced-motion.
 */
export const HeroCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;

    const canvas = document.createElement('canvas');
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    container.appendChild(canvas);

    const particleCount = isMobile ? 55 : 130;
    const particles: Particle[] = [];
    for (let i = 0; i < particleCount; i++) {
      const mix = Math.random();
      const r = Math.round(16 + (52 - 16) * mix);
      const g = Math.round(185 + (211 - 185) * mix);
      const b = Math.round(129 + (153 - 129) * mix);
      particles.push({
        x: (Math.random() - 0.5) * 16,
        y: (Math.random() - 0.5) * 10,
        z: (Math.random() - 0.5) * 6,
        color: `rgba(${r}, ${g}, ${b}, 0.55)`,
        size: isMobile ? 1.5 + mix * 0.8 : 1.7 + mix * 1.1,
      });
    }

    let width = container.clientWidth || window.innerWidth;
    let height = Math.max(container.clientHeight || window.innerHeight, 1);
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const applySize = (nextW: number, nextH: number) => {
      width = nextW;
      height = Math.max(nextH, 1);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    applySize(width, height);

    const target = { x: 0, y: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      if (reducedMotion || isCoarsePointer) return;
      target.x = (e.clientX / window.innerWidth - 0.5) * 0.45;
      target.y = (e.clientY / window.innerHeight - 0.5) * 0.35;
    };

    if (!isCoarsePointer && !reducedMotion) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
    }

    let resizeRaf = 0;
    const handleResize = () => {
      if (resizeRaf) return;
      resizeRaf = requestAnimationFrame(() => {
        resizeRaf = 0;
        if (!container) return;
        applySize(container.clientWidth || window.innerWidth, container.clientHeight || window.innerHeight);
        if (reducedMotion) drawFrame(0);
      });
    };
    window.addEventListener('resize', handleResize, { passive: true });

    let isInView = true;
    let isTabVisible = document.visibilityState === 'visible';
    let animationFrameId = 0;
    let startTime = performance.now();

    const drawFrame = (elapsedSec: number) => {
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';

      const rotY = reducedMotion ? 0 : elapsedSec * 0.025 + target.x * 0.25;
      const rotX = reducedMotion ? 0 : Math.sin(elapsedSec * 0.05) * 0.04 - target.y * 0.2;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const fovScale = height * 0.95;
      const halfW = width * 0.5;
      const halfH = height * 0.5;
      const camZ = 8;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.z * cosY + p.x * sinY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.y * sinX;

        const depth = camZ - z2;
        if (depth <= 0.5) continue;

        const proj = fovScale / depth;
        const sx = halfW + x1 * proj;
        const sy = halfH - y2 * proj;
        if (sx < -4 || sx > width + 4 || sy < -4 || sy > height + 4) continue;

        const radius = p.size * (camZ / depth) * 0.7;
        ctx.fillStyle = p.color;
        ctx.fillRect(sx - radius, sy - radius, radius * 2, radius * 2);
      }

      ctx.globalCompositeOperation = 'source-over';
    };

    const tick = (now: number) => {
      if (!isInView || !isTabVisible || reducedMotion) {
        animationFrameId = 0;
        return;
      }
      drawFrame((now - startTime) * 0.001);
      animationFrameId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (reducedMotion) {
        drawFrame(0);
        return;
      }
      if (!animationFrameId && isInView && isTabVisible) {
        animationFrameId = requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = 0;
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isInView = Boolean(entry?.isIntersecting);
        if (isInView) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.02 }
    );
    observer.observe(container);

    const handleVisibilityChange = () => {
      isTabVisible = document.visibilityState === 'visible';
      if (isTabVisible) {
        startTime = performance.now();
        startLoop();
      } else {
        stopLoop();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    // Draw first static frame cleanly, then start rAF loop
    drawFrame(0);
    if (!reducedMotion) {
      animationFrameId = requestAnimationFrame(tick);
    }

    return () => {
      stopLoop();
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-85"
    />
  );
};
