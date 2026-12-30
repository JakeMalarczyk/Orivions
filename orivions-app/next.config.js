/** @type {import('next').NextConfig} */

// Content-Security-Policy: whitelist only what we actually load.
// This is the single biggest lever against XSS/injection and malicious third-party scripts.
const ContentSecurityPolicy = `
  default-src 'self';
  script-src 'self' 'unsafe-inline' https://plausible.io https://cdn.jsdelivr.net https://challenges.cloudflare.com;
  frame-src https://challenges.cloudflare.com;
  style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
  font-src 'self' https://fonts.gstatic.com;
  img-src 'self' data: https:;
  connect-src 'self' https://*.supabase.co https://plausible.io https://challenges.cloudflare.com;
  object-src 'none';
  frame-ancestors 'none';
  base-uri 'self';
  form-action 'self';
`.replace(/\s{2,}/g, ' ').trim();

const securityHeaders = [
  { key: 'Content-Security-Policy', value: ContentSecurityPolicy },
  // Prevents the site from ever being embedded in an <iframe> elsewhere, kills clickjacking.
  { key: 'X-Frame-Options', value: 'DENY' },
  // Stops the browser from guessing content-types, closes a class of MIME-sniffing attacks.
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  // Don't leak the full referring URL (which can contain tokens/paths) to third parties.
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  // Explicitly disable browser features we never use.
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  // Force HTTPS for a full year, including subdomains, once first served over HTTPS.
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
];

const nextConfig = {
  reactStrictMode: true, // surfaces unsafe lifecycle patterns and side-effect bugs during development
  // Keep inlineCss: it gives Lighthouse mobile 99 on the home page (FCP 0.9 s). Without it FCP is 1.6 s and the score 95-96, but each
  // deployment is about 30 MB instead of about 77 MB (tested 30.12.2026). Storage is managed by fewer deployments and by deleting old ones.
  experimental: { inlineCss: true },
  poweredByHeader: false, // don't advertise "X-Powered-By: Next.js" to potential attackers
  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders,
      },
      {
        // Vercel serves cached pages with "Access-Control-Allow-Origin: *". Pages need no
        // cross-origin reads, so they name our own origin. Files meant for other sites and
        // agents keep the open header: /api (mcp sets its own), llms*.txt, .well-known,
        // sitemap, robots, feeds, OG images, icons and static assets.
        source:
          '/:path((?!api/|_next/|llms|\\.well-known/|sitemap|robots|blog/rss|feed|og|manifest|favicon|icon|apple|films/).*)',
        headers: [{ key: 'Access-Control-Allow-Origin', value: 'https://orivions.com' }],
      },
      {
        // Generated social images: crawlable for link previews, but not worth indexing as pages.
        source: '/og',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
      },
      {
        // Polish legal text: tell crawlers and browsers (the shared root layout is lang="en").
        source: '/regulamin',
        headers: [{ key: 'Content-Language', value: 'pl' }],
      },
      {
        // Private/dashboard routes: never cache, never index (belt-and-braces with the noindex meta tag).
        source: '/(login|provider-dashboard|client-dashboard)',
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
          { key: 'Cache-Control', value: 'no-store' },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // Provider catalog hidden on Jakub's request (28.11.2026); the page code stays.
      // Delete this entry to show /providers again (also restore its links, sitemap and llms entries).
      { source: '/providers', destination: '/', permanent: false },
      // Founding Providers programme dropped (Jakub, 30.12.2026).
      { source: '/founding-providers', destination: '/', permanent: true },
      // Unfinished pages removed (30.12.2026).
      { source: '/insights', destination: '/', permanent: true },
      { source: '/ai-proposal-generator', destination: '/', permanent: true },
      // Offer pages with no verified provider behind them (30.12.2026): their traffic goes to Smart Match
      // or to the matching category page. Code removed; it stays in git history.
      { source: '/crypto-market-maker-offers', destination: '/smart-match', permanent: true },
      { source: '/token-launch-package', destination: '/smart-match', permanent: true },
      { source: '/solana-rpc-provider-match', destination: '/solana-infrastructure-providers', permanent: true },
      { source: '/token-launch-legal-review', destination: '/solana-legal-compliance-firms', permanent: true },
      // One checker page only: the upgrade authority checker lives at /tools/solana-program-check.
      { source: '/tools/solana-upgrade-authority-checker', destination: '/tools/solana-program-check', permanent: true },
    ];
  },
  async rewrites() {
    // Conventional paths that crawlers, browsers and feed readers request. Next.js serves
    // the same content from its own file-convention routes.
    return [
      { source: '/apple-touch-icon.png', destination: '/apple-icon.png' },
      { source: '/site.webmanifest', destination: '/manifest.webmanifest' },
      { source: '/feed.xml', destination: '/blog/rss.xml' },
    ];
  },
  images: {
    formats: ['image/avif', 'image/webp'], // smaller payloads, faster loads on mobile
  },
};

module.exports = nextConfig;
