import React, { useEffect } from 'react';
import { X, ExternalLink, Trophy, CheckCircle2, ArrowRight } from 'lucide-react';
import { DOORS, PROJECTS, type DoorId } from '../data/portfolioData';
import { GithubIcon } from './Icons';
import { soundManager } from '../utils/audio';

interface DoorWorkModalProps {
  doorId: Exclude<DoorId, 'terminal'> | null;
  onClose: () => void;
  onSwitchDoor: (doorId: Exclude<DoorId, 'terminal'>) => void;
  onOpenTerminal: () => void;
}

export const DoorWorkModal: React.FC<DoorWorkModalProps> = ({
  doorId,
  onClose,
  onSwitchDoor,
  onOpenTerminal,
}) => {
  useEffect(() => {
    if (!doorId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [doorId, onClose]);

  if (!doorId) return null;

  const door = DOORS.find((d) => d.id === doorId)!;
  const projects = PROJECTS.filter((p) => p.doorId === doorId);
  const siblingDoors = DOORS.filter(
    (d): d is typeof d & { id: Exclude<DoorId, 'terminal'> } => !d.secret
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${door.navLabel} projects`}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/65 backdrop-blur-sm p-0 sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-[var(--panel)] border border-[var(--line)] shadow-2xl animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Colored Discipline Header Banner */}
        <div
          className="relative px-6 sm:px-10 pt-8 pb-8 text-[#f0ece9]"
          style={{
            background: `linear-gradient(135deg, ${door.color} 0%, ${door.colorDark} 100%)`,
          }}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close room"
            className="absolute top-6 right-6 w-10 h-10 rounded-full bg-black/25 hover:bg-black/40 border border-white/15 flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-white/70 mb-2">
            Behind the door · {door.navLabel}
          </p>
          <h3 className="text-2xl sm:text-4xl font-semibold tracking-tight leading-tight max-w-2xl">
            {door.tagline}
          </h3>
          <p className="text-sm text-white/80 mt-2 max-w-2xl leading-relaxed">
            {door.description}
          </p>

          {/* Door switcher pills */}
          <div className="flex flex-wrap items-center gap-2 mt-6">
            {siblingDoors.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => {
                  soundManager.playClick();
                  onSwitchDoor(d.id);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                  d.id === doorId
                    ? 'bg-[#f0ece9] text-[#1a1818] font-semibold'
                    : 'bg-black/20 text-white/85 hover:bg-black/35 border border-white/15'
                }`}
              >
                {d.navLabel}
              </button>
            ))}
          </div>
        </div>

        {/* Projects List */}
        <div className="p-6 sm:p-10 space-y-6">
          {projects.map((project) => (
            <article
              key={project.id}
              className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-6 sm:p-7 space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                  {project.award && (
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#d4b475]/20 border border-[#d4b475]/50 text-[#7c5c1f] dark:text-[#ebd39d] text-xs font-semibold mb-3">
                      <Trophy className="w-3.5 h-3.5" />
                      <span>{project.award}</span>
                    </div>
                  )}
                  <h4 className="text-xl sm:text-2xl font-semibold text-[var(--fg)] tracking-tight">
                    {project.title}
                  </h4>
                  <p className="text-xs font-mono text-[var(--muted)] mt-1">
                    {project.subtitle}
                  </p>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[var(--line)] text-xs font-medium text-[var(--fg)] hover:bg-[var(--surface)] transition-colors"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      <span>Code</span>
                    </a>
                  )}
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-transform hover:scale-[1.03]"
                      style={{
                        background: 'var(--btn-bg)',
                        color: 'var(--btn-fg)',
                      }}
                    >
                      <span>Live App</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>

              <p className="text-sm text-[var(--fg)]/85 leading-relaxed">
                {project.longDescription}
              </p>

              {/* Architecture Highlights */}
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {project.architecturePoints.map((pt, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-xs text-[var(--muted)] bg-[var(--panel)] p-3 rounded-xl border border-[var(--line)]"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-[#7a8670]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-[var(--surface)]/70 border border-[var(--line)] text-[var(--fg)]/80"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}

          {/* Bottom helper bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-[var(--line)] text-xs text-[var(--muted)]">
            <span>Prefer the keyboard? Explore everything in the interactive shell.</span>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenTerminal();
              }}
              className="inline-flex items-center gap-1.5 font-mono font-semibold text-[var(--fg)] hover:text-[#a4552c] dark:hover:text-[#d4b475] transition-colors"
            >
              <span>Open Terminal (⌘K)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
