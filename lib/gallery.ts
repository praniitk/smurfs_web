import { supabase } from './supabase';

// Name of the public Storage bucket holding store photos.
// Created in the Supabase dashboard (project: pics_gallery) as a
// public bucket named "store-bucket".
const BUCKET = 'store-bucket';

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  captured: string; // ISO timestamp, taken from the file's upload time
}

function titleFromFilename(name: string) {
  return name
    .replace(/\.[^/.]+$/, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

/**
 * Lists every image in the bucket and returns them newest-first.
 * The most recently uploaded file becomes photos[0] — the hero image
 * on both the gallery page and the overview page.
 */
export async function fetchGalleryPhotos(): Promise<GalleryPhoto[]> {
  const { data, error } = await supabase.storage.from(BUCKET).list('', {
    sortBy: { column: 'created_at', order: 'desc' }
  });

  if (error || !data) {
    console.error('Could not list gallery bucket:', error?.message);
    return [];
  }

  return data
    .filter((f) => f.name && !f.name.startsWith('.')) // skip .emptyFolderPlaceholder etc.
    .map((f) => {
      const {
        data: { publicUrl }
      } = supabase.storage.from(BUCKET).getPublicUrl(f.name);

      return {
        id: f.id ?? f.name,
        src: publicUrl,
        alt: titleFromFilename(f.name),
        captured: f.created_at ?? new Date().toISOString()
      };
    });
}
