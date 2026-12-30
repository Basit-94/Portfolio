import React, { useState } from 'react';
import { X, Copy, Check, ArrowUpRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import { PROFILE } from '../data/portfolioData';
import { soundManager } from '../utils/audio';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const copyEmail = () => {
    soundManager.playSuccess();
    navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    confetti({ particleCount: 55, spread: 60, origin: { y: 0.7 } });
    setTimeout(() => setCopied(false), 2600);
  };

  const rows = [
    { label: 'Email', value: PROFILE.email, href: `mailto:${PROFILE.email}`, external: false },
    { label: 'GitHub', value: 'github.com/Basit-94', href: PROFILE.github, external: true },
    {
      label: 'LinkedIn',
      value: 'abdul-basit-siddiqui',
      href: PROFILE.linkedin,
      external: true,
    },
    { label: 'LeetCode', value: 'leetcode.com/u/Basit_ABS', href: PROFILE.leetcode, external: true },
    { label: 'Phone', value: PROFILE.phone, href: `tel:${PROFILE.phone}`, external: false },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contactTitle"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-3xl bg-[var(--panel)] border border-[var(--line)] p-7 sm:p-8 shadow-2xl animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-6 right-6 w-9 h-9 rounded-full border border-[var(--line)] flex items-center justify-center text-[var(--muted)] hover:text-[var(--fg)] transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[var(--muted)]">
          Contact
        </p>
        <h2 id="contactTitle" className="text-3xl font-semibold text-[var(--fg)] tracking-tight mt-1">
          Get in touch.
        </h2>
        <p className="text-sm text-[var(--muted)] mt-1 mb-6">
          Reach me directly on any of these channels.
        </p>

        {/* Copy Email Quick Action */}
        <button
          type="button"
          onClick={copyEmail}
          className="w-full flex items-center justify-between px-4 py-3 rounded-2xl bg-[var(--bg)] border border-[var(--line)] hover:border-[var(--accent)]/60 transition-colors mb-4"
        >
          <span className="text-xs font-mono text-[var(--fg)] truncate">{PROFILE.email}</span>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)] flex-shrink-0 ml-2">
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied' : 'Copy'}
          </span>
        </button>

        <ul className="divide-y divide-[var(--line)] border-t border-[var(--line)]">
          {rows.map((row) => (
            <li key={row.label}>
              <a
                href={row.href}
                target={row.external ? '_blank' : undefined}
                rel={row.external ? 'noopener noreferrer' : undefined}
                className="flex items-center justify-between py-3.5 group"
              >
                <span className="text-xs font-mono uppercase tracking-wider text-[var(--muted)]">
                  {row.label}
                </span>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--fg)] group-hover:text-[var(--accent)] transition-colors">
                  <span>{row.value}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="pt-5 mt-2 border-t border-[var(--line)] flex items-center justify-between">
          <span className="text-xs text-[var(--muted)]">Official Resume</span>
          <a
            href={PROFILE.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-full text-xs font-semibold"
            style={{ background: 'var(--btn-bg)', color: 'var(--btn-fg)' }}
          >
            Download PDF
          </a>
        </div>
      </div>
    </div>
  );
};
