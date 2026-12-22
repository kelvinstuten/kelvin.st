// `next dev` needs eval and loads Vercel's scripts from their CDN; the live site serves them from its own address
const devScripts = process.env.NODE_ENV === 'development' ? " 'unsafe-eval' https://va.vercel-scripts.com" : ''

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,

  // Image optimization: no sizes above 1440, the widest original
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1440],
    imageSizes: [32, 48, 64, 96, 128, 256, 384, 512],
    qualities: [75, 85], // Next 16 only allows listed qualities; 85 is used for the profile photo
    minimumCacheTTL: 604800, // 7 days
  },

  experimental: {
    optimizePackageImports: ['@fortawesome/free-solid-svg-icons', '@fortawesome/free-brands-svg-icons'],
  },

  // Security headers
  // HSTS is set at the edge (Cloudflare), so it is not repeated here.
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
          },
          {
            key: 'Cross-Origin-Opener-Policy',
            value: 'same-origin',
          },
          {
            key: 'Content-Security-Policy',
            // next/font serves Google Fonts locally, so no external font sources needed.
            // 'unsafe-inline' is required for Next.js inline scripts/styles on statically rendered pages
            // (nonces would force dynamic rendering).
            value: [
              "default-src 'self'",
              `script-src 'self' 'unsafe-inline'${devScripts}`,
              "style-src 'self' 'unsafe-inline'",
              "img-src 'self' data:",
              "font-src 'self'",
              "connect-src 'self'",
              "object-src 'none'",
              "base-uri 'self'",
              "form-action 'self'",
              "frame-ancestors 'none'",
              'upgrade-insecure-requests',
            ].join('; '),
          },
        ],
      },
    ]
  },
}

module.exports = nextConfig
