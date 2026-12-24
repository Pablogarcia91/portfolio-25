import { contact } from '@/lib/content';

const links = [
  { label: 'Email', href: `mailto:${contact.email}` },
  { label: 'LinkedIn', href: contact.linkedin.url },
  { label: 'GitHub', href: contact.github.url },
];

// Closes the home page, the conversation and the 404. Small print in one line, on a plate like those of the header
export function AskFooter() {
  return (
    <footer className="ask-foot">
      <div>
        <p>© 2027 Pablo García</p>
        <ul aria-label="Contact">
          {links.map(({ label, href }) => (
            <li key={label}>
              <a href={href} {...(href.startsWith('http') && { target: '_blank', rel: 'noopener' })}>{label}</a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
