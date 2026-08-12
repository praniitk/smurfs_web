import { fetchGalleryPhotos } from '@/lib/gallery';
import GalleryClient from './GalleryClient';

export const metadata = { title: 'Gallery — Shripati Console' };
export const revalidate = 60; // re-check the bucket at most once a minute

export default async function GalleryPage() {
  const photos = await fetchGalleryPhotos();

  return (
    <div className="py-14">
      <p className="font-mono text-[11px] tracking-widest2 text-console-amber mb-4">
        01 / GALLERY
      </p>
      <h1 className="font-display text-4xl mb-3">Store Gallery</h1>
      <p className="text-console-dim max-w-xl mb-10 leading-relaxed">
        Full-resolution frames from the store. The most recent capture is
        shown large; earlier frames sit in the grid below. Click any frame
        to view it at full resolution.
      </p>
      {photos.length === 0 ? (
        <div className="border border-dashed border-console-hairline p-8 font-mono text-[11px] text-console-dim">
          No photos in the bucket yet — upload some to the{' '}
          <code>store-gallery</code> bucket in Supabase Storage.
        </div>
      ) : (
        <GalleryClient photos={photos} />
      )}
    </div>
  );
}
