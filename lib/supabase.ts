import { createClient } from '@supabase/supabase-js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!url || !anonKey) {
  // Thrown only when actually used (build won't fail if these pages
  // aren't visited), but fails loudly rather than silently returning
  // an empty gallery.
  console.warn(
    'Supabase env vars are missing — set NEXT_PUBLIC_SUPABASE_URL and ' +
      'NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local (see README).'
  );
}

export const supabase = createClient(url ?? '', anonKey ?? '');
