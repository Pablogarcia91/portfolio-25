import Image from 'next/image';

// Shows one region of a mockup image (all selected-work PNGs are 800×500 with the
// device at x=100…700, y=86…500). The region fills the frame; the rest is clipped.
const SOURCE = { width: 800, height: 500 };

export type Region = { x: number; y: number; w: number; h: number };

export const DEVICE: Region = { x: 100, y: 86, w: 600, h: 414 };

export function ScreenCrop({
  src,
  alt,
  region = DEVICE,
  className = '',
  priority = false,
  rounded = 'top',
}: {
  src: string;
  alt: string;
  region?: Region;
  className?: string;
  priority?: boolean;
  rounded?: 'top' | 'all';
}) {
  const { x, y, w, h } = region;
  return (
    <div
      className={`screen ${className}`}
      style={{ aspectRatio: `${w} / ${h}`, borderRadius: rounded === 'all' ? 12 : undefined }}
    >
      <Image
        src={src}
        alt={alt}
        width={SOURCE.width}
        height={SOURCE.height}
        priority={priority}
        sizes="(max-width: 768px) 140vw, 900px"
        style={{
          width: `${(SOURCE.width / w) * 100}%`,
          left: `${(-x / w) * 100}%`,
          top: `${(-y / h) * 100}%`,
        }}
      />
    </div>
  );
}
