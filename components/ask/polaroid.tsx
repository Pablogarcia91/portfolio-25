'use client';

import Image from 'next/image';
import { useState, useSyncExternalStore } from 'react';
import { EmailText } from '@/components/email-text';
import { greetings } from '@/lib/ask';
import { contact } from '@/lib/content';

// Only where there is a mouse and room to read the back. A phone gets the plain photo.
const query = '(hover: hover) and (min-width: 761px)';
const subscribe = (change: () => void) => {
  const media = matchMedia(query);
  media.addEventListener('change', change);
  return () => media.removeEventListener('change', change);
};

// My photo as an instant print. With a mouse or the keyboard, it turns over to show how to reach me,
// in the same language as the hello of the title
export function Polaroid({ hello }: { hello: number }) {
  const [turned, setTurned] = useState(false);
  const turns = useSyncExternalStore(subscribe, () => matchMedia(query).matches, () => false);

  const photo = (
    <Image
      src="/pablo-polaroid.webp"
      alt="Pablo smiling, arms crossed, in a black hoodie in front of a whiteboard"
      width={628}
      height={860}
      sizes="240px"
      priority
    />
  );

  if (!turns) {
    return (
      <div className="ask-polaroid">
        <div className="ask-polaroid-card"><div className="ask-polaroid-front">{photo}</div></div>
      </div>
    );
  }

  return (
    <div
      className="ask-polaroid"
      data-turned={turned}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setTurned(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setTurned(false)}
      onFocus={(e) => e.target.matches(':focus-visible') && setTurned(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setTurned(false)}
      onKeyDown={(e) => e.key === 'Escape' && setTurned(false)}
    >
      <div className="ask-polaroid-card">
        <button
          type="button"
          className="ask-polaroid-front"
          aria-expanded={turned}
          aria-label="Turn the photo over to see my contact details"
          onClick={() => setTurned(true)}
        >
          {photo}
        </button>
        {/* A tap on the paper, not on a link, turns it back */}
        <div
          className="ask-polaroid-back"
          inert={!turned}
          onClick={(e) => !(e.target as HTMLElement).closest('a') && setTurned(false)}
        >
          <p>Say <span lang={greetings[hello].lang}>{greetings[hello].text.toLowerCase()}</span></p>
          <a href={`mailto:${contact.email}`}><EmailText email={contact.email} /></a>
          <a href={contact.linkedin.url} target="_blank" rel="noopener">LinkedIn</a>
          <a href={contact.github.url} target="_blank" rel="noopener">GitHub</a>
        </div>
      </div>
    </div>
  );
}
