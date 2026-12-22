import { contact } from '@/lib/content';

const links = [
  {
    label: 'Email', href: `mailto:${contact.email}`,
    icon: <><rect x="2.5" y="4.5" width="19" height="15" rx="2.5" /><path d="M3.5 7.5l8.5 6 8.5-6" /></>,
  },
  {
    label: 'LinkedIn', href: contact.linkedin.url,
    icon: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></>,
  },
  {
    label: 'GitHub', href: contact.github.url,
    icon: <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />,
  },
];

// Closes the home page, the conversation and the 404
export function AskFooter() {
  return (
    <footer className="ask-foot">
      <p><span>Pablo García</span> <span>Based in València</span> <span>© 2027</span></p>
      <ul aria-label="Contact">
        {links.map(({ label, href, icon }) => (
          <li key={label}>
            <a href={href} aria-label={label} title={label} {...(href.startsWith('http') && { target: '_blank', rel: 'noopener' })}>
              <svg viewBox="0 0 24 24" aria-hidden="true">{icon}</svg>
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
