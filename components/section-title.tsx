import { FlipText } from '@/components/flip-text';

// Sentence-case display heading. More space above a heading than below it.
export function SectionTitle({ children, className = 'mb-8 sm:mb-10' }: { children: string; className?: string }) {
  return (
    <h2 className={`font-display text-[28px] sm:text-[32px] leading-[1.1] font-medium tracking-[-0.02em] ${className}`}>
      <FlipText>{children}</FlipText>
    </h2>
  );
}
