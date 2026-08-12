'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { GalleryPhoto } from '@/lib/gallery';

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
}

export default function GalleryClient({ photos }: { photos: GalleryPhoto[] }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const [hero, ...rest] = photos;
  const openPhoto = photos.find((p) => p.id === openId) ?? null;

  return (
    <>
      {/* Hero: latest photo, large format */}
      <button
        onClick={() => setOpenId(hero.id)}
        className="relative block w-full aspect-[16/9] overflow-hidden border border-console-hairline bg-console-surface mb-3 group"
      >
        <Image
          src={hero.src}
          alt={hero.alt}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 1152px"
          quality={95}
          className="object-cover group-hover:scale-[1.02] transition-transform duration-500"
        />
        <span className="absolute bottom-3 right-3 font-mono text-[10px] bg-console-bg/80 px-2 py-1 text-console-amber">
          LATEST · CLICK TO EXPAND
        </span>
      </button>
      <p className="font-mono text-[11px] text-console-dim mb-12">
        {hero.alt} — captured {formatDate(hero.captured)}
      </p>

      {/* Remaining photos, grid */}
      {rest.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {rest.map((p) => (
            <button
              key={p.id}
              onClick={() => setOpenId(p.id)}
              className="relative aspect-square overflow-hidden border border-console-hairline bg-console-surface group"
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes="(max-width: 640px) 50vw, 33vw"
                quality={90}
                className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
              />
            </button>
          ))}
        </div>
      )}

      {/* Lightbox for full-res viewing */}
      {openPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={openPhoto.alt}
          className="fixed inset-0 z-[60] bg-console-bg/96 flex items-center justify-center p-4 sm:p-10"
          onClick={() => setOpenId(null)}
        >
          <button
            onClick={() => setOpenId(null)}
            className="absolute top-5 right-5 font-mono text-[11px] text-console-dim hover:text-console-text"
          >
            CLOSE ✕
          </button>
          <div className="relative w-full h-full max-w-6xl">
            <Image
              src={openPhoto.src}
              alt={openPhoto.alt}
              fill
              sizes="100vw"
              quality={100}
              className="object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
}
