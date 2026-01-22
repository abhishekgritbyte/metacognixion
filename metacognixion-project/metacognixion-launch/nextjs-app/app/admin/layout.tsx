// =============================================================================
// FILE: app/admin/layout.tsx
// Admin Dashboard Layout — God Mode Shell
// MetaCognixion Operator Control Center
// =============================================================================

import React from 'react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';

// -----------------------------------------------------------------------------
// NAVIGATION CONFIGURATION
// -----------------------------------------------------------------------------

interface NavItem {
  label: string;
  href: string;
  icon: string;
  permission?: string;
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
      { label: 'Leads', href: '/admin/leads', icon: '👥', permission: 'leads:read' },
      { label: 'Conversations', href: '/admin/conversations', icon: '💬', permission: 'conversations:read' },
      { label: 'Bookings', href: '/admin/bookings', icon: '📅', permission: 'bookings:read' },
    ],
  },
  {
    title: 'Intelligence',
    items: [
      { label: 'Analytics', href: '/admin/analytics', icon: '📈', permission: 'analytics:read' },
      { label: 'Atlas Performance', href: '/admin/analytics/atlas', icon: '🤖' },
      { label: 'Funnel Analysis', href: '/admin/analytics/funnel', icon: '🔻' },
    ],
  },
  {
    title: 'System',
    items: [
      { label: 'Settings', href: '/admin/settings', icon: '⚙️', permission: 'settings:read' },
      { label: 'Integrations', href: '/admin/settings/integrations', icon: '🔌' },
      { label: 'Security', href: '/admin/security', icon: '🛡️', permission: 'security:read' },
      { label: 'Audit Log', href: '/admin/security/audit', icon: '📋', permission: 'security:audit' },
    ],
  },
];

// -----------------------------------------------------------------------------
// ADMIN LAYOUT COMPONENT
// -----------------------------------------------------------------------------

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Check for admin session
  const cookieStore = cookies();
  const sessionCookie = cookieStore.get('mcx_admin_session');
  
  // For demo purposes, we'll allow access without auth
  // In production, redirect to login if no session
  // if (!sessionCookie) {
  //   redirect('/admin/login');
  // }

  return (
    <html lang="en">
      <head>
        <title>MetaCognixion Admin — God Mode</title>
        <meta name="robots" content="noindex, nofollow" />
      </head>
      <body className="bg-slate-950 text-white">
        <div className="flex h-screen overflow-hidden">
          {/* Sidebar */}
          <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col">
            {/* Logo */}
            <div className="p-4 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-xl">
                  ♾️
                </div>
                <div>
                  <h1 className="font-bold text-white">MetaCognixion</h1>
                  <p className="text-xs text-slate-400">God Mode • Admin</p>
                </div>
              </div>
            </div>
            
            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto py-4">
              {navigation.map((section) => (
                <div key={section.title} className="mb-6">
                  <h2 className="px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                    {section.title}
                  </h2>
                  <ul className="space-y-1">
                    {section.items.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className="flex items-center gap-3 px-4 py-2 text-sm text-slate-300 hover:text-white hover:bg-slate-800/50 transition-colors"
                        >
                          <span className="text-lg">{item.icon}</span>
                          <span>{item.label}</span>
                          {item.badge && (
                            <span className="ml-auto bg-violet-500/20 text-violet-300 text-xs px-2 py-0.5 rounded-full">
                              {item.badge}
                            </span>
                          )}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
            
            {/* User section */}
            <div className="p-4 border-t border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-400 flex items-center justify-center text-sm font-bold text-slate-900">
                  OP
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">Operator</p>
                  <p className="text-xs text-slate-400 truncate">operator@metacognixion.com</p>
                </div>
                <button className="text-slate-400 hover:text-white">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                </button>
              </div>
            </div>
          </aside>
          
          {/* Main content */}
          <main className="flex-1 overflow-y-auto">
            {/* Top header */}
            <header className="sticky top-0 z-10 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
              <div className="flex items-center justify-between px-6 py-4">
                <div className="flex items-center gap-4">
                  <h1 className="text-xl font-semibold text-white">Admin Dashboard</h1>
                  <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 text-xs font-medium rounded-full border border-emerald-500/20">
                    Live
                  </span>
                </div>
                
                <div className="flex items-center gap-4">
                  {/* Quick search */}
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search leads, conversations..."
                      className="w-64 bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-2 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-violet-500"
                    />
                    <kbd className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-500 bg-slate-700 px-1.5 py-0.5 rounded">
                      ⌘K
                    </kbd>
                  </div>
                  
                  {/* Notifications */}
                  <button className="relative p-2 text-slate-400 hover:text-white">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                    </svg>
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                  </button>
                  
                  {/* Quick actions */}
                  <button className="bg-violet-600 hover:bg-violet-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                    + New Lead
                  </button>
                </div>
              </div>
            </header>
            
            {/* Page content */}
            <div className="p-6">
              {children}
            </div>
          </main>
        </div>
      </body>
    </html>
  );
}
