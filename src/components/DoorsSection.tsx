import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles, Terminal } from 'lucide-react';
import { DOORS, type DoorId } from '../data/portfolioData';
import { soundManager } from '../utils/audio';

interface DoorsSectionProps {
  onEnterDoor: (doorId: DoorId) => void;
}

export const DoorsSection: React.FC<DoorsSectionProps> = ({ onEnterDoor }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const dragStartX = useRef<number | null>(null);

  const [secretRevealed, setSecretRevealed] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [openingDoorId, setOpeningDoorId] = useState<DoorId | null>(null);
  const [passageColor, setPassageColor] = useState<string | null>(null);

  const visibleDoors = secretRevealed ? DOORS : DOORS.filter((d) => !d.secret);
  const maxIndex = visibleDoors.length - 1;
  const activeDoor = visibleDoors[Math.min(activeIndex, maxIndex)] ?? visibleDoors[0];

  // Scroll-linked shifting between doors inside the pinned corridor
  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el || openingDoorId) return;
      const rect = el.getBoundingClientRect();
      const scrollable = el.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;

      const progress = Math.max(0, Math.min(1, -rect.top / scrollable));
      const nextIdx = Math.min(maxIndex, Math.round(progress * maxIndex));
      setActiveIndex(nextIdx);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [maxIndex, openingDoorId]);

  const jumpToDoor = (idx: number) => {
    const clamped = Math.max(0, Math.min(maxIndex, idx));
    soundManager.playClick();
    setActiveIndex(clamped);

    // Keep vertical scroll position aligned with the selected door
    const el = sectionRef.current;
    if (el) {
      const scrollable = el.offsetHeight - window.innerHeight;
      if (scrollable > 0) {
        const targetTop =
          el.offsetTop + (maxIndex > 0 ? (clamped / maxIndex) * scrollable : 0);
        window.scrollTo({ top: targetTop, behavior: 'smooth' });
      }
    }
  };

  const handleOpenDoor = (doorId: DoorId, idx: number) => {
    if (openingDoorId) return;

    // If user clicks an adjacent side door, slide it to center first
    if (idx !== activeIndex) {
      jumpToDoor(idx);
      return;
    }

    const door = visibleDoors[idx];
    soundManager.playClick();
    setOpeningDoorId(doorId);

    // After the door starts swinging open, trigger the expanding passage veil
    setTimeout(() => {
      setPassageColor(door.color);
    }, 340);

    // Enter inside the room once the walk-through zoom finishes
    setTimeout(() => {
      onEnterDoor(doorId);
      setTimeout(() => {
        setOpeningDoorId(null);
        setPassageColor(null);
      }, 220);
    }, 980);
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const dx = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(dx) > 55) {
      if (dx < 0 && activeIndex < maxIndex) jumpToDoor(activeIndex + 1);
      if (dx > 0 && activeIndex > 0) jumpToDoor(activeIndex - 1);
    }
  };

  return (
    <>
      <section
        id="works"
        ref={sectionRef}
        className="relative scroll-mt-0"
        style={{ height: `${visibleDoors.length * 75}vh` }}
        aria-label="My work, one door per discipline"
      >
        {/* Pinned Viewport Stage */}
        <div className="sticky top-0 h-[100svh] w-full flex flex-col justify-between overflow-hidden doors-wall-bg">
          {/* Top ambient color glow matching active door */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none transition-colors duration-700"
            style={{
              background: `radial-gradient(circle at 62% 52%, ${activeDoor.spillColor}, transparent 58%)`,
            }}
          />

          {/* Main Corridor Content */}
          <div className="relative z-10 flex-1 max-w-[88rem] w-full mx-auto px-5 sm:px-8 lg:px-14 pt-24 sm:pt-28 pb-0 flex flex-col lg:flex-row items-center lg:items-end justify-between gap-8 lg:gap-10">
            {/* Left Editorial Info Panel (updates as doors shift) */}
            <div className="lg:w-[38%] w-full lg:pb-14 text-left space-y-4">
              <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.2em] text-[var(--muted)]">
                <span>
                  {String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(visibleDoors.length).padStart(2, '0')}
                </span>
                <span className="w-8 h-[1px] bg-[var(--line)]" />
                <span>{activeDoor.navLabel}</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[2.95rem] font-semibold tracking-[-0.03em] leading-[1.06] text-[var(--fg)]">
                Magic happens
                <br />
                behind the doors.
              </h2>

              <div
                key={activeDoor.id}
                className="space-y-3 pt-1 animate-modal-in"
              >
                <p className="text-base sm:text-lg font-medium text-[var(--fg)]">
                  {activeDoor.tagline}
                </p>
                <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed max-w-md">
                  {activeDoor.description}
                </p>
                <ul className="space-y-1.5 pt-1 hidden sm:block">
                  {activeDoor.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-center gap-2 text-xs text-[var(--fg)]/80"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ backgroundColor: activeDoor.color }}
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Row */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => handleOpenDoor(activeDoor.id, activeIndex)}
                  className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full text-xs font-semibold text-[#f0ece9] transition-transform hover:scale-[1.03]"
                  style={{ backgroundColor: activeDoor.color }}
                >
                  <span>Enter {activeDoor.navLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </button>

                {/* Slide arrows */}
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={activeIndex === 0}
                    onClick={() => jumpToDoor(activeIndex - 1)}
                    aria-label="Previous door"
                    className="w-9 h-9 rounded-full border border-[var(--line)] bg-[var(--chip-bg)] flex items-center justify-center text-[var(--fg)] disabled:opacity-30 hover:bg-[var(--chip-bg-h)] transition-all"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    disabled={activeIndex === maxIndex}
                    onClick={() => jumpToDoor(activeIndex + 1)}
                    aria-label="Next door"
                    className="w-9 h-9 rounded-full border border-[var(--line)] bg-[var(--chip-bg)] flex items-center justify-center text-[var(--fg)] disabled:opacity-30 hover:bg-[var(--chip-bg-h)] transition-all"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Interactive Sliding Door Carousel */}
            <div
              className="lg:w-[60%] w-full flex-1 flex items-end justify-center relative select-none cursor-grab active:cursor-grabbing"
              onPointerDown={onPointerDown}
              onPointerUp={onPointerUp}
            >
              <div className="relative w-full h-[380px] sm:h-[460px] lg:h-[510px] flex items-end justify-center">
                {visibleDoors.map((door, idx) => {
                  const offset = idx - activeIndex;
                  const absOffset = Math.abs(offset);
                  const isCenter = offset === 0;
                  const isOpening = openingDoorId === door.id;

                  // Smooth horizontal shift & depth recession
                  const translateX = offset * 68;
                  const scale = isOpening
                    ? 1.18
                    : isCenter
                      ? 1
                      : absOffset === 1
                        ? 0.8
                        : 0.65;
                  const opacity = isOpening
                    ? 1
                    : isCenter
                      ? 1
                      : absOffset === 1
                        ? 0.55
                        : 0;
                  const zIndex = isOpening ? 40 : 20 - absOffset;

                  return (
                    <button
                      key={door.id}
                      type="button"
                      onClick={() => handleOpenDoor(door.id, idx)}
                      aria-label={
                        isCenter
                          ? `Open and enter the ${door.navLabel} door`
                          : `Shift to ${door.navLabel} door`
                      }
                      style={{
                        transform: `translateX(${translateX}%) scale(${scale})`,
                        opacity,
                        zIndex,
                        pointerEvents: absOffset > 1 ? 'none' : 'auto',
                        transition: isOpening
                          ? 'transform 0.85s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease'
                          : 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.45s ease',
                      }}
                      className="door-card group absolute bottom-0 w-[235px] sm:w-[290px] lg:w-[315px] origin-bottom focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4b475] rounded-t-full"
                    >
                      {/* Hover floor glow */}
                      {isCenter && (
                        <div
                          aria-hidden="true"
                          className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-[115%] h-10 blur-2xl rounded-full opacity-75 pointer-events-none"
                          style={{ background: door.spillColor }}
                        />
                      )}

                      {/* White/Trim Arched Casing */}
                      <div className="door-arch-frame w-full p-3 sm:p-3.5 pb-0 relative">
                        <div
                          className="door-arch-inner relative w-full aspect-[1/1.55] overflow-hidden"
                          style={{ background: 'var(--room)' }}
                        >
                          {/* Glowing room interior revealed when door opens */}
                          <div
                            className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center"
                            style={{
                              background: `radial-gradient(circle at 50% 45%, var(--room) 0%, ${door.spillColor} 100%)`,
                            }}
                          >
                            <span
                              className="text-[11px] font-mono uppercase tracking-[0.2em] mb-2"
                              style={{ color: 'var(--muted)' }}
                            >
                              Entering
                            </span>
                            <span
                              className="text-lg font-semibold tracking-tight"
                              style={{ color: 'var(--fg)' }}
                            >
                              {door.navLabel}
                            </span>
                          </div>

                          {/* Fluted Door Slab */}
                          <div
                            className={`door-slab absolute inset-0 overflow-hidden ${
                              isOpening ? 'opening' : ''
                            }`}
                            style={{
                              backgroundColor: door.color,
                              backgroundImage: `linear-gradient(180deg, ${door.color} 0%, ${door.colorDark} 100%)`,
                            }}
                          >
                            <div className="door-flutes absolute inset-0 opacity-85" />

                            {/* Brass Nameplate */}
                            <div className="relative z-10 mx-auto mt-[28%] w-[78%] py-2.5 sm:py-3 px-2 rounded-[4px] brass-plate text-center border border-[#7d6129]/40">
                              <span className="absolute left-1.5 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-[#6d5320]/70" />
                              <span className="absolute right-1.5 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-[#6d5320]/70" />
                              <span className="block text-[10px] sm:text-[12px] font-bold tracking-[0.09em] leading-tight text-[#1a1818]">
                                {door.plateTop}
                              </span>
                              <span className="block text-[10px] sm:text-[12px] font-bold tracking-[0.09em] leading-tight text-[#1a1818]">
                                {door.plateBottom}
                              </span>
                            </div>

                            {door.secret && (
                              <div className="relative z-10 flex justify-center mt-5 text-[#d4b475]">
                                <Terminal className="w-6 h-6" />
                              </div>
                            )}

                            {/* Brass Lever + Keyhole */}
                            <div className="relative z-10 mt-[22%] ml-auto mr-[16%] flex flex-col items-end gap-2">
                              <div className="relative flex items-center justify-end">
                                <span
                                  className={`door-lever origin-right w-10 sm:w-12 h-2.5 rounded-full brass-hardware transition-transform duration-300 -mr-2 ${
                                    isOpening ? 'opening' : ''
                                  }`}
                                />
                                <span className="w-5 h-5 rounded-full brass-hardware border border-[#6e5421]/40" />
                              </div>
                              <span className="w-3 h-5 rounded-full brass-hardware border border-[#6e5421]/40 mr-[3px] flex items-center justify-center">
                                <span className="w-[3px] h-2 bg-[#1a1818]/80 rounded-full" />
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Baseboard + Floor Controls */}
          <div className="relative z-20">
            <div
              aria-hidden="true"
              className="h-4 w-full border-t border-black/5 shadow-sm"
              style={{ background: 'var(--trim)' }}
            />
            <div className="doors-floor-bg border-t border-[var(--line)] py-4 sm:py-5">
              <div className="max-w-[88rem] mx-auto px-5 sm:px-8 lg:px-14 flex flex-wrap items-center justify-between gap-3">
                {/* Pagination Dots */}
                <div className="flex items-center gap-2" role="group" aria-label="Choose a door">
                  {visibleDoors.map((d, i) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => jumpToDoor(i)}
                      aria-label={`Shift to ${d.navLabel}`}
                      aria-current={i === activeIndex ? 'true' : undefined}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        i === activeIndex
                          ? 'w-8 bg-[var(--fg)]'
                          : 'w-2 bg-[var(--muted)]/45 hover:bg-[var(--muted)]'
                      }`}
                    />
                  ))}
                  <span className="ml-2 text-[11px] font-mono text-[var(--muted)] hidden sm:inline">
                    Scroll, drag, or click a door to enter
                  </span>
                </div>

                {/* Secret 5th Door Toggle */}
                <button
                  type="button"
                  onClick={() => {
                    soundManager.playClick();
                    setSecretRevealed((prev) => !prev);
                  }}
                  className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[var(--muted)] hover:text-[var(--fg)] transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#a4552c] dark:text-[#d4b475]" />
                  <span>
                    {secretRevealed ? 'Hide 5th door' : 'Reveal secret 5th door'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Expanding Doorway Walk-Through Passage Overlay */}
      {passageColor && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-[90] passage-enter pointer-events-none"
          style={{
            background: `radial-gradient(circle at center, var(--room) 0%, ${passageColor} 140%)`,
          }}
        />
      )}
    </>
  );
};
