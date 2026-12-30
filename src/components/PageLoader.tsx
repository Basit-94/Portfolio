import React, { useEffect, useState } from 'react';
import { LOADER_PILLS } from '../data/portfolioData';

interface PageLoaderProps {
  onComplete: () => void;
}

export const PageLoader: React.FC<PageLoaderProps> = ({ onComplete }) => {
  const [prefersReduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(prefersReduced);

  useEffect(() => {
    if (prefersReduced) {
      onComplete();
      return;
    }

    const start = performance.now();
    const duration = 1150;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setExiting(true);
          setTimeout(() => {
            setDone(true);
            onComplete();
          }, 720);
        }, 120);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete, prefersReduced]);

  if (done) return null;

  const formatted = String(progress).padStart(3, '0');

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col justify-between p-6 sm:p-10 bg-[#1a1818] text-[#ece8e4] ${
        exiting ? 'loader-exit pointer-events-none' : ''
      }`}
    >
      {/* Top HUD */}
      <div className="flex items-center justify-between text-xs tracking-wide text-[#a69a9a]">
        <span>
          <strong className="text-[#ece8e4] font-semibold">Abdul Basit</strong> · Portfolio
        </span>
        <span className="hidden sm:inline font-mono">
          AI · Full-Stack · Java Backend · DSA · CLI
        </span>
      </div>

      {/* Stacked discipline pills */}
      <div className="flex flex-col items-center justify-center gap-2.5 sm:gap-3 my-auto">
        {LOADER_PILLS.map((pill, idx) => {
          const threshold = idx * 14;
          const visible = progress >= threshold;
          return (
            <div
              key={pill.label}
              style={{
                backgroundColor: pill.bg,
                color: pill.fg,
                transform: visible
                  ? `translateX(0px) rotate(${pill.dir * (idx % 2 === 0 ? 1.2 : 0.8)}deg)`
                  : `translateX(${pill.dir * 38}px) rotate(${pill.dir * 4}deg)`,
                opacity: visible ? 1 : 0,
                transition: 'transform 0.48s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.36s ease',
              }}
              className="px-7 sm:px-10 py-2.5 sm:py-3 rounded-full text-sm sm:text-lg font-semibold tracking-tight shadow-xl border border-white/10"
            >
              {pill.label}
            </div>
          );
        })}
      </div>

      {/* Bottom HUD */}
      <div className="space-y-3">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#a69a9a] font-mono">
              Opening up the work
            </p>
            <p className="text-4xl sm:text-6xl font-bold tracking-tight tabular-nums font-mono leading-none mt-1">
              {formatted}
            </p>
          </div>
          <span className="text-[11px] font-mono text-[#786d6d] hidden sm:inline">
            basit.is-a.dev · v2
          </span>
        </div>
        <div className="w-full h-[2px] bg-white/10 overflow-hidden rounded-full">
          <div
            className="h-full bg-[#d4b475] transition-[width] duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
};
