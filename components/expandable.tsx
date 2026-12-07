'use client';

import { Children, cloneElement, isValidElement, useId, useRef, useState } from 'react';

type Row = React.ReactElement<{ className?: string; style?: React.CSSProperties }>;

// A list that shows its first rows and fades the next one out, with a quiet
// "View more" sitting in the tail of that fade. Hidden rows aren't rendered, so
// there's no height to guess and no layout shift on load; revealed rows land with
// the shared `.enter` stagger.
export function Expandable({
  children,
  peek = 4,
  className = '',
}: {
  children: React.ReactNode;
  peek?: number;
  className?: string;
}) {
  const rows = Children.toArray(children).filter(isValidElement) as Row[];
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const id = useId();

  const collapsible = rows.length > peek + 1;
  const visible = open || !collapsible ? rows : rows.slice(0, peek + 1);

  const toggle = () => {
    setOpen((v) => !v);
    // Closing a long list moves the button up: keep it under the reader's eye
    if (open) requestAnimationFrame(() => button.current?.scrollIntoView({ block: 'nearest' }));
  };

  return (
    <div>
      <ol id={id} className={className}>
        {visible.map((row, i) => {
          // The row after the last full one fades out (a mask, so it fits any row height)
          if (collapsible && !open && i === peek) {
            return cloneElement(row, { className: `${row.props.className ?? ''} fade-row` });
          }
          if (open && i > peek) {
            return cloneElement(row, {
              className: `${row.props.className ?? ''} enter`,
              style: { ...row.props.style, '--i': i - peek - 1 } as React.CSSProperties,
            });
          }
          return row;
        })}
      </ol>

      {collapsible ? (
        // Tertiary action: plain text, pulled up into the faded row while collapsed
        <div className={`relative flex justify-center ${open ? 'mt-4' : '-mt-6'}`}>
          <button
            ref={button}
            type="button"
            onClick={toggle}
            aria-expanded={open}
            aria-controls={id}
            className="group inline-flex items-center gap-1.5 h-10 px-3 text-[14px] font-medium text-fg-2 transition-colors duration-150 hover:text-fg"
          >
            {open ? 'View less' : 'View more'}
            <span
              aria-hidden="true"
              className="inline-block transition-[rotate,translate] duration-200 ease-(--ease-out)"
              style={{ rotate: open ? '180deg' : '0deg' }}
            >
              ↓
            </span>
          </button>
        </div>
      ) : null}
    </div>
  );
}
