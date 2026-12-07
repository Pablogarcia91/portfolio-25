import { PageIntro } from '@/components/page-intro';
import { LocalTime } from '@/components/local-time';
import { contact, now } from '@/lib/content';

const contactMethods = [
  { name: 'Email', value: contact.email, href: `mailto:${contact.email}`, external: false },
  { name: 'LinkedIn', value: 'LinkedIn', href: contact.linkedin.url, external: true },
  { name: 'GitHub', value: 'GitHub', href: contact.github.url, external: true },
];

export default function Contact() {
  return (
    <main className="wrap pt-12 sm:pt-20 pb-24">
      <PageIntro title="Get in touch">
        <p>Always happy to connect, whether it’s a project, a question or just a hello.</p>
      </PageIntro>

      <ul className="border-t border-line">
        {contactMethods.map((method) => (
          <li key={method.name} className="border-b border-line">
            <a
              href={method.href}
              target={method.external ? '_blank' : undefined}
              rel={method.external ? 'noopener noreferrer' : undefined}
              className="group flex items-center justify-between gap-6 py-6 sm:py-8 px-3 -mx-3 rounded-2xl transition-colors duration-150 hover:bg-raised"
            >
              <span className="min-w-0 font-display text-[24px] sm:text-[36px] leading-tight font-medium tracking-[-0.02em] break-all sm:break-normal">
                {method.value}
              </span>
              <svg
                className="shrink-0 arrow-nudge arrow-nudge--up size-5 text-fg-3 group-hover:text-fg"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 17L17 7M17 7H7M17 7v10" />
              </svg>
            </a>
          </li>
        ))}
      </ul>

      <p className="mt-8 flex items-baseline gap-2 text-[14px] text-fg-3">
        <span className="dot shrink-0" aria-hidden="true" />
        <span>
          {now.city}, <LocalTime timeZone={now.timeZone} /> local time
        </span>
      </p>
    </main>
  );
}
