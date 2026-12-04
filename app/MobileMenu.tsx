'use client';

import { useEffect, useRef, useState } from 'react';

type MenuLink = { label: string; href: string };
type MenuProps = { links: MenuLink[]; action?: MenuLink; breakpoint: number };

export default function MobileMenu({ links, action, breakpoint }: MenuProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia(`(min-width: ${breakpoint}px)`);
    function closeOnDesktop() {
      if (desktop.matches) dialog.current?.close();
    }
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, [breakpoint]);

  return (
    <div className="mobile-menu-control">
      <button ref={trigger} className="mobile-menu-trigger" type="button" aria-haspopup="dialog"
        aria-controls="mobile-site-menu" aria-expanded={open}
        onClick={() => {
          dialog.current?.showModal();
          setOpen(true);
        }}>
        <span aria-hidden="true">☰</span> Menu
      </button>
      <dialog ref={dialog} id="mobile-site-menu" className="mobile-menu-panel" aria-label="Site menu"
        onClose={() => {
          setOpen(false);
          trigger.current?.focus({ preventScroll: true });
        }}>
        <div className="mobile-menu-top">
          <span>Navigation</span>
          <button type="button" onClick={() => dialog.current?.close()}>Close <span aria-hidden="true">×</span></button>
        </div>
        <nav aria-label="Mobile navigation">
          {links.map(({ label, href }) => (
            <a key={href} href={href} onClick={() => dialog.current?.close()}>{label}</a>
          ))}
        </nav>
        {action && <a className="mobile-menu-action" href={action.href} onClick={() => dialog.current?.close()}>{action.label}</a>}
      </dialog>
    </div>
  );
}
