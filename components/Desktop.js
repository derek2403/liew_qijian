import { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/router';
import MenuBar from './MenuBar';
import Window from './Window';
import WinsBrowser from './WinsBrowser';
import Player from './Player';
import ReadMe from './ReadMe';
import { ComputerArt, DocIcon, FolderIcon, GlobeIcon, MailIcon, PlainDocIcon, TrashIcon } from './icons';
import { awardCount, firstCount, winBySlug, wins, years } from '@/data/wins';
import { contacts } from '@/data/profile';

const START = {
  readme: { open: true, z: 1 },
  wins: { open: true, z: 2 },
  player: { open: true, z: 3 },
  about: { open: false, z: 0 },
  trash: { open: false, z: 0 },
};

const PATTERNS = { songket: 'Songket', grey: 'Classic Grey', teal: 'Teal' };
const OLD_SITE = 'https://github.com/derek2403/liew_qijian/tree/5fcccc805006425d62dbcf017deb487fb06a7d80';

// Shown once per visit on the home page. The script in _document.js switches it on, CSS plays and ends it.
const Startup = () => (
  <div className="startup" aria-hidden="true">
    <div className="startup-box">
      <div className="startup-mac">
        <ComputerArt />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/corgi-head.png" alt="" width={50} height={44} />
      </div>
      <b>Welcome to Derek’s desktop</b>
      <span className="startup-bar"><i /></span>
      <span>Starting up…</span>
    </div>
    <div className="startup-parade"><FolderIcon /><DocIcon /><GlobeIcon /><MailIcon /><TrashIcon /></div>
  </div>
);

const awardsByYear = years.map((y) => [y, wins.filter((w) => w.year === y).reduce((n, w) => n + w.awards.length, 0)]);
const mostAwards = Math.max(...awardsByYear.map(([, n]) => n));

// The dotted outline that grew out of an icon when a window opened.
function zoomOutline(from, to) {
  if (!from || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const box = document.createElement('div');
  box.className = 'zoom-outline';
  document.body.append(box);
  const frame = (r) => ({ left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` });
  box.animate([frame(from), frame(to)], { duration: 190, easing: 'steps(7)' }).finished.finally(() => box.remove());
}

export default function Desktop({ slug }) {
  const router = useRouter();
  const [state, setState] = useState(START);
  const [view, setView] = useState('list');
  const [sort, setSort] = useState('date');
  const [pattern, setPattern] = useState('songket');
  useEffect(() => setPattern(document.documentElement.dataset.pattern || 'songket'), []);
  const choosePattern = (key) => {
    setPattern(key);
    document.documentElement.dataset.pattern = key;
    try { localStorage.setItem('pattern', key); } catch {}
  };
  const refs = { readme: useRef(null), wins: useRef(null), player: useRef(null), about: useRef(null), trash: useRef(null) };
  const from = useRef(null);
  const lastSlug = useRef(slug);

  const win = slug ? winBySlug[slug] : null;
  const isOpen = (id) => (id === 'player' ? Boolean(win) : state[id].open);
  const front = Object.keys(state).filter(isOpen).sort((a, b) => state[b].z - state[a].z)[0];

  const change = useCallback((id, patch) => setState((s) => ({ ...s, [id]: { ...s[id], ...patch } })), []);
  const focus = useCallback((id, patch) => setState((s) => ({ ...s, [id]: { ...s[id], ...patch, z: Math.max(...Object.values(s).map((w) => w.z)) + 1 } })), []);

  const show = (id, source) => {
    const wasOpen = isOpen(id);
    focus(id, { open: true, shaded: false });
    requestAnimationFrame(() => {
      const el = refs[id].current;
      if (!wasOpen) zoomOutline(source, el.getBoundingClientRect());
      el.focus({ preventScroll: true });
      if (matchMedia('(max-width: 899px)').matches) el.scrollIntoView();
    });
  };

  const openWin = useCallback((next, source) => {
    from.current = source || null;
    router.push(`/wins/${next}`, undefined, { shallow: true, scroll: false });
  }, [router]);

  const close = useCallback((id) => {
    if (id === 'player') router.push('/', undefined, { shallow: true, scroll: false });
    else change(id, { open: false });
  }, [router, change]);

  // The URL decides whether the player is open, so Back, Forward and shared links all work.
  useEffect(() => {
    const was = lastSlug.current;
    lastSlug.current = slug;
    if (slug === was) return;
    if (slug) {
      focus('player', { shaded: false });
      const el = refs.player.current;
      if (!was) zoomOutline(from.current, el.getBoundingClientRect());
      if (!el.contains(document.activeElement)) el.focus({ preventScroll: true });
    } else {
      document.querySelector(`.win-wins a[href="/wins/${was}"]`)?.focus({ preventScroll: true });
    }
    from.current = null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && slug && !document.fullscreenElement && close('player');
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [slug, close]);

  const index = win ? wins.indexOf(win) : -1;
  const step = (d) => openWin(wins[(index + d + wins.length) % wins.length].slug);

  const props = (id) => ({ id, innerRef: refs[id], win: state[id], active: front === id, onFocus: focus, onClose: close, onChange: change });
  const iconRect = (e) => e.currentTarget.getBoundingClientRect();

  const menus = [
    {
      label: 'Derek',
      // eslint-disable-next-line @next/next/no-img-element
      icon: <img src="/img/corgi-head.png" alt="" width={25} height={22} />,
      items: [{ label: 'About This Portfolio…', onSelect: () => show('about') }],
    },
    {
      label: 'File',
      items: [
        { label: 'Open Read Me', onSelect: () => show('readme') },
        { label: 'Open Hackathon Wins', onSelect: () => show('wins') },
        null,
        { label: 'Close Window', disabled: !front, onSelect: () => close(front) },
      ],
    },
    {
      label: 'View',
      items: [
        { label: 'as List', checked: view === 'list', onSelect: () => { setView('list'); show('wins'); } },
        { label: 'as Icons', checked: view === 'icons', onSelect: () => { setView('icons'); show('wins'); } },
        null,
        ...[['date', 'by Date'], ['rank', 'by Result'], ['event', 'by Hackathon'], ['project', 'by Project']].map(([key, label]) => ({
          label, checked: sort === key, onSelect: () => { setSort(key); show('wins'); },
        })),
      ],
    },
    {
      label: 'Special',
      items: [
        { label: 'Clean Up Windows', onSelect: () => setState(START) },
        null,
        ...Object.entries(PATTERNS).map(([key, label]) => ({ label: `${label} Desktop`, checked: pattern === key, onSelect: () => choosePattern(key) })),
        null,
        {
          label: 'Restart',
          onSelect: () => {
            try { sessionStorage.removeItem('started'); } catch {}
            window.location.assign('/');
          },
        },
      ],
    },
    { label: 'Contact', items: contacts.map((c) => ({ label: c.label, href: c.href })) },
  ];

  return (
    <>
      <Startup />
      <MenuBar menus={menus} />
      <main className="desktop">
        {state.readme.open && (
          <Window {...props('readme')} title="Read Me">
            <ReadMe stats={{ wins: wins.length, awards: awardCount }} isHome={!win} onOpenSoda={(e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); openWin('startup-village-borneo-2026', iconRect(e)); }} />
          </Window>
        )}

        {state.wins.open && (
          <Window {...props('wins')} title="Hackathon Wins" status={`${wins.length} wins, ${awardCount} award placements, ${firstCount} with a first place`}>
            <WinsBrowser wins={wins} years={years} current={slug} view={view} setView={setView} sort={sort} setSort={setSort} onOpen={openWin} />
          </Window>
        )}

        {win && (
          <Window {...props('player')} title={win.project?.name || win.event}>
            <Player win={win} position={index + 1} total={wins.length} onStep={step} />
          </Window>
        )}

        {state.about.open && (
          <Window {...props('about')} title="About This Portfolio" resizable={false}>
            <div className="about">
              <p>Award placements by year</p>
              <dl>
                {awardsByYear.map(([y, n]) => {
                  return (
                    <div key={y}>
                      <dt>{y}</dt>
                      <dd><span className="bar"><i style={{ width: `${(n / mostAwards) * 100}%` }} /></span>{n}</dd>
                    </div>
                  );
                })}
              </dl>
              <p>The demo clips are recordings of the real projects, not mock-ups. Each one says where it was recorded.</p>
              <p>The look is borrowed from the Macs of 1999. Built with Next.js.</p>
            </div>
          </Window>
        )}

        {state.trash.open && (
          <Window {...props('trash')} title="Trash" status="1 item">
            <div className="well trash">
              <a href={OLD_SITE} target="_blank" rel="noreferrer"><PlainDocIcon size={32} /><span>Old portfolio, 2024</span></a>
            </div>
          </Window>
        )}

        <ul className="desk-icons">
          <li><button type="button" onClick={(e) => show('readme', iconRect(e))}><DocIcon /><span>Read Me</span></button></li>
          <li><button type="button" onClick={(e) => show('wins', iconRect(e))}><FolderIcon /><span>Hackathon Wins</span></button></li>
          <li><a href="https://github.com/derek2403" target="_blank" rel="noreferrer"><GlobeIcon /><span className="alias">GitHub</span></a></li>
          <li><a href="mailto:derekliew0@gmail.com"><MailIcon /><span className="alias">Email Derek</span></a></li>
          <li className="trash-can"><button type="button" onClick={(e) => show('trash', iconRect(e))}><TrashIcon /><span>Trash</span></button></li>
        </ul>
      </main>
    </>
  );
}
