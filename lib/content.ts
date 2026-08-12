// ---------------------------------------------------------------------------
// Single source of truth for the site's content.
// The overview page reads the `latest` field from each channel below, so
// updating a channel here is enough to refresh both its own page AND the
// overview dashboard. Later, swap the hardcoded arrays for calls into
// Supabase / an API without changing any page component.
// ---------------------------------------------------------------------------

export type ChannelKey = 'gallery' | 'stocks' | 'ml' | 'agents';

export interface Channel {
  key: ChannelKey;
  label: string; // short code shown in the ticker, e.g. "GALLERY"
  title: string; // full page title
  href: string;
  status: 'live' | 'building'; // drives the status dot color
  latest: string; // one-line summary of the most recent update, shown on overview
  updated: string; // ISO date string
}

export const channels: Channel[] = [
  {
    key: 'gallery',
    label: 'GALLERY',
    title: 'Store Gallery',
    href: '/gallery',
    status: 'live',
    latest: 'New storefront shot added — full-resolution set now 12 frames.',
    updated: '2026-08-10'
  },
  {
    key: 'stocks',
    label: 'STOCKS',
    title: 'Stocks',
    href: '/stocks',
    status: 'building',
    latest: 'Section in progress — screener and watchlist views coming in Phase 2.',
    updated: '2026-08-01'
  },
  {
    key: 'ml',
    label: 'ML STUDIES',
    title: 'ML Studies',
    href: '/ml-studies',
    status: 'building',
    latest: 'Section in progress — notebooks and write-ups land in Phase 3.',
    updated: '2026-08-01'
  },
  {
    key: 'agents',
    label: 'AI AGENTS',
    title: 'AI Agent Study',
    href: '/ai-agents',
    status: 'building',
    latest: 'Section in progress — agent experiments and logs land in Phase 4.',
    updated: '2026-08-01'
  }
];

// Gallery photos are no longer hardcoded here — see lib/gallery.ts, which
// lists them live from a Supabase Storage bucket.
