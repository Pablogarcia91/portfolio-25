'use client';

import { useEffect, useState } from 'react';

// Questions that write and erase themselves over the empty field, one after another.
// Decorative: the field keeps its own label and placeholder, which is also what people
// who prefer reduced motion see (ask.css).
export function TypedPrompts({ prompts }: { prompts: string[] }) {
  const [{ index, length, erasing }, setState] = useState({ index: 0, length: 0, erasing: false });
  const text = prompts[index];

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const full = length === text.length;
    // An uneven rhythm, a pause to read, and a quicker way back
    const wait = erasing ? (length === 0 ? 350 : 24) : full ? 2200 : length === 0 ? 500 : 45 + Math.random() * 55;
    const timer = setTimeout(() => {
      if (!erasing) setState(full ? { index, length, erasing: true } : { index, length: length + 1, erasing });
      else if (length) setState({ index, length: length - 1, erasing });
      else setState({ index: (index + 1) % prompts.length, length: 0, erasing: false });
    }, wait);
    return () => clearTimeout(timer);
  }, [index, length, erasing, text, prompts]);

  return <span className="ask-typed" aria-hidden="true">{text.slice(0, length)}</span>;
}
