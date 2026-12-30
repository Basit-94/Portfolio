import React, { useState } from 'react';
import { ArrowUpRight, Sparkles, Terminal } from 'lucide-react';
import { DOORS, type DoorId, type DoorSpec } from '../data/portfolioData';
import { soundManager } from '../utils/audio';

interface DoorsSectionProps {
  onSelectDoor: (doorId: DoorId) => void;
}

export const DoorsSection: React.FC<DoorsSectionProps> = ({ onSelectDoor }) => {
  const [activeDoor, setActiveDoor] = useState<DoorSpec>(DOORS[0]);
  const [secretRevealed, setSecretRevealed] = useState(false);

  const visibleDoors = secretRevealed ? DOORS : DOORS.filter((d) => !d.secret);

  return (
    <section id="works" className="relative scroll-mt-16 overflow-hidden">
      {/* Wall Section */}
      <div className="doors-wall-bg pt-20 sm:pt-24 pb-0 relative">
        <div className="max-w-[88rem] mx-auto px-5 sm:px-8 lg:px-14">
          {/* Header + Live Door Info Panel */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 sm:mb-14">
            <div className="max-w-xl">
              <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[var(--muted)] mb-3">
                My work, one door per discipline
              </p>
              <h2 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-[-0.03em] leading-[1.06] text-[var(--fg)]">
                Magic happens
                <br />
                behind the doors.
              </h2>
            </div>

            {/* Active door summary card */}
            <div className="lg:max-w-md w-full rounded-2xl border border-[var(--line)] bg-[var(--panel)]/75 backdrop-blur-md p-5 transition-all">
              <div className="flex items-center justify-between gap-3 mb-2">
                <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--muted)]">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: activeDoor.color }}
                  />
                  {activeDoor.navLabel}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    soundManager.playClick();
                    onSelectDoor(activeDoor.id);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--fg)] hover:text-[#a4552c] dark:hover:text-[#d4b475] transition-colors"
                >
                  <span>Enter</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <h3 className="text-base font-semibold text-[var(--fg)] mb-1">
                {activeDoor.tagline}
              </h3>
              <p className="text-xs text-[var(--muted)] leading-relaxed">
                {activeDoor.description}
              </p>
            </div>
          </div>

          {/* Arched Fluted Doors Row */}
          <div
            className={`grid gap-6 sm:gap-8 lg:gap-9 items-end ${
              secretRevealed
                ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5'
                : 'grid-cols-2 lg:grid-cols-4'
            }`}
          >
            {visibleDoors.map((door) => {
              const isSelected = activeDoor.id === door.id;
              return (
                <button
                  key={door.id}
                  type="button"
                  onMouseEnter={() => setActiveDoor(door)}
                  onFocus={() => setActiveDoor(door)}
                  onClick={() => {
                    soundManager.playClick();
                    onSelectDoor(door.id);
                  }}
                  aria-label={`Open the ${door.navLabel} door`}
                  className="door-card group relative flex flex-col items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4b475] rounded-t-full"
                >
                  {/* Warm Light Spill on Hover (behind frame) */}
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-[110%] h-8 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{ background: door.spillColor }}
                  />

                  {/* White/Trim Arched Casing */}
                  <div className="door-arch-frame w-full p-2.5 sm:p-3 pb-0 relative">
                    {/* Inner Dark Jamb Opening */}
                    <div
                      className="door-arch-inner relative w-full aspect-[1/1.55] overflow-hidden"
                      style={{
                        background:
                          'radial-gradient(circle at 55% 45%, #2e2926 0%, #0f0d0c 78%)',
                      }}
                    >
                      {/* Light peeking from inside room */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 opacity-0 group-hover:opacity-90 transition-opacity duration-500 flex items-center justify-end pr-3"
                        style={{
                          background: `radial-gradient(circle at 80% 50%, ${door.spillColor}, transparent 70%)`,
                        }}
                      >
                        <ArrowUpRight className="w-6 h-6 text-[#f0ece9]/90" />
                      </div>

                      {/* Fluted Arched Door Slab */}
                      <div
                        className="door-slab absolute inset-0 overflow-hidden"
                        style={{
                          backgroundColor: door.color,
                          backgroundImage: `linear-gradient(180deg, ${door.color} 0%, ${door.colorDark} 100%)`,
                        }}
                      >
                        {/* Vertical flutes texture */}
                        <div className="door-flutes absolute inset-0 opacity-85" />

                        {/* Brass Nameplate */}
                        <div className="relative z-10 mx-auto mt-[30%] w-[78%] py-2 sm:py-2.5 px-2 rounded-[4px] brass-plate text-center border border-[#7d6129]/40">
                          <span className="absolute left-1.5 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-[#6d5320]/70" />
                          <span className="absolute right-1.5 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-[#6d5320]/70" />
                          <span className="block text-[9px] sm:text-[11px] font-bold tracking-[0.09em] leading-tight text-[#1a1818]">
                            {door.plateTop}
                          </span>
                          <span className="block text-[9px] sm:text-[11px] font-bold tracking-[0.09em] leading-tight text-[#1a1818]">
                            {door.plateBottom}
                          </span>
                        </div>

                        {/* Subtle Door Icon for Secret Terminal Door */}
                        {door.secret && (
                          <div className="relative z-10 flex justify-center mt-5 text-[#d4b475]">
                            <Terminal className="w-5 h-5" />
                          </div>
                        )}

                        {/* Brass Lever Handle + Keyhole */}
                        <div className="relative z-10 mt-[22%] ml-auto mr-[16%] flex flex-col items-end gap-2">
                          <div className="relative flex items-center justify-end">
                            {/* Lever arm */}
                            <span className="door-lever origin-right w-8 sm:w-11 h-2 sm:h-2.5 rounded-full brass-hardware transition-transform duration-300 -mr-2" />
                            {/* Rosette */}
                            <span className="w-4 sm:w-5 h-4 sm:h-5 rounded-full brass-hardware border border-[#6e5421]/40" />
                          </div>
                          {/* Keyhole escutcheon */}
                          <span className="w-2.5 sm:w-3 h-4 sm:h-5 rounded-full brass-hardware border border-[#6e5421]/40 mr-[3px] flex items-center justify-center">
                            <span className="w-[3px] h-2 bg-[#1a1818]/80 rounded-full" />
                          </span>
                        </div>

                        {/* Active indicator ring */}
                        {isSelected && (
                          <span className="sr-only">(currently highlighted)</span>
                        )}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Baseboard Molding */}
        <div
          aria-hidden="true"
          className="h-4 sm:h-5 w-full border-t border-black/5 shadow-md"
          style={{ background: 'var(--trim)' }}
        />
      </div>

      {/* Floor Band + Secret Door Unlock Trigger */}
      <div className="doors-floor-bg border-t border-[var(--line)] py-6 sm:py-8">
        <div className="max-w-[88rem] mx-auto px-5 sm:px-8 lg:px-14 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            {DOORS.filter((d) => !d.secret).map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => {
                  soundManager.playClick();
                  setActiveDoor(d);
                  onSelectDoor(d.id);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all ${
                  activeDoor.id === d.id
                    ? 'bg-[var(--btn-bg)] text-[var(--btn-fg)] border-transparent'
                    : 'bg-[var(--chip-bg)] text-[var(--muted)] border-[var(--chip-line)] hover:text-[var(--fg)]'
                }`}
              >
                {d.navLabel}
              </button>
            ))}
          </div>

          {/* Toggle secret 5th door */}
          <button
            type="button"
            onClick={() => {
              soundManager.playClick();
              setSecretRevealed((prev) => !prev);
            }}
            className="inline-flex items-center gap-2 text-xs font-mono text-[var(--muted)] hover:text-[var(--fg)] transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#a4552c] dark:text-[#d4b475]" />
            <span>
              {secretRevealed
                ? 'Hide secret 5th door'
                : 'Psst — reveal the secret 5th door'}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};
