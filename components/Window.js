import { memo, useRef } from 'react';

// 14px round buttons, drawn on whole pixels like everything else.
const GLYPHS = {
  close: 'M4 4h2v1h2V4h2v2H9v2h1v2H8V9H6v1H4V8h1V6H4z',
  shade: 'M3 6h8v2H3z',
  zoom: 'M6 3h2v3h3v2H8v3H6V8H3V6h3z',
};
const Light = ({ kind, label, ...props }) => (
  <button type="button" className={`light tb-${kind}`} aria-label={label} title={label.split(' ')[0]} {...props}>
    <svg viewBox="0 0 14 14" shapeRendering="crispEdges" aria-hidden="true">
      <path className="rim" d="M5 0h4v1h2v1h1v1h1v2h1v4h-1v2h-1v1h-1v1H9v1H5v-1H3v-1H2v-1H1V9H0V5h1V3h1V2h1V1h2z" />
      <path className="lamp" d="M5 1h4v1h2v1h1v2h1v4h-1v2h-1v1H9v1H5v-1H3v-1H2V9H1V5h1V3h1V2h2z" />
      <path className="shine" d="M5 2h4v1H5zM4 3h1v1H4zM9 3h1v1H9z" />
      <path className="glyph" d={GLYPHS[kind]} />
    </svg>
  </button>
);

const isStacked = () => window.matchMedia('(max-width: 899px)').matches;
const MIN_W = 320;
const MIN_H = 200;

function Window({ id, title, active, win, onFocus, onClose, onChange, status, children, innerRef, resizable = true }) {
  const own = useRef(null);
  const ref = innerRef || own;

  // Moves and resizes write straight to the element and commit once, on release.
  const track = (e, apply) => {
    if (e.button !== 0 || isStacked()) return;
    const el = ref.current;
    const area = el.parentElement.getBoundingClientRect();
    const b = el.getBoundingClientRect();
    const start = { x: e.clientX, y: e.clientY, left: b.left - area.left, top: b.top - area.top, width: b.width, height: b.height };
    const target = e.currentTarget;
    let next = null;
    target.setPointerCapture(e.pointerId);
    const move = (ev) => {
      next = apply(start, ev.clientX - start.x, ev.clientY - start.y, area);
      Object.entries(next).forEach(([k, v]) => { el.style[k] = `${v}px`; });
    };
    const up = () => {
      target.removeEventListener('pointermove', move);
      target.removeEventListener('pointerup', up);
      target.removeEventListener('pointercancel', up);
      if (next) {
        const height = win.shaded ? win.rect?.height : start.height;
        onChange(id, { zoomed: false, rect: { left: start.left, top: start.top, width: start.width, height, ...next } });
      }
    };
    target.addEventListener('pointermove', move);
    target.addEventListener('pointerup', up);
    target.addEventListener('pointercancel', up);
  };

  const drag = (e) => {
    if (e.target.closest('button')) return;
    track(e, (s, dx, dy, area) => ({
      left: Math.min(Math.max(s.left + dx, 60 - s.width), area.width - 60),
      top: Math.min(Math.max(s.top + dy, 0), area.height - 24),
    }));
  };
  const resize = (e) =>
    track(e, (s, dx, dy) => ({ width: Math.max(MIN_W, s.width + dx), height: Math.max(MIN_H, s.height + dy) }));

  const px = (v) => (v == null ? undefined : `${v}px`);
  const rect = !win.zoomed && win.rect;
  const style = { zIndex: win.z, ...(rect && { left: px(rect.left), top: px(rect.top), width: px(rect.width), height: px(rect.height), right: 'auto', bottom: 'auto' }) };

  return (
    <section
      ref={ref}
      className={`win win-${id}${active ? ' is-active' : ''}${win.shaded ? ' is-shaded' : ''}${win.zoomed ? ' is-zoomed' : ''}`}
      style={style}
      aria-labelledby={`title-${id}`}
      tabIndex={-1}
      onPointerDownCapture={() => !active && onFocus(id)}
      onFocusCapture={() => !active && onFocus(id)}
    >
      <header className="titlebar" onPointerDown={drag} onDoubleClick={(e) => !e.target.closest('button') && !isStacked() && onChange(id, { shaded: !win.shaded })}>
        <div className="tb-left">
          <div className="lights">
            <Light kind="close" label={`Close ${title}`} onClick={() => onClose(id)} />
            <Light kind="shade" label={`${win.shaded ? 'Expand' : 'Collapse'} ${title}`} onClick={() => onChange(id, { shaded: !win.shaded })} />
            {resizable && <Light kind="zoom" label={`${win.zoomed ? 'Restore' : 'Zoom'} ${title}`} onClick={() => onChange(id, { zoomed: !win.zoomed, shaded: false })} />}
          </div>
          <span className="stripes" />
        </div>
        <h2 id={`title-${id}`}>{title}</h2>
        <span className="stripes" />
      </header>
      <div className="win-body" hidden={win.shaded}>
        {status && <div className="status">{status}</div>}
        {children}
      </div>
      {resizable && !win.shaded && <div className="grip" onPointerDown={resize} aria-hidden="true" />}
    </section>
  );
}

export default memo(Window);
