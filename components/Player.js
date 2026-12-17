import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { when } from './WinsBrowser';

const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

function Movie({ project }) {
  const video = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [length, setLength] = useState(project.seconds || 0);

  // Both layouts are in the served page, so the clip is only fetched once this one is known to be on screen.
  const [src, setSrc] = useState(null);
  useEffect(() => { if (video.current.offsetParent) setSrc(project.video); }, [project.video]);
  useEffect(() => {
    if (src && !matchMedia('(prefers-reduced-motion: reduce)').matches) video.current.play().catch(() => {});
  }, [src]);

  useEffect(() => {
    if (!playing) return;
    let id;
    const tick = () => { setTime(video.current?.currentTime || 0); id = requestAnimationFrame(tick); };
    tick();
    return () => cancelAnimationFrame(id);
  }, [playing]);

  const toggle = () => (video.current.paused ? video.current.play() : video.current.pause());
  const seek = (t) => { video.current.currentTime = t; setTime(t); };

  return (
    <div className="movie">
      <video
        ref={video}
        src={src || undefined}
        poster={project.poster}
        width={1600}
        height={1000}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={project.caption}
        onClick={toggle}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onLoadedMetadata={(e) => setLength(e.currentTarget.duration)}
      />
      <div className="controller">
        <button type="button" className="bevel" onClick={toggle} aria-label={playing ? 'Pause' : 'Play'}>
          <i className={playing ? 'ico-pause' : 'ico-play'} />
        </button>
        <input type="range" min="0" max={length || 1} step="0.01" value={Math.min(time, length || 1)} onChange={(e) => seek(Number(e.target.value))} aria-label="Position" aria-valuetext={`${clock(time)} of ${clock(length)}`} />
        <span className="time">{clock(time)} / {clock(length)}</span>
        <button type="button" className="bevel" onClick={() => (video.current.requestFullscreen ? video.current.requestFullscreen() : video.current.webkitEnterFullscreen?.())} aria-label="Full screen">
          <i className="ico-full" />
        </button>
      </div>
    </div>
  );
}

export default function Player({ win, position, total, onStep }) {
  const p = win.project;
  const scroller = useRef(null);
  useEffect(() => { scroller.current.scrollTop = 0; }, [win.slug]);

  return (
    <>
      <div className="player" ref={scroller}>
        <div className="col-main">
          {p ? (
            <Movie key={win.slug} project={p} />
          ) : (
            <Image className="notice" src={win.poster} alt={win.team.alt} width={1080} height={1080} sizes="(max-width: 899px) 100vw, 600px" />
          )}
          {p?.highlights?.length > 0 && (
            <div className="built">
              <h3>How it’s built</h3>
              <ul>{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
            </div>
          )}
        </div>
        <div className="col-side">
          <div className="lead">
            <h1>{p?.name || win.event}</h1>
            <p className="headline">
              <b>{win.rank === 1 && <i className="label" />}{win.awards[0]}{win.awards.length > 1 && <span className="more"> +{win.awards.length - 1}</span>}</b>
              {p && win.event}
            </p>
            {p?.tagline && <p className="tagline">{p.tagline}</p>}
            <p>{p?.summary || win.team.summary}</p>
          </div>
          <dl className="facts">
            <dt>Result</dt>
            <dd>{win.awards.map((a) => <div key={a}>{/^1st|champion|best overall/i.test(a) && <i className="label" />}{a}</div>)}</dd>
            <dt>Hackathon</dt>
            <dd>{win.event}, {when(win)}</dd>
            {p?.stack?.length > 0 && (<><dt>Built with</dt><dd>{p.stack.join(', ')}</dd></>)}
            {win.team && (
              <>
                <dt>Links</dt>
                <dd className="links"><a href={win.team.post} target="_blank" rel="noreferrer">Announcement</a></dd>
              </>
            )}
            {p && (p.live || p.repo || p.announcement) && (
              <>
                <dt>Links</dt>
                <dd className="links">
                  {p.live && <a href={p.live} target="_blank" rel="noreferrer">Live site</a>}
                  {p.repo && <a href={p.repo} target="_blank" rel="noreferrer">Source code</a>}
                  {p.announcement && <a href={p.announcement} target="_blank" rel="noreferrer">Announcement</a>}
                </dd>
              </>
            )}
          </dl>
        </div>
      </div>
      <div className="pager">
        <button type="button" className="push" onClick={() => onStep(-1)}>Previous</button>
        <span>{position} of {total}</span>
        <button type="button" className="push" onClick={() => onStep(1)}>Next</button>
      </div>
    </>
  );
}
