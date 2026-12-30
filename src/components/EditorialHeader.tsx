import React, { useEffect, useState } from 'react';
import { Menu, X, Terminal, Volume2, VolumeX } from 'lucide-react';
import { DOORS, PROFILE, type DoorId } from '../data/portfolioData';
import { soundManager } from '../utils/audio';

interface EditorialHeaderProps {
  onSelectDoor: (doorId: DoorId) => void;
  onOpenContact: () => void;
  onOpenTerminal: () => void;
}

export const EditorialHeader: React.FC<EditorialHeaderProps> = ({
  onSelectDoor,
  onOpenContact,
  onOpenTerminal,
}) => {
  const [timeStr, setTimeStr] = useState('');
  const [dateStr, setDateStr] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      try {
        const t = new Intl.DateTimeFormat('en-US', {
          timeZone: PROFILE.timezone,
          hour: 'numeric',
          minute: '2-digit',
          hour12: true,
        })
          .format(now)
          .toLowerCase()
          .replace(/\s+/g, '');
        const d = new Intl.DateTimeFormat('en-GB', {
          timeZone: PROFILE.timezone,
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        }).format(now);
        setTimeStr(t);
        setDateStr(d);
      } catch {
        setTimeStr(now.toLocaleTimeString());
        setDateStr(now.toLocaleDateString());
      }
    };
    updateClock();
    const id = setInterval(updateClock, 15000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const primaryDoors = DOORS.filter((d) => !d.secret);

  const scrollTo = (id: string) => {
    soundManager.playClick();
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-30 transition-all duration-300 ${
          scrolled
            ? 'bg-[var(--bg)]/85 backdrop-blur-md border-b border-[var(--line)]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-[88rem] mx-auto px-5 sm:px-8 lg:px-14 h-[4.25rem] flex items-center justify-between gap-4">
          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-6 text-[13.5px]">
            <button
              type="button"
              onClick={() => scrollTo('home')}
              className="font-semibold text-[var(--fg)] hover:opacity-70 transition-opacity"
            >
              Home
            </button>
            {primaryDoors.map((door) => (
              <button
                key={door.id}
                type="button"
                onClick={() => {
                  soundManager.playClick();
                  onSelectDoor(door.id);
                }}
                className="text-[var(--muted)] hover:text-[var(--fg)] transition-colors"
              >
                {door.navLabel}
              </button>
            ))}
            <button
              type="button"
              onClick={() => scrollTo('story')}
              className="text-[var(--muted)] hover:text-[var(--fg)] transition-colors"
            >
              My story
            </button>
            <button
              type="button"
              onClick={() => {
                soundManager.playClick();
                onOpenContact();
              }}
              className="text-[var(--muted)] hover:text-[var(--fg)] transition-colors"
            >
              Contact
            </button>
          </nav>

          {/* Mobile brand */}
          <button
            type="button"
            onClick={() => scrollTo('home')}
            className="lg:hidden font-bold tracking-tight text-sm text-[var(--fg)]"
          >
            {PROFILE.fullName.split(' ').slice(0, 2).join(' ')}
          </button>

          {/* Right Chips */}
          <div className="flex items-center gap-2.5 pr-8 sm:pr-10">
            {/* Local Time Chip */}
            <div
              className="hidden sm:flex items-center gap-2.5 px-4 py-1.5 rounded-full border text-[12.5px] transition-colors"
              style={{
                background: 'var(--chip-bg)',
                borderColor: 'var(--chip-line)',
              }}
              aria-label="Local time in Kolkata, India"
            >
              <span className="text-[var(--muted)]">Local time</span>
              <span className="font-semibold tabular-nums text-[var(--fg)]">{timeStr}</span>
              <span className="text-[var(--subtle)]" aria-hidden="true">
                •
              </span>
              <span className="text-[var(--muted)] hidden md:inline">{dateStr}</span>
            </div>

            {/* Sound FX toggle */}
            <button
              type="button"
              onClick={() => setSoundOn(soundManager.toggle())}
              title={soundOn ? 'Sound FX On' : 'Sound FX Off'}
              aria-label={soundOn ? 'Mute sound effects' : 'Enable sound effects'}
              className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full border text-[var(--muted)] hover:text-[var(--fg)] transition-colors"
              style={{
                background: 'var(--chip-bg)',
                borderColor: 'var(--chip-line)',
              }}
            >
              {soundOn ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            </button>

            {/* Terminal shortcut chip */}
            <button
              type="button"
              onClick={() => {
                soundManager.playClick();
                onOpenTerminal();
              }}
              title="Open Interactive Terminal (Ctrl+K)"
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[12px] font-mono text-[var(--muted)] hover:text-[var(--fg)] transition-colors"
              style={{
                background: 'var(--chip-bg)',
                borderColor: 'var(--chip-line)',
              }}
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>⌘K</span>
            </button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => {
                soundManager.playClick();
                setMenuOpen(true);
              }}
              className="lg:hidden inline-flex items-center gap-2 px-3.5 py-2 rounded-full border text-xs font-medium text-[var(--fg)]"
              style={{
                background: 'var(--chip-bg)',
                borderColor: 'var(--chip-line)',
              }}
              aria-label="Open menu"
            >
              <Menu className="w-4 h-4" />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen Navigation Overlay (Mobile & Tablet) */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="fixed inset-0 z-50 bg-[#1a1818] text-[#ece8e4] flex flex-col justify-between p-6 sm:p-10 animate-modal-in"
        >
          <div className="flex items-center justify-between">
            <span className="font-bold text-lg tracking-tight">{PROFILE.fullName}</span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 text-xs hover:bg-white/10 transition-colors"
            >
              <X className="w-4 h-4" />
              <span>Close</span>
            </button>
          </div>

          <nav className="flex flex-col gap-3 my-auto">
            {[
              { label: 'Home', action: () => scrollTo('home') },
              ...primaryDoors.map((d) => ({
                label: d.navLabel,
                action: () => {
                  setMenuOpen(false);
                  onSelectDoor(d.id);
                },
              })),
              { label: 'My story', action: () => scrollTo('story') },
              { label: 'Skill Index', action: () => scrollTo('skills') },
              {
                label: 'Terminal (⌘K)',
                action: () => {
                  setMenuOpen(false);
                  onOpenTerminal();
                },
              },
              {
                label: 'Contact',
                action: () => {
                  setMenuOpen(false);
                  onOpenContact();
                },
              },
            ].map((item, i) => (
              <button
                key={item.label}
                type="button"
                onClick={item.action}
                className="text-left text-3xl sm:text-4xl font-semibold tracking-tight text-[#ece8e4]/85 hover:text-[#d4b475] transition-colors flex items-baseline gap-4"
              >
                <span className="text-xs font-mono text-[#786d6d]">
                  0{i + 1}
                </span>
                <span>{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="flex items-center justify-between text-xs text-[#a69a9a] border-t border-white/10 pt-5">
            <span>
              Kolkata, IST · <span className="tabular-nums text-[#ece8e4]">{timeStr}</span>
            </span>
            <a
              href={PROFILE.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#d4b475] hover:underline font-medium"
            >
              Resume PDF →
            </a>
          </div>
        </div>
      )}
    </>
  );
};
