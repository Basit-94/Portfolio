import React, { useEffect, useRef, useState } from 'react';
import { soundManager } from '../utils/audio';

interface PullCordProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export const PullCord: React.FC<PullCordProps> = ({ theme, onToggleTheme }) => {
  const [pullOffset, setPullOffset] = useState(0);
  const [swing, setSwing] = useState(0);
  const [dragging, setDragging] = useState(false);
  const dragStartY = useRef(0);
  const triggered = useRef(false);
  const ropeLength = 152;

  useEffect(() => {
    // Gentle pendulum sway on theme toggle
    let frame = 0;
    let t = 0;
    const animate = () => {
      t += 0.085;
      const damp = Math.exp(-t * 0.45);
      const angle = Math.sin(t * 2.8) * 9 * damp;
      setSwing(angle);
      if (damp > 0.02) {
        frame = requestAnimationFrame(animate);
      } else {
        setSwing(0);
      }
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [theme]);

  const handleToggle = () => {
    soundManager.playClick();
    onToggleTheme();
  };

  const onPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartY.current = e.clientY;
    triggered.current = false;
    setDragging(true);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!dragging) return;
    const delta = Math.max(0, Math.min(72, e.clientY - dragStartY.current));
    setPullOffset(delta);
    if (delta >= 42 && !triggered.current) {
      triggered.current = true;
      handleToggle();
    }
  };

  const onPointerUp = () => {
    if (!dragging) return;
    const wasDrag = pullOffset > 8;
    setDragging(false);
    setPullOffset(0);
    if (!wasDrag && !triggered.current) {
      handleToggle();
    }
  };

  const isDark = theme === 'dark';

  return (
    <div
      className="fixed top-0 right-5 sm:right-8 lg:right-12 z-40 select-none pointer-events-none"
      aria-hidden="false"
    >
      <div
        className="flex flex-col items-center origin-top"
        style={{
          transform: `rotate(${swing}deg)`,
          transition: dragging ? 'none' : 'transform 0.12s linear',
        }}
      >
        {/* Top brass ceiling grommet */}
        <div
          className="w-4 h-2 rounded-b-full shadow-sm"
          style={{
            background: isDark
              ? 'linear-gradient(180deg, #5a4e3f, #b9995a)'
              : 'linear-gradient(180deg, #8e7552, #d4b475)',
          }}
        />

        {/* Braided Cord */}
        <div
          className="w-[3px] rounded-full shadow-sm"
          style={{
            height: `${ropeLength + pullOffset}px`,
            transition: dragging ? 'none' : 'height 0.42s cubic-bezier(0.22, 1, 0.36, 1)',
            backgroundImage: isDark
              ? 'repeating-linear-gradient(45deg, #b8aa98 0px, #b8aa98 3px, #6e6357 3px, #6e6357 6px)'
              : 'repeating-linear-gradient(45deg, #c9bca9 0px, #c9bca9 3px, #857664 3px, #857664 6px)',
            boxShadow: isDark
              ? '2px 0 8px rgba(0,0,0,0.6)'
              : '2px 0 6px rgba(26,24,24,0.18)',
          }}
        />

        {/* Wooden Teardrop Handle (Interactive Switch) */}
        <button
          type="button"
          role="switch"
          aria-checked={isDark}
          aria-label={isDark ? 'Switch to light mode (pull the cord)' : 'Switch to dark mode (pull the cord)'}
          title={isDark ? 'Pull or click for Light mode' : 'Pull or click for Dark mode'}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          className="pointer-events-auto group relative -mt-1 flex flex-col items-center cursor-grab active:cursor-grabbing focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4b475] rounded-full p-2"
        >
          {/* Brass collar */}
          <span
            className="w-3.5 h-2 rounded-sm -mb-0.5 z-10"
            style={{
              background: 'linear-gradient(180deg, #eed8a4 0%, #c49f55 60%, #8a6928 100%)',
            }}
          />
          {/* Turned walnut / oak knob */}
          <span
            className="w-5 h-8 rounded-[50%_50%_50%_50%/38%_38%_62%_62%] transition-transform duration-200 group-hover:scale-110"
            style={{
              background: isDark
                ? 'radial-gradient(circle at 35% 30%, #c9a16f, #6e4522 65%, #3b2210 100%)'
                : 'radial-gradient(circle at 35% 30%, #b47c4a, #5c3317 68%, #2e1809 100%)',
              boxShadow: isDark
                ? '0 8px 18px rgba(0,0,0,0.65), inset 0 1px 2px rgba(255,255,255,0.28)'
                : '0 8px 14px rgba(26,24,24,0.28), inset 0 1px 2px rgba(255,255,255,0.35)',
            }}
          />
          {/* Subtle tooltip on hover */}
          <span className="mt-2 px-2 py-0.5 rounded-full text-[10px] font-mono tracking-wide bg-[var(--panel)] border border-[var(--line)] text-[var(--muted)] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-sm">
            {isDark ? 'Light mode' : 'Dark mode'}
          </span>
        </button>
      </div>
    </div>
  );
};
