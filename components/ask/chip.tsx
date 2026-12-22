import Image from 'next/image';
import { chipIcon } from '@/lib/ask';

// A suggested question. On hover its letters ride a wave, the heat runs through it and a
// 3D icon jumps out (ask.css). Words stay whole, so a long question can still wrap.
export function Chip({ question, onAsk }: { question: string; onAsk: (question: string, from?: HTMLElement) => void }) {
  const parts = question.split(' ');
  const starts = parts.map((_, i) => parts.slice(0, i).join(' ').length);
  return (
    <button type="button" className="ask-chip" aria-label={question} onClick={(e) => onAsk(question, e.currentTarget)}>
      <Image className="ask-chip-icon" src={`/ask/icons/${chipIcon(question)}.webp`} alt="" width={44} height={44} unoptimized />
      <span aria-hidden="true">
        {parts.map((word, w) => (
          <span key={w}>
            {w ? ' ' : ''}
            <span className="ask-chip-word">
              {[...word].map((letter, i) => (
                <span key={i} style={{ '--i': starts[w] + i } as React.CSSProperties}>{letter}</span>
              ))}
            </span>
          </span>
        ))}
      </span>
    </button>
  );
}
