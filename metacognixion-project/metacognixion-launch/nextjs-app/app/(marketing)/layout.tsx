// =============================================================================
// FILE: app/(marketing)/layout.tsx
// MetaCognixion Marketing Layout
// "Global Execution. American Command."
// =============================================================================

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

// -----------------------------------------------------------------------------
// NAVIGATION
// -----------------------------------------------------------------------------

const navLinks = [
  { label: 'Services', href: '/services' },
  { label: 'Industries', href: '/industries' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-slate-950/90 backdrop-blur-md border-b border-cyan-900/20">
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
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-slate-300 hover:text-cyan-400 text-sm font-medium transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTAs */}
          <div className="flex items-center gap-3">
            <Link
              href="/emergency"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-red-400 hover:text-red-300 text-sm font-medium transition-colors"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
              </span>
              Emergency
            </Link>
            <Link
              href="/contact"
              className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-slate-900 px-4 lg:px-6 py-2 lg:py-2.5 rounded-lg text-sm font-semibold transition-all shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40"
            >
              Start Project
            </Link>

            {/* Mobile Menu Button */}
            <button className="lg:hidden p-2 text-slate-400 hover:text-white" aria-label="Menu">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

// -----------------------------------------------------------------------------
// FOOTER
// -----------------------------------------------------------------------------

function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-cyan-900/20">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-3 mb-4">
              <div className="w-10 h-10">
                <NeuralGlobeSVG />
              </div>
              <span className="font-bold text-white text-xl">
                Meta<span className="text-cyan-400">Cognixion</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm mb-4 max-w-xs">
              Global Execution. American Command. Enterprise AI development and emergency project takeover services.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-slate-500 hover:text-cyan-400 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
              </a>
              <a href="#" className="text-slate-500 hover:text-cyan-400 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              <li><Link href="/services#ai" className="text-slate-400 hover:text-cyan-400 text-sm transition-colors">AI Development</Link></li>
              <li><Link href="/services#blockchain" className="text-slate-400 hover:text-cyan-400 text-sm transition-colors">Blockchain</Link></li>
              <li><Link href="/services#xr" className="text-slate-400 hover:text-cyan-400 text-sm transition-colors">XR & Simulation</Link></li>
              <li><Link href="/services#custom" className="text-slate-400 hover:text-cyan-400 text-sm transition-colors">Custom Software</Link></li>
              <li><Link href="/emergency" className="text-red-400 hover:text-red-300 text-sm transition-colors">Emergency Takeover</Link></li>
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h3 className="text-white font-semibold mb-4">Industries</h3>
            <ul className="space-y-2">
              <li><Link href="/government" className="text-slate-400 hover:text-cyan-400 text-sm transition-colors">Government</Link></li>
              <li><Link href="/industries#education" className="text-slate-400 hover:text-cyan-400 text-sm transition-colors">Education</Link></li>
              <li><Link href="/industries#enterprise" className="text-slate-400 hover:text-cyan-400 text-sm transition-colors">Enterprise</Link></li>
              <li><Link href="/industries#healthcare" className="text-slate-400 hover:text-cyan-400 text-sm transition-colors">Healthcare</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-2">
              <li className="text-slate-400 text-sm">Florida, USA</li>
              <li><a href="mailto:contact@metacognixion.com" className="text-slate-400 hover:text-cyan-400 text-sm transition-colors">contact@metacognixion.com</a></li>
              <li><a href="tel:+18885556382" className="text-slate-400 hover:text-cyan-400 text-sm transition-colors">(888) 555-META</a></li>
              <li className="pt-2">
                <span className="text-red-400 text-sm font-medium">Emergency Line</span>
                <br />
                <a href="tel:+18885556382" className="text-white hover:text-red-400 text-sm transition-colors">(888) 555-META</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-slate-500 text-sm">
              © {new Date().getFullYear()} MetaCognixion. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link href="/privacy" className="text-slate-500 hover:text-slate-300 text-sm transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="text-slate-500 hover:text-slate-300 text-sm transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

// -----------------------------------------------------------------------------
// NEURAL GLOBE SVG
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

// -----------------------------------------------------------------------------
// MAIN LAYOUT
// -----------------------------------------------------------------------------

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Header />
      <main className="pt-16 lg:pt-20">{children}</main>
      <Footer />
      
      {/* Atlas Widget Script */}
      <script src="/widget.js" defer />
    </div>
  );
}
