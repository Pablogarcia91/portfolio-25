'use client';

import { useLayoutEffect, useRef } from 'react';
import { greetings } from '@/lib/ask';

let played = false; // Once per page load, not every time the conversation goes back home

// Hello in one of my four languages. The server picks it; on load the word rolls once,
// without hurry, past the other three and comes to rest on itself.
export function Greeting({ pick }: { pick: number }) {
  const box = useRef<HTMLSpanElement>(null);
  const reel = useRef<HTMLSpanElement>(null);
  const word = greetings[pick];
  const rows = [0, 1, 2, 3, 4].map((n) => greetings[(pick + n) % greetings.length]);

  useLayoutEffect(() => {
    if (played || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = box.current!;
    const title = el.closest('h1')!;
    let gone = false;
    let running: Animation[] = [];
    const rest = () => {
      running.forEach((a) => a.cancel());
      title.style.width = '';
      delete el.dataset.rolling;
    };

    // The words are measured in their real font
    void document.fonts.ready.then(() => {
      if (gone) return;
      // Beside the photo, the title keeps its width so that the photo does not move
      if (getComputedStyle(title.parentElement!).flexDirection === 'row') title.style.width = `${title.offsetWidth}px`;
      el.dataset.rolling = 'true';
      const words = [...reel.current!.children] as HTMLElement[];
      const timing: KeyframeAnimationOptions = { duration: 3600, delay: 400, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', fill: 'both' };
      running = [
        reel.current!.animate({ transform: ['translateY(0)', `translateY(-${(100 * (words.length - 1)) / words.length}%)`] }, timing),
        el.animate({ width: words.map((w) => `${w.offsetWidth}px`) }, timing),
      ];
      running[0].onfinish = () => {
        played = true;
        rest();
      };
    });
    return () => {
      gone = true;
      rest();
    };
  }, []);

  return (
    <span ref={box} className="ask-hi">
      <span lang={word.lang}>{word.text},</span>
      <span ref={reel} className="ask-hi-reel" aria-hidden="true">
        {rows.map((row, i) => <span key={i}>{row.text},</span>)}
      </span>
    </span>
  );
}
