import { Bricolage_Grotesque, Schibsted_Grotesk } from 'next/font/google';
import './ask.css';

// Same display family as the rest, with its width axis: condensed and heavy here
const poster = Bricolage_Grotesque({
  subsets: ['latin'],
  axes: ['wdth', 'opsz'],
  variable: '--font-poster',
  display: 'swap',
});

// Only for the footnote of the title
const note = Schibsted_Grotesk({ subsets: ['latin'], style: 'italic', variable: '--font-note', display: 'swap' });

// Fonts and styles of the chat look, for the home page and the 404
export function AskShell({ children }: { children: React.ReactNode }) {
  return <div className={`${poster.variable} ${note.variable}`}>{children}</div>;
}
