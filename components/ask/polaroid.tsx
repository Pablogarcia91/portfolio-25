'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { EmailText } from '@/components/email-text';
import { greetings } from '@/lib/ask';
import { contact } from '@/lib/content';

// My photo as an instant print, with "contact" written on its foot. That word turns it over to
// show how to reach me, in the same language as the hello of the title: passing the mouse over
// it, or with a tap or the keyboard. On a phone the back comes forward, large enough to read.
export function Polaroid({ hello }: { hello: number }) {
  const [turned, setTurned] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const word = useRef<HTMLButtonElement>(null);

  // A tap anywhere else also puts the photo back
  useEffect(() => {
    if (!turned) return;
    const outside = (e: PointerEvent) => !box.current?.contains(e.target as Node) && setTurned(false);
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [turned]);

  const close = () => {
    setTurned(false);
    word.current?.focus({ preventScroll: true });
  };

  return (
    <div
      ref={box}
      className="ask-polaroid"
      data-turned={turned}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setTurned(false)}
      onBlur={(e) => e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && setTurned(false)}
      onKeyDown={(e) => e.key === 'Escape' && turned && close()}
    >
      <div className="ask-polaroid-card">
        <div className="ask-polaroid-front">
          <Image
            src="/pablo-polaroid.webp"
            alt="Pablo smiling, arms crossed, in a black hoodie in front of a whiteboard"
            width={628}
            height={860}
            sizes="240px"
            priority
          />
          <button
            ref={word}
            type="button"
            className="ask-polaroid-word"
            aria-expanded={turned}
            aria-label="Contact, turn the photo over"
            onPointerEnter={(e) => e.pointerType === 'mouse' && setTurned(true)}
            onClick={() => setTurned(true)}
          >
            contact
          </button>
        </div>
        <div className="ask-polaroid-back" inert={!turned}>
          <button type="button" className="ask-polaroid-close" aria-label="Close, turn the photo back" onClick={close}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
          <p>Say <span lang={greetings[hello].lang}>{greetings[hello].text.toLowerCase()}</span></p>
          <a href={`mailto:${contact.email}`}><EmailText email={contact.email} /></a>
          <a href={contact.linkedin.url} target="_blank" rel="noopener">LinkedIn</a>
          <a href={contact.github.url} target="_blank" rel="noopener">GitHub</a>
        </div>
      </div>
    </div>
  );
}
