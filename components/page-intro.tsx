import { FlipText } from '@/components/flip-text';

// Full-width page opener: title across the grid, lead paragraph under it.
export function PageIntro({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="pb-14 sm:pb-20">
      <h1 className="font-display text-[44px] sm:text-[72px] leading-[1.02] font-medium tracking-[-0.03em]">
        <FlipText>{title}</FlipText>
      </h1>
      <div
        className="rise mt-6 text-[20px] sm:text-[24px] lg:text-[28px] leading-[1.4] tracking-[-0.01em] text-fg-2"
        style={{ '--d': '160ms' } as React.CSSProperties}
      >
        {children}
      </div>
    </section>
  );
}

// A section laid out on the same 12-column grid as the home page:
// heading in the first four columns, content in the remaining eight.
export function PageSection({
  title,
  children,
  aside,
}: {
  title: string;
  children: React.ReactNode;
  aside?: React.ReactNode;
}) {
  return (
    <section className="grid lg:grid-cols-12 gap-x-6 gap-y-6 border-t border-line pt-8 pb-16 sm:pb-20">
      {/* The aside (e.g. View CV) sits on the heading's line, at the right */}
      <div className="lg:col-span-4 flex items-center justify-between gap-4 self-start">
        <h2 className="font-display text-[28px] sm:text-[32px] leading-[1.1] font-medium tracking-[-0.02em]">
          <FlipText>{title}</FlipText>
        </h2>
        {aside}
      </div>
      <div className="lg:col-span-8">{children}</div>
    </section>
  );
}
