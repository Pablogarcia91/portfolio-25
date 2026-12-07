import { ScreenCrop } from '@/components/screen-crop';

type Work = {
  title: string;
  description: string;
  image: string;
  tag: string;
  year: string;
  hue: string;
};

// Case studies aren't published yet, so the card reads as switched off: a hatched
// neutral panel, the screen in greyscale, and the "Soon" tag on top of it where it
// can't be missed. Not a link and no hover lift, since there is nothing to open yet.
export function WorkCard({ work, wide = false }: { work: Work; wide?: boolean }) {
  return (
    <article className="flex flex-col">
      <div className="work-panel is-soon relative overflow-hidden rounded-2xl h-[260px] sm:h-[320px] lg:h-[380px] px-6 pt-14 sm:px-8 sm:pt-16">
        <span className="absolute top-4 left-4 sm:top-5 sm:left-5 z-10 inline-flex items-center gap-2 h-8 pl-3 pr-3.5 rounded-full bg-taronja text-[#1f1b16] text-[13px] font-medium">
          <span className="dot !bg-[#1f1b16]" aria-hidden="true" />
          Soon
        </span>
        <ScreenCrop
          src={work.image}
          alt={`${work.title} interface`}
          className={wide ? 'w-full' : 'w-full lg:w-[120%]'}
        />
      </div>

      <h3 className="mt-4 font-display text-[20px] font-medium tracking-[-0.01em]">{work.title}</h3>
      <p className="mt-1 text-[13px] text-fg-3">{work.tag}</p>
      <p className="mt-2 text-[15px] leading-[1.55] text-fg-2">{work.description}</p>
    </article>
  );
}
