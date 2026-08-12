/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Add any remote hosts you serve gallery/store photos from
    // (e.g. Google Drive proxy, Supabase storage, a CDN bucket).
    remotePatterns: [
      { protocol: 'https', hostname: 'lh3.googleusercontent.com' }, // Google Drive image proxy
      { protocol: 'https', hostname: '*.supabase.co' }
    ],
    formats: ['image/avif', 'image/webp']
  }
};

module.exports = nextConfig;
