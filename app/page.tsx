import Link from 'next/link';
import { RotatingText } from '@/components/rotating-text';
import { SectionTitle } from '@/components/section-title';
import { HeroVisual } from '@/components/hero-visual';
import { WorkCard } from '@/components/work-card';
import { SideProjectRows } from '@/components/side-project-rows';
import { ContactBand } from '@/components/contact-band';
import { CvLink, pill } from '@/components/cv-link';
import { selectedWork, experience, sideProjects } from '@/lib/content';

const d = (ms: number) => ({ '--d': `${ms}ms` }) as React.CSSProperties;


export default function Home() {
  const [featured, second, third, fourth] = selectedWork;

  return (
    <main>
      {/* Hero: text on the left, the work on the right */}
      <section className="wrap pt-10 sm:pt-16 lg:pt-20 pb-16 sm:pb-24">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <div className="lg:col-span-7">
            {/* The greeting leads; the name sits a step back in tone and weight */}
            <h1 className="rise font-display" style={d(0)}>
              <span className="block text-[48px] sm:text-[64px] lg:text-[72px] leading-[1.02] font-medium tracking-[-0.035em]">
                Hello, I’m
              </span>{' '}
              <span className="mt-1 block text-[26px] sm:text-[32px] lg:text-[36px] leading-[1.2] font-normal tracking-[-0.02em] text-fg-3">
                Pablo García
              </span>
            </h1>
            <p className="rise mt-6 text-[18px] sm:text-[20px] leading-[1.5] text-fg-2" style={d(80)}>
              Senior product designer in València. I find the gap between how systems work and how people actually
              think, then close it.
            </p>
            <p className="rise mt-4 text-[15px] text-fg-3" style={d(120)}>
              Fun guy and <RotatingText />
            </p>

            <div className="rise mt-10 flex flex-wrap items-center gap-3" style={d(160)}>
              <Link
                href="#contact"
                className="inline-flex items-center h-11 px-5 rounded-full bg-fg text-bg text-[14px] font-medium transition-[opacity,scale] duration-150 hover:opacity-90 active:scale-[0.96]"
              >
                Get in touch
              </Link>
            </div>

          </div>

          <div className="lg:col-span-5">
            <HeroVisual />
          </div>
        </div>
      </section>


      {/* Selected work: asymmetric rows, each screen rises from its panel */}
      <section id="work" className="wrap pt-8 sm:pt-12">
        <SectionTitle>Selected work</SectionTitle>
        <div className="grid lg:grid-cols-12 gap-x-6 gap-y-14">
          <div className="lg:col-span-7"><WorkCard work={featured} wide /></div>
          <div className="lg:col-span-5"><WorkCard work={second} /></div>
          <div className="lg:col-span-5"><WorkCard work={third} /></div>
          <div className="lg:col-span-7"><WorkCard work={fourth} wide /></div>
        </div>
      </section>

      {/* Experience */}
      <section id="about" className="wrap pt-24 sm:pt-32">
        <div className="grid lg:grid-cols-12 gap-x-6 gap-y-6">
          <div className="lg:col-span-4">
            <SectionTitle className="mb-0">Experience</SectionTitle>
            <div className="mt-6 flex flex-col items-start gap-3">
              <Link href="/about" className={`${pill} group`}>
                Full experience
                <span className="arrow-nudge arrow-nudge--right text-fg-3 group-hover:text-fg" aria-hidden="true">
                  &rarr;
                </span>
              </Link>
              <CvLink />
            </div>
          </div>
          <div className="lg:col-span-8">
            <ol className="border-t border-line">
              {experience.slice(0, 4).map((job) => (
                <li
                  key={job.role + job.company}
                  className="grid grid-cols-[1fr_auto] sm:grid-cols-[1fr_1fr_112px] gap-x-6 gap-y-0.5 py-4 border-b border-line"
                >
                  <span className="text-[15px] font-medium">{job.role}</span>
                  <span className="text-[15px] text-fg-2 col-start-1 sm:col-start-2 row-start-2 sm:row-start-1">{job.company}</span>
                  <span className="text-[14px] text-fg-3 tabular-nums text-right col-start-2 sm:col-start-3 row-start-1">{job.period}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Side projects */}
      <section className="wrap pt-24 sm:pt-32 pb-24 sm:pb-32">
        <div className="grid lg:grid-cols-12 gap-x-6 gap-y-8">
          <div className="lg:col-span-4">
            <SectionTitle className="mb-0">Side projects</SectionTitle>
            <p className="mt-3 text-[15px] leading-[1.55] text-fg-2">
              Things I build outside of work: experiments, tools and fun ideas.
            </p>
          </div>
          <div className="lg:col-span-8">
            <SideProjectRows projects={sideProjects} />
          </div>
        </div>
      </section>

      <ContactBand />
    </main>
  );
}
