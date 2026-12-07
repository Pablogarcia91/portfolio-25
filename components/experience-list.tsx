import { Expandable } from '@/components/expandable';

type Job = {
  period: string;
  role: string;
  company: string;
  location?: string;
  description: string;
};

// Every role with its description. The latest four show, the fifth fades into the
// page and "View more" reveals the rest (same pattern as the home list).
export function ExperienceList({ jobs }: { jobs: Job[] }) {
  return (
    <Expandable className="space-y-8">
      {jobs.map((job) => (
        <li key={job.role + job.company} className="flex flex-col sm:flex-row sm:gap-6">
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
      ))}
    </Expandable>
  );
}
