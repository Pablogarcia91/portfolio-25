import { PageIntro, PageSection } from '@/components/page-intro';
import { ExperienceList } from '@/components/experience-list';
import { CvLink } from '@/components/cv-link';
import { experience, education, languages } from '@/lib/content';

export default function About() {
  return (
    <main className="wrap pt-12 sm:pt-20 pb-8">
      <PageIntro title="About">
        <p>
          Based in València 🥘🍊. I like finding solutions that make people’s lives a little easier, and turning
          what users need into digital products.
        </p>
      </PageIntro>

      <PageSection title="Background">
        <div className="grid md:grid-cols-2 gap-x-6 gap-y-4 text-[16px] leading-[1.6] text-fg-2">
          <p>
            I’ve worked with startups and established companies, helping them turn complex problems into products
            people find easy to use.
          </p>
          <p>
            I’ve been part of small and large teams in fintech, energy, marketplaces and education. I settle into new
            teams quickly and care about adding to the way they work together.
          </p>
        </div>
      </PageSection>

      <PageSection title="Experience" aside={<CvLink className="mt-1" />}>
        <ExperienceList jobs={experience} />
      </PageSection>

      <PageSection title="Education">
        <ul className="grid md:grid-cols-3 gap-x-6 gap-y-6">
          {education.map((edu) => (
            <li key={edu.title}>
              <p className="text-[15px] font-medium leading-[1.4]">{edu.title}</p>
              <p className="mt-1 text-[14px] text-fg-2">
                {edu.place}, <span className="tabular-nums">{edu.year}</span>
              </p>
            </li>
          ))}
        </ul>
      </PageSection>

      <PageSection title="Languages">
        <ul className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-6">
          {languages.map((lang) => (
            <li key={lang.name}>
              <p className="text-[15px] font-medium">{lang.name}</p>
              <p className="mt-1 text-[14px] text-fg-2">{lang.level}</p>
            </li>
          ))}
        </ul>
      </PageSection>
    </main>
  );
}
