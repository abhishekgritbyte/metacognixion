// =============================================================================
// FILE: next.config.js
// Next.js Configuration — OPTIMIZED for Performance
// MetaCognixion Production Settings
// =============================================================================

/** @type {import('next').NextConfig} */
const nextConfig = {
  // ---------------------------------------------
  // PERFORMANCE OPTIMIZATIONS
  // ---------------------------------------------
  
  // Enable React strict mode for better debugging
  reactStrictMode: true,
  
  // Optimize production builds
  swcMinify: true,
  
  // Enable ISR memory cache (50MB)
  experimental: {
    isrMemoryCacheSize: 50 * 1024 * 1024,
  },
  
  // Optimize images
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60 * 60 * 24, // 24 hours
  },
  
  // ---------------------------------------------
  // SECURITY HEADERS
  // ---------------------------------------------
  
  async headers() {
    return [
      // Widget script - cacheable
      {
        source: '/widget.js',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600, stale-while-revalidate=86400',
          },
          {
            key: 'Content-Type',
            value: 'application/javascript',
          },
        ],
      },
      
      // API routes - no cache, security headers
      {
        source: '/api/:path*',
        headers: [
          { key: 'Cache-Control', value: 'no-store, must-revalidate' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-XSS-Protection', value: '1; mode=block' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
      
      // Admin routes - no cache, strict security
      {
        source: '/admin/:path*',
        headers: [
          { key: 'Cache-Control', value: 'no-store, must-revalidate' },
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
          { key: 'X-Frame-Options', value: 'DENY' },
        ],
      },
      
      // All routes - base security
      {
        source: '/:path*',
        headers: [
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',
          },
        ],
      },
    ];
  },
  
  // ---------------------------------------------
  // REWRITES & REDIRECTS
  // ---------------------------------------------
  
  async redirects() {
    return [
      // Redirect /admin to /admin/dashboard (if not authenticated, middleware handles login redirect)
      // {
      //   source: '/admin',
      //   destination: '/admin/dashboard',
      //   permanent: false,
      // },
    ];
  },
  
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [],
      fallback: [],
    };
  },
  
  // ---------------------------------------------
  // WEBPACK OPTIMIZATIONS
  // ---------------------------------------------
  
  webpack: (config, { isServer, dev }) => {
    // Optimize for production
    if (!dev) {
      // Enable tree shaking for icons
      config.resolve.alias = {
        ...config.resolve.alias,
        'lucide-react': 'lucide-react/dist/esm/icons',
      };
    }
    
    // Server-only packages
    if (isServer) {
      config.externals = config.externals || [];
      config.externals.push({
        '@prisma/client': 'commonjs @prisma/client',
      });
    }
    
    return config;
  },
  
  // ---------------------------------------------
  // ENVIRONMENT
  // ---------------------------------------------
  
  env: {
    NEXT_PUBLIC_APP_NAME: 'MetaCognixion Atlas',
    NEXT_PUBLIC_APP_VERSION: '1.0.0',
  },
  
  // ---------------------------------------------
  // LOGGING
  // ---------------------------------------------
  
  logging: {
    fetches: {
      fullUrl: process.env.NODE_ENV === 'development',
    },
  },
  
  // ---------------------------------------------
  // TYPESCRIPT
  // ---------------------------------------------
  
  typescript: {
    // Allow production builds even with type errors (not recommended, but useful for rapid iteration)
    ignoreBuildErrors: false,
  },
  
  // ---------------------------------------------
  // ESLINT
  // ---------------------------------------------
  
  eslint: {
    // Only run on specified directories during builds
    dirs: ['app', 'lib', 'components'],
    ignoreDuringBuilds: false,
  },
  
  // ---------------------------------------------
  // OUTPUT
  // ---------------------------------------------
  
  // Standalone output for Docker deployment
  output: process.env.BUILD_STANDALONE === 'true' ? 'standalone' : undefined,
  
  // Power headers for debugging
  poweredByHeader: false,
  
  // Generate ETags for caching
  generateEtags: true,
  
  // Compress responses
  compress: true,
};

module.exports = nextConfig;
