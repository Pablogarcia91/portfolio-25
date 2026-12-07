'use client';

import { useState } from 'react';

type Job = {
  period: string;
  role: string;
  company: string;
  location?: string;
  description: string;
};

const INITIAL = 4;

function JobItem({ job, className, style }: { job: Job; className?: string; style?: React.CSSProperties }) {
  return (
    <li className={`flex flex-col sm:flex-row sm:gap-6 ${className ?? ''}`} style={style}>
      <span className="text-[14px] text-fg-3 tabular-nums sm:w-28 sm:shrink-0 mb-1 sm:mb-0 sm:pt-px">
        {job.period}
      </span>
      <div>
        <p className="text-[16px] font-medium">{job.role}</p>
        <p className="text-[14px] text-fg-2 mb-2">
          {job.company}
          {job.location ? <span className="text-fg-3"> · {job.location}</span> : null}
        </p>
        <p className="text-[15px] leading-[1.6] text-fg-2">{job.description}</p>
      </div>
    </li>
  );
}

// Shows the latest roles and reveals the rest on demand. No height animation:
// hidden roles are not in the DOM, so they can't be reached by keyboard while collapsed.
export function ExperienceList({ jobs }: { jobs: Job[] }) {
  const [expanded, setExpanded] = useState(false);
  const hidden = jobs.length - INITIAL;

  return (
    <div>
      <ol id="experience-list" className="space-y-8">
        {jobs.slice(0, INITIAL).map((job) => (
          <JobItem key={job.role + job.company} job={job} />
        ))}
        {expanded
          ? jobs.slice(INITIAL).map((job, i) => (
              <JobItem
                key={job.role + job.company}
                job={job}
                className="enter"
                style={{ '--i': i } as React.CSSProperties}
              />
            ))
          : null}
      </ol>

      {hidden > 0 ? (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          aria-controls="experience-list"
          className="group mt-8 inline-flex items-center gap-1.5 h-11 text-[14px] text-fg-2 hover:text-fg transition-colors"
        >
          {expanded ? 'Show less' : `Show ${hidden} earlier roles`}
          <span
            aria-hidden="true"
            className="inline-block transition-[rotate] duration-200 ease-(--ease-out)"
            style={{ rotate: expanded ? '180deg' : '0deg' }}
          >
            ↓
          </span>
        </button>
      ) : null}
    </div>
  );
}
