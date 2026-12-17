/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Security headers sent with every page.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // Stops other sites framing ours (clickjacking), plugins, and base-tag hijacks.
          {
            key: "Content-Security-Policy",
            value:
              "frame-ancestors 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-src 'self' https://cal.com https://*.cal.com https://olympus-talent-hub.lovable.app; upgrade-insecure-requests",
          },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // Camera and microphone only for the booking calendar and HireIQ embeds.
          {
            key: "Permissions-Policy",
            value:
              'camera=(self "https://cal.com" "https://app.cal.com" "https://olympus-talent-hub.lovable.app"), microphone=(self "https://cal.com" "https://app.cal.com" "https://olympus-talent-hub.lovable.app"), geolocation=(), payment=(self "https://cal.com" "https://app.cal.com")',
          },
        ],
      },
    ];
  },
  // 301 redirects for stale URLs from the previous (Wix) site that are still
  // indexed by Google. Permanent redirects consolidate ranking signals onto the
  // current pages and let the old off-brand URLs drop out of the index.
  async redirects() {
    return [
      { source: "/hr-1", destination: "/hr", permanent: true },
      { source: "/payroll-courses", destination: "/payroll", permanent: true },
      { source: "/the-recruitment-charter", destination: "/doctrine", permanent: true },
      { source: "/automotive", destination: "/", permanent: true },
      { source: "/sustainability-policy-1", destination: "/", permanent: true },
      // Old Wix blog/feed paths (/f/... and /blog/...)
      { source: "/f/:slug*", destination: "/", permanent: true },
      { source: "/blog/:slug*", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
