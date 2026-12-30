import React, { useState, useEffect, useRef } from 'react';
import { Terminal as TerminalIcon, X, CornerDownLeft } from 'lucide-react';
import confetti from 'canvas-confetti';
import { DOORS, PROFILE, PROJECTS, type DoorId } from '../data/portfolioData';
import { soundManager } from '../utils/audio';

interface TerminalLine {
  id: string;
  type: 'input' | 'output' | 'system' | 'error';
  content: string | React.ReactNode;
}

interface InteractiveTerminalProps {
  isOpen: boolean;
  onClose: () => void;
  onToggleTheme: () => void;
  onSelectDoor: (doorId: Exclude<DoorId, 'terminal'>) => void;
}

const KNOWN_COMMANDS = [
  'help',
  'ls',
  'whoami',
  'wapsi',
  'projects',
  'doors',
  'skills',
  'cat resume',
  'contact',
  'theme',
  'open wapsi',
  'open foreverinvites',
  'open regdiff',
  'open leetcode',
  'sudo hire basit',
  'history',
  'clear',
  'exit',
];

export const InteractiveTerminal: React.FC<InteractiveTerminalProps> = ({
  isOpen,
  onClose,
  onToggleTheme,
  onSelectDoor,
}) => {
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<TerminalLine[]>([
    { id: '1', type: 'system', content: 'basit.is-a.dev shell (v2.0 · editorial edition)' },
    {
      id: '2',
      type: 'system',
      content: 'Type "help" for commands, press Tab to autocomplete, or run "sudo hire basit".',
    },
  ]);
  const [cmdIndex, setCmdIndex] = useState<number>(-1);
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const idCounter = useRef(10);
  const nextId = (suffix: string) => {
    idCounter.current += 1;
    return `${idCounter.current}-${suffix}`;
  };

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 80);
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  if (!isOpen) return null;

  const pushLines = (lines: TerminalLine[]) => {
    setHistory((prev) => [...prev, ...lines]);
  };

  const handleCommand = (rawCmd: string) => {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;

    soundManager.playClick();
    setCmdHistory((prev) => [trimmed, ...prev]);
    setCmdIndex(-1);

    const inputLine: TerminalLine = {
      id: nextId('in'),
      type: 'input',
      content: `$ ${trimmed}`,
    };

    const lower = trimmed.toLowerCase();
    const args = lower.split(/\s+/);
    const cmd = args[0];

    if (lower === 'sudo hire basit') {
      soundManager.playSuccess();
      confetti({ particleCount: 95, spread: 70, origin: { y: 0.62 } });
      pushLines([
        inputLine,
        {
          id: nextId('out'),
          type: 'output',
          content: (
            <div className="p-3 bg-[#7a8670]/20 border border-[#7a8670]/50 rounded-xl text-[#d9e5ce] text-xs space-y-1">
              <p className="font-semibold">Handshake protocol accepted.</p>
              <p>
                Write directly to{' '}
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="underline text-[#ebd39d] font-semibold"
                >
                  {PROFILE.email}
                </a>{' '}
                or open the Hire modal from the header.
              </p>
            </div>
          ),
        },
      ]);
      setInputVal('');
      return;
    }

    switch (cmd) {
      case 'help':
        pushLines([
          inputLine,
          {
            id: nextId('out'),
            type: 'output',
            content: (
              <div className="space-y-1 text-xs leading-relaxed">
                <div className="text-[#d4b475] font-semibold mb-1">AVAILABLE COMMANDS</div>
                <div><span className="text-[#9cb08c]">whoami</span> — quick bio</div>
                <div><span className="text-[#9cb08c]">ls</span> — list portfolio sections</div>
                <div><span className="text-[#9cb08c]">doors</span> — open a discipline door</div>
                <div><span className="text-[#9cb08c]">wapsi</span> — Top 250 / 13,000+ India project</div>
                <div><span className="text-[#9cb08c]">projects</span> — featured engineering repos</div>
                <div><span className="text-[#9cb08c]">skills</span> — stack &amp; CS fundamentals</div>
                <div><span className="text-[#9cb08c]">cat resume</span> — resume summary &amp; PDF link</div>
                <div><span className="text-[#9cb08c]">open &lt;name&gt;</span> — wapsi, regdiff, leetcode</div>
                <div><span className="text-[#9cb08c]">theme</span> — pull the light/dark cord</div>
                <div><span className="text-[#9cb08c]">contact</span> — email, LinkedIn, GitHub</div>
                <div><span className="text-[#9cb08c]">history</span> — command history</div>
                <div><span className="text-[#9cb08c]">sudo hire basit</span> — Easter egg handshake</div>
                <div><span className="text-[#9cb08c]">clear / exit</span> — manage terminal</div>
              </div>
            ),
          },
        ]);
        break;

      case 'whoami':
        pushLines([
          inputLine,
          {
            id: nextId('out'),
            type: 'output',
            content: `${PROFILE.fullName} · ${PROFILE.shortRole} · ${PROFILE.location}. B.Tech CSE '28 @ St. Thomas' College.`,
          },
        ]);
        break;

      case 'ls':
        pushLines([
          inputLine,
          {
            id: nextId('out'),
            type: 'output',
            content: (
              <div className="flex flex-wrap gap-3 text-xs text-[#d4b475]">
                <span>hero/</span>
                <span>doors/</span>
                <span>story/</span>
                <span>skills/</span>
                <span>resume.pdf</span>
                <span>contact.md</span>
              </div>
            ),
          },
        ]);
        break;

      case 'doors':
        pushLines([
          inputLine,
          {
            id: nextId('out'),
            type: 'output',
            content: (
              <div className="flex flex-wrap gap-2 text-xs">
                {DOORS.filter((d): d is typeof d & { id: Exclude<DoorId, 'terminal'> } => !d.secret).map(
                  (d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectDoor(d.id);
                      }}
                      className="px-2.5 py-1 rounded-full border border-[#d4b475]/40 text-[#ebd39d] hover:bg-[#d4b475]/15 transition-colors"
                    >
                      open {d.navLabel} →
                    </button>
                  )
                )}
              </div>
            ),
          },
        ]);
        break;

      case 'wapsi':
        pushLines([
          inputLine,
          {
            id: nextId('out'),
            type: 'output',
            content: (
              <div className="space-y-1 text-xs">
                <div className="text-[#ebd39d] font-semibold">
                  WAPSI (वापसी) — TOP 250 / 13,000+ TEAMS ACROSS INDIA
                </div>
                <p className="text-[#cfc7c0]">
                  Conversational AI tax assistant (&quot;Munshi ji&quot;) supporting 23 Indian languages.
                  Parses Form 16 records and compares Old vs New regime refunds in real time.
                </p>
                <a
                  href={PROFILE.wapsiUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#9cb08c] underline inline-block"
                >
                  {PROFILE.wapsiUrl}
                </a>
              </div>
            ),
          },
        ]);
        break;

      case 'projects':
        pushLines([
          inputLine,
          {
            id: nextId('out'),
            type: 'output',
            content: (
              <div className="space-y-1.5 text-xs">
                {PROJECTS.map((p, i) => (
                  <div key={p.id}>
                    <span className="text-[#ebd39d] font-semibold">
                      {i + 1}. {p.title}
                    </span>
                    <div className="text-[#a69a9a] ml-4">{p.metrics}</div>
                  </div>
                ))}
              </div>
            ),
          },
        ]);
        break;

      case 'skills':
        pushLines([
          inputLine,
          {
            id: nextId('out'),
            type: 'output',
            content: (
              <div className="space-y-1 text-xs text-[#cfc7c0]">
                <div><strong className="text-[#ebd39d]">Languages:</strong> Java (DSA), TypeScript, JavaScript, Python, SQL, C</div>
                <div><strong className="text-[#ebd39d]">Backend:</strong> Spring Boot, MVC, JPA/Hibernate, Security (JWT), Kafka, Redis</div>
                <div><strong className="text-[#ebd39d]">Data &amp; AI:</strong> PostgreSQL, CockroachDB, Spring AI, pgvector, Pinecone</div>
                <div><strong className="text-[#ebd39d]">Infra:</strong> Docker, GitHub Actions CI/CD, AWS (EC2/S3), Vercel</div>
              </div>
            ),
          },
        ]);
        break;

      case 'cat':
        if (args[1]?.startsWith('resume')) {
          pushLines([
            inputLine,
            {
              id: nextId('out'),
              type: 'output',
              content: (
                <div className="space-y-1 text-xs">
                  <div className="font-bold text-[#ece8e4]">{PROFILE.fullName.toUpperCase()}</div>
                  <div className="text-[#a69a9a]">
                    {PROFILE.location} · {PROFILE.email} · {PROFILE.phone}
                  </div>
                  <div className="text-[#cfc7c0]">
                    B.Tech CSE — St. Thomas&apos; College of Engineering &amp; Technology (2024–2028)
                  </div>
                  <a
                    href={PROFILE.resumePath}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#ebd39d] underline inline-block mt-1"
                  >
                    Open Resume PDF →
                  </a>
                </div>
              ),
            },
          ]);
        } else {
          pushLines([
            inputLine,
            {
              id: nextId('err'),
              type: 'error',
              content: `cat: file not found: ${args[1] || '(none)'}. Try "cat resume".`,
            },
          ]);
        }
        break;

      case 'open': {
        const target = args[1];
        const map: Record<string, string> = {
          wapsi: PROFILE.wapsiUrl,
          foreverinvites: 'https://foreverinvites.in',
          regdiff: 'https://github.com/Basit-94/RegDiff',
          leetcode: PROFILE.leetcode,
          github: PROFILE.github,
          linkedin: PROFILE.linkedin,
          resume: PROFILE.resumePath,
        };
        if (target && map[target]) {
          window.open(map[target], '_blank', 'noopener,noreferrer');
          pushLines([
            inputLine,
            {
              id: nextId('out'),
              type: 'output',
              content: `Opened ${target} in a new tab.`,
            },
          ]);
        } else {
          pushLines([
            inputLine,
            {
              id: nextId('err'),
              type: 'error',
              content: 'Usage: open <wapsi|regdiff|leetcode|github|linkedin|resume>',
            },
          ]);
        }
        break;
      }

      case 'theme':
        onToggleTheme();
        pushLines([
          inputLine,
          { id: nextId('out'), type: 'output', content: 'Pulled the cord — theme toggled.' },
        ]);
        break;

      case 'contact':
        pushLines([
          inputLine,
          {
            id: nextId('out'),
            type: 'output',
            content: (
              <div className="space-y-1 text-xs">
                <div>Email: <a href={`mailto:${PROFILE.email}`} className="text-[#ebd39d] underline">{PROFILE.email}</a></div>
                <div>LinkedIn: <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="text-[#9cb08c] underline">LinkedIn Profile</a></div>
                <div>GitHub: <a href={PROFILE.github} target="_blank" rel="noreferrer" className="text-[#9cb08c] underline">github.com/Basit-94</a></div>
                <div>LeetCode: <a href={PROFILE.leetcode} target="_blank" rel="noreferrer" className="text-[#9cb08c] underline">leetcode.com/u/Basit_ABS</a></div>
                <div>Phone: <span className="text-[#cfc7c0]">{PROFILE.phone}</span></div>
              </div>
            ),
          },
        ]);
        break;

      case 'history':
        pushLines([
          inputLine,
          {
            id: nextId('out'),
            type: 'output',
            content:
              cmdHistory.length > 0
                ? cmdHistory.slice(0, 10).reverse().join(' · ')
                : '(empty)',
          },
        ]);
        break;

      case 'clear':
        setHistory([]);
        setInputVal('');
        return;

      case 'exit':
        onClose();
        setInputVal('');
        return;

      default:
        pushLines([
          inputLine,
          {
            id: nextId('err'),
            type: 'error',
            content: `Command not found: "${trimmed}". Type "help" for available commands.`,
          },
        ]);
    }

    setInputVal('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCommand(inputVal);
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const q = inputVal.toLowerCase();
      if (!q) return;
      const match = KNOWN_COMMANDS.find((c) => c.startsWith(q));
      if (match) setInputVal(match);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length > 0 && cmdIndex < cmdHistory.length - 1) {
        const nextIdx = cmdIndex + 1;
        setCmdIndex(nextIdx);
        setInputVal(cmdHistory[nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (cmdIndex > 0) {
        const nextIdx = cmdIndex - 1;
        setCmdIndex(nextIdx);
        setInputVal(cmdHistory[nextIdx]);
      } else if (cmdIndex === 0) {
        setCmdIndex(-1);
        setInputVal('');
      }
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl h-[540px] bg-[#1a1818] border border-[#d4b475]/30 rounded-3xl shadow-2xl flex flex-col overflow-hidden font-mono text-xs animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Title Bar */}
        <div className="bg-[#131111] px-5 py-3.5 border-b border-white/10 flex items-center justify-between select-none">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close terminal"
              className="w-3 h-3 rounded-full bg-[#a4552c]"
            />
            <span className="w-3 h-3 rounded-full bg-[#c9a65e]" />
            <span className="w-3 h-3 rounded-full bg-[#7a8670]" />
            <span className="text-[#a69a9a] text-xs ml-2 flex items-center gap-1.5">
              <TerminalIcon className="w-3.5 h-3.5 text-[#d4b475]" />
              basit@basit.is-a.dev: ~
            </span>
          </div>

          <div className="flex items-center gap-3 text-[#786d6d]">
            <span className="text-[10px] hidden sm:inline">TAB autocomplete · ESC exit</span>
            <button
              type="button"
              onClick={onClose}
              className="hover:text-[#ece8e4] transition-colors"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Buffer */}
        <div className="flex-1 p-5 overflow-y-auto space-y-2.5 terminal-scanline">
          {history.map((line) => (
            <div key={line.id}>
              {line.type === 'system' && (
                <div className="text-[#d4b475]">{line.content}</div>
              )}
              {line.type === 'input' && (
                <div className="text-[#9cb08c] font-semibold">{line.content}</div>
              )}
              {line.type === 'output' && (
                <div className="text-[#ece8e4]">{line.content}</div>
              )}
              {line.type === 'error' && (
                <div className="text-[#e39b74]">{line.content}</div>
              )}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Quick suggestions strip */}
        <div className="px-4 py-2 bg-[#161414] border-t border-white/5 flex items-center gap-2 overflow-x-auto">
          {['help', 'wapsi', 'doors', 'skills', 'cat resume', 'sudo hire basit'].map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => handleCommand(q)}
              className="px-2.5 py-1 rounded-full bg-white/5 hover:bg-[#d4b475]/20 border border-white/10 text-[10px] text-[#cfc7c0] hover:text-[#ebd39d] whitespace-nowrap transition-colors"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Prompt Input */}
        <div className="p-3.5 bg-[#131111] border-t border-white/10 flex items-center gap-2.5">
          <span className="text-[#9cb08c] font-bold">$</span>
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a command (try 'help', 'doors', 'theme')..."
            className="flex-1 bg-transparent text-[#ece8e4] outline-none border-none font-mono text-xs placeholder:text-[#6e6363]"
            autoFocus
          />
          <button
            type="button"
            onClick={() => handleCommand(inputVal)}
            aria-label="Run command"
            className="p-1.5 rounded-lg bg-[#d4b475]/20 hover:bg-[#d4b475]/30 text-[#ebd39d]"
          >
            <CornerDownLeft className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
