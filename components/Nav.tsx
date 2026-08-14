'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { channels } from '@/lib/content';

const dotColor: Record<string, string> = {
  live: 'bg-console-green',
  building: 'bg-console-amber'
};

export default function Nav() {
  const pathname = usePathname();

  const navItems = [
    ...channels.map((c) => ({ href: c.href, label: c.label, status: c.status as string | null })),
    { href: '/about', label: 'ABOUT / CONTACT', status: null as string | null }
  ];

  return (
    <header className="sticky top-0 z-50 bg-console-bg/95 backdrop-blur border-b border-console-hairline">
      <div className="mx-auto max-w-6xl px-5 flex items-center justify-between h-20">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/brand/logo.png"
            alt="Smurfs' Lab"
            width={44}
            height={44}
            priority
            className="h-11 w-11 object-contain"
          />
          <span className="font-display text-lg tracking-wide leading-none">
            Smurfs&rsquo; Lab
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-1 font-mono text-[11px] tracking-widest2">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`flex items-center gap-2 px-3 py-2 rounded-sm border transition-colors ${
                  active
                    ? 'bg-console-surface2 border-console-hairline text-console-text'
                    : 'border-transparent text-console-dim hover:text-console-text hover:bg-console-surface'
                }`}
              >
                {item.status && (
                  <span className={`status-dot ${dotColor[item.status]}`} aria-hidden />
                )}
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile nav: native <details> so it works with no extra JS */}
        <details className="md:hidden relative">
          <summary className="list-none font-mono text-[11px] tracking-widest2 px-3 py-2 border border-console-hairline rounded-sm cursor-pointer text-console-text">
            MENU
          </summary>
          <div className="absolute right-0 mt-2 w-56 bg-console-bg border border-console-hairline shadow-md flex flex-col p-1 font-mono text-[11px] tracking-widest2">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`flex items-center gap-2 px-3 py-2 rounded-sm ${
                    active
                      ? 'bg-console-surface2 text-console-text'
                      : 'text-console-dim hover:text-console-text hover:bg-console-surface'
                  }`}
                >
                  {item.status && (
                    <span className={`status-dot ${dotColor[item.status]}`} aria-hidden />
                  )}
                  {item.label}
                </Link>
              );
            })}
          </div>
        </details>
      </div>
    </header>
  );
}
