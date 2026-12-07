'use client';

import { useId, useState } from 'react';

// A wall of 16 tiles, like the azulejos on a València façade: quarter circles, half
// moons, lenses and rings, some filled with a hatch or a dot screen (tramado). Colours
// come from the site ramp, so the wall flips with the theme. Hovering or tapping a tile
// turns its shape a quarter, so visitors can rearrange the pattern.

type Paint = 'paper' | 'base' | 'ink' | 'accent';
type Kind = 'quarter' | 'half' | 'lens' | 'circle' | 'ring' | 'arcs' | 'hatch' | 'dots' | 'triangle';
type Fill = 'solid' | 'hatch' | 'dots';
type Tile = { kind: Kind; bg: Paint; fg: Paint; turn?: number; fill?: Fill };

const PAINT: Record<Paint, string> = {
  paper: 'var(--v3-card)',
  base: 'var(--v3-raised)',
  ink: 'var(--v3-fg)',
  accent: 'var(--v3-accent)',
};

const TILES: Tile[] = [
  { kind: 'quarter', bg: 'paper', fg: 'accent' },
  { kind: 'hatch', bg: 'paper', fg: 'ink' },
  { kind: 'lens', bg: 'ink', fg: 'paper' },
  { kind: 'circle', bg: 'base', fg: 'accent' },

  { kind: 'dots', bg: 'paper', fg: 'ink' },
  { kind: 'half', bg: 'accent', fg: 'ink', turn: 2 },
  { kind: 'quarter', bg: 'paper', fg: 'ink', turn: 1, fill: 'hatch' },
  { kind: 'arcs', bg: 'paper', fg: 'ink', turn: 3 },

  { kind: 'triangle', bg: 'ink', fg: 'base', turn: 1 },
  { kind: 'ring', bg: 'paper', fg: 'ink' },
  { kind: 'quarter', bg: 'ink', fg: 'accent', turn: 2 },
  { kind: 'half', bg: 'paper', fg: 'accent', turn: 3 },

  { kind: 'lens', bg: 'paper', fg: 'accent', turn: 1 },
  { kind: 'dots', bg: 'accent', fg: 'ink' },
  { kind: 'half', bg: 'base', fg: 'ink', fill: 'hatch' },
  { kind: 'quarter', bg: 'paper', fg: 'ink', turn: 3 },
];

const COLS = 4;

function Shape({ tile, ids }: { tile: Tile; ids: { hatch: string; dots: string } }) {
  const color = PAINT[tile.fg];
  const fill =
    tile.fill === 'hatch' ? `url(#${ids.hatch}-${tile.fg})` : tile.fill === 'dots' ? `url(#${ids.dots}-${tile.fg})` : color;

  switch (tile.kind) {
    case 'quarter':
      return <path d="M0 0H100A100 100 0 0 1 0 100Z" style={{ fill }} />;
    case 'half':
      return <path d="M0 100A50 50 0 0 1 100 100Z" style={{ fill }} />;
    case 'lens':
      return <path d="M0 100A100 100 0 0 1 100 0A100 100 0 0 1 0 100Z" style={{ fill }} />;
    case 'circle':
      return <circle cx="50" cy="50" r="36" style={{ fill }} />;
    case 'triangle':
      return <path d="M0 0H100L0 100Z" style={{ fill }} />;
    case 'ring':
      return <circle cx="50" cy="50" r="29" style={{ fill: 'none', stroke: color, strokeWidth: 14 }} />;
    case 'arcs':
      return (
        <g style={{ fill: 'none', stroke: color, strokeWidth: 9 }}>
          <path d="M0 76A24 24 0 0 1 24 100" />
          <path d="M0 50A50 50 0 0 1 50 100" />
          <path d="M0 24A76 76 0 0 1 76 100" />
          <path d="M0 -2A102 102 0 0 1 102 100" />
        </g>
      );
    // Texture tiles: oversized so the corners stay covered while they turn
    case 'hatch':
      return <rect x="-25" y="-25" width="150" height="150" style={{ fill: `url(#${ids.hatch}-${tile.fg})` }} />;
    case 'dots':
      return <rect x="-25" y="-25" width="150" height="150" style={{ fill: `url(#${ids.dots}-${tile.fg})` }} />;
  }
}

export function HeroVisual() {
  const uid = useId().replace(/:/g, '');
  const ids = { hatch: `h${uid}`, dots: `d${uid}` };
  const [turns, setTurns] = useState(() => TILES.map((t) => t.turn ?? 0));

  const turn = (i: number) =>
    setTurns((prev) => prev.map((value, j) => (j === i ? value + 1 : value)));

  return (
    <div className="tiles relative" aria-hidden="true">
      {/* Shared patterns, one per colour they are drawn in */}
      <svg width="0" height="0" className="absolute">
        <defs>
          {(['ink', 'accent'] as const).map((p) => (
            <pattern
              key={`h-${p}`}
              id={`${ids.hatch}-${p}`}
              width="7"
              height="7"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(45)"
            >
              <rect width="2" height="7" style={{ fill: PAINT[p] }} />
            </pattern>
          ))}
          {(['ink', 'accent'] as const).map((p) => (
            <pattern key={`d-${p}`} id={`${ids.dots}-${p}`} width="10" height="10" patternUnits="userSpaceOnUse">
              <circle cx="5" cy="5" r="2.1" style={{ fill: PAINT[p] }} />
            </pattern>
          ))}
        </defs>
      </svg>

      <div className="grid grid-cols-4 gap-[3px] overflow-hidden rounded-2xl">
        {TILES.map((tile, i) => {
          const row = Math.floor(i / COLS);
          const col = i % COLS;
          return (
            <div
              key={i}
              className={`tile aspect-square ${row === 3 ? 'hidden sm:block' : ''}`}
              style={{ '--i': row + col } as React.CSSProperties}
              onPointerEnter={() => turn(i)}
            >
              <svg viewBox="0 0 100 100" className="block size-full" style={{ background: PAINT[tile.bg] }}>
                <g className="tile-shape" style={{ transform: `rotate(${turns[i] * 90}deg)` }}>
                  <Shape tile={tile} ids={ids} />
                </g>
              </svg>
            </div>
          );
        })}
      </div>
    </div>
  );
}
