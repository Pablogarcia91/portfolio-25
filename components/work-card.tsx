import { ScreenCrop } from '@/components/screen-crop';

type Work = {
  title: string;
  description: string;
  image: string;
  tag: string;
  year: string;
  hue: string;
};

// Case studies aren't published yet, so the card is not a link and does not lift on
// hover: a card that moves promises a click it can't deliver.
export function WorkCard({ work, wide = false }: { work: Work; wide?: boolean }) {
  return (
    <article className="flex flex-col">
      <div
        className="work-panel relative overflow-hidden rounded-2xl h-[260px] sm:h-[320px] lg:h-[380px] px-6 pt-6 sm:px-8 sm:pt-8"
        style={{ '--hue': work.hue } as React.CSSProperties}
      >
        <ScreenCrop
          src={work.image}
          alt={`${work.title} interface`}
          className={wide ? 'w-full' : 'w-full lg:w-[120%]'}
        />
      </div>

      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="font-display text-[20px] font-medium tracking-[-0.01em]">{work.title}</h3>
        <span className="shrink-0 text-[12px] text-fg-3 rounded-full px-2.5 py-0.5 shadow-[inset_0_0_0_1px_var(--v3-line)]">
          Soon
        </span>
      </div>
      <p className="mt-1 text-[13px] text-fg-3">{work.tag}</p>
      <p className="mt-2 text-[15px] leading-[1.55] text-fg-2">{work.description}</p>
    </article>
  );
}
