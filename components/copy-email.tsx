'use client';

import { useEffect, useRef, useState } from 'react';

// For visitors without a mail app: copies the address and says so. The check icon
// arrives with the shared icon-swap blur, and the confirmation is announced.
export function CopyEmail({ email, tone = 'page' }: { email: string; tone?: 'page' | 'band' }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [swapped, setSwapped] = useState(false);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(email);
      ok = true;
    } catch {
      // Clipboard API refused (embedded views, older browsers): the classic way
      const field = document.createElement('textarea');
      field.value = email;
      field.setAttribute('readonly', '');
      field.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
      document.body.append(field);
      field.select();
      ok = document.execCommand('copy');
      field.remove();
    }
    if (!ok) return; // Nothing copied: the address is on screen and still selectable
    setSwapped(true);
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };

  const look =
    tone === 'band'
      ? 'text-[#1f1b16] shadow-[inset_0_0_0_1px_rgb(31_27_22/0.45)] hover:bg-[rgb(31_27_22/0.08)]'
      : 'text-fg shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--v3-fg)_36%,transparent)] hover:bg-raised';

  return (
    <button
      type="button"
      onClick={copy}
      className={`hit inline-flex items-center gap-1.5 h-10 px-4 rounded-full text-[14px] font-medium tabular-nums transition-[background-color,scale] duration-150 active:scale-[0.96] ${look}`}
    >
      {/* The blur-in only plays on a swap, never on the first paint */}
      <svg key={copied ? 'check' : 'copy'} className={`${swapped ? 't-icon-in' : ''} size-3.5`} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        {copied ? (
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12.5l4.5 4.5L19 7.5" />
        ) : (
          <>
            <rect x="8.5" y="8.5" width="11" height="11" rx="2.5" strokeWidth={1.75} />
            <path strokeLinecap="round" strokeWidth={1.75} d="M15.5 8.5V6.5a2 2 0 00-2-2h-7a2 2 0 00-2 2v7a2 2 0 002 2h2" />
          </>
        )}
      </svg>
      <span>{copied ? 'Copied' : 'Copy email'}</span>
      <span className="sr-only" aria-live="polite">
        {copied ? 'Email address copied' : ''}
      </span>
    </button>
  );
}
