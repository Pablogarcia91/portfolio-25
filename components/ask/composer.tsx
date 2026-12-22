'use client';

import { useEffect, useRef, useState } from 'react';
import { TypedPrompts } from '@/components/ask/typed-prompts';
import { field } from '@/lib/thermal';

export function Composer({
  busy = false,
  autoFocus = false,
  prompts,
  onAsk,
  onStop,
}: {
  busy?: boolean;
  autoFocus?: boolean;
  prompts?: string[]; // Examples that type themselves while the field is empty
  onAsk: (question: string, from?: HTMLElement) => void;
  onStop?: () => void;
}) {
  const [value, setValue] = useState('');
  const box = useRef<HTMLFormElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);

  // Ready to type, but only with a mouse: on a phone the keyboard would cover the page
  useEffect(() => {
    if (autoFocus && matchMedia('(pointer: fine)').matches) input.current?.focus({ preventScroll: true });
  }, [autoFocus]);

  const send = () => {
    const question = value.trim();
    if (!question || busy) return;
    setValue('');
    onAsk(question, box.current ?? undefined);
  };

  return (
    <form
      ref={box}
      className="ask-composer"
      data-typing={!!prompts && !value}
      onSubmit={(e) => {
        e.preventDefault();
        send();
      }}
    >
      <label htmlFor="ask-input" className="sr-only">Ask Pablo a question</label>
      {prompts && !value ? <TypedPrompts prompts={prompts} /> : null}
      <textarea
        id="ask-input"
        ref={input}
        rows={1}
        maxLength={400}
        value={value}
        placeholder="Ask about me or my work"
        enterKeyHint="send"
        onChange={(e) => {
          setValue(e.target.value);
          // Each keystroke sends a small wave from where you are typing
          const r = e.target.getBoundingClientRect();
          field.ripple(r.left + Math.min(e.target.value.length * 8, r.width), r.top + r.height / 2, 0.45);
        }}
        onKeyDown={(e) => {
          if (e.key !== 'Enter' || e.shiftKey || e.nativeEvent.isComposing) return;
          e.preventDefault();
          send();
        }}
      />
      {busy ? (
        <button key="stop" type="button" onClick={onStop} aria-label="Stop the answer">
          <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7.5" y="7.5" width="9" height="9" rx="1.5" fill="currentColor" stroke="none" /></svg>
        </button>
      ) : (
        <button key="send" type="submit" aria-label="Send the question" disabled={!value.trim()}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5.5M6 11l6-6 6 6" /></svg>
        </button>
      )}
    </form>
  );
}
