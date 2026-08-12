import Link from 'next/link';
import { channels } from '@/lib/content';

const dotColor: Record<string, string> = {
  live: 'bg-console-green',
  building: 'bg-console-amber'
};

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 bg-console-bg/95 backdrop-blur border-b border-console-hairline">
      <div className="mx-auto max-w-6xl px-5 flex items-center justify-between h-16">
        <Link href="/" className="font-display text-lg tracking-wide">
          Shripati<span className="text-console-amber">.</span>
          <span className="font-mono text-[10px] text-console-dim align-top ml-1">CONSOLE</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 font-mono text-[11px] tracking-widest2">
          {channels.map((c) => (
            <Link
              key={c.key}
              href={c.href}
              className="flex items-center gap-2 text-console-dim hover:text-console-text transition-colors"
            >
              <span className={`status-dot ${dotColor[c.status]}`} aria-hidden />
              {c.label}
            </Link>
          ))}
          <Link href="/about" className="text-console-dim hover:text-console-text transition-colors">
            ABOUT / CONTACT
          </Link>
        </nav>
      </div>
    </header>
  );
}
