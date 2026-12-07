import Image from 'next/image';

type SideProject = {
  title: string;
  description: string;
  url: string;
  image: string;
  year?: string;
};

// The original row interaction, kept: the whole row lights up on hover and the
// arrow answers. Radius is concentric: 8px thumbnail + 8px padding = 16px row.
export function SideProjectRows({ projects }: { projects: SideProject[] }) {
  return (
    <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
      {projects.map((project) => (
        <li key={project.title}>
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 p-2 -mx-2 rounded-2xl transition-colors duration-150 hover:bg-raised active:scale-[0.99]"
          >
            <div className="img-edge relative size-16 shrink-0 rounded-lg overflow-hidden bg-raised">
              <Image src={project.image} alt="" fill sizes="64px" className="object-cover" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[15px] font-medium">{project.title}</p>
              <p className="mt-0.5 text-[13px] leading-[1.45] text-fg-2">{project.description}</p>
            </div>
            <svg
              className="arrow-nudge arrow-nudge--up size-4 shrink-0 mr-1 text-fg-3 group-hover:text-fg"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 17L17 7M17 7H7M17 7v10" />
            </svg>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
