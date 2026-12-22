import Link from 'next/link';
import { AskFooter } from '@/components/ask/footer';
import { AskShell } from '@/components/ask/shell';
import { ThermalField } from '@/components/ask/thermal-field';

export default function NotFound() {
  return (
    <AskShell>
      <div className="ask" data-chat="false">
        <ThermalField />
        <main className="ask-lost">
          <h1>Page not found</h1>
          <p>I can answer almost anything, but not where this page went.</p>
          <Link href="/" className="ask-primary">Back to home</Link>
        </main>
        <AskFooter />
      </div>
    </AskShell>
  );
}
