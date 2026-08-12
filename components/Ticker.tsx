import { channels } from '@/lib/content';

const dotColor: Record<string, string> = {
  live: 'bg-console-green',
  building: 'bg-console-amber'
};

export default function Ticker() {
  return (
    <div className="border-b border-console-hairline bg-console-surface">
      <div className="mx-auto max-w-6xl px-5 py-2 overflow-x-auto">
        <div className="flex items-center gap-8 font-mono text-[11px] text-console-dim whitespace-nowrap">
          {channels.map((c) => (
            <div key={c.key} className="flex items-center gap-2">
              <span className={`status-dot ${dotColor[c.status]}`} aria-hidden />
              <span className="text-console-text">{c.label}</span>
              <span>· {c.latest}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
