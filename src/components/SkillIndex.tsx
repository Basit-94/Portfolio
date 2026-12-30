import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SKILL_GROUPS, type DoorId } from '../data/portfolioData';
import { soundManager } from '../utils/audio';

interface SkillIndexProps {
  onSelectDoor: (doorId: Exclude<DoorId, 'terminal'>) => void;
}

const GROUP_TO_DOOR: Record<string, Exclude<DoorId, 'terminal'>> = {
  backend: 'backend',
  fullstack: 'full-stack',
  'data-ai': 'ai-systems',
  'cloud-cs': 'algorithms',
};

export const SkillIndex: React.FC<SkillIndexProps> = ({ onSelectDoor }) => {
  return (
    <section
      id="skills"
      className="py-24 sm:py-28 bg-[var(--panel)] border-t border-[var(--line)] scroll-mt-16"
    >
      <div className="max-w-[88rem] mx-auto px-5 sm:px-8 lg:px-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[var(--muted)] mb-2">
              Technical index
            </p>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.06] text-[var(--fg)]">
              Stack &amp; craft.
            </h2>
          </div>
          <p className="text-sm text-[var(--muted)] max-w-md leading-relaxed">
            Click any skill track to open its dedicated page with projects, architecture, and live previews.
          </p>
        </div>

        <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {SKILL_GROUPS.map((group) => {
            const targetDoor = GROUP_TO_DOOR[group.id] ?? 'full-stack';
            return (
              <div
                key={group.id}
                role="button"
                tabIndex={0}
                onClick={() => {
                  soundManager.playClick();
                  onSelectDoor(targetDoor);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    soundManager.playClick();
                    onSelectDoor(targetDoor);
                  }
                }}
                className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4b475] rounded-xl transition-colors"
              >
                <div className="lg:col-span-4 flex items-start gap-5">
                  <span className="text-xs font-mono text-[var(--muted)] pt-1.5 tabular-nums">
                    {group.index}
                  </span>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-semibold text-[var(--fg)] tracking-tight group-hover:text-[var(--accent)] transition-colors flex items-center gap-2">
                      <span>{group.title}</span>
                      <ArrowUpRight className="w-4 h-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </h3>
                    <span className="inline-block mt-1.5 text-[11px] font-mono uppercase tracking-wider text-[var(--muted)]">
                      {group.badge} · Open page →
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {group.items.map((item) => (
                    <div
                      key={item.name}
                      className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] px-4 py-3.5 transition-colors group-hover:border-[var(--accent)]/40"
                    >
                      <p className="text-sm font-semibold text-[var(--fg)]">{item.name}</p>
                      <p className="text-xs text-[var(--muted)] mt-0.5 font-mono">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
