import React, { useEffect, useState } from 'react';
import { ArrowRight, ArrowDown, Terminal, Trophy, Sparkles } from 'lucide-react';
import { FLIP_ROLES, PROFILE } from '../data/portfolioData';
import { soundManager } from '../utils/audio';

interface EditorialHeroProps {
  onOpenHire: () => void;
  onOpenTerminal: () => void;
  onScrollToWorks: () => void;
}

export const EditorialHero: React.FC<EditorialHeroProps> = ({
  onOpenHire,
  onOpenTerminal,
  onScrollToWorks,
}) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [flipKey, setFlipKey] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((curr) => {
        setPrevIndex(curr);
        setFlipKey((k) => k + 1);
        return (curr + 1) % FLIP_ROLES.length;
      });
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  const manualFlip = () => {
    soundManager.playClick();
    setPrevIndex(roleIndex);
    setFlipKey((k) => k + 1);
    setRoleIndex((curr) => (curr + 1) % FLIP_ROLES.length);
  };

  const currentRole = FLIP_ROLES[roleIndex];
  const prevRole = prevIndex !== null ? FLIP_ROLES[prevIndex] : null;
  const ringCount = 13;

  return (
    <section
      id="home"
      className="hero-surface relative min-h-[100svh] flex flex-col justify-between pt-24 sm:pt-28 overflow-hidden"
    >
      {/* Main Hero Grid */}
      <div className="max-w-[88rem] w-full mx-auto px-5 sm:px-8 lg:px-14 flex-1 flex items-center py-10 lg:py-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center w-full">
          {/* Left: Greeting + Flip Calendar + CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h1 className="text-[2.75rem] sm:text-[4.25rem] xl:text-[5rem] font-semibold tracking-[-0.035em] leading-[1.03] text-[var(--fg)]">
                Hi, I&apos;m {PROFILE.firstName}.
              </h1>
              <p className="text-[2.5rem] sm:text-[3.75rem] xl:text-[4.5rem] font-medium tracking-[-0.035em] leading-[1.06] text-[var(--muted)] mt-1">
                I am a
              </p>
            </div>

            {/* 3D Spiral-Bound Flip Calendar */}
            <div className="flip-cal-stage pt-3 pb-2 max-w-[36rem]">
              <button
                type="button"
                onClick={manualFlip}
                title="Click to flip role"
                aria-label={`Current role: ${currentRole}. Click to see next role.`}
                className="flip-cal-body relative w-full text-left block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4b475] rounded-2xl"
              >
                {/* Metal Spiral Rings */}
                <div className="absolute -top-3.5 left-4 right-4 z-20 flex justify-between pointer-events-none">
                  {Array.from({ length: ringCount }).map((_, idx) => (
                    <span
                      key={idx}
                      className="w-[7px] sm:w-[9px] h-7 rounded-full border-[2px] border-[#5f5855] bg-gradient-to-b from-[#d8d3cf] via-[#8c8480] to-[#4a4442] shadow-sm"
                    />
                  ))}
                </div>

                {/* Stacked Paper Body */}
                <div className="flip-cal-shadow relative rounded-2xl bg-[#fbf9f7] text-[#1a1818] border border-black/10 overflow-hidden min-h-[108px] sm:min-h-[132px]">
                  {/* Punch holes strip */}
                  <div className="h-6 px-4 flex justify-between items-end">
                    {Array.from({ length: ringCount }).map((_, idx) => (
                      <span
                        key={idx}
                        className="w-[7px] sm:w-[9px] h-[7px] rounded-full bg-[#2b2625]/25"
                      />
                    ))}
                  </div>

                  {/* Active card face */}
                  <div className="px-6 sm:px-8 pb-6 pt-2 flex items-end justify-between gap-4">
                    <span className="text-[1.75rem] sm:text-[2.65rem] xl:text-[3rem] font-bold tracking-[-0.03em] leading-none text-[#1a1818]">
                      {currentRole}
                    </span>
                    <span className="text-[11px] sm:text-xs font-mono text-[#857878] tabular-nums flex-shrink-0">
                      {String(roleIndex + 1).padStart(2, '0')} /{' '}
                      {String(FLIP_ROLES.length).padStart(2, '0')}
                    </span>
                  </div>

                  {/* Flipping departing leaf */}
                  {prevRole && (
                    <div
                      key={flipKey}
                      aria-hidden="true"
                      className="flip-leaf absolute inset-0 rounded-2xl bg-[#f3efeb] border-b border-black/15 flex flex-col justify-between"
                    >
                      <div className="h-6 px-4 flex justify-between items-end">
                        {Array.from({ length: ringCount }).map((_, idx) => (
                          <span
                            key={idx}
                            className="w-[7px] sm:w-[9px] h-[7px] rounded-full bg-[#2b2625]/25"
                          />
                        ))}
                      </div>
                      <div className="px-6 sm:px-8 pb-6 pt-2 flex items-end justify-between gap-4">
                        <span className="text-[1.75rem] sm:text-[2.65rem] xl:text-[3rem] font-bold tracking-[-0.03em] leading-none text-[#1a1818]">
                          {prevRole}
                        </span>
                        <span className="text-[11px] sm:text-xs font-mono text-[#857878] tabular-nums">
                          {String((prevIndex ?? 0) + 1).padStart(2, '0')} /{' '}
                          {String(FLIP_ROLES.length).padStart(2, '0')}
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Bottom stacked paper lines */}
                  <div className="h-2.5 border-t border-black/5 bg-[repeating-linear-gradient(180deg,#f5f1ee_0px,#f5f1ee_1.5px,#d9d2cd_1.5px,#d9d2cd_3px)]" />
                </div>
              </button>
            </div>

            {/* Action Pills */}
            <div className="flex flex-wrap items-center gap-3 pt-4">
              <button
                type="button"
                onClick={() => {
                  soundManager.playClick();
                  onOpenHire();
                }}
                className="group inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full text-sm font-semibold transition-transform hover:scale-[1.03] active:scale-[0.98]"
                style={{
                  background: 'var(--btn-bg)',
                  color: 'var(--btn-fg)',
                }}
              >
                <span>Hire me</span>
                <span
                  className="w-8 h-8 rounded-full flex items-center justify-center transition-transform group-hover:translate-x-0.5"
                  style={{
                    background: 'var(--btn-badge-bg)',
                    color: 'var(--btn-badge-fg)',
                  }}
                >
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  soundManager.playClick();
                  onScrollToWorks();
                }}
                className="px-6 py-3 rounded-full border text-sm font-medium text-[var(--fg)] hover:bg-[var(--chip-bg-h)] transition-all"
                style={{ borderColor: 'var(--chip-line)' }}
              >
                See my work
              </button>

              <button
                type="button"
                onClick={() => {
                  soundManager.playClick();
                  onOpenTerminal();
                }}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-full border text-xs font-mono text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--chip-bg-h)] transition-all"
                style={{ borderColor: 'var(--chip-line)' }}
              >
                <Terminal className="w-3.5 h-3.5" />
                <span>Terminal (⌘K)</span>
              </button>
            </div>
          </div>

          {/* Right: Portrait Cutout Slot (when provided) OR Editorial Console Centerpiece */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end self-stretch items-end">
            {PROFILE.portraitSrc ? (
              <img
                src={PROFILE.portraitSrc}
                alt={PROFILE.fullName}
                className="max-h-[72vh] w-auto object-contain object-bottom drop-shadow-2xl select-none"
              />
            ) : (
              <div className="w-full max-w-md lg:mb-10">
                <div className="rounded-3xl border border-[var(--line)] bg-[var(--panel)]/85 backdrop-blur-md shadow-[0_30px_70px_-28px_rgba(26,24,24,0.3)] overflow-hidden">
                  {/* Console Header */}
                  <div className="px-5 py-3.5 border-b border-[var(--line)] flex items-center justify-between bg-[var(--surface)]/50">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#a4552c]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#c9a65e]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#7a8670]" />
                      <span className="ml-2 text-[11px] font-mono text-[var(--muted)]">
                        basit@portfolio:~
                      </span>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#7a8670]/15 text-[#4c5a43] dark:text-[#b4c4a8]">
                      v2 · live
                    </span>
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-5">
                    {/* Flagship badge */}
                    <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[var(--bg)] border border-[var(--line)]">
                      <div className="w-9 h-9 rounded-xl bg-[#a4552c]/15 text-[#a4552c] dark:text-[#e39b74] flex items-center justify-center flex-shrink-0">
                        <Trophy className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-[11px] font-mono uppercase tracking-wider text-[var(--muted)]">
                          National Recognition
                        </p>
                        <p className="text-sm font-semibold text-[var(--fg)] leading-snug">
                          Wapsi — Top 250 out of 13,000+ teams across India
                        </p>
                      </div>
                    </div>

                    {/* Quick stats row */}
                    <div className="grid grid-cols-3 gap-2.5 text-center">
                      <div className="p-3 rounded-2xl bg-[var(--bg)] border border-[var(--line)]">
                        <p className="text-lg font-bold tabular-nums text-[var(--fg)]">23</p>
                        <p className="text-[10px] font-mono text-[var(--muted)] uppercase">
                          Languages
                        </p>
                      </div>
                      <div className="p-3 rounded-2xl bg-[var(--bg)] border border-[var(--line)]">
                        <p className="text-lg font-bold tabular-nums text-[var(--fg)]">Med/Hd</p>
                        <p className="text-[10px] font-mono text-[var(--muted)] uppercase">
                          LeetCode
                        </p>
                      </div>
                      <div className="p-3 rounded-2xl bg-[var(--bg)] border border-[var(--line)]">
                        <p className="text-lg font-bold tabular-nums text-[var(--fg)]">&apos;28</p>
                        <p className="text-[10px] font-mono text-[var(--muted)] uppercase">
                          B.Tech CSE
                        </p>
                      </div>
                    </div>

                    {/* Clickable terminal prompt */}
                    <button
                      type="button"
                      onClick={() => {
                        soundManager.playClick();
                        onOpenTerminal();
                      }}
                      className="w-full text-left p-4 rounded-2xl bg-[#1a1818] text-[#ece8e4] font-mono text-xs space-y-1.5 hover:ring-2 hover:ring-[#d4b475]/60 transition-all group"
                    >
                      <div className="flex items-center justify-between text-[#a69a9a] text-[10px]">
                        <span>INTERACTIVE SHELL</span>
                        <span className="inline-flex items-center gap-1 text-[#d4b475]">
                          <Sparkles className="w-3 h-3" /> Launch
                        </span>
                      </div>
                      <p>
                        <span className="text-[#9cb08c]">$</span> whoami
                      </p>
                      <p className="text-[#cfc7c0]">
                        {PROFILE.fullName} — Kolkata, IN
                      </p>
                      <p>
                        <span className="text-[#9cb08c]">$</span>{' '}
                        <span className="text-[#d4b475] group-hover:underline">
                          sudo hire basit
                        </span>
                        <span className="inline-block w-1.5 h-3.5 bg-[#d4b475] ml-1 align-middle animate-pulse" />
                      </p>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Status Hairline */}
      <div className="border-t border-[var(--line)] bg-[var(--bg)]/35 backdrop-blur-sm">
        <div className="max-w-[88rem] mx-auto px-5 sm:px-8 lg:px-14 h-12 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.14em] text-[var(--muted)]">
          <span className="inline-flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#7a8670] animate-pulse" />
            Available for work
          </span>
          <span className="hidden sm:inline">Remote-first · {PROFILE.location}</span>
          <button
            type="button"
            onClick={onScrollToWorks}
            className="inline-flex items-center gap-1.5 hover:text-[var(--fg)] transition-colors"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
};
