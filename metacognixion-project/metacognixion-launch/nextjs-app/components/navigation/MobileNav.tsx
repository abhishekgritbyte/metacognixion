'use client';

// =============================================================================
// FILE: components/navigation/MobileNav.tsx
// Mobile Navigation Drawer - Client Component
// =============================================================================

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

// -----------------------------------------------------------------------------
// TYPES
// -----------------------------------------------------------------------------

interface NavLink {
  label: string;
  href: string;
  icon?: string;
}

interface MobileNavProps {
  links: NavLink[];
}

// -----------------------------------------------------------------------------
// MOBILE NAV COMPONENT
// -----------------------------------------------------------------------------

export function MobileNav({ links }: MobileNavProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // Close menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const toggleMenu = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  return (
    <>
      {/* Hamburger Button */}
      <button
        onClick={toggleMenu}
        className="lg:hidden p-2 text-slate-400 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded-lg"
        aria-label={isOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={isOpen}
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          {isOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Drawer */}
      <div
        className={`
          fixed top-0 right-0 h-full w-80 max-w-[85vw] bg-slate-900 border-l border-slate-800
          transform transition-transform duration-300 ease-in-out z-50 lg:hidden
          ${isOpen ? 'translate-x-0' : 'translate-x-full'}
        `}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-800">
          <Link href="/" className="flex items-center gap-2" onClick={() => setIsOpen(false)}>
            <span className="font-bold text-white text-lg">
              Meta<span className="text-cyan-400">Cognixion</span>
            </span>
          </Link>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 text-slate-400 hover:text-white rounded-lg"
            aria-label="Close menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Nav Links */}
        <nav className="p-4">
          <ul className="space-y-2">
            {links.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`
                      flex items-center gap-3 px-4 py-3 rounded-lg transition-colors
                      ${isActive
                        ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30'
                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                      }
                    `}
                  >
                    {link.icon && <span className="text-xl">{link.icon}</span>}
                    <span className="font-medium">{link.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Emergency CTA */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-800 bg-slate-900">
          <Link
            href="/emergency"
            onClick={() => setIsOpen(false)}
            className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-red-600 hover:bg-red-500 text-white rounded-lg font-semibold transition-colors"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-300 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-200" />
            </span>
            Emergency Help
          </Link>
          <Link
            href="/contact"
            onClick={() => setIsOpen(false)}
            className="flex items-center justify-center gap-2 w-full px-4 py-3 mt-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-slate-900 rounded-lg font-semibold"
          >
            Start Project
          </Link>
        </div>
      </div>
    </>
  );
}

// -----------------------------------------------------------------------------
// HEADER WITH MOBILE NAV
// -----------------------------------------------------------------------------

const navLinks: NavLink[] = [
  { label: 'Services', href: '/services', icon: '⚡' },
  { label: 'Industries', href: '/industries', icon: '🏢' },
  { label: 'Government', href: '/government', icon: '🏛️' },
  { label: 'About', href: '/about', icon: '🌐' },
  { label: 'Contact', href: '/contact', icon: '📧' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`
        fixed top-0 left-0 right-0 z-50 transition-all duration-300
        ${scrolled
          ? 'bg-slate-950/95 backdrop-blur-lg border-b border-cyan-900/30 shadow-lg shadow-slate-950/50'
          : 'bg-slate-950/80 backdrop-blur-md border-b border-cyan-900/20'
        }
      `}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 lg:w-12 lg:h-12">
              <NeuralGlobeSVG />
            </div>
            <div className="hidden sm:block">
              <span className="font-bold text-white text-lg lg:text-xl group-hover:text-cyan-400 transition-colors">
                Meta<span className="text-cyan-400 group-hover:text-white transition-colors">Cognixion</span>
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`
                    text-sm font-medium transition-colors relative
                    ${isActive ? 'text-cyan-400' : 'text-slate-300 hover:text-cyan-400'}
                  `}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-cyan-400 rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* CTAs */}
          <div className="flex items-center gap-3">
            <Link
              href="/emergency"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-red-400 hover:text-red-300 text-sm font-medium transition-colors"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
              </span>
              Emergency
            </Link>
            <Link
              href="/contact"
              className="hidden sm:inline-flex bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-slate-900 px-4 lg:px-6 py-2 lg:py-2.5 rounded-lg text-sm font-semibold transition-all shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40"
            >
              Start Project
            </Link>

            {/* Mobile Menu */}
            <MobileNav links={navLinks} />
          </div>
        </div>
      </div>
    </header>
  );
}

// -----------------------------------------------------------------------------
// NEURAL GLOBE SVG (Moved here for co-location)
// -----------------------------------------------------------------------------

function NeuralGlobeSVG() {
  return (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <defs>
        <linearGradient id="globeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00d4ff" />
          <stop offset="100%" stopColor="#0066ff" />
        </linearGradient>
        <filter id="globeGlow">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <ellipse cx="50" cy="50" rx="38" ry="38" fill="none" stroke="url(#globeGrad)" strokeWidth="1.5" opacity="0.6" />
      <ellipse cx="50" cy="50" rx="38" ry="16" fill="none" stroke="url(#globeGrad)" strokeWidth="1.5" filter="url(#globeGlow)" transform="rotate(-30 50 50)" />
      <ellipse cx="50" cy="50" rx="38" ry="16" fill="none" stroke="url(#globeGrad)" strokeWidth="1.5" filter="url(#globeGlow)" transform="rotate(30 50 50)" />
      <ellipse cx="50" cy="50" rx="38" ry="16" fill="none" stroke="url(#globeGrad)" strokeWidth="1.5" filter="url(#globeGlow)" transform="rotate(90 50 50)" />
      {[[50, 12], [50, 88], [12, 50], [88, 50], [28, 28], [72, 28], [28, 72], [72, 72], [50, 50]].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="4" fill="#ffffff" filter="url(#globeGlow)" />
      ))}
      <path d="M 20 82 Q 50 72 80 82" fill="none" stroke="#dc2626" strokeWidth="2.5" opacity="0.9" />
      <path d="M 20 86 Q 50 76 80 86" fill="none" stroke="#ffffff" strokeWidth="2" />
      <path d="M 20 90 Q 50 80 80 90" fill="none" stroke="#1e3a8a" strokeWidth="2.5" opacity="0.9" />
    </svg>
  );
}

export default MobileNav;
