import React, { useEffect, useState } from 'react';
import { ArrowRight, ArrowUp, Terminal } from 'lucide-react';
import { DOORS, PROFILE, type DoorId } from '../data/portfolioData';
import { soundManager } from '../utils/audio';

interface EditorialFooterProps {
  onOpenHire: () => void;
  onOpenContact: () => void;
  onOpenTerminal: () => void;
  onSelectDoor: (doorId: DoorId) => void;
}

export const EditorialFooter: React.FC<EditorialFooterProps> = ({
  onOpenHire,
  onOpenContact,
  onOpenTerminal,
  onSelectDoor,
}) => {
  const [scrollPct, setScrollPct] = useState(0);
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setScrollPct(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const tick = () => {
      try {
        setTimeStr(
          new Intl.DateTimeFormat('en-US', {
            timeZone: PROFILE.timezone,
            hour: 'numeric',
            minute: '2-digit',
            hour12: true,
          })
            .format(new Date())
            .toLowerCase()
        );
      } catch {
        setTimeStr('');
      }
    };
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  const scrollToTop = () => {
    soundManager.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const circumference = 2 * Math.PI * 22;

  return (
    <>
      <footer className="bg-[#1a1818] text-[#ece8e4] pt-24 pb-12 px-5 sm:px-8 lg:px-14">
        <div className="max-w-[88rem] mx-auto">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[#a69a9a] mb-5">
              <span className="w-2 h-2 rounded-full bg-[#7a8670] animate-pulse" />
              Available for new roles &amp; projects
            </p>
            <h2 className="text-4xl sm:text-6xl font-semibold tracking-[-0.035em] leading-[1.03]">
              Need something built?
              <span className="block text-[#8c807d] mt-1">Let&apos;s make it happen.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#a69a9a] mt-6 max-w-xl leading-relaxed">
              Full-stack web apps, Java backends, and AI systems — engineered with care from architecture to deployment.
            </p>

            <div className="flex flex-wrap items-center gap-3 mt-8">
              <button
                type="button"
                onClick={() => {
                  soundManager.playClick();
                  onOpenHire();
                }}
                className="group inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-[#ece8e4] text-[#1a1818] text-sm font-semibold hover:scale-[1.02] transition-transform"
              >
                <span>Hire me</span>
                <span className="w-8 h-8 rounded-full bg-[#1a1818] text-[#ece8e4] flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  soundManager.playClick();
                  onOpenTerminal();
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/15 text-xs font-mono text-[#ece8e4] hover:bg-white/10 transition-colors"
              >
                <Terminal className="w-3.5 h-3.5 text-[#d4b475]" />
                <span>Open Terminal</span>
              </button>
            </div>
          </div>

          {/* Columns */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-10 mt-20 pt-12 border-t border-white/10 text-sm">
            <div>
              <h3 className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#786d6d] mb-4">
                Doors
              </h3>
              <ul className="space-y-2.5 text-[#cfc7c0]">
                {DOORS.map((d) => (
                  <li key={d.id}>
                    <button
                      type="button"
                      onClick={() => onSelectDoor(d.id)}
                      className="hover:text-[#d4b475] transition-colors"
                    >
                      {d.navLabel}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#786d6d] mb-4">
                Navigate
              </h3>
              <ul className="space-y-2.5 text-[#cfc7c0]">
                <li>
                  <a href="#home" className="hover:text-[#d4b475] transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#story" className="hover:text-[#d4b475] transition-colors">
                    My story
                  </a>
                </li>
                <li>
                  <a href="#skills" className="hover:text-[#d4b475] transition-colors">
                    Skill Index
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenContact}
                    className="hover:text-[#d4b475] transition-colors"
                  >
                    Contact
                  </button>
                </li>
                <li>
                  <a
                    href={PROFILE.resumePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#d4b475] transition-colors"
                  >
                    Resume PDF
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#786d6d] mb-4">
                Status
              </h3>
              <ul className="space-y-2.5 text-[#cfc7c0]">
                <li>Open for engineering roles</li>
                <li>{PROFILE.location} (IST)</li>
                <li className="tabular-nums text-[#a69a9a]">
                  Local time {timeStr || '—'}
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#786d6d]">
            <span>© 2026 {PROFILE.fullName}. All rights reserved.</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="hover:text-[#ece8e4] transition-colors"
            >
              Back to top ↑
            </button>
          </div>
        </div>
      </footer>

      {/* Floating Scroll-Progress Back-to-Top Button */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        className={`fixed bottom-6 right-6 z-30 w-12 h-12 rounded-full bg-[var(--panel)] border border-[var(--line)] shadow-lg flex items-center justify-center text-[var(--fg)] transition-all duration-300 ${
          scrollPct > 0.12
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <svg className="absolute inset-0 -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
          <circle
            cx="24"
            cy="24"
            r="22"
            fill="none"
            stroke="var(--line)"
            strokeWidth="1.5"
          />
          <circle
            cx="24"
            cy="24"
            r="22"
            fill="none"
            stroke="#d4b475"
            strokeWidth="2"
            strokeDasharray={circumference}
            strokeDashoffset={circumference * (1 - scrollPct)}
            strokeLinecap="round"
          />
        </svg>
        <ArrowUp className="w-4 h-4 relative z-10" />
      </button>
    </>
  );
};
