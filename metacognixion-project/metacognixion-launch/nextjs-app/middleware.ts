// =============================================================================
// FILE: middleware.ts
// Security Middleware — Auth, Headers, Rate Limiting
// MetaCognixion Security Hardening
// =============================================================================

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// -----------------------------------------------------------------------------
// SECURITY HEADERS
// -----------------------------------------------------------------------------

const securityHeaders = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'X-XSS-Protection': '1; mode=block',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
};

// -----------------------------------------------------------------------------
// ADMIN AUTH CHECK
// -----------------------------------------------------------------------------

function isAdminAuthenticated(request: NextRequest): boolean {
  const session = request.cookies.get('mcx_admin_session');
  
  // For development, check for demo auth or valid session
  if (process.env.NODE_ENV === 'development') {
    return true; // Allow access in development
  }
  
  return !!session?.value;
}

// -----------------------------------------------------------------------------
// RATE LIMIT CHECK (Simple in-memory for edge)
// -----------------------------------------------------------------------------

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string, limit: number = 100): boolean {
  const now = Date.now();
  const windowMs = 60 * 1000; // 1 minute window
  
  const record = rateLimitMap.get(ip);
  
  if (!record || record.resetAt < now) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + windowMs });
    return true;
  }
  
  if (record.count >= limit) {
    return false;
  }
  
  record.count++;
  return true;
}

function getClientIP(request: NextRequest): string {
  return (
    request.headers.get('cf-connecting-ip') ||
    request.headers.get('x-real-ip') ||
    request.headers.get('x-forwarded-for')?.split(',')[0].trim() ||
    'unknown'
  );
}

// -----------------------------------------------------------------------------
// MAIN MIDDLEWARE
// -----------------------------------------------------------------------------

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const response = NextResponse.next();
  
  // Add security headers to all responses
  Object.entries(securityHeaders).forEach(([key, value]) => {
    response.headers.set(key, value);
  });
  
  // ---------------------------------------------
  // Admin Routes Protection
  // ---------------------------------------------
  if (pathname.startsWith('/admin')) {
    // Skip login page
    if (pathname === '/admin/login') {
      return response;
    }
    
    // Check authentication
    if (!isAdminAuthenticated(request)) {
      const loginUrl = new URL('/admin/login', request.url);
      loginUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(loginUrl);
    }
    
    // Add admin-specific headers
    response.headers.set('Cache-Control', 'no-store, must-revalidate');
    response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  }
  
  // ---------------------------------------------
  // API Routes Protection
  // ---------------------------------------------
  if (pathname.startsWith('/api/')) {
    const clientIP = getClientIP(request);
    
    // Rate limiting
    const rateLimit = pathname.startsWith('/api/admin/') ? 200 : 100;
    if (!checkRateLimit(clientIP, rateLimit)) {
      return NextResponse.json(
        { error: 'Too many requests', code: 'RATE_LIMIT_EXCEEDED' },
        { 
          status: 429, 
          headers: { 
            'Retry-After': '60',
            ...securityHeaders,
          } 
        }
      );
    }
    
    // Admin API requires authentication
    if (pathname.startsWith('/api/admin/')) {
      if (!isAdminAuthenticated(request)) {
        return NextResponse.json(
          { error: 'Unauthorized', code: 'AUTH_REQUIRED' },
          { status: 401, headers: securityHeaders }
        );
      }
    }
    
    // CORS for public API endpoints
    if (pathname.startsWith('/api/chat') || 
        pathname.startsWith('/api/lead') || 
        pathname.startsWith('/api/availability') ||
        pathname.startsWith('/api/book')) {
      const origin = request.headers.get('origin');
      const allowedOrigins = (process.env.ALLOWED_ORIGINS || '').split(',').map(o => o.trim());
      
      if (origin && (allowedOrigins.includes(origin) || process.env.NODE_ENV === 'development')) {
        response.headers.set('Access-Control-Allow-Origin', origin);
        response.headers.set('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
        response.headers.set('Access-Control-Allow-Headers', 'Content-Type');
        response.headers.set('Access-Control-Max-Age', '86400');
      }
    }
    
    // Prevent caching of API responses
    response.headers.set('Cache-Control', 'no-store');
  }
  
  // ---------------------------------------------
  // Widget Script Caching
  // ---------------------------------------------
  if (pathname === '/widget.js') {
    response.headers.set('Cache-Control', 'public, max-age=3600, stale-while-revalidate=86400');
    response.headers.set('Content-Type', 'application/javascript');
  }
  
  return response;
}

// -----------------------------------------------------------------------------
// MATCHER CONFIG
// -----------------------------------------------------------------------------

export const config = {
  matcher: [
    // Admin routes
    '/admin/:path*',
    // API routes
    '/api/:path*',
    // Widget
    '/widget.js',
  ],
};
