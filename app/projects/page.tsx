import { PageIntro } from '@/components/page-intro';
import { SideProjectList } from '@/components/side-project-list';
import { sideProjects } from '@/lib/content';

export default function Projects() {
  return (
    <main className="wrap pt-12 sm:pt-20 pb-24">
      <PageIntro title="Side projects">
        <p>Things I build outside of work: experiments, tools and fun ideas.</p>
      </PageIntro>

      <section className="border-t border-line pt-10">
        <SideProjectList projects={sideProjects} />
      </section>
    </main>
  );
}
