import { LocalTime } from '@/components/local-time';
import { FlipText } from '@/components/flip-text';
import { contact, now } from '@/lib/content';

const links = [
  { label: 'LinkedIn', href: contact.linkedin.url },
  { label: 'GitHub', href: contact.github.url },
];

// The page ends on one field of colour: the only place the accent owns a surface.
export function ContactBand() {
  return (
    <section id="contact" className="band">
      <div className="wrap py-14 sm:py-20">
        <div className="grid lg:grid-cols-12 gap-x-6 gap-y-8 items-end">
          <div className="lg:col-span-7">
            <h2 className="font-display text-[40px] sm:text-[56px] leading-[1.02] font-medium tracking-[-0.03em]">
              <FlipText>Get in touch</FlipText>
            </h2>
            <p className="mt-4 text-[17px] leading-[1.55] text-[#1f1b16]/80">
              Always happy to connect, whether it’s a project, a question or just a hello.
            </p>
            <a
              href={`mailto:${contact.email}`}
              className="mt-8 inline-block font-display text-[22px] sm:text-[32px] leading-tight font-medium tracking-[-0.02em] underline decoration-1 decoration-[#1f1b16]/30 underline-offset-[0.18em] transition-[text-decoration-color] duration-150 hover:decoration-[#1f1b16] break-all sm:break-normal"
            >
              {contact.email}
            </a>
          </div>

          <div className="lg:col-span-5 lg:justify-self-end flex flex-col items-start lg:items-end gap-4">
            <div className="flex flex-wrap gap-2">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hit group inline-flex items-center gap-1.5 h-10 px-4 rounded-full text-[14px] font-medium shadow-[inset_0_0_0_1px_rgb(31_27_22/0.25)] transition-[background-color,scale] duration-150 hover:bg-[#1f1b16]/8 active:scale-[0.96]"
                >
                  {link.label}
                  <svg className="arrow-nudge arrow-nudge--up size-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M7 17L17 7M17 7H7M17 7v10" />
                  </svg>
                </a>
              ))}
            </div>
            <p className="flex items-baseline gap-2 text-[14px] text-[#1f1b16]/80">
              <span className="dot shrink-0 !bg-[#1f1b16]" aria-hidden="true" />
              <span>
                {now.city}, <LocalTime timeZone={now.timeZone} /> local time
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
