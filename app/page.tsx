import type { Metadata, Viewport } from 'next';
import { connection } from 'next/server';
import { AskPage } from '@/components/ask/ask-page';
import { AskShell } from '@/components/ask/shell';
import { anyOf, greetings, intros } from '@/lib/ask';

// The work as tiles, everything else through a conversation
const shared = 'Hello, I’m Pablo. Ask me anything. PS: I can’t see the future yet';
const description = 'Senior product designer in València. This is my CV, except that it answers back.';

export const metadata: Metadata = {
  description,
  alternates: { canonical: '/' },
  openGraph: { title: shared, description, url: '/', siteName: 'Pablo García', type: 'website', locale: 'en' },
  twitter: { card: 'summary_large_image', title: shared, description },
};

export const viewport: Viewport = { themeColor: '#1c1c1c', colorScheme: 'dark' };

export default async function Home() {
  await connection(); // A new hello and a new line on every load
  return (
    <AskShell>
      <AskPage hello={anyOf(greetings)} intro={anyOf(intros)} />
    </AskShell>
  );
}
