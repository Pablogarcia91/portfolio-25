'use client';

import { useEffect, useState } from 'react';
import { rotatingTexts } from '@/lib/content';

export function RotatingText() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let swap: ReturnType<typeof setTimeout>;
    const interval = setInterval(() => {
      if (document.hidden) return;
      setVisible(false);
      swap = setTimeout(() => {
        setIndex((prev) => (prev + 1) % rotatingTexts.length);
        setVisible(true);
      }, 250);
    }, 2800);
    return () => {
      clearInterval(interval);
      clearTimeout(swap);
    };
  }, []);

  const current = rotatingTexts[index];

  return (
    <>
      {/* Screen readers get one stable sentence instead of a string that changes every 3s */}
      <span className="sr-only">a statistics lover, old hooper and owner of Turk the dog.</span>
      <span aria-hidden="true">
        {current.article}{' '}
        <span data-visible={visible} className="text-swap inline-block text-fg-3">
          {current.text}
        </span>
      </span>
    </>
  );
}
