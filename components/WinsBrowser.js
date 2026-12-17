import { Fragment, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MovieIcon, PlainDocIcon, SmallFolderIcon } from './icons';

const COLUMNS = [
  ['project', 'Project'],
  ['event', 'Hackathon'],
  ['rank', 'Result'],
  ['date', 'Date'],
];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const when = (w) => (w.month ? `${MONTHS[w.month - 1]} ${w.year}` : String(w.year));

const FILTERS = {
  all: ['All results', () => true],
  first: ['First places', (w) => w.rank === 1],
  podium: ['Top three', (w) => w.rank <= 3],
};

const compare = {
  project: (a, b) => (a.project?.name || '\uffff').localeCompare(b.project?.name || '\uffff') || a.order - b.order,
  event: (a, b) => a.event.localeCompare(b.event),
  rank: (a, b) => a.rank - b.rank || b.awards.length - a.awards.length || a.order - b.order,
  date: (a, b) => a.order - b.order,
};

const matches = (w, q) =>
  [w.event, w.year, ...w.awards, w.project?.name, w.team?.name, w.project?.tagline, ...(w.project?.stack || [])].join(' ').toLowerCase().includes(q);

export default function WinsBrowser({ wins, years, current, view, setView, sort, setSort, onOpen }) {
  const [closed, setClosed] = useState({});
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');

  const q = query.trim().toLowerCase();
  const shown = wins.filter((w) => FILTERS[filter][1](w) && (!q || matches(w, q))).sort(compare[sort]);
  const groups = sort === 'date' ? years.map((y) => [y, shown.filter((w) => w.year === y)]).filter(([, g]) => g.length) : [[null, shown]];

  const open = (e, w) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault();
    onOpen(w.slug, (e.currentTarget.closest('tr') || e.currentTarget).getBoundingClientRect());
  };

  const arrows = (e) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (!step || !e.target.matches('a')) return;
    const links = [...e.currentTarget.querySelectorAll('a')];
    e.preventDefault();
    links[links.indexOf(e.target) + step]?.focus();
  };

  return (
    <>
      <div className="toolbar">
        <div className="segmented" role="group" aria-label="View">
          <button type="button" aria-pressed={view === 'list'} onClick={() => setView('list')}>List</button>
          <button type="button" aria-pressed={view === 'icons'} onClick={() => setView('icons')}>Icons</button>
        </div>
        <label className="popup">
          <span className="sr">Show</span>
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            {Object.entries(FILTERS).map(([k, [label]]) => <option key={k} value={k}>{label}</option>)}
          </select>
        </label>
        <label className="find">
          <span>Find:</span>
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Hedera, Solana, AI…" />
        </label>
      </div>

      <div className="well" onKeyDown={arrows}>
        {shown.length === 0 && (
          <p className="empty">
            Nothing matches. <button type="button" className="linkish" onClick={() => { setQuery(''); setFilter('all'); }}>Show all {wins.length}</button>
          </p>
        )}

        {view === 'list' && shown.length > 0 && (
          <table className="list">
            <caption className="sr">Hackathon wins. Choose a project to watch its demo.</caption>
            <thead>
              <tr>
                {COLUMNS.map(([key, label]) => (
                  <th key={key} scope="col" className={`c-${key}`} aria-sort={sort === key ? (key === 'date' ? 'descending' : 'ascending') : undefined}>
                    <button type="button" onClick={() => setSort(key)}>{label}</button>
                  </th>
                ))}
              </tr>
            </thead>
            {groups.map(([year, rows]) => (
              <tbody key={year ?? 'all'}>
                {year && (
                  <tr className="folder">
                    <th colSpan={3} scope="rowgroup">
                      <button type="button" aria-expanded={!closed[year]} onClick={() => setClosed({ ...closed, [year]: !closed[year] })}>
                        <i className="tri" /><SmallFolderIcon />{year}<span>{rows.length} {rows.length === 1 ? 'win' : 'wins'}</span>
                      </button>
                    </th>
                    <td className="c-date" />
                  </tr>
                )}
                {!(year && closed[year]) && rows.map((w) => (
                  <tr key={w.slug} className={`row${year ? ' nested' : ''}${current === w.slug ? ' is-current' : ''}`}>
                    <td className="c-project">
                      <Link href={`/wins/${w.slug}`} prefetch={false} onClick={(e) => open(e, w)} aria-current={current === w.slug || undefined}>
                        {w.project?.video ? <MovieIcon /> : <PlainDocIcon />}
                        <span>{w.project?.name || `Team ${w.team.name}`}</span>
                      </Link>
                    </td>
                    <td className="c-event">{w.event}</td>
                    <td className="c-rank" title={w.awards.join('\n')}>
                      {w.rank === 1 && <i className="label" />}
                      {w.awards[0]}
                      {w.awards.length > 1 && <span className="more"> +{w.awards.length - 1}</span>}
                    </td>
                    <td className="c-date">{when(w)}</td>
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        )}

        {view === 'icons' && groups.map(([year, rows]) => (
          <Fragment key={year ?? 'all'}>
            {year && <h3 className="year">{year}</h3>}
            <ul className="icons">
              {rows.map((w) => (
                <li key={w.slug}>
                  <Link href={`/wins/${w.slug}`} prefetch={false} onClick={(e) => open(e, w)} aria-current={current === w.slug || undefined}>
                    <span className="thumb">
                      {w.project?.poster ? <Image src={w.project.poster} alt="" width={320} height={200} sizes="180px" /> : <PlainDocIcon size={48} />}
                    </span>
                    <b>{w.project?.name || `Team ${w.team.name}`}</b>
                    <small>{w.event}</small>
                    <small>{w.awards[0]}</small>
                  </Link>
                </li>
              ))}
            </ul>
          </Fragment>
        ))}
      </div>
    </>
  );
}
