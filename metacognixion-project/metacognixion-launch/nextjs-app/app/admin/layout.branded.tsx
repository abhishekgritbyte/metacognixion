// =============================================================================
// FILE: app/admin/layout.branded.tsx
// Admin Dashboard Layout — WITH METACOGNIXION BRANDING
// "Global Execution. American Command."
// =============================================================================

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { cookies } from 'next/headers';

// -----------------------------------------------------------------------------
// NAVIGATION CONFIGURATION
// -----------------------------------------------------------------------------

interface NavItem {
  label: string;
  href: string;
  icon: string;
  badge?: string;
}

interface NavSection {
  title: string;
  items: NavItem[];
}

const navigation: NavSection[] = [
  {
    title: 'Overview',
    items: [
      { label: 'Dashboard', href: '/admin', icon: '📊' },
      { label: 'Real-time', href: '/admin/realtime', icon: '⚡' },
    ],
  },
  {
    title: 'Operations',
    items: [
      { label: 'Leads', href: '/admin/leads', icon: '👥' },
      { label: 'Conversations', href: '/admin/conversations', icon: '💬' },
      { label: 'Bookings', href: '/admin/bookings', icon: '📅' },
    ],
  },
  {
    title: 'Intelligence',
    items: [
      { label: 'Analytics', href: '/admin/analytics', icon: '📈' },
      { label: 'Atlas Performance', href: '/admin/analytics/atlas', icon: '🤖' },
      { label: 'Funnel Analysis', href: '/admin/analytics/funnel', icon: '🔻' },
    ],
  },
  {
    title: 'System',
    items: [
      { label: 'Settings', href: '/admin/settings', icon: '⚙️' },
      { label: 'Integrations', href: '/admin/settings/integrations', icon: '🔌' },
      { label: 'Security', href: '/admin/security', icon: '🛡️' },
      { label: 'Audit Log', href: '/admin/security/audit', icon: '📋' },
    ],
  },
];

// -----------------------------------------------------------------------------
// NEURAL GLOBE SVG (Animated logo mark)
// -----------------------------------------------------------------------------

function NeuralGlobe({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="animate-pulse">
      <defs>
        <filter id="glow">
          <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00d4ff"/>
          <stop offset="100%" stopColor="#0066ff"/>
        </linearGradient>
        <radialGradient id="nodeGlow">
          <stop offset="0%" stopColor="#ffffff"/>
          <stop offset="100%" stopColor="#00d4ff" stopOpacity="0"/>
        </radialGradient>
      </defs>
      
      {/* Orbital rings */}
      <ellipse cx="50" cy="50" rx="38" ry="38" fill="none" stroke="url(#grad)" strokeWidth="1.5" opacity="0.6"/>
      <ellipse cx="50" cy="50" rx="38" ry="18" fill="none" stroke="url(#grad)" strokeWidth="1.5" filter="url(#glow)" transform="rotate(-30 50 50)"/>
      <ellipse cx="50" cy="50" rx="38" ry="18" fill="none" stroke="url(#grad)" strokeWidth="1.5" filter="url(#glow)" transform="rotate(30 50 50)"/>
      <ellipse cx="50" cy="50" rx="38" ry="18" fill="none" stroke="url(#grad)" strokeWidth="1.5" filter="url(#glow)" transform="rotate(90 50 50)"/>
      
      {/* Nodes */}
      {[
        { cx: 50, cy: 12 }, { cx: 50, cy: 88 }, { cx: 12, cy: 50 }, { cx: 88, cy: 50 },
        { cx: 26, cy: 26 }, { cx: 74, cy: 26 }, { cx: 26, cy: 74 }, { cx: 74, cy: 74 }, { cx: 50, cy: 50 },
      ].map((n, i) => (
        <circle key={i} cx={n.cx} cy={n.cy} r="4" fill="#ffffff" filter="url(#glow)"/>
      ))}
      
      {/* Flag ribbon */}
      <path d="M 18 82 Q 50 72 82 82" fill="none" stroke="#dc2626" strokeWidth="2.5" opacity="0.9"/>
      <path d="M 18 86 Q 50 76 82 86" fill="none" stroke="#ffffff" strokeWidth="2" opacity="1"/>
      <path d="M 18 90 Q 50 80 82 90" fill="none" stroke="#1e3a8a" strokeWidth="2.5" opacity="0.9"/>
    </svg>
  );
}

// -----------------------------------------------------------------------------
// SIDEBAR COMPONENT
// -----------------------------------------------------------------------------

function Sidebar() {
  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border-r border-cyan-900/20 flex-col fixed inset-y-0 left-0 z-30">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar */}
      <div className="lg:hidden">
        <input type="checkbox" id="sidebar-toggle" className="peer hidden" />
        <label htmlFor="sidebar-toggle" className="fixed inset-0 bg-black/60 z-40 hidden peer-checked:block cursor-pointer backdrop-blur-sm"/>
        <aside className="fixed inset-y-0 left-0 w-72 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border-r border-cyan-900/20 z-50 transform -translate-x-full peer-checked:translate-x-0 transition-transform duration-300">
          <div className="flex items-center justify-between p-4 border-b border-cyan-900/20">
            <div className="flex items-center gap-3">
              <NeuralGlobe size={36} />
              <div>
                <h1 className="font-bold text-white">Meta<span className="text-cyan-400">Cognixion</span></h1>
                <p className="text-xs text-slate-400">God Mode</p>
              </div>
            </div>
            <label htmlFor="sidebar-toggle" className="p-2 text-slate-400 hover:text-white cursor-pointer">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </label>
          </div>
          <SidebarContent isMobile />
        </aside>
      </div>
    </>
  );
}

function SidebarContent({ isMobile = false }: { isMobile?: boolean }) {
  return (
    <>
      {/* Logo Section - Desktop only */}
      {!isMobile && (
        <div className="p-4 border-b border-cyan-900/20">
          <Link href="/admin" className="flex items-center gap-3 group">
            <div className="relative">
              <NeuralGlobe size={40} />
              {/* Live indicator */}
              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 rounded-full border-2 border-slate-900 animate-pulse" />
            </div>
            <div>
              <h1 className="font-bold text-white group-hover:text-cyan-400 transition-colors">
                Meta<span className="text-cyan-400 group-hover:text-white transition-colors">Cognixion</span>
              </h1>
              <p className="text-xs text-slate-500">God Mode • Admin</p>
            </div>
          </Link>
        </div>
      )}
      
      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4">
        {navigation.map((section) => (
          <div key={section.title} className="mb-6">
            <h2 className="px-4 text-xs font-semibold text-cyan-500/60 uppercase tracking-wider mb-2">
              {section.title}
            </h2>
            <ul className="space-y-0.5">
              {section.items.map((item) => (
                <li key={item.href}>
                  {isMobile ? (
                    <label htmlFor="sidebar-toggle" className="block">
                      <Link href={item.href} className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-300 hover:text-white hover:bg-cyan-500/10 border-l-2 border-transparent hover:border-cyan-400 transition-all">
                        <span className="text-lg">{item.icon}</span>
                        <span>{item.label}</span>
                        {item.badge && <span className="ml-auto bg-cyan-500/20 text-cyan-300 text-xs px-2 py-0.5 rounded-full">{item.badge}</span>}
                      </Link>
                    </label>
                  ) : (
                    <Link href={item.href} className="flex items-center gap-3 px-4 py-2 text-sm text-slate-300 hover:text-white hover:bg-cyan-500/10 border-l-2 border-transparent hover:border-cyan-400 transition-all">
                      <span className="text-lg">{item.icon}</span>
                      <span>{item.label}</span>
                      {item.badge && <span className="ml-auto bg-cyan-500/20 text-cyan-300 text-xs px-2 py-0.5 rounded-full">{item.badge}</span>}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
      
      {/* User Section */}
      <div className="p-4 border-t border-cyan-900/20 bg-slate-950/50">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-sm font-bold text-slate-900 shadow-lg shadow-cyan-500/20">
            OP
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">Operator</p>
            <p className="text-xs text-slate-500 truncate">operator@metacognixion.com</p>
          </div>
          <button className="text-slate-400 hover:text-cyan-400 p-2 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
          </button>
        </div>
      </div>
    </>
  );
}

// -----------------------------------------------------------------------------
// HEADER COMPONENT
// -----------------------------------------------------------------------------

function Header() {
  return (
    <header className="sticky top-0 z-20 bg-slate-950/90 backdrop-blur-md border-b border-cyan-900/20">
      <div className="flex items-center justify-between px-4 lg:px-6 py-3">
        <div className="flex items-center gap-3">
          {/* Mobile menu */}
          <label htmlFor="sidebar-toggle" className="lg:hidden p-2 -ml-2 text-slate-400 hover:text-cyan-400 cursor-pointer transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </label>
          
          <h1 className="text-lg lg:text-xl font-semibold text-white">Command Center</h1>
          <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 bg-emerald-500/10 text-emerald-400 text-xs font-medium rounded-full border border-emerald-500/20">
            <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
            Live
          </span>
        </div>
        
        <div className="flex items-center gap-2 lg:gap-4">
          {/* Search - Desktop */}
          <div className="hidden md:block relative">
            <input
              type="text"
              placeholder="Search leads, conversations..."
              className="w-48 lg:w-64 bg-slate-800/50 border border-cyan-900/30 rounded-lg px-4 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/20 transition-all"
            />
            <kbd className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-500 bg-slate-700/50 px-1.5 py-0.5 rounded hidden lg:inline">⌘K</kbd>
          </div>
          
          {/* Mobile search */}
          <button className="md:hidden p-2 text-slate-400 hover:text-cyan-400 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
          
          {/* Notifications */}
          <button className="relative p-2 text-slate-400 hover:text-cyan-400 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
          </button>
          
          {/* New Lead */}
          <Link href="/admin/leads/new" className="hidden sm:inline-flex bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/30">
            + New Lead
          </Link>
          
          {/* Mobile add */}
          <Link href="/admin/leads/new" className="sm:hidden p-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg shadow-lg shadow-cyan-500/20">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </Link>
        </div>
      </div>
    </header>
  );
}

// -----------------------------------------------------------------------------
// MOBILE BOTTOM NAV
// -----------------------------------------------------------------------------

function MobileNav() {
  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-slate-900/95 backdrop-blur-md border-t border-cyan-900/20 z-30 pb-[env(safe-area-inset-bottom)]">
      <div className="flex items-center justify-around py-2">
        {[
          { href: '/admin', icon: '📊', label: 'Dashboard' },
          { href: '/admin/leads', icon: '👥', label: 'Leads' },
          { href: '/admin/conversations', icon: '💬', label: 'Chats' },
          { href: '/admin/bookings', icon: '📅', label: 'Bookings' },
          { href: '/admin/settings', icon: '⚙️', label: 'Settings' },
        ].map((item) => (
          <Link key={item.href} href={item.href} className="flex flex-col items-center gap-1 px-3 py-2 text-slate-400 hover:text-cyan-400 transition-colors">
            <span className="text-xl">{item.icon}</span>
            <span className="text-xs">{item.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}

// -----------------------------------------------------------------------------
// MAIN LAYOUT
// -----------------------------------------------------------------------------

export default async function AdminLayoutBranded({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <title>MetaCognixion Admin — Command Center</title>
        <meta name="description" content="MetaCognixion Admin Dashboard - Global Execution. American Command." />
        <meta name="robots" content="noindex, nofollow" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#030810" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <link rel="icon" href="/logo.png" />
      </head>
      <body className="bg-slate-950 text-white">
        {/* Global styles */}
        <style>{`
          :root {
            --sat: env(safe-area-inset-top, 0px);
            --sab: env(safe-area-inset-bottom, 0px);
            --sal: env(safe-area-inset-left, 0px);
            --sar: env(safe-area-inset-right, 0px);
          }
          
          /* Custom scrollbar */
          ::-webkit-scrollbar { width: 6px; height: 6px; }
          ::-webkit-scrollbar-track { background: #0a1628; }
          ::-webkit-scrollbar-thumb { background: #1e3a5f; border-radius: 3px; }
          ::-webkit-scrollbar-thumb:hover { background: #00c3ff; }
          
          /* Selection */
          ::selection { background: rgba(0, 195, 255, 0.3); }
        `}</style>
        
        <div className="flex h-screen h-[100dvh] overflow-hidden">
          <Sidebar />
          
          <main className="flex-1 flex flex-col overflow-hidden lg:ml-64">
            <Header />
            
            <div className="flex-1 overflow-y-auto">
              <div className="p-4 lg:p-6 pb-20 lg:pb-6">
                {children}
              </div>
            </div>
          </main>
        </div>
        
        <MobileNav />
      </body>
    </html>
  );
}
