# Smurfs' Lab — personal hub site

Next.js 14 (App Router) + TypeScript + Tailwind. 1 overview page, 4
topic channels, 1 about/contact page. Structured so each channel can
ship independently and the overview page never needs manual updates —
it just reads `lib/content.ts`.

## Site map

| Route          | Purpose                                                        | Phase |
|----------------|------------------------------------------------------------------|-------|
| `/`            | Overview — latest update from all 4 channels + featured photo  | 1 |
| `/gallery`     | Store photos — latest large, rest in a grid, full-res lightbox | 1 |
| `/stocks`      | Placeholder → screener/watchlist                                | 2 |
| `/ml-studies`  | Placeholder → notebooks/write-ups                                | 3 |
| `/ai-agents`   | Placeholder → agent experiments/logs                             | 4 |
| `/about`       | About + contact form                                              | 1 |

## Branding

- Logo: `public/brand/logo.png`, used in the nav (`components/Nav.tsx`).
  Swap that file (keep the same filename) to update the logo anywhere
  on the site.
- Theme: warm cream background with dark warm-brown text (previously
  a dark theme) — colors live in `tailwind.config.ts` under
  `colors.console.*`.
- Nav tabs show which page you're on (a filled background box) and
  are visibly separated from each other; on narrow screens they
  collapse into a "MENU" dropdown.

## How "overview shows the latest from each page" works

`lib/content.ts` holds the 4 channels (stocks/ML/agents' one-line
status + date) — update an object there and both that channel's page
and the overview dashboard reflect it.

The **gallery is different: it's live, not hardcoded.** `lib/gallery.ts`
lists every image in a Supabase Storage bucket at request time, newest
first. Upload a new photo to the bucket and it appears as the hero on
both `/gallery` and the overview page within a minute (both pages
revalidate every 60s) — no code or file edit needed.

## Gallery storage — Supabase (free, open-source Postgres + Storage)

Already set up for this project:
- Supabase project: **pics_gallery**
- Public bucket: **store-bucket** (matches `BUCKET` in `lib/gallery.ts`)
- `.env.local` is already filled in with this project's URL and anon
  key — it's gitignored, so it stays on your machine only.

Remaining steps:
1. Upload photos into the `store-bucket` bucket (Supabase dashboard →
   Storage → store-bucket → Upload file). Upload order determines
   gallery order — newest upload = hero image.
2. `npm install` (pulls in `@supabase/supabase-js`), then
   `npm run dev` to confirm photos show up locally.
3. When you deploy on Vercel, add the same two values from
   `.env.local` under **Project Settings → Environment Variables**
   (Vercel can't read your local `.env.local` — it's not in Git).

One note on the URL: the "Project API URL" Supabase shows you in the
dashboard is `https://mhbzfycuuxzgqdcxnmdg.supabase.co/rest/v1/` —
that trailing `/rest/v1/` is for direct REST calls. The
`@supabase/supabase-js` client this project uses wants just the base
`https://mhbzfycuuxzgqdcxnmdg.supabase.co`, which is what's already in
`.env.local`.

The anon key is meant to be public — it only allows what your bucket
policy permits (public read here). Never expose the `service_role`
key.

**8K originals:** upload the full-resolution file; `next/image`
serves resized, compressed versions for grid thumbnails and only
fetches the full file when the lightbox is opened, so you don't pay
the bandwidth cost of the raw file on every page view.

## Design approach

Treated as a personal "ops console": dark backdrop, amber/green status
dots borrowed from equipment indicator lights, a live ticker strip
under the nav showing each channel's latest line, and numbered panels
(01–04) because the four channels really are discrete, ordered feeds —
not decoration. Serif display type (Fraunces) for headlines, Inter for
body copy, IBM Plex Mono for all data/status/labels, to visually
separate "content" from "system state."

## Plan — how to get this live, phase by phase

**Phase 0 — local setup (do this first)**
1. Install [Node.js 20 LTS](https://nodejs.org).
2. Unzip this project, then in the folder run:
   ```
   npm install
   npm run dev
   ```
3. Open `http://localhost:3000` — all 6 pages should load with
   placeholder content.

**Phase 1 — gallery + about, ship this first**
- Bucket and env vars are already set up (see section above) — just
  upload real store photos to `store-bucket`.
- Wire the contact form: `app/api/contact/route.ts` currently just
  logs submissions. Pick one:
  - **Resend** (simplest) — `npm install resend`, add your API key as
    an env var, send yourself an email per submission.
  - **Supabase** — insert each submission into a `contact_messages`
    table, since you already use Supabase elsewhere.
- Deploy (see below).

**Phase 2 — Stocks**
- Decide the data source (an API like NSE/BSE feeds, or your own
  StockSense pipeline) and replace `app/stocks/page.tsx`'s placeholder
  with real views (watchlist, screener). Update its `latest` line in
  `lib/content.ts` when you ship it — the overview updates
  automatically.

**Phase 3 — ML Studies**
- Likely a list of write-ups/notebooks. A simple approach: store posts
  as Markdown files or Supabase rows, render with a Markdown renderer.

**Phase 4 — AI Agent Study**
- Same pattern as Phase 3 — logs/write-ups from agent experiments.

Each phase is additive: nothing in Phase 1 needs to change when you
build Phases 2–4.

## Tools used / recommended

- **Framework:** Next.js 14 (App Router) + TypeScript — matches your
  existing stack.
- **Styling:** Tailwind CSS.
- **Images:** `next/image` — automatic resizing + AVIF/WebP so an 8K
  source photo isn't fully downloaded on every device; full
  resolution is only fetched when the lightbox is opened.
- **Data (Phase 2+):** Supabase (Postgres) — already in your stack,
  good fit for stocks/ML/agents content and contact submissions.
- **Hosting:** Vercel — first-party Next.js hosting, free tier is
  enough for a personal site, auto-deploys on every Git push.
- **Domain:** your existing GoDaddy domain, pointed at Vercel (steps
  below) — no need to move the domain itself off GoDaddy.
- **Email (contact form):** Resend or SendGrid.

## Deploying and connecting your GoDaddy domain

1. Push this project to a GitHub repo.
2. Go to [vercel.com](https://vercel.com), sign in, **Add New →
   Project**, import the repo. Framework preset auto-detects Next.js —
   just click Deploy.
3. Once deployed, in the Vercel project go to **Settings → Domains**,
   add your domain (e.g. `yourdomain.com`).
4. Vercel will show DNS records to add. In **GoDaddy → My Products →
   DNS** for that domain, add:
   - An **A record** for `@` pointing to Vercel's IP (Vercel shows the
     current value), or
   - A **CNAME** for `www` pointing to `cname.vercel-dns.com`
   (Vercel's dashboard gives the exact values to paste — they change
   the specific IP occasionally, so always copy from there rather than
   from memory.)
5. DNS propagation is typically under an hour, sometimes up to 24h.
   Vercel auto-issues an SSL certificate once it verifies the domain.

## Project structure

```
app/
  layout.tsx        Root layout: fonts, Nav, Ticker, Footer
  page.tsx           Overview (fetches live gallery hero + reads channel data)
  gallery/           Store photo gallery + lightbox (fetches live from Supabase)
  stocks/            Placeholder
  ml-studies/        Placeholder
  ai-agents/         Placeholder
  about/             About + contact form
  api/contact/       Form submission handler (stub)
components/          Nav, Ticker, Footer
lib/content.ts       Stocks/ML/agents channel data — edit this to update those pages
lib/gallery.ts       Lists photos live from the Supabase "store-bucket" bucket
lib/supabase.ts       Supabase client, reads env vars
.env.local.example    Copy to .env.local and fill in your Supabase project keys
```
