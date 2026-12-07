'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from '@/components/theme-toggle';

const nav = [
  { href: '/about', label: 'About' },
  // Hidden on small screens: the home page already lists every side project
  { href: '/projects', label: 'Projects', desktopOnly: true },
  { href: '/contact', label: 'Contact' },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="site-header sticky top-0 z-50 bg-bg/85 backdrop-blur-md pt-[env(safe-area-inset-top)]">
      <div className="wrap h-16 flex justify-between items-center">
        <Link
          href="/"
          translate="no"
          className="font-display text-[17px] font-medium tracking-[-0.01em] transition-colors hover:text-fg-2"
        >
          pgarciadesign
        </Link>

        <nav aria-label="Main" className="flex items-center gap-1 sm:gap-2 -mr-2">
          {nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`nav-link hit text-[14px] px-2.5 py-2 ${item.desktopOnly ? 'hidden sm:block' : ''} ${active ? 'text-fg' : 'text-fg-2 hover:text-fg'}`}
              >
                {item.label}
              </Link>
            );
          })}
          {/* Easter egg: present but quiet, same weight as the theme toggle */}
          <Link
            href="/easter-egg"
            aria-label="Easter egg"
            title="Psst…"
            className="hit grid place-items-center size-9 rounded-full text-fg-3 hover:text-fg hover:bg-raised transition-[color,background-color,scale] duration-150 active:scale-[0.96]"
          >
            <svg className="size-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
            </svg>
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
