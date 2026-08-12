import Link from 'next/link';
import Image from 'next/image';
import { channels } from '@/lib/content';
import { fetchGalleryPhotos } from '@/lib/gallery';

const dotColor: Record<string, string> = {
  live: 'bg-console-green',
  building: 'bg-console-amber'
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
}

export const revalidate = 60; // re-check the bucket at most once a minute

export default async function OverviewPage() {
  const photos = await fetchGalleryPhotos();
  const hero = photos[0];

  return (
    <div className="py-14">
      {/* Hero / thesis */}
      <section className="mb-16 max-w-2xl">
        <p className="font-mono text-[11px] tracking-widest2 text-console-amber mb-4">
          FOUR CHANNELS, ONE CONSOLE
        </p>
        <h1 className="font-display text-4xl sm:text-5xl leading-tight mb-5">
          A running log of the store, the markets, and the models.
        </h1>
        <p className="text-console-dim leading-relaxed">
          This is the overview — the latest frame from each channel below.
          Open any panel for the full page; each one updates independently
          as its phase ships.
        </p>
      </section>

      {/* Channel grid: 4 status panels */}
      <section className="grid sm:grid-cols-2 gap-px bg-console-hairline mb-20 border border-console-hairline">
        {channels.map((c, i) => (
          <Link
            key={c.key}
            href={c.href}
            className="group bg-console-bg hover:bg-console-surface transition-colors p-6 flex flex-col justify-between min-h-[160px]"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] tracking-widest2 text-console-dim">
                {String(i + 1).padStart(2, '0')} / {c.label}
              </span>
              <span className={`status-dot ${dotColor[c.status]}`} aria-hidden />
            </div>
            <div>
              <h2 className="font-display text-xl mb-2 group-hover:text-console-amber transition-colors">
                {c.title}
              </h2>
              <p className="text-sm text-console-dim leading-relaxed">{c.latest}</p>
              <p className="font-mono text-[10px] text-console-dim mt-3">
                UPDATED {formatDate(c.updated)}
              </p>
            </div>
          </Link>
        ))}
      </section>

      {/* Featured: latest from the gallery, large */}
      <section>
        <div className="flex items-baseline justify-between mb-5">
          <h2 className="font-display text-2xl">Latest from the gallery</h2>
          <Link href="/gallery" className="font-mono text-[11px] text-console-amber hover:underline">
            VIEW ALL →
          </Link>
        </div>
        {hero ? (
          <>
            <div className="relative aspect-[16/9] w-full overflow-hidden border border-console-hairline bg-console-surface">
              <Image
                src={hero.src}
                alt={hero.alt}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 1152px"
                quality={95}
                className="object-cover"
              />
            </div>
            <p className="font-mono text-[11px] text-console-dim mt-3">
              {hero.alt} — captured {formatDate(hero.captured)}
            </p>
          </>
        ) : (
          <div className="border border-dashed border-console-hairline p-8 font-mono text-[11px] text-console-dim">
            No photos in the bucket yet.
          </div>
        )}
      </section>
    </div>
  );
}
