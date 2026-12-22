'use client';

import { useEffect, useRef } from 'react';
import { createThermal, field, palettes, toColors, type Ripple } from '@/lib/thermal';

// The page-wide heat field. It idles slowly, ripples with each keystroke, warms up while
// an answer is written and takes the colours of the project being discussed.
export function ThermalField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const draw = createThermal(canvas);
    if (!draw) return;

    const still = matchMedia('(prefers-reduced-motion: reduce)');
    const colors = toColors(palettes[field.get().palette]);
    let target = colors.slice();
    let energy = 0;
    let chat = field.get().chat ? 1 : 0;
    let dim = 0;
    let time = 20;
    let last = 0;
    let raf = 0;
    let ripples: Ripple[] = [];

    const frame = (now: number) => {
      raf = 0;
      const dt = Math.min((now - last) / 1000 || 0, 0.05);
      last = now;
      const s = field.get();
      const ease = (rate: number) => (still.matches ? 1 : 1 - Math.exp(-dt * rate));

      energy += ((s.busy ? 1 : 0) - energy) * ease(2.4);
      chat += ((s.chat ? 1 : 0) - chat) * ease(2.6);
      dim += (Math.min(scrollY / innerHeight, 1) * (s.chat ? 0 : 1) - dim) * ease(8);
      for (let i = 0; i < 24; i++) colors[i] += (target[i] - colors[i]) * ease(2);
      if (!still.matches) time += dt * (1 + energy * 2.2);
      ripples = ripples.map((r) => ({ ...r, age: r.age + dt })).filter((r) => r.age < 3);

      // The picture is soft, so one device pixel per CSS pixel is plenty
      draw(innerWidth, innerHeight, { time, seed: 3.1, colors, energy, chat, dim, ripples });
      if (!still.matches && !document.hidden) raf = requestAnimationFrame(frame);
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };

    const off = field.on(({ ripple }) => {
      target = toColors(palettes[field.get().palette]);
      if (ripple && !still.matches) {
        const aspect = innerWidth / innerHeight;
        ripples = [
          ...ripples.slice(-3),
          { x: (ripple.x / innerWidth - 0.5) * aspect, y: 0.5 - ripple.y / innerHeight, age: 0, strength: ripple.strength },
        ];
      }
      wake();
    });

    wake();
    addEventListener('resize', wake);
    document.addEventListener('visibilitychange', wake);
    still.addEventListener('change', wake);
    return () => {
      off();
      cancelAnimationFrame(raf);
      removeEventListener('resize', wake);
      document.removeEventListener('visibilitychange', wake);
      still.removeEventListener('change', wake);
    };
  }, []);

  return <canvas ref={ref} className="ask-field" aria-hidden="true" />;
}
