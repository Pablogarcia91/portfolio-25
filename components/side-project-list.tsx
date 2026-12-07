import Image from 'next/image';

type SideProject = {
  title: string;
  description: string;
  url: string;
  image: string;
  year?: string;
};

// Linked cards: the thumbnail zooms 1.03 inside its frame and the arrow nudges.
// Hover styles are gated to fine pointers (Tailwind v4 `hover:` + globals.css).
export function SideProjectList({ projects }: { projects: SideProject[] }) {
  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
      {projects.map((project) => (
        <li key={project.title}>
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group block rounded-xl"
          >
            <div className="img-edge relative aspect-[4/3] rounded-xl overflow-hidden bg-elevated">
              <Image
                src={project.image}
                alt=""
                fill
                sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 50vw, 260px"
                className="object-cover transition-[scale] duration-[600ms] ease-(--ease-out) group-hover:scale-[1.03]"
              />
            </div>
            <div className="mt-3 flex items-start justify-between gap-3 px-1">
              <div className="min-w-0">
                <p className="text-[15px] font-medium">
                  {project.title}
                </p>
                <p className="mt-0.5 text-[13px] text-fg-2">{project.description}</p>
              </div>
              <svg
                className="arrow-nudge arrow-nudge--up mt-1 size-4 text-fg-3 group-hover:text-fg shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 17L17 7M17 7H7M17 7v10" />
              </svg>
            </div>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
