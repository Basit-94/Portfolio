import React, { useEffect, useRef, useState } from 'react';
import { MapPin } from 'lucide-react';
import { STORY_CHAPTERS } from '../data/portfolioData';

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

export const StoryTimeline: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.index);
            if (!Number.isNaN(idx)) setActiveIndex(idx);
          }
        });
      },
      { rootMargin: '-38% 0px -45% 0px', threshold: 0.05 }
    );

    itemRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const current = STORY_CHAPTERS[activeIndex] ?? STORY_CHAPTERS[0];
  const yearDigits = current.year.padStart(4, '0').split('');
  const progressPct = ((activeIndex + 1) / STORY_CHAPTERS.length) * 100;

  return (
    <section
      id="story"
      className="relative scroll-mt-16 py-24 sm:py-32 bg-[var(--bg)] border-t border-[var(--line)]"
    >
      <div className="max-w-[88rem] mx-auto px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky Left Column: Title + Rolling Odometer Year */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[var(--muted)] mb-2">
                My story
              </p>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.06] text-[var(--fg)]">
                Let&apos;s go back
                <br />
                in time.
              </h2>
            </div>

            {/* 4-Digit Mechanical Odometer */}
            <div
              className="flex items-center gap-1 select-none"
              aria-label={`Year ${current.year}`}
            >
              {yearDigits.map((digitChar, pos) => {
                const digit = Number(digitChar);
                return (
                  <div
                    key={pos}
                    className="h-[4.75rem] sm:h-[6.5rem] w-[3.1rem] sm:w-[4.15rem] overflow-hidden rounded-xl bg-[var(--panel)] border border-[var(--line)] shadow-sm relative"
                  >
                    <div
                      className="flex flex-col transition-transform duration-700"
                      style={{
                        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                        transform: `translateY(-${digit * 10}%)`,
                      }}
                    >
                      {DIGITS.map((d) => (
                        <span
                          key={d}
                          className="h-[4.75rem] sm:h-[6.5rem] flex items-center justify-center text-[3.5rem] sm:text-[4.85rem] font-bold tracking-tight tabular-nums text-[var(--fg)] leading-none"
                        >
                          {d}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="text-xs font-mono uppercase tracking-[0.14em] text-[var(--muted)]">
              {current.when}
            </p>

            {/* Progress Meter */}
            <div className="space-y-2.5 max-w-xs">
              <div className="flex items-baseline gap-1.5 font-mono text-xs tabular-nums">
                <span className="text-[var(--fg)] font-bold">
                  {String(activeIndex + 1).padStart(2, '0')}
                </span>
                <span className="text-[var(--muted)]">
                  / {String(STORY_CHAPTERS.length).padStart(2, '0')}
                </span>
              </div>
              <div className="h-[2px] w-full bg-[var(--line)] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[var(--fg)] transition-all duration-500"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          </div>

          {/* Right Column: Scrollable Story Chapters */}
          <div className="lg:col-span-7 relative">
            {/* Vertical Rail */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute left-3 top-3 bottom-3 w-[1px] bg-[var(--line)]"
            />

            <ol className="space-y-10 sm:space-y-14">
              {STORY_CHAPTERS.map((chapter, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <li
                    key={chapter.id}
                    data-index={idx}
                    ref={(el) => {
                      itemRefs.current[idx] = el;
                    }}
                    className={`relative sm:pl-12 transition-opacity duration-500 ${
                      isActive ? 'opacity-100' : 'opacity-65 hover:opacity-100'
                    }`}
                  >
                    {/* Rail dot */}
                    <span
                      aria-hidden="true"
                      className={`hidden sm:block absolute left-[7px] top-7 w-[11px] h-[11px] rounded-full border-2 transition-all duration-300 ${
                        isActive
                          ? 'bg-[#a4552c] dark:bg-[#d4b475] border-[#a4552c] dark:border-[#d4b475] scale-125'
                          : 'bg-[var(--bg)] border-[var(--muted)]'
                      }`}
                    />

                    <article className="rounded-3xl border border-[var(--line)] bg-[var(--panel)] p-6 sm:p-8 shadow-sm transition-shadow hover:shadow-md">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[var(--muted)]">
                          {chapter.when}
                        </span>
                        {chapter.badge && (
                          <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-[#d4b475]/20 border border-[#d4b475]/45 text-[#7a5a1c] dark:text-[#ebd39d]">
                            {chapter.badge}
                          </span>
                        )}
                      </div>

                      <h3 className="text-xl sm:text-2xl font-semibold text-[var(--fg)] tracking-tight">
                        {chapter.role}
                      </h3>

                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[var(--muted)] mt-1 mb-5 font-mono">
                        <span className="text-[var(--fg)]/85 font-medium">{chapter.org}</span>
                        <span>•</span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {chapter.location}
                        </span>
                      </div>

                      <ul className="space-y-2.5">
                        {chapter.bullets.map((b, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-3 text-sm text-[var(--fg)]/80 leading-relaxed"
                          >
                            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--accent)] flex-shrink-0" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};
