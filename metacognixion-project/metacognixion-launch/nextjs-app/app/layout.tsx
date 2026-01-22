// =============================================================================
// FILE: app/layout.tsx
// Root Layout - OPTIMIZED
// Performance: Font loading, meta tags, viewport, favicons
// =============================================================================

import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

// -----------------------------------------------------------------------------
// FONT OPTIMIZATION - Subset loading, display swap
// -----------------------------------------------------------------------------
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

// -----------------------------------------------------------------------------
// METADATA - SEO optimized
// -----------------------------------------------------------------------------
export const metadata: Metadata = {
  metadataBase: new URL('https://metacognixion.com'),
  title: {
    default: 'MetaCognixion | Global Execution. American Command.',
    template: '%s | MetaCognixion',
  },
  description: 'Enterprise AI development, blockchain solutions, XR simulation, and emergency project takeover services. Florida-based command with global execution.',
  keywords: ['AI development', 'blockchain', 'XR', 'simulation', 'emergency takeover', 'software development', 'enterprise', 'government'],
  authors: [{ name: 'MetaCognixion' }],
  creator: 'MetaCognixion',
  publisher: 'MetaCognixion',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://metacognixion.com',
    siteName: 'MetaCognixion',
    title: 'MetaCognixion | Global Execution. American Command.',
    description: 'Enterprise AI development and emergency project takeover services.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'MetaCognixion - Global Execution. American Command.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MetaCognixion | Global Execution. American Command.',
    description: 'Enterprise AI development and emergency project takeover services.',
    images: ['/og-image.png'],
    creator: '@metacognixion',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/manifest.json',
};

// -----------------------------------------------------------------------------
// VIEWPORT - Mobile optimized
// -----------------------------------------------------------------------------
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#030810' },
    { media: '(prefers-color-scheme: dark)', color: '#030810' },
  ],
};

// -----------------------------------------------------------------------------
// ROOT LAYOUT
// -----------------------------------------------------------------------------
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* DNS prefetch for API */}
        <link rel="dns-prefetch" href="https://api.anthropic.com" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
