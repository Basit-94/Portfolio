import { useCallback, useEffect, useState } from 'react';
import { PageLoader } from './components/PageLoader';
import { EditorialHeader } from './components/EditorialHeader';
import { PullCord } from './components/PullCord';
import { EditorialHero } from './components/EditorialHero';
import { DoorsSection } from './components/DoorsSection';
import { DoorRoomPage } from './components/DoorRoomPage';
import { StoryTimeline } from './components/StoryTimeline';
import { SkillIndex } from './components/SkillIndex';
import { EditorialFooter } from './components/EditorialFooter';
import { HireModal } from './components/HireModal';
import { ContactModal } from './components/ContactModal';
import { InteractiveTerminal } from './components/InteractiveTerminal';
import { type DoorId } from './data/portfolioData';
import { soundManager } from './utils/audio';

type WorkDoorId = Exclude<DoorId, 'terminal'>;

const VALID_ROOM_ROUTES: WorkDoorId[] = ['ai-systems', 'full-stack', 'backend', 'algorithms'];

function getDoorFromPath(): WorkDoorId | null {
  if (typeof window === 'undefined') return null;
  const slug = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  return VALID_ROOM_ROUTES.includes(slug as WorkDoorId) ? (slug as WorkDoorId) : null;
}

export function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('portfolio-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    }
    return 'light';
  });

  const [activeDoor, setActiveDoor] = useState<WorkDoorId | null>(() => getDoorFromPath());
  const [skipLoader] = useState<boolean>(() => getDoorFromPath() !== null);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [hireOpen, setHireOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [, setLoaded] = useState(false);

  // Sync browser Back/Forward buttons with active room route
  useEffect(() => {
    const onPopState = () => {
      setActiveDoor(getDoorFromPath());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateToDoor = useCallback((doorId: WorkDoorId) => {
    const path = `/${doorId}`;
    if (window.location.pathname !== path) {
      window.history.pushState({ doorId }, '', path);
    }
    setActiveDoor(doorId);
  }, []);

  // Sync theme class + theme-color meta tag
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('portfolio-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#1a1818' : '#e8e4e0');
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    const next = theme === 'dark' ? 'light' : 'dark';
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => void;
    };
    if (doc.startViewTransition) {
      doc.startViewTransition(() => setTheme(next));
    } else {
      setTheme(next);
    }
  }, [theme]);

  // Global hotkey Ctrl+K / Cmd+K for Interactive Terminal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        soundManager.playClick();
        setTerminalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSelectDoor = (doorId: DoorId) => {
    if (doorId === 'terminal') {
      setTerminalOpen(true);
      return;
    }
    navigateToDoor(doorId);
  };

  const handleBackToDoors = useCallback(() => {
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
    }
    setActiveDoor(null);
    setTimeout(() => {
      document.getElementById('works')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  }, []);

  const scrollToWorks = () => {
    document.getElementById('works')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleLoaderDone = useCallback(() => {
    setLoaded(true);
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)] font-sans relative">
      {/* Stacked Discipline Pill Loader (only on home landing) */}
      {!skipLoader && <PageLoader onComplete={handleLoaderDone} />}

      {/* Hanging Pull-Cord Light/Dark Switch (persistent everywhere) */}
      <PullCord theme={theme} onToggleTheme={toggleTheme} />

      {activeDoor ? (
        /* Full Inside-the-Door Room Page with 3D PC Monitors & Stacked Cards */
        <DoorRoomPage
          doorId={activeDoor}
          onBack={handleBackToDoors}
          onSwitchDoor={navigateToDoor}
          onOpenTerminal={() => setTerminalOpen(true)}
        />
      ) : (
        <>
          {/* Minimal Editorial Header + Live Kolkata Time */}
          <EditorialHeader
            onSelectDoor={handleSelectDoor}
            onOpenContact={() => setContactOpen(true)}
            onOpenTerminal={() => setTerminalOpen(true)}
          />

          <main>
            {/* Editorial Hero with 3D Flip Calendar & Console Centerpiece */}
            <EditorialHero
              onOpenHire={() => setHireOpen(true)}
              onOpenTerminal={() => setTerminalOpen(true)}
              onScrollToWorks={scrollToWorks}
            />

            {/* Pinned Scroll/Slide Doors Corridor with Opening Walk-Through */}
            <DoorsSection onEnterDoor={handleSelectDoor} />

            {/* Sticky Rolling-Odometer Story Timeline */}
            <StoryTimeline />

            {/* Editorial Skill Index (each row opens its dedicated page) */}
            <SkillIndex onSelectDoor={navigateToDoor} />
          </main>

          {/* Dark Charcoal Editorial Footer + Circular Back-to-Top */}
          <EditorialFooter
            onOpenHire={() => setHireOpen(true)}
            onOpenContact={() => setContactOpen(true)}
            onOpenTerminal={() => setTerminalOpen(true)}
            onSelectDoor={handleSelectDoor}
          />
        </>
      )}

      {/* Multi-step Hire Me Modal */}
      <HireModal isOpen={hireOpen} onClose={() => setHireOpen(false)} />

      {/* Direct Contact Modal */}
      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />

      {/* Upgraded Interactive Command Terminal (Ctrl+K) */}
      <InteractiveTerminal
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        onToggleTheme={toggleTheme}
        onSelectDoor={(d) => setActiveDoor(d)}
      />
    </div>
  );
}

export default App;
