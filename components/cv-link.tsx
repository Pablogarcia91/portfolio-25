// Hairline pill shared by the small secondary links (View CV, Full experience)
export const pill =
  'hit inline-flex items-center gap-1.5 h-9 pl-3.5 pr-3 rounded-full text-[13px] font-medium text-fg shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--v3-fg)_18%,transparent)] transition-[background-color,scale] duration-150 hover:bg-raised active:scale-[0.96]';

// Opens the generated CV (app/cv.pdf/route.tsx) in the browser's PDF viewer.
// A plain <a>, not next/link: it's a file, not a page.
export function CvLink({ className = '' }: { className?: string }) {
  return (
    <a href="/cv.pdf" target="_blank" rel="noopener noreferrer" className={`${pill} group ${className}`}>
      View CV
      <span className="font-normal text-fg-3">PDF</span>
      <svg className="arrow-nudge arrow-nudge--up size-3.5 text-fg-3 group-hover:text-fg" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M7 17L17 7M17 7H7M17 7v10" />
      </svg>
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
