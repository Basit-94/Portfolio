import React, { useEffect } from 'react';
import { ArrowLeft, ExternalLink, Terminal, Trophy } from 'lucide-react';
import { DOORS, PROJECTS, type DoorId, type ProjectItem } from '../data/portfolioData';
import { GithubIcon } from './Icons';
import { soundManager } from '../utils/audio';

interface DoorRoomPageProps {
  doorId: Exclude<DoorId, 'terminal'>;
  onBack: () => void;
  onSwitchDoor: (doorId: Exclude<DoorId, 'terminal'>) => void;
  onOpenTerminal: () => void;
}

const MonitorScreenPreview: React.FC<{ project: ProjectItem }> = ({ project }) => {
  if (project.videoUrl) {
    return (
      <video
        muted
        loop
        autoPlay
        playsInline
        poster={project.posterUrl}
        src={project.videoUrl}
        className="w-full h-full object-cover"
      />
    );
  }

  if (project.id === 'wapsi') {
    return (
      <div className="w-full h-full bg-[#101419] text-[#f0ece9] p-4 sm:p-5 flex flex-col justify-between font-sans">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="text-[11px] font-bold tracking-wide">WAPSI · वापसी</span>
          </div>
          <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-300">
            TOP 250 / 13,000+
          </span>
        </div>

        <div className="space-y-2.5 my-auto">
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-[10px] sm:text-[11px] text-white/85 max-w-[85%]">
            Namaste! I&apos;m <strong className="text-amber-300">Munshi ji</strong>. I parsed your
            Form 16 — switching to New Regime saves you <strong>₹18,400</strong>.
          </div>
          <div className="p-2.5 rounded-xl bg-cyan-500/15 border border-cyan-400/30 text-[10px] sm:text-[11px] text-cyan-100 max-w-[78%] ml-auto text-right">
            Compare Old vs New in Hindi &amp; verify 87A rebate.
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10 font-mono text-[9px]">
          <div className="p-2 rounded-lg bg-white/5">
            <div className="text-white/50">LANGUAGES</div>
            <div className="text-white font-bold text-xs">23 Indic</div>
          </div>
          <div className="p-2 rounded-lg bg-white/5">
            <div className="text-white/50">TAX SAVED</div>
            <div className="text-emerald-300 font-bold text-xs">₹18.4k</div>
          </div>
          <div className="p-2 rounded-lg bg-white/5">
            <div className="text-white/50">ENGINE</div>
            <div className="text-amber-300 font-bold text-xs">Form 16</div>
          </div>
        </div>
      </div>
    );
  }

  if (project.id === 'regdiff') {
    return (
      <div className="w-full h-full bg-[#141316] text-[#e8e4e0] p-4 sm:p-5 flex flex-col font-mono text-[10px]">
        <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-3">
          <span className="text-[#d9c6c6] font-semibold">regdiff · statutory-diff.ast</span>
          <span className="text-emerald-400">● 2 clauses changed</span>
        </div>
        <div className="space-y-2 flex-1">
          <div className="p-2 rounded bg-white/5 text-white/60">
            @@ Section 14(b) — Compliance Threshold @@
          </div>
          <div className="p-2 rounded bg-red-500/15 border-l-2 border-red-400 text-red-200">
            - filing_window_days: 45
          </div>
          <div className="p-2 rounded bg-emerald-500/15 border-l-2 border-emerald-400 text-emerald-200">
            + filing_window_days: 30  // revised circular
          </div>
          <div className="p-2 rounded bg-amber-500/10 border-l-2 border-amber-400 text-amber-200">
            ! audit_impact: HIGH · update enclave rules
          </div>
        </div>
      </div>
    );
  }

  if (project.id === 'zetheta-httpe') {
    return (
      <div className="w-full h-full bg-[#111513] text-[#e8e4e0] p-4 sm:p-5 flex flex-col justify-between font-mono text-[10px]">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <span className="text-[#b8caa8] font-semibold">HTTPE · Transaction Pipeline</span>
          <span className="text-emerald-400">OCC LOCK ACTIVE</span>
        </div>
        <div className="grid grid-cols-3 gap-2 items-center my-auto text-center">
          <div className="p-3 rounded-xl bg-white/5 border border-white/10">
            <div className="text-white/50 text-[9px]">INGEST</div>
            <div className="text-white font-bold mt-1">Spring Boot</div>
          </div>
          <div className="p-3 rounded-xl bg-[#7a8670]/25 border border-[#7a8670]/50">
            <div className="text-[#d2e0c5] text-[9px]">STREAM</div>
            <div className="text-white font-bold mt-1">Kafka</div>
          </div>
          <div className="p-3 rounded-xl bg-white/5 border border-white/10">
            <div className="text-white/50 text-[9px]">COMMIT</div>
            <div className="text-white font-bold mt-1">CockroachDB</div>
          </div>
        </div>
        <div className="flex items-center justify-between text-[9px] text-white/60 border-t border-white/10 pt-2">
          <span>Redis Idempotency Guard: ON</span>
          <span className="text-emerald-300">0 double-charges</span>
        </div>
      </div>
    );
  }

  if (project.id === 'foreverinvites') {
    return (
      <div className="w-full h-full bg-[#faf6f1] text-[#2b211c] p-4 sm:p-5 flex flex-col justify-between font-sans">
        <div className="flex items-center justify-between border-b border-[#2b211c]/10 pb-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#b8864b]" />
            <span className="text-[11px] font-bold tracking-wide">FOREVER INVITES</span>
          </div>
          <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-[#b8864b]/15 text-[#7d5728]">
            foreverinvites.in
          </span>
        </div>

        <div className="text-center space-y-2 my-auto px-2">
          <p className="text-[9px] uppercase tracking-[0.22em] text-[#8a7060]">
            Together with their families
          </p>
          <p className="text-xl sm:text-2xl font-semibold tracking-tight text-[#2b211c]">
            Aarav &amp; Meera
          </p>
          <p className="text-[10px] text-[#6d584b]">
            3D Reveal · Live RSVP · Google Maps · Music
          </p>
          <div className="inline-flex items-center gap-1.5 mt-1 px-3 py-1 rounded-full bg-[#2b211c] text-[#faf6f1] text-[9px] font-semibold">
            <span>Share on WhatsApp →</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#2b211c]/10 font-mono text-[9px]">
          <div className="p-1.5 rounded-lg bg-[#efe7de]">
            <div className="text-[#8a7060]">STUDIO</div>
            <div className="font-bold text-[#2b211c]">Canvas Editor</div>
          </div>
          <div className="p-1.5 rounded-lg bg-[#efe7de]">
            <div className="text-[#8a7060]">DATA</div>
            <div className="font-bold text-[#2b211c]">Drizzle + DB</div>
          </div>
          <div className="p-1.5 rounded-lg bg-[#efe7de]">
            <div className="text-[#8a7060]">DEPLOY</div>
            <div className="font-bold text-[#2b211c]">Edge Worker</div>
          </div>
        </div>
      </div>
    );
  }

  if (project.id === 'aura-attendance') {
    return (
      <div className="w-full h-full bg-[#171216] text-[#ece8e4] p-4 sm:p-5 flex flex-col justify-between font-sans">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <span className="text-xs font-semibold">Aura-Attendance</span>
          <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
            API · 28ms
          </span>
        </div>
        <div className="space-y-2 my-auto font-mono text-[10px]">
          {[
            { name: 'CS-204 · Morning Lab', status: '94% Present' },
            { name: 'CS-301 · DBMS Lecture', status: '91% Present' },
            { name: 'CS-402 · Algorithms', status: '97% Present' },
          ].map((row) => (
            <div
              key={row.name}
              className="flex items-center justify-between p-2.5 rounded-lg bg-white/5 border border-white/10"
            >
              <span>{row.name}</span>
              <span className="text-emerald-300">{row.status}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#1a1512] text-[#ece8e4] p-4 sm:p-5 flex flex-col justify-between font-mono text-[10px]">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <span className="text-[#e6b394] font-semibold">{project.title.split('—')[0]}</span>
        <span className="text-white/50">LIVE PREVIEW</span>
      </div>
      <div className="space-y-1.5 my-auto text-white/80">
        <div>
          <span className="text-[#d4b475]">$</span> complexity: O(N log N) · space: O(N)
        </div>
        <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-[9px] leading-relaxed">
          {project.architecturePoints[0]}
        </div>
      </div>
      <div className="flex flex-wrap gap-1.5 border-t border-white/10 pt-2">
        {project.techStack.slice(0, 4).map((t) => (
          <span key={t} className="px-2 py-0.5 rounded bg-white/10 text-[9px]">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
};

export const DoorRoomPage: React.FC<DoorRoomPageProps> = ({
  doorId,
  onBack,
  onSwitchDoor,
  onOpenTerminal,
}) => {
  const door = DOORS.find((d) => d.id === doorId)!;
  const projects = PROJECTS.filter((p) => p.doorId === doorId);
  const siblingDoors = DOORS.filter(
    (d): d is typeof d & { id: Exclude<DoorId, 'terminal'> } => !d.secret
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onBack();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [doorId, onBack]);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)] relative">
      {/* Room Entry Glow Fade Veil (exact reference effect) */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-50 pointer-events-none room-glow-veil"
        style={{ background: 'var(--room)' }}
      />

      {/* Sticky Top Room Navigation */}
      <header className="sticky top-0 z-40 bg-[var(--bg)]/85 backdrop-blur-md border-b border-[var(--line)]">
        <div className="max-w-[88rem] mx-auto px-5 sm:px-8 lg:px-14 h-[4.5rem] flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => {
              soundManager.playClick();
              onBack();
            }}
            className="inline-flex items-center gap-2 h-10 px-4 rounded-full border border-[var(--line)] text-xs sm:text-sm font-medium hover:bg-[var(--chip-bg-h)] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to the doors</span>
          </button>

          <nav className="hidden md:flex items-center gap-1.5" aria-label="Rooms">
            {siblingDoors.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => {
                  soundManager.playClick();
                  onSwitchDoor(d.id);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs transition-all ${
                  d.id === doorId
                    ? 'bg-[var(--btn-bg)] text-[var(--btn-fg)] font-semibold'
                    : 'text-[var(--muted)] hover:text-[var(--fg)]'
                }`}
              >
                {d.navLabel}
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => {
              soundManager.playClick();
              onOpenTerminal();
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[var(--line)] text-xs font-mono text-[var(--muted)] hover:text-[var(--fg)] transition-colors"
          >
            <Terminal className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">⌘K</span>
          </button>
        </div>
      </header>

      {/* Main Inside-the-Room Content */}
      <main className="max-w-[88rem] mx-auto px-5 sm:px-8 lg:px-14 pt-12 sm:pt-16 pb-24">
        {/* Big Editorial Intro */}
        <section className="pb-14 sm:pb-16 space-y-5">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-[var(--accent)]">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: door.color }}
            />
            <span>Inside room · {projects.length} projects</span>
          </div>

          <h1 className="text-[clamp(2.5rem,7.2vw,6rem)] font-semibold tracking-[-0.03em] leading-[0.96] text-[var(--fg)]">
            {door.navLabel}
          </h1>

          <p className="max-w-[54ch] text-base sm:text-lg text-[var(--muted)] leading-relaxed">
            {door.description}
          </p>
        </section>

        {/* Sticky Stacked Cards with 3D Desktop PC Monitors */}
        <section className="relative space-y-12 sm:space-y-16 pb-16" aria-label="Projects">
          {projects.map((project, idx) => {
            const isFlipped = idx % 2 === 1;
            return (
              <article
                key={project.id}
                style={{ ['--card-idx' as string]: idx }}
                className={`room-card ${isFlipped ? 'flip' : ''}`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center p-7 sm:p-10 lg:p-12 min-h-[480px] sm:min-h-[540px]">
                  {/* Info Column */}
                  <div
                    className={`lg:col-span-5 space-y-4 ${isFlipped ? 'lg:order-2' : ''}`}
                  >
                    <div className="flex items-center gap-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
                      <span className="opacity-50">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="w-5 h-[1px] bg-current opacity-45" />
                      <span>{project.category}</span>
                    </div>

                    {project.award && (
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#d4b475]/20 border border-[#d4b475]/50 text-[#7c5c1f] dark:text-[#ebd39d] text-xs font-semibold">
                        <Trophy className="w-3.5 h-3.5" />
                        <span>{project.award}</span>
                      </div>
                    )}

                    <h2 className="text-2xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.04] text-[var(--fg)]">
                      {project.title}
                    </h2>

                    <p className="text-sm font-medium text-[var(--fg)]/70">
                      {project.subtitle}
                    </p>

                    <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--fg)]/75 max-w-[44ch]">
                      {project.description}
                    </p>

                    {/* Tags */}
                    <ul className="flex flex-wrap gap-2 pt-1">
                      {project.techStack.map((tech) => (
                        <li
                          key={tech}
                          className="px-3 py-1 rounded-full border border-[var(--line)] text-xs font-medium text-[var(--fg)]/80"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>

                    {/* Links */}
                    <div className="flex flex-wrap items-center gap-3 pt-3">
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold transition-transform hover:scale-[1.03]"
                          style={{
                            background: 'var(--btn-bg)',
                            color: 'var(--btn-fg)',
                          }}
                        >
                          <span>Open live app</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[var(--line)] text-xs font-medium text-[var(--fg)] hover:bg-[var(--chip-bg-h)] transition-colors"
                        >
                          <GithubIcon className="w-3.5 h-3.5" />
                          <span>View source</span>
                        </a>
                      )}
                    </div>

                    <p className="inline-flex items-center gap-2 text-xs text-[var(--muted)] pt-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#7a8670]" />
                      {project.videoUrl
                        ? 'Screen recording of the build'
                        : 'Interactive preview · ready for video recording'}
                    </p>
                  </div>

                  {/* 3D Side-On Desktop PC Monitor Stage */}
                  <div className={`lg:col-span-7 ${isFlipped ? 'lg:order-1' : ''}`}>
                    <div className="mon-stage">
                      <div className="mon">
                        <div className="mon__body">
                          <div className="mon__screen">
                            <MonitorScreenPreview project={project} />
                          </div>
                        </div>
                        <div className="mon__neck" />
                        <div className="mon__foot" />
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </section>

        {/* Bottom Back CTA */}
        <div className="pt-8 border-t border-[var(--line)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => {
              soundManager.playClick();
              onBack();
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[var(--line)] text-sm font-medium hover:bg-[var(--chip-bg-h)] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to all doors</span>
          </button>

          <span className="text-xs font-mono text-[var(--muted)]">
            Tip: Drop any .mp4 into public/videos/ to play it inside the PC monitor
          </span>
        </div>
      </main>
    </div>
  );
};
