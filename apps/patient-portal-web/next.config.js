/** @type {import('next').NextConfig} */
const nextConfig = {
  // Explicitly expose environment variables to client
  env: {
    NEXT_PUBLIC_RECAPTCHA_SITE_KEY: process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY,
    NEXT_PUBLIC_AZURE_CLIENT_ID: process.env.NEXT_PUBLIC_AZURE_CLIENT_ID,
    NEXT_PUBLIC_AZURE_TENANT_ID: process.env.NEXT_PUBLIC_AZURE_TENANT_ID,
  },
  // Compression (Next.js has built-in compression support)
  compress: true,
  
  // Image optimization
  images: {
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60,
  },
  
  // Essential for Replit proxy environment + Performance optimization
  async headers() {
    return [
      // Security headers for all routes
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
        ],
      },
      // Cache Next.js static files (highest priority - most specific)
      {
        source: '/_next/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: process.env.NODE_ENV === 'production' 
              ? 'public, max-age=31536000, immutable' 
              : 'no-cache, no-store, must-revalidate', // No cache in dev
          },
        ],
      },
      // Cache Next.js image optimization (short-lived with revalidation)
      {
        source: '/_next/image/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=0, s-maxage=86400, stale-while-revalidate=86400', // 1 day CDN cache, revalidate
          },
        ],
      },
      // Cache static assets aggressively
      {
        source: '/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable', // 1 year
          },
        ],
      },
      // Cache images with shorter TTL (allow updates)
      {
        source: '/:all*.(jpg|jpeg|png|gif|ico|svg|webp|avif)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400, stale-while-revalidate=604800', // 1 day, revalidate for 1 week
          },
        ],
      },
      // Cache fonts aggressively
      {
        source: '/:all*.(woff|woff2|eot|ttf|otf)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable', // 1 year
          },
        ],
      },
      // Cache CSS/JS with versioning support
      {
        source: '/:all*.(css|js)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable', // 1 year (versioned files)
          },
        ],
      },
      // API routes - no cache
      {
        source: '/api/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'no-store, must-revalidate', // Never cache API responses
          },
        ],
      },
    ]
  },
  // Allow all hosts for Replit proxy
  async rewrites() {
    return []
  },
  // Allow cross-origin requests for Replit environment
  allowedDevOrigins: [
    '8660e1b8-c8af-4a58-9be6-76ebe9248bbd-00-2rxzwid935k4.sisko.replit.dev',
    '*.replit.dev',
    'localhost',
    '127.0.0.1'
  ],
  experimental: {
    serverActions: {
      allowedOrigins: [
        'https://8660e1b8-c8af-4a58-9be6-76ebe9248bbd-00-2rxzwid935k4.sisko.replit.dev',
        '*.replit.dev',
        'http://localhost:5000',
        'http://127.0.0.1:5000'
      ]
    }
  },
  // Webpack configuration to handle native modules
  webpack: (config, { isServer }) => {
    if (isServer) {
      // Externalize native Argon2 modules for server-side only
      config.externals = config.externals || [];
      config.externals.push({
        '@node-rs/argon2': 'commonjs @node-rs/argon2',
        '@node-rs/argon2-linux-x64-gnu': 'commonjs @node-rs/argon2-linux-x64-gnu',
        '@node-rs/argon2-linux-x64-musl': 'commonjs @node-rs/argon2-linux-x64-musl',
      });
    }
    return config;
  },
}

module.exports = nextConfig