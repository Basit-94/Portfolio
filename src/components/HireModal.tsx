import React, { useState } from 'react';
import { X, ArrowRight, ArrowLeft, Check } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { soundManager } from '../utils/audio';

interface HireModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const TOPICS = [
  'Software Engineering Role / Internship',
  'Full-Stack Web Application',
  'AI / Conversational System',
  'Java / Spring Boot Backend',
  'Hackathon or Open-Source Collaboration',
];

const TIMELINES = ['Immediately', 'Within a month', 'In 1–3 months', 'Just exploring'];

export const HireModal: React.FC<HireModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1);
  const [topic, setTopic] = useState(TOPICS[0]);
  const [timeline, setTimeline] = useState(TIMELINES[1]);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  if (!isOpen) return null;

  const resetAndClose = () => {
    setStep(1);
    setSent(false);
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundManager.playSuccess();
    const subject = encodeURIComponent(`${topic} — ${name || 'Portfolio Inquiry'}`);
    const body = encodeURIComponent(
      `Hi Abdul,\n\nTopic: ${topic}\nTimeline: ${timeline}\nName: ${name || '-'}\n\n${message || 'Would love to connect!'}\n`
    );
    window.open(`mailto:${PROFILE.email}?subject=${subject}&body=${body}`, '_self');
    setSent(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="hireTitle"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm"
      onClick={resetAndClose}
    >
      <div
        className="relative w-full max-w-lg rounded-3xl bg-[var(--panel)] border border-[var(--line)] p-7 sm:p-8 shadow-2xl animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close"
          className="absolute top-6 right-6 w-9 h-9 rounded-full border border-[var(--line)] flex items-center justify-center text-[var(--muted)] hover:text-[var(--fg)] transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {!sent ? (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[var(--muted)]">
                Hire me · Step {step} of 3
              </p>
              <h2 id="hireTitle" className="text-2xl font-semibold text-[var(--fg)] mt-1 tracking-tight">
                {step === 1 && 'What are we building?'}
                {step === 2 && 'When should we start?'}
                {step === 3 && 'How do I reach you?'}
              </h2>
              <div className="h-[2px] w-full bg-[var(--line)] mt-4 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[var(--fg)] transition-all duration-300"
                  style={{ width: `${(step / 3) * 100}%` }}
                />
              </div>
            </div>

            {step === 1 && (
              <div className="space-y-2">
                {TOPICS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => {
                      soundManager.playClick();
                      setTopic(t);
                    }}
                    className={`w-full text-left px-4 py-3 rounded-2xl border text-sm transition-all ${
                      topic === t
                        ? 'bg-[var(--btn-bg)] text-[var(--btn-fg)] border-transparent font-medium'
                        : 'bg-[var(--bg)] text-[var(--fg)] border-[var(--line)] hover:border-[var(--accent)]/50'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            )}

            {step === 2 && (
              <div className="space-y-2">
                {TIMELINES.map((tl) => (
                  <button
                    key={tl}
                    type="button"
                    onClick={() => {
                      soundManager.playClick();
                      setTimeline(tl);
                    }}
                    className={`w-full text-left px-4 py-3 rounded-2xl border text-sm transition-all ${
                      timeline === tl
                        ? 'bg-[var(--btn-bg)] text-[var(--btn-fg)] border-transparent font-medium'
                        : 'bg-[var(--bg)] text-[var(--fg)] border-[var(--line)] hover:border-[var(--accent)]/50'
                    }`}
                  >
                    {tl}
                  </button>
                ))}
              </div>
            )}

            {step === 3 && (
              <div className="space-y-3.5">
                <label className="block">
                  <span className="text-xs font-mono text-[var(--muted)]">Your name</span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex from Acme"
                    className="mt-1 w-full px-4 py-2.5 rounded-xl bg-[var(--bg)] border border-[var(--line)] text-sm text-[var(--fg)] focus:outline-none focus:border-[var(--accent)]"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-mono text-[var(--muted)]">Short note</span>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share a quick overview, role, or links..."
                    className="mt-1 w-full px-4 py-2.5 rounded-xl bg-[var(--bg)] border border-[var(--line)] text-sm text-[var(--fg)] focus:outline-none focus:border-[var(--accent)] resize-none"
                  />
                </label>
              </div>
            )}

            <div className="flex items-center justify-between pt-2">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => s - 1)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--muted)] hover:text-[var(--fg)]"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>
              ) : (
                <span className="text-xs text-[var(--muted)]">Replies within a day</span>
              )}

              {step < 3 ? (
                <button
                  type="button"
                  onClick={() => {
                    soundManager.playClick();
                    setStep((s) => s + 1);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold"
                  style={{ background: 'var(--btn-bg)', color: 'var(--btn-fg)' }}
                >
                  <span>Continue</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold"
                  style={{ background: 'var(--btn-bg)', color: 'var(--btn-fg)' }}
                >
                  <span>Draft email</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </form>
        ) : (
          <div className="py-6 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#7a8670]/20 text-[#4f5d45] dark:text-[#b7c9a9] flex items-center justify-center mx-auto">
              <Check className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-semibold text-[var(--fg)]">Almost there</h3>
            <p className="text-sm text-[var(--muted)] max-w-sm mx-auto leading-relaxed">
              Your email app should be open with your message pre-filled. You can also write directly to{' '}
              <a href={`mailto:${PROFILE.email}`} className="underline text-[var(--fg)]">
                {PROFILE.email}
              </a>
              .
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="px-6 py-2.5 rounded-full text-xs font-semibold"
              style={{ background: 'var(--btn-bg)', color: 'var(--btn-fg)' }}
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
