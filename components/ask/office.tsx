'use client';

import confetti from 'canvas-confetti';
import { useEffect, useRef, useState } from 'react';
import { ThermalTile } from '@/components/ask/thermal-tile';
import { officeQuotes } from '@/lib/office-quotes';
import { palettes } from '@/lib/thermal';

// The easter egg, inside the conversation: a quote, confetti in the heat colours, another one
export function Office() {
  const box = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(() => Math.floor(Math.random() * officeQuotes.length));
  const { quote, character } = officeQuotes[index];

  useEffect(() => {
    const r = box.current!.getBoundingClientRect();
    confetti({
      particleCount: 90,
      spread: 80,
      startVelocity: 38,
      origin: { x: (r.left + r.width / 2) / innerWidth, y: Math.min((r.top + r.height * 0.7) / innerHeight, 0.9) },
      colors: palettes.pablo.slice(2),
      disableForReducedMotion: true,
    });
  }, [index]);

  // Any quote but the one on screen
  const another = () =>
    setIndex((now) => (now + 1 + Math.floor(Math.random() * (officeQuotes.length - 1))) % officeQuotes.length);

  return (
    <section ref={box} className="ask-office" aria-label="The Office quote">
      <ThermalTile palette="pablo" seed={6.3} rise={0.5} />
      <figure key={index} aria-live="polite">
        <blockquote>{quote}</blockquote>
        <figcaption>{character}</figcaption>
      </figure>
      <button type="button" onClick={another}>Another one</button>
    </section>
  );
}
