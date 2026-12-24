'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { AnswerBlock, WorkTiles } from '@/components/ask/blocks';
import { Chip } from '@/components/ask/chip';
import { AskFooter } from '@/components/ask/footer';
import { Greeting } from '@/components/ask/greeting';
import { Polaroid } from '@/components/ask/polaroid';
import { Composer } from '@/components/ask/composer';
import { ThermalField } from '@/components/ask/thermal-field';
import { ThermalTile } from '@/components/ask/thermal-tile';
import { answer, fromModel, intros, isSuggested, prompts, starters, type Answer } from '@/lib/ask';
import { readyMusic } from '@/lib/ask-music';
import { field } from '@/lib/thermal';

type Turn = { id: number; question: string; answer: Answer; shown: number; waiting?: boolean };

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const waitingAnswer: Answer = { text: '', palette: 'pablo', next: [] };
const words = (text: string) => text.split(/(?<=\s)/);

// `hello` and `intro` are picked at random by the server, so the page never changes its mind once painted
export function AskPage({ hello, intro }: { hello: number; intro: number }) {
  const [turns, setTurns] = useState<Turn[]>([]);
  const last = turns.at(-1);
  const total = last ? words(last.answer.text).length : 0;
  const waiting = !!last?.waiting;
  const writing = !!last && !waiting && last.shown < total;
  const busy = waiting || writing;
  const stage = last?.answer.block?.type === 'wrapped'; // The cards take the screen; the chat waits below
  const lastTurn = useRef<HTMLElement>(null);
  const dock = useRef<HTMLDivElement>(null);
  const lastId = last?.id;

  // The answer is written out word by word
  useEffect(() => {
    if (!writing) return;
    const id = setInterval(() => {
      setTurns((all) => all.map((t, i) => (i === all.length - 1 ? { ...t, shown: t.shown + 1 } : t)));
    }, 28);
    return () => clearInterval(id);
  }, [writing, lastId]);

  useEffect(() => field.set({ busy }), [busy]);
  useEffect(() => () => field.set({ palette: 'pablo', chat: false, busy: false }), []);

  // A new question goes to the top of the screen, with its answer opening below
  useEffect(() => {
    const el = lastTurn.current;
    if (!el || lastId === undefined) return;
    el.scrollIntoView({ block: 'start', behavior: lastId === 0 || reduced() ? 'instant' : 'smooth' });
    if (stage || document.activeElement?.id !== 'ask-input') el.querySelector('h2')?.focus({ preventScroll: true });
  }, [lastId, stage]);

  // Between home and conversation, the composer travels from the hero to its dock
  const change = useCallback((update: () => void) => {
    if (reduced() || !document.startViewTransition) return update();
    document.startViewTransition(() => flushSync(update));
  }, []);

  // The question in flight, if there is one. Going home forgets it.
  const flight = useRef<AbortController | null>(null);
  useEffect(() => () => flight.current?.abort(), []);

  const ask = useCallback(
    (question: string, from?: HTMLElement) => {
      const own = answer(question);
      const toModel = !isSuggested(question);
      if (own.block?.type === 'wrapped') readyMusic();
      const r = from?.getBoundingClientRect();
      if (r) field.ripple(r.left + r.width / 2, r.top + r.height / 2, 1.3);
      field.set({ palette: toModel ? 'pablo' : own.palette, chat: true });
      const id = turns.length;
      const start = (reply: Answer) => (reduced() || reply.block?.type === 'wrapped' ? Infinity : 0);
      const add = () =>
        setTurns((all) => [
          ...all.map((t) => ({ ...t, shown: Infinity })),
          toModel ? { id, question, answer: waitingAnswer, shown: 0, waiting: true } : { id, question, answer: own, shown: start(own) },
        ]);
      if (turns.length) add();
      else change(add);
      if (!toModel) return;

      const control = new AbortController();
      flight.current = control;
      const timer = setTimeout(() => control.abort(), 15_000);
      fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, before: turns.slice(-3).map((t) => t.question) }),
        signal: control.signal,
      })
        .then((res) => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
        .then((reply) => fromModel(question, reply))
        .catch(() => own) // No key, no credit, too many questions or no network: the written answers
        .then((reply) => {
          clearTimeout(timer);
          if (flight.current !== control) return;
          flight.current = null;
          field.set({ palette: reply.palette });
          setTurns((all) => all.map((t) => (t.id === id ? { ...t, answer: reply, waiting: false, shown: start(reply) } : t)));
        });
    },
    [change, turns],
  );

  const stop = () => {
    flight.current?.abort();
    setTurns((all) => all.map((t) => (t.waiting ? t : { ...t, shown: Infinity })));
  };

  const reset = () => {
    const pending = flight.current;
    flight.current = null;
    pending?.abort();
    field.set({ palette: 'pablo', chat: false });
    change(() => setTurns([]));
    scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <div className="ask" data-chat={turns.length > 0}>
      <ThermalField />

      <header className="ask-top">
        {turns.length ? (
          <button type="button" onClick={reset} className="ask-name">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5.5M11 6l-6 6 6 6" /></svg>
            Pablo García
          </button>
        ) : (
          <span className="ask-name">Pablo García</span>
        )}
        <nav aria-label="Main">
          <a href="/cv.pdf" target="_blank" rel="noopener">CV</a>
        </nav>
      </header>

      {turns.length === 0 ? (
        <main className="ask-home">
          <div className="ask-title">
            <Polaroid hello={hello} />
            <h1>
              <span><Greeting pick={hello} /> I’m Pablo.</span>{' '}
              <span>Ask me anything<sup aria-hidden="true">*</sup> <small><span aria-hidden="true">* </span>PS: I can’t see the future yet</small></span>
            </h1>
          </div>
          <p className="ask-lead">Senior product designer in València. {intros[intro]}</p>
          <div className="ask-start">
            <Composer autoFocus prompts={prompts} onAsk={ask} />
            <ul className="ask-chips" aria-label="Questions to start with">
              {starters.map((q) => (
                <li key={q}><Chip question={q} onAsk={ask} /></li>
              ))}
            </ul>
          </div>
          <section className="ask-work" aria-labelledby="ask-work-title">
            <h2 id="ask-work-title" className="sr-only">Selected work</h2>
            <WorkTiles onAsk={ask} />
          </section>
        </main>
      ) : (
        <main className="ask-thread" data-stage={stage}>
          <h1 className="sr-only">Conversation with Pablo García</h1>
          {turns.map((turn, i) => {
            const isLast = i === turns.length - 1;
            const parts = words(turn.answer.text);
            const done = !turn.waiting && turn.shown >= parts.length;
            const cards = turn.answer.block?.type === 'wrapped';
            return (
              <article key={turn.id} ref={isLast ? lastTurn : undefined} className="ask-turn" data-last={isLast} data-block={turn.answer.block?.type}>
                <h2 tabIndex={-1}>{turn.question}</h2>
                <div className="ask-answer">
                  {/* Screen readers get the whole answer once, not word by word */}
                  <p className="sr-only" aria-live="polite">{turn.answer.text}</p>
                  {turn.waiting ? <p className="ask-wait" role="status"><span className="sr-only">Thinking</span><i /><i /><i /></p> : null}
                  {cards || turn.waiting ? null : (
                    <p className="ask-text" aria-hidden="true">
                      {parts.slice(0, turn.shown).map((word, n) => <span key={n}>{word}</span>)}
                    </p>
                  )}
                  {done && turn.answer.ai ? <p className="ask-by">Written by AI from my CV, so it can get things wrong.</p> : null}
                  {done && turn.answer.block ? (
                    <div className="ask-block">
                      <AnswerBlock block={turn.answer.block} onAsk={ask} />
                      {cards && isLast ? (
                        <button
                          type="button"
                          className="ask-more"
                          aria-label="Go to the chat"
                          onClick={() => dock.current?.scrollIntoView({ block: 'end', behavior: reduced() ? 'instant' : 'smooth' })}
                        >
                          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9.5l6 6 6-6" /></svg>
                        </button>
                      ) : null}
                    </div>
                  ) : null}
                  {done && isLast && turn.answer.next.length ? (
                    <ul className="ask-chips" aria-label="Ask next">
                      {turn.answer.next.map((q) => (
                        <li key={q}><Chip question={q} onAsk={ask} /></li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </article>
            );
          })}
          <div ref={dock} className="ask-dock">
            {/* On a phone the words fill the screen, so the heat lives in the dock */}
            <div className="ask-dock-heat"><ThermalTile palette={last!.answer.palette} seed={3.4} rise={2} live={busy} /></div>
            <Composer autoFocus={!stage} busy={busy} onAsk={ask} onStop={stop} />
            <p>Answers come from my CV, some with help from AI. The bad jokes are all mine.</p>
          </div>
        </main>
      )}

      <AskFooter />
    </div>
  );
}
