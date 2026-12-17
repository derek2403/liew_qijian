import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Player from './Player';
import { Background, Soda } from './ReadMe';
import { FILTERS, matches, when } from './WinsBrowser';
import { DocIcon, FolderIcon, HouseIcon, MailIcon } from './icons';
import { winBySlug, wins, years } from '@/data/wins';
import { contacts, github } from '@/data/profile';

const TABS = [
  ['home', 'Home', HouseIcon],
  ['wins', 'Wins', FolderIcon],
  ['about', 'About', DocIcon],
  ['contact', 'Contact', MailIcon],
];
const titleOf = (w) => w.project?.name || `Team ${w.team.name}`;

const Result = ({ win }) => (
  <span className="hh-result">
    {win.rank === 1 && <i className="label" />}
    {win.awards[0]}
    {win.awards.length > 1 && <span className="more"> +{win.awards.length - 1}</span>}
  </span>
);

const NO_SCRIPT = `@media (max-width: 899px) {
  body { overflow: auto !important; }
  .hh, .hh-view, .hh-detail { position: static !important; visibility: visible !important; overflow: visible !important; }
  .hh-tabs, .hh-tools, .hh-bar, .hh-detail .pager, .controller { display: none !important; }
}`;

// The phone layout: one screen at a time with tabs under the thumb, like a late-90s organiser.
export default function Handheld({ slug }) {
  const router = useRouter();
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const views = useRef({});
  const detail = useRef(null);
  const opening = useRef(false);
  const openedHere = useRef(new Set());
  // What Previous and Next walk through: the filtered list when a project was opened from it, otherwise every win.
  const [trail, setTrail] = useState(wins);
  // The tab lives in the URL hash, so Back and Forward move between screens. The server never sees the hash,
  // so it is read after mounting. An open project leaves the tab beneath it alone.
  const [tab, setTab] = useState('home');
  useEffect(() => {
    if (slug) return;
    const read = () => {
      const hash = window.location.hash.slice(1);
      const next = TABS.some(([id]) => id === hash) ? hash : 'home';
      setTab(next);
      if (next === 'home') delete document.documentElement.dataset.tab;
    };
    read();
    window.addEventListener('hashchange', read);
    return () => window.removeEventListener('hashchange', read);
  }, [router.asPath, slug]);
  // _document.js shows the linked tab before this code has loaded; from here on the state is in charge.
  useEffect(() => { if (tab !== 'home') delete document.documentElement.dataset.tab; }, [tab]);
  // Without JavaScript every screen is shown as one page, so nothing may be inert until this is running.
  const [running, setRunning] = useState(false);
  useEffect(() => setRunning(true), []);

  const win = slug ? winBySlug[slug] : null;
  const index = win ? trail.indexOf(win) : -1;

  const go = (id) => {
    if (id === tab && !slug) return views.current[id].scrollTo({ top: 0, behavior: 'smooth' });
    router.push(id === 'home' ? '/' : `/#${id}`, undefined, { shallow: true, scroll: false });
  };
  const open = (e, next, list = wins) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    opening.current = true;
    setTrail(list);
    router.push(`/wins/${next}`, undefined, { shallow: true, scroll: false });
  };
  const back = () => {
    if (openedHere.current.has(window.history.state?.key)) router.back();
    else router.replace('/#wins', undefined, { shallow: true, scroll: false });
  };
  // Stepping replaces the entry, so one Back always returns to the list.
  const step = (d) => router.replace(`/wins/${trail[(index + d + trail.length) % trail.length].slug}`, undefined, { shallow: true, scroll: false });

  // Next gives each history entry a key. Remembering which ones were opened from a list tells Back whether
  // there is a list behind this project, even after browser Back and Forward.
  const lastSlug = useRef(slug);
  useEffect(() => {
    const was = lastSlug.current;
    lastSlug.current = slug;
    if (!slug) {
      const active = document.querySelector('.hh-view[data-active]');
      if (was) (active?.querySelector(`a[href="/wins/${was}"]`) || active)?.focus({ preventScroll: true });
      return;
    }
    if (opening.current) openedHere.current.add(window.history.state?.key);
    opening.current = false;
    detail.current?.focus({ preventScroll: true });
  }, [slug]);
  // A project reached by address or Forward may not be in the last list browsed.
  useEffect(() => { if (win && !trail.includes(win)) setTrail(wins); }, [win, trail]);

  // Any change to what is listed starts again from the top; only Back keeps the place.
  const list = (key, text) => { setFilter(key); setQuery(text); views.current.wins.scrollTop = 0; };
  const showWins = () => { list('all', ''); focusTab.current = true; go('wins'); };
  const focusTab = useRef(false);
  useEffect(() => {
    if (focusTab.current) views.current[tab].focus({ preventScroll: true });
    focusTab.current = false;
  }, [tab]);

  const q = query.trim().toLowerCase();
  const shown = wins.filter((w) => FILTERS[filter][1](w) && (!q || matches(w, q)));
  const latest = wins[0];
  const Name = win ? 'p' : 'h1';

  const view = (id, label, className, children) => (
    <section
      key={id}
      ref={(el) => { views.current[id] = el; }}
      className={`hh-view ${className}`}
      tabIndex={-1}
      aria-label={label}
      data-view={id}
      data-active={tab === id || undefined}
      inert={running && (tab !== id || Boolean(win))}
    >
      {children}
    </section>
  );

  return (
    <div className="hh">
      <noscript><style dangerouslySetInnerHTML={{ __html: NO_SCRIPT }} /></noscript>
      <main className="hh-screen">
        {view('home', 'Home', 'hh-home', (
          <>
            <div className="hh-hero">
              {/* eslint-disable-next-line @next/next/no-img-element -- sprite, scaled by whole pixels */}
              <img src="/img/corgi.png" alt="" width={132} height={144} />
            </div>
            <div className="hh-sheet">
              <Name className="hh-name">Liew Qi Jian</Name>
              <p className="hh-role">Computer Science student and software builder in Malaysia</p>
              <div className="hh-stats">
                <button type="button" onClick={showWins}><b>{wins.length}</b>hackathon wins</button>
                <a href={github.url} target="_blank" rel="noreferrer"><b>{github.contributions}</b>GitHub contributions</a>
              </div>
              <p>I build blockchain infrastructure, secure computation, and products that make on-chain systems easier to use.</p>

              <h2>Latest win</h2>
              <Link className="hh-feature" href={`/wins/${latest.slug}`} prefetch={false} onClick={(e) => open(e, latest.slug)}>
                <Image src={latest.poster} alt="" width={960} height={600} sizes="(max-width: 640px) 100vw, 640px" />
                <span className="hh-feature-text">
                  <b>{titleOf(latest)}</b>
                  <span>{latest.event}</span>
                  <Result win={latest} />
                </span>
              </Link>
              <button type="button" className="push hh-wide" onClick={showWins}>See all {wins.length} wins</button>

              <h2>Building now</h2>
              <Soda onOpen={(e) => open(e, 'startup-village-borneo-2026')} />
            </div>
          </>
        ))}

        {view('wins', 'Hackathon wins', 'hh-wins', (
          <>
            <h2 className="sr">Hackathon wins</h2>
            <div className="hh-tools">
              <input type="search" value={query} onChange={(e) => list(filter, e.target.value)} onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()} placeholder="Find: Solana, AI, 2025…" aria-label="Find a win" enterKeyHint="search" />
              <div className="segmented" role="group" aria-label="Show">
                {Object.entries(FILTERS).map(([key, [label]]) => (
                  <button key={key} type="button" aria-pressed={filter === key} onClick={() => list(key, query)}>{label}</button>
                ))}
              </div>
            </div>
            {shown.length === 0 && (
              <p className="empty">Nothing matches. <button type="button" className="linkish" onClick={() => list('all', '')}>Show all {wins.length}</button></p>
            )}
            {years.map((year) => {
              const rows = shown.filter((w) => w.year === year);
              return rows.length > 0 && (
                <section key={year} aria-label={String(year)}>
                  <h3 className="hh-year"><span className="stripes" /><span>{year}</span><span className="hh-count">{rows.length} {rows.length === 1 ? 'win' : 'wins'}</span><span className="stripes" /></h3>
                  <ul className="hh-cards">
                    {rows.map((w) => (
                      <li key={w.slug}>
                        <Link href={`/wins/${w.slug}`} prefetch={false} onClick={(e) => open(e, w.slug, shown)}>
                          <Image src={w.poster} alt="" width={320} height={200} sizes="128px" />
                          <span className="hh-card-text">
                            <b>{titleOf(w)}</b>
                            <span>{w.event}</span>
                            <Result win={w} />
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </>
        ))}

        {view('about', 'About', 'hh-page', <><h2>About</h2><Background /></>)}

        {view('contact', 'Contact', 'hh-page hh-contact', (
          <>
            <h2>Contact</h2>
            <ul className="hh-contacts">
              {contacts.map((c) => (
                <li key={c.label}>
                  <a href={c.href} {...(c.href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}><b>{c.label}</b><span>{c.value}</span><i className="tri" /></a>
                </li>
              ))}
            </ul>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="hh-greeter" src="/img/corgi.png" alt="" width={88} height={96} />
          </>
        ))}

        {win && (
          <section className="hh-detail" ref={detail} tabIndex={-1} aria-label={titleOf(win)}>
            <header className="hh-bar">
              <button type="button" className="push" onClick={back}><i className="tri" />Back</button>
              <span className="stripes" />
              <span>{when(win)}</span>
              <span className="stripes" />
            </header>
            <Player win={win} position={index + 1} total={trail.length} onStep={step} />
          </section>
        )}
      </main>

      {!win && (
        <nav className="hh-tabs" aria-label="Main">
          {TABS.map(([id, label, Icon]) => (
            <button key={id} type="button" aria-current={tab === id ? 'page' : undefined} onClick={() => go(id)}><Icon />{label}</button>
          ))}
        </nav>
      )}
    </div>
  );
}
