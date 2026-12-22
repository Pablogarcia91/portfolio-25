'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { CARD_SECONDS, isMuted, LOOP_SECONDS, playMusic } from '@/lib/ask-music';
import { CopyEmail } from '@/components/copy-email';
import { ScreenCrop } from '@/components/screen-crop';
import { Office } from '@/components/ask/office';
import { ThermalTile } from '@/components/ask/thermal-tile';
import { firstYear, looks, mailto, type Block } from '@/lib/ask';
import { projects } from '@/lib/projects';
import { contact, education, experience, languages, selectedWork, sideProjects } from '@/lib/content';
import type { PaletteName } from '@/lib/thermal';

type Ask = (question: string, from?: HTMLElement) => void;

function TileIcons({ slug }: { slug: string }) {
  const [main, extra] = looks[slug].icons;
  return (
    <span className="ask-tile-icons" data-icon={main} aria-hidden="true">
      <Image className="ask-tile-extra" src={`/ask/icons/${extra}.webp`} alt="" width={128} height={128} unoptimized />
      <Image className="ask-tile-main" src={`/ask/icons/${main}.webp`} alt="" width={256} height={256} unoptimized />
    </span>
  );
}

// The four projects. A tile is a question: it opens the project inside the conversation
export function WorkTiles({ onAsk }: { onAsk: Ask }) {
  return (
    <ul className="ask-tiles">
      {selectedWork.map((work) => {
        const look = looks[work.slug];
        return (
          <li key={work.slug}>
            <button type="button" className="ask-tile" onClick={(e) => onAsk(look.ask, e.currentTarget)}>
              <ThermalTile palette={look.palette} seed={look.seed} rise={0.6} />
              <TileIcons slug={work.slug} />
              <span className="ask-tile-title">{work.title}</span>
              <span className="ask-tile-meta">{work.tag}</span>
              <span className="ask-tile-go" aria-hidden="true">
                <span><span>See project</span></span>
                <svg viewBox="0 0 24 24"><path d="M5 12h13.5M13 6l6 6-6 6" /></svg>
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

function Project({ slug }: { slug: string }) {
  const sheet = projects.find((s) => s.slug === slug)!;
  const look = looks[slug];
  return (
    <div className="ask-project">
      <div className="ask-project-stage">
        <ThermalTile palette={look.palette} seed={look.seed} rise={2} />
        <ScreenCrop src={sheet.image} alt={`${sheet.title}, main screen`} />
      </div>
      <dl className="ask-specs">
        {sheet.specs.map((s) => (
          <div key={s.label}>
            <dt>{s.label}</dt>
            <dd>{s.value}</dd>
          </div>
        ))}
      </dl>
      <h3>What I decided</h3>
      <ul className="ask-list">
        {sheet.decisions.map((d) => (
          <li key={d.name}>
            <strong>{d.name}</strong>
            <span>{d.detail}</span>
          </li>
        ))}
      </ul>
      {/* Not a link until the case studies are published */}
      <span role="link" aria-disabled="true" className="ask-soon">Project page <span>Soon</span></span>
    </div>
  );
}

function Experience({ companies }: { companies?: string[] }) {
  const jobs = companies ? experience.filter((job) => companies.includes(job.company)) : experience;
  return (
    <div>
      {jobs.map((job) => (
        <details key={job.company} className="ask-job" open={jobs.length === 1}>
          <summary>
            <span className="ask-job-company">{job.company}</span>
            <span className="ask-job-role">{job.role}</span>
            <span className="ask-job-period">{job.period}</span>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9.5l6 6 6-6" /></svg>
          </summary>
          <p>{job.description}</p>
        </details>
      ))}
      <a href="/cv.pdf" target="_blank" rel="noopener" className="ask-link">Open the CV as a PDF</a>
    </div>
  );
}

function Side() {
  return (
    <ul className="ask-side">
      {sideProjects.map((p) => (
        <li key={p.title}>
          <a href={p.url} target="_blank" rel="noopener">
            <Image src={p.image} alt="" width={160} height={160} unoptimized={p.image.endsWith('.svg')} />
            <span>
              <strong>{p.title}</strong>
              <span>{p.description}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function Contact({ question }: { question?: string }) {
  return (
    <div className="ask-contact">
      <a href={mailto(question)} className="ask-email">{contact.email}</a>
      <div className="ask-row">
        <a href={mailto(question)} className="ask-primary">{question ? 'Email this question' : 'Write an email'}</a>
        <CopyEmail email={contact.email} />
        <a href={contact.linkedin.url} target="_blank" rel="noopener" className="ask-chip">LinkedIn</a>
        <a href={contact.github.url} target="_blank" rel="noopener" className="ask-chip">GitHub</a>
      </div>
    </div>
  );
}

const energyWork = selectedWork.filter((w) => w.tag === 'Energy').length;

// The career as story cards. Every figure is counted from lib/content.ts
const stories: { palette: PaletteName; seed: number; lead: string; big?: string; list?: string[]; foot: string }[] = [
  {
    palette: 'pablo', seed: 2.2,
    lead: 'I have been designing for',
    big: `${new Date().getFullYear() - firstYear} years`,
    foot: `From ${experience.at(-1)!.company} in ${firstYear} to ${experience[0].company} today.`,
  },
  {
    palette: 'violet', seed: 5.4,
    lead: 'On repeat lately',
    list: experience.slice(0, 5).map((job) => job.company),
    foot: 'My five most recent teams.',
  },
  {
    palette: 'sun', seed: 8.1,
    lead: 'My top genre is',
    big: 'Energy',
    foot: `${energyWork} of the ${selectedWork.length} projects on this page: a battery plant and a home dashboard.`,
  },
  {
    palette: 'leaf', seed: 12.7,
    lead: 'I can say hello in',
    big: `${languages.length} languages`,
    foot: `${languages.map((l) => l.name).join(', ')}.`,
  },
  {
    palette: 'tide', seed: 15.5,
    lead: 'And for the encore',
    big: `${sideProjects.length} side projects`,
    foot: 'Built after hours, all live. Your turn: ask me about any of them.',
  },
];

// Plays on its own and starts over, like stories on a phone, with music that marks the time:
// each card lasts two bars. Tap either side to skip. It waits while paused or out of view.
function Wrapped() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(isMuted);
  const [seen, setSeen] = useState(true);
  const box = useRef<HTMLElement>(null);
  const bars = useRef<HTMLDivElement>(null);
  const time = useRef(0); // seconds into the whole loop
  const music = useRef<ReturnType<typeof playMusic> | null>(null);
  const story = stories[index];
  const playing = !paused && seen;

  const draw = useCallback(() => {
    const now = time.current / CARD_SECONDS;
    [...bars.current!.children].forEach((bar, i) => {
      (bar.firstElementChild as HTMLElement).style.transform = `scaleX(${Math.min(1, Math.max(0, now - i))})`;
    });
    setIndex(Math.min(stories.length - 1, Math.floor(now)));
  }, []);

  const go = (step: number) => {
    const next = (index + step + stories.length) % stories.length;
    time.current = next * CARD_SECONDS + 0.001;
    draw();
    if (playing) music.current = playMusic(() => time.current);
  };

  useEffect(() => {
    let inView = true;
    const check = () => setSeen(inView && !document.hidden);
    const view = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      check();
    }, { threshold: 0.4 });
    view.observe(box.current!);
    document.addEventListener('visibilitychange', check);
    return () => {
      view.disconnect();
      document.removeEventListener('visibilitychange', check);
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    music.current = playMusic(() => time.current);
    let last = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      // The music is the clock. Without it, the cards count for themselves.
      time.current = music.current?.position() ?? (time.current + Math.max(0, now - last) / 1000) % LOOP_SECONDS;
      last = now;
      draw();
      frame = requestAnimationFrame(tick);
    });
    return () => {
      cancelAnimationFrame(frame);
      music.current?.stop();
    };
  }, [playing, draw]);

  const toggleSound = () => {
    music.current?.mute(!muted);
    setMuted(!muted);
  };

  return (
    <section ref={box} className="ask-story" aria-label="My career, wrapped">
      <ThermalTile key={index} palette={story.palette} seed={story.seed} rise={story.list || (story.big?.length ?? 0) > 12 ? 0.42 : 0.56} live={playing} />
      <div ref={bars} className="ask-story-bars" aria-hidden="true">
        {stories.map((s) => <span key={s.lead}><span /></span>)}
      </div>
      <div className="ask-story-text" key={story.lead} aria-live={paused ? 'polite' : 'off'}>
        <p>{story.lead}</p>
        {story.big ? <strong>{story.big}</strong> : null}
        {story.list ? <ol>{story.list.map((name) => <li key={name}>{name}</li>)}</ol> : null}
        <p>{story.foot}</p>
      </div>
      <button type="button" className="ask-story-side" aria-label="Previous card" onClick={() => go(-1)} />
      <button type="button" className="ask-story-side" aria-label="Next card" onClick={() => go(1)} />
      <div className="ask-story-controls">
        <button type="button" aria-label={muted ? 'Turn music on' : 'Mute music'} onClick={toggleSound}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 9.5v5h3.2L12 18.5v-13L7.2 9.5z" />
            <path className="ask-line" d={muted ? 'M15.5 9.5l5 5M20.5 9.5l-5 5' : 'M15 9a4.2 4.2 0 0 1 0 6M17.6 6.6a7.6 7.6 0 0 1 0 10.8'} />
          </svg>
        </button>
        <button type="button" aria-label={paused ? 'Play' : 'Pause'} onClick={() => setPaused(!paused)}>
          <svg viewBox="0 0 24 24" aria-hidden="true">{paused ? <path d="M8 5.5v13l10.5-6.5z" /> : <path d="M7 5.5h3.5v13H7zM13.5 5.5H17v13h-3.5z" />}</svg>
        </button>
      </div>
    </section>
  );
}

export function AnswerBlock({ block, onAsk }: { block: Block; onAsk: Ask }) {
  switch (block.type) {
    case 'work': return <WorkTiles onAsk={onAsk} />;
    case 'project': return <Project slug={block.slug} />;
    case 'experience': return <Experience companies={block.companies} />;
    case 'side': return <Side />;
    case 'contact': return <Contact question={block.question} />;
    case 'wrapped': return <Wrapped />;
    case 'office': return <Office />;
    case 'education':
      return (
        <ul className="ask-list">
          {education.map((e) => <li key={e.title}><strong>{e.title}</strong><span>{e.place}, {e.year}</span></li>)}
        </ul>
      );
    case 'languages':
      return (
        <ul className="ask-list">
          {languages.map((l) => <li key={l.name}><strong>{l.name}</strong><span>{l.level}</span></li>)}
        </ul>
      );
  }
}
