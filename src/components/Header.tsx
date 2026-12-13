'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { primaryNav, footerNav } from '@/lib/nav';

export function Header() {
  const pathname = usePathname();
  const [dropdown, setDropdown] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Close on route change so the menu never persists across navigation.
  // Adjusted during render rather than in an effect: setting state inside an
  // effect would commit the open menu first and then close it, which React
  // flags as a cascading render.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setDropdown(null);
    setOpen(false);
  }

  // Escape closes and returns focus to the control that opened it.
  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia('(min-width: 1024px)');
    const closeMenu = () => setOpen(false);
    desktop.addEventListener('change', closeMenu);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); toggleRef.current?.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      desktop.removeEventListener('change', closeMenu);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  // Trap focus inside the open panel; without this, tabbing walks the page
  // behind the overlay, which is disorienting with a screen reader.
  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    if (!panel) return;
    const focusables = panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
    focusables[0]?.focus();
    const onTab = (e: KeyboardEvent) => {
      if (e.key !== 'Tab' || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    panel.addEventListener('keydown', onTab);
    return () => panel.removeEventListener('keydown', onTab);
  }, [open]);

  const isCurrent = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(href + '/');

  return (
    <header className="sticky top-0 z-50 bg-ground border-b border-paper-edge">
      <div className="shell flex items-center justify-between gap-6 h-[68px] lg:h-[84px]">
        <Link href="/" className="flex items-center gap-2.5 shrink-0" aria-label={`MordeTech Solutions — home`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo.svg" alt="" width={43} height={43} className="block" />
          <span className="brand-name">MordeTech<small>Solutions</small></span>
        </Link>

        <nav aria-label="Primary" className="hidden lg:block" onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setDropdown(null);
        }}>
          <ul className="flex items-center gap-7 xl:gap-10">
            {primaryNav.map(item => {
              const sublinks = item.href === '/industries' ? footerNav.Industries : item.children;
              return (
                <li key={item.href} className="relative flex items-center">
                  <Link href={item.href} aria-current={isCurrent(item.href) ? 'page' : undefined}
                    className="desktop-link" onClick={() => setDropdown(null)}>
                    {item.label}
                  </Link>
                  {sublinks && (
                    <button type="button" aria-expanded={dropdown === item.href} aria-label={`Show ${item.label} menu`}
                      className="p-1.5 hover:text-accent" onClick={() => setDropdown(dropdown === item.href ? null : item.href)}
                      onKeyDown={e => { if (e.key === 'Escape') setDropdown(null); }}>
                      <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m2 5 6 6 6-6" /></svg>
                    </button>
                  )}
                  {sublinks && dropdown === item.href && (
                    <ul className="subnav" onKeyDown={e => {
                      if (e.key === 'Escape') {
                        (e.currentTarget.previousElementSibling as HTMLButtonElement).focus();
                        setDropdown(null);
                      }
                    }}>
                      {sublinks.map(link => <li key={link.href}>
                        <Link href={link.href} onClick={() => setDropdown(null)}>{link.label}</Link>
                      </li>)}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden lg:block shrink-0">
          <Link
            href="/contact"
            className="inline-flex items-center gap-4 rounded-full bg-action px-6 py-3 font-display text-[0.92rem] font-semibold text-ground hover:bg-accent-deep transition-colors"
          >
            Talk to us <svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 16 16 4M4 4h12v12" /></svg>
          </Link>
        </div>

        <button
          ref={toggleRef}
          type="button"
          className="lg:hidden inline-flex items-center gap-2 rounded-card border border-paper-edge px-3 py-2.5 text-ink"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="font-mono text-[0.72rem] uppercase tracking-[0.1em]">{open ? 'Close' : 'Menu'}</span>
          <span aria-hidden="true" className="text-accent">{open ? '✕' : '☰'}</span>
        </button>
      </div>

      {open && (
        <div id="mobile-menu" ref={panelRef} className="lg:hidden max-h-[calc(100dvh-68px)] overflow-auto border-t border-paper-edge bg-ground">
          <nav aria-label="Primary mobile" onClick={(e) => { if ((e.target as Element).closest('a')) setOpen(false); }} className="shell py-5">
            <ul className="flex flex-col">
              {primaryNav.map((item) => (
                <li key={item.href} className="border-b border-paper-edge last:border-0">
                  <Link
                    href={item.href}
                    aria-current={isCurrent(item.href) ? 'page' : undefined}
                    className={`block py-3.5 font-display text-[1.05rem] ${
                      isCurrent(item.href) ? 'text-accent' : 'text-ink'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="mt-5 inline-flex w-full items-center justify-center rounded-md bg-action px-4 py-3.5 font-display font-bold text-ground"
            >
              Book a Plant Assessment
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
