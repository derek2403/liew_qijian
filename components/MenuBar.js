import { useEffect, useRef, useState } from 'react';

function Clock() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }));
    tick();
    const t = setInterval(tick, 5000);
    return () => clearInterval(t);
  }, []);
  return <span className="clock">{time}</span>;
}

// menus: [{ label, icon?, items: [{ label, onSelect | href, checked?, disabled? } | null] }]
export default function MenuBar({ menus }) {
  const [open, setOpen] = useState(-1);
  const bar = useRef(null);

  useEffect(() => {
    if (open < 0) return;
    const away = (e) => !bar.current.contains(e.target) && setOpen(-1);
    document.addEventListener('pointerdown', away);
    return () => document.removeEventListener('pointerdown', away);
  }, [open]);

  const heading = (i) => bar.current.querySelector(`[data-menu="${i}"]`);
  const items = () => [...bar.current.querySelectorAll('[role="menu"] :is(a, button):not([aria-disabled="true"])')];
  const show = (i, focus) => {
    setOpen(i);
    if (focus) requestAnimationFrame(() => items()[0]?.focus());
  };

  const onKeyDown = (e) => {
    const onHeading = e.target.dataset?.menu;
    const current = onHeading != null ? Number(onHeading) : open;
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (step) {
      const i = (current + step + menus.length) % menus.length;
      e.preventDefault();
      if (open >= 0) show(i, onHeading == null);
      heading(i).focus();
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (open < 0) return show(current, true);
      const list = items();
      const at = list.indexOf(document.activeElement);
      const to = e.key === 'ArrowDown' ? at + 1 : at < 0 ? list.length - 1 : at - 1;
      list[(to + list.length) % list.length]?.focus();
    } else if (e.key === 'Escape' && open >= 0) {
      e.stopPropagation();
      setOpen(-1);
      heading(current).focus();
    }
  };

  return (
    <nav className="menubar" ref={bar} aria-label="Main menu" onKeyDown={onKeyDown} onBlur={(e) => open >= 0 && e.relatedTarget && !bar.current.contains(e.relatedTarget) && setOpen(-1)}>
      <ul role="menubar">
        {menus.map((menu, i) => (
          <li key={menu.label} role="none" className={open === i ? 'is-open' : undefined}>
            <button
              type="button"
              role="menuitem"
              data-menu={i}
              aria-haspopup="menu"
              aria-expanded={open === i}
              aria-label={menu.icon ? menu.label : undefined}
              tabIndex={i === Math.max(open, 0) ? 0 : -1}
              onClick={() => setOpen(open === i ? -1 : i)}
              onPointerEnter={(e) => e.pointerType === 'mouse' && open >= 0 && setOpen(i)}
            >
              {menu.icon || menu.label}
            </button>
            {open === i && (
              <ul role="menu" aria-label={menu.label}>
                {menu.items.map((item, k) => {
                  if (!item) return <li key={k} role="separator" />;
                  const props = {
                    role: item.checked === undefined ? 'menuitem' : 'menuitemradio',
                    tabIndex: -1,
                    ...(item.checked !== undefined && { 'aria-checked': item.checked }),
                  };
                  return (
                    <li key={k} role="none">
                      {item.href ? (
                        <a {...props} href={item.href} {...(item.href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })} onClick={() => setOpen(-1)}>
                          {item.label}
                        </a>
                      ) : (
                        <button
                          {...props}
                          type="button"
                          aria-disabled={item.disabled || undefined}
                          onClick={() => {
                            if (item.disabled) return;
                            setOpen(-1);
                            item.onSelect();
                          }}
                        >
                          {item.label}
                        </button>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </li>
        ))}
      </ul>
      <Clock />
    </nav>
  );
}
