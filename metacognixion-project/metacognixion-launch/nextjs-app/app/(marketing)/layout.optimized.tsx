// =============================================================================
// FILE: app/(marketing)/layout.tsx
// MetaCognixion Marketing Layout - OPTIMIZED
// Uses new Header component with mobile nav
// =============================================================================

import React from 'react';
import Link from 'next/link';
import { Header } from '@/components/navigation/MobileNav';
import { AnalyticsProvider } from '@/components/analytics/Analytics';
import { PageErrorBoundary } from '@/components/errors/ErrorBoundary';

// -----------------------------------------------------------------------------
// FOOTER
// -----------------------------------------------------------------------------

function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-slate-950 border-t border-cyan-900/20">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-3 mb-4">
              <NeuralGlobeSVG />
              <span className="font-bold text-white text-xl">
                Meta<span className="text-cyan-400">Cognixion</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm mb-4 max-w-xs">
              Global Execution. American Command. Enterprise AI development and emergency project takeover services.
            </p>
            <div className="flex items-center gap-4">
              <SocialLink href="https://twitter.com/metacognixion" label="Twitter">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                </svg>
              </SocialLink>
              <SocialLink href="https://linkedin.com/company/metacognixion" label="LinkedIn">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </SocialLink>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <FooterLinks links={[
              { href: '/services#ai', label: 'AI Development' },
              { href: '/services#blockchain', label: 'Blockchain' },
              { href: '/services#xr', label: 'XR & Simulation' },
              { href: '/services#custom', label: 'Custom Software' },
              { href: '/emergency', label: 'Emergency Takeover', className: 'text-red-400 hover:text-red-300' },
            ]} />
          </div>

          {/* Industries */}
          <div>
            <h3 className="text-white font-semibold mb-4">Industries</h3>
            <FooterLinks links={[
              { href: '/government', label: 'Government' },
              { href: '/industries#education', label: 'Education' },
              { href: '/industries#enterprise', label: 'Enterprise' },
              { href: '/industries#healthcare', label: 'Healthcare' },
            ]} />
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-2">
              <li className="text-slate-400 text-sm">Florida, USA</li>
              <li>
                <a href="mailto:contact@metacognixion.com" className="text-slate-400 hover:text-cyan-400 text-sm transition-colors">
                  contact@metacognixion.com
                </a>
              </li>
              <li>
                <a href="tel:+18885556382" className="text-slate-400 hover:text-cyan-400 text-sm transition-colors">
                  (888) 555-META
                </a>
              </li>
              <li className="pt-2">
                <span className="text-red-400 text-sm font-medium">Emergency Line</span>
                <br />
                <a href="tel:+18885556382" className="text-white hover:text-red-400 text-sm transition-colors">
                  (888) 555-META
                </a>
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
              © {currentYear} MetaCognixion. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link href="/privacy" className="text-slate-500 hover:text-slate-300 text-sm transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-slate-500 hover:text-slate-300 text-sm transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

// -----------------------------------------------------------------------------
// HELPER COMPONENTS
// -----------------------------------------------------------------------------

function SocialLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="text-slate-500 hover:text-cyan-400 transition-colors"
    >
      {children}
    </a>
  );
}

interface FooterLink {
  href: string;
  label: string;
  className?: string;
}

function FooterLinks({ links }: { links: FooterLink[] }) {
  return (
    <ul className="space-y-2">
      {links.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            className={link.className || 'text-slate-400 hover:text-cyan-400 text-sm transition-colors'}
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function NeuralGlobeSVG() {
  return (
    <div className="w-10 h-10">
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <defs>
          <linearGradient id="footerGlobeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00d4ff" />
            <stop offset="100%" stopColor="#0066ff" />
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="50" rx="38" ry="38" fill="none" stroke="url(#footerGlobeGrad)" strokeWidth="1.5" opacity="0.6" />
        <ellipse cx="50" cy="50" rx="38" ry="16" fill="none" stroke="url(#footerGlobeGrad)" strokeWidth="1.5" transform="rotate(-30 50 50)" />
        <ellipse cx="50" cy="50" rx="38" ry="16" fill="none" stroke="url(#footerGlobeGrad)" strokeWidth="1.5" transform="rotate(30 50 50)" />
        <ellipse cx="50" cy="50" rx="38" ry="16" fill="none" stroke="url(#footerGlobeGrad)" strokeWidth="1.5" transform="rotate(90 50 50)" />
        <circle cx="50" cy="50" r="4" fill="#ffffff" />
        <path d="M 20 82 Q 50 72 80 82" fill="none" stroke="#dc2626" strokeWidth="2.5" opacity="0.9" />
        <path d="M 20 86 Q 50 76 80 86" fill="none" stroke="#ffffff" strokeWidth="2" />
        <path d="M 20 90 Q 50 80 80 90" fill="none" stroke="#1e3a8a" strokeWidth="2.5" opacity="0.9" />
      </svg>
    </div>
  );
}

// -----------------------------------------------------------------------------
// MAIN LAYOUT
// -----------------------------------------------------------------------------

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <AnalyticsProvider>
      <PageErrorBoundary>
        <div className="min-h-screen bg-slate-950 text-white">
          <Header />
          <main className="pt-16 lg:pt-20">{children}</main>
          <Footer />
          
          {/* Atlas Widget Script - Lazy loaded */}
          <script src="/widget.js" defer />
        </div>
      </PageErrorBoundary>
    </AnalyticsProvider>
  );
}
