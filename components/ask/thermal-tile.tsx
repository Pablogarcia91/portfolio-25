'use client';

import { useEffect, useRef } from 'react';
import { createThermal, palettes, toColors, type PaletteName } from '@/lib/thermal';

// Every tile is painted by the same offscreen WebGL canvas and copied into a 2D one, so a
// page full of tiles still uses a single extra GL context. Tiles only move on hover and focus:
// the heat climbs and speeds up, and settles again when you leave.
let shared: { canvas: HTMLCanvasElement; draw: ReturnType<typeof createThermal> } | undefined;

function painter() {
  if (!shared) {
    const canvas = document.createElement('canvas');
    shared = { canvas, draw: createThermal(canvas, true) };
  }
  return shared;
}

export function ThermalTile({ palette, seed, rise = 0.7, live = false }: { palette: PaletteName; seed: number; rise?: number; live?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const clock = useRef(seed * 10); // Kept between renders, so the picture never jumps

  useEffect(() => {
    const el = ref.current!;
    const host = el.parentElement!;
    const ctx = el.getContext('2d');
    const { canvas, draw } = painter();
    if (!ctx || !draw) return;

    const colors = toColors(palettes[palette]);
    colors.set([0.165, 0.165, 0.16]); // A step above the page, so the tile keeps its edges
    let raf = 0;
    let last = 0;
    let awake = false;
    let level = 0; // 0 asleep, 1 fully awake

    const paint = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (!w || !h) return;
      draw(w, h, { time: clock.current, seed, colors, tile: rise < 1 ? rise + level * 0.14 : rise, energy: level * 0.9 });
      if (el.width !== w || el.height !== h) {
        el.width = w;
        el.height = h;
      }
      ctx.drawImage(canvas, 0, 0);
    };
    const loop = (now: number) => {
      const step = Math.min((now - last) / 1000, 0.05);
      last = now;
      level += ((awake ? 1 : 0) - level) * (1 - Math.exp(-step * 7));
      clock.current += step * (live ? 3 : 7 * level);
      const settled = !awake && !live && level < 0.01;
      if (settled) level = 0;
      paint();
      raf = settled ? 0 : requestAnimationFrame(loop);
    };
    const start = () => {
      if (raf || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    };
    const wake = () => {
      awake = true;
      start();
    };
    const rest = () => {
      awake = false;
    };
    const focus = () => host.matches(':focus-visible') && wake();

    const size = new ResizeObserver(paint);
    size.observe(el);
    if (live) start();
    host.addEventListener('pointerenter', wake);
    host.addEventListener('pointerleave', rest);
    host.addEventListener('focus', focus);
    host.addEventListener('blur', rest);
    return () => {
      cancelAnimationFrame(raf);
      size.disconnect();
      host.removeEventListener('pointerenter', wake);
      host.removeEventListener('pointerleave', rest);
      host.removeEventListener('focus', focus);
      host.removeEventListener('blur', rest);
    };
  }, [palette, seed, rise, live]);

  return <canvas ref={ref} className="ask-tile-heat" aria-hidden="true" />;
}
