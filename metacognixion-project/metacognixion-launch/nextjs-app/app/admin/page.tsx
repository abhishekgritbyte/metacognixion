// =============================================================================
// FILE: app/admin/page.tsx
// Admin Dashboard — Main Overview
// MetaCognixion God Mode — Omniscient Dashboard
// =============================================================================

import React from 'react';
import Link from 'next/link';
import prisma from '@/lib/db';

// -----------------------------------------------------------------------------
// DATA FETCHING
// -----------------------------------------------------------------------------

async function getDashboardStats() {
  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const weekStart = new Date(todayStart);
  weekStart.setDate(weekStart.getDate() - 7);
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  
  const [
    totalLeads,
    todayLeads,
    weekLeads,
    monthLeads,
    emergencyLeads,
    governmentLeads,
    totalConversations,
    activeConversations,
    totalBookings,
    upcomingBookings,
    recentLeads,
    recentEvents,
    leadsByStatus,
    leadsByType,
  ] = await Promise.all([
    // Lead counts
    prisma.lead.count(),
    prisma.lead.count({ where: { createdAt: { gte: todayStart } } }),
    prisma.lead.count({ where: { createdAt: { gte: weekStart } } }),
    prisma.lead.count({ where: { createdAt: { gte: monthStart } } }),
    prisma.lead.count({ where: { leadType: 'emergency' } }),
    prisma.lead.count({ where: { leadType: 'government' } }),
    
    // Conversation counts
    prisma.conversation.count(),
    prisma.conversation.count({ where: { isComplete: false } }),
    
    // Booking counts
    prisma.booking.count(),
    prisma.booking.count({ where: { startTime: { gte: now }, status: 'confirmed' } }),
    
    // Recent leads
    prisma.lead.findMany({
      take: 10,
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        company: true,
        leadType: true,
        status: true,
        priority: true,
        createdAt: true,
        serviceInterest: true,
      },
    }),
    
    // Recent events
    prisma.eventLog.findMany({
      take: 20,
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        eventType: true,
        createdAt: true,
        leadId: true,
        sessionId: true,
      },
    }),
    
    // Leads by status
    prisma.lead.groupBy({
      by: ['status'],
      _count: { status: true },
    }),
    
    // Leads by type
    prisma.lead.groupBy({
      by: ['leadType'],
      _count: { leadType: true },
    }),
  ]);
  
  // Calculate conversion rate
  const convertedConversations = await prisma.conversation.count({ where: { convertedToLead: true } });
  const conversionRate = totalConversations > 0 
    ? ((convertedConversations / totalConversations) * 100).toFixed(1) 
    : '0.0';
  
  return {
    totals: {
      leads: totalLeads,
      todayLeads,
      weekLeads,
      monthLeads,
      emergencyLeads,
      governmentLeads,
      conversations: totalConversations,
      activeConversations,
      bookings: totalBookings,
      upcomingBookings,
      conversionRate,
    },
    recentLeads,
    recentEvents,
    leadsByStatus: leadsByStatus.reduce((acc, item) => {
      acc[item.status] = item._count.status;
      return acc;
    }, {} as Record<string, number>),
    leadsByType: leadsByType.reduce((acc, item) => {
      acc[item.leadType] = item._count.leadType;
      return acc;
    }, {} as Record<string, number>),
  };
}

// -----------------------------------------------------------------------------
// COMPONENTS
// -----------------------------------------------------------------------------

function StatCard({ 
  title, 
  value, 
  change, 
  changeType = 'neutral',
  icon,
  href,
}: { 
  title: string; 
  value: string | number; 
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  icon: string;
  href?: string;
}) {
  const changeColors = {
    positive: 'text-emerald-400',
    negative: 'text-red-400',
    neutral: 'text-slate-400',
  };
  
  const content = (
    <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 hover:border-slate-700 transition-colors">
      <div className="flex items-start justify-between mb-4">
        <span className="text-3xl">{icon}</span>
        {change && (
          <span className={`text-sm font-medium ${changeColors[changeType]}`}>
            {change}
          </span>
        )}
      </div>
      <p className="text-3xl font-bold text-white mb-1">{value}</p>
      <p className="text-sm text-slate-400">{title}</p>
    </div>
  );
  
  if (href) {
    return <Link href={href}>{content}</Link>;
  }
  
  return content;
}

function LeadTypeIndicator({ type }: { type: string }) {
  const colors: Record<string, string> = {
    emergency: 'bg-red-500/10 text-red-400 border-red-500/20',
    government: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    standard: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
  };
  
  return (
    <span className={`px-2 py-0.5 text-xs font-medium rounded-full border ${colors[type] || colors.standard}`}>
      {type}
    </span>
  );
}

function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    new: 'bg-blue-500/10 text-blue-400',
    qualified: 'bg-emerald-500/10 text-emerald-400',
    contacted: 'bg-violet-500/10 text-violet-400',
    meeting_scheduled: 'bg-amber-500/10 text-amber-400',
    proposal_sent: 'bg-cyan-500/10 text-cyan-400',
    won: 'bg-green-500/10 text-green-400',
    lost: 'bg-red-500/10 text-red-400',
  };
  
  return (
    <span className={`px-2 py-0.5 text-xs font-medium rounded ${colors[status] || colors.new}`}>
      {status.replace(/_/g, ' ')}
    </span>
  );
}

function EventIcon({ type }: { type: string }) {
  const icons: Record<string, string> = {
    lead_created: '👤',
    conversation_started: '💬',
    conversation_ended: '✓',
    booking_created: '📅',
    booking_confirmed: '✅',
    ghl_contact_created: '🔗',
    ghl_opportunity_created: '💼',
    email_sent: '📧',
    sms_sent: '📱',
    error: '⚠️',
  };
  
  return <span className="text-lg">{icons[type] || '📋'}</span>;
}

// -----------------------------------------------------------------------------
// MAIN PAGE
// -----------------------------------------------------------------------------

export default async function AdminDashboardPage() {
  const stats = await getDashboardStats();
  
  return (
    <div className="space-y-8">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Dashboard Overview</h1>
          <p className="text-slate-400">Real-time metrics and activity for MetaCognixion Atlas</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-400">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
          Last updated: {new Date().toLocaleTimeString()}
        </div>
      </div>
      
      {/* Primary stats grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Leads"
          value={stats.totals.leads}
          change={`+${stats.totals.todayLeads} today`}
          changeType="positive"
          icon="👥"
          href="/admin/leads"
        />
        <StatCard
          title="Conversations"
          value={stats.totals.conversations}
          change={`${stats.totals.activeConversations} active`}
          changeType="neutral"
          icon="💬"
          href="/admin/conversations"
        />
        <StatCard
          title="Bookings"
          value={stats.totals.bookings}
          change={`${stats.totals.upcomingBookings} upcoming`}
          changeType="neutral"
          icon="📅"
          href="/admin/bookings"
        />
        <StatCard
          title="Conversion Rate"
          value={`${stats.totals.conversionRate}%`}
          change="Chat → Lead"
          changeType="positive"
          icon="📈"
          href="/admin/analytics"
        />
      </div>
      
      {/* Secondary stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-red-900/30 to-red-950/30 border border-red-800/30 rounded-xl p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-red-400 font-medium">🚨 Emergency Leads</span>
            <span className="text-2xl font-bold text-white">{stats.totals.emergencyLeads}</span>
          </div>
          <p className="text-sm text-red-300/70">High priority — 72hr response required</p>
        </div>
        
        <div className="bg-gradient-to-br from-amber-900/30 to-amber-950/30 border border-amber-800/30 rounded-xl p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-amber-400 font-medium">🏛️ Government Leads</span>
            <span className="text-2xl font-bold text-white">{stats.totals.governmentLeads}</span>
          </div>
          <p className="text-sm text-amber-300/70">Procurement & compliance track</p>
        </div>
        
        <div className="bg-gradient-to-br from-violet-900/30 to-violet-950/30 border border-violet-800/30 rounded-xl p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-violet-400 font-medium">📊 This Week</span>
            <span className="text-2xl font-bold text-white">{stats.totals.weekLeads}</span>
          </div>
          <p className="text-sm text-violet-300/70">New leads (last 7 days)</p>
        </div>
      </div>
      
      {/* Main content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent leads table */}
        <div className="lg:col-span-2 bg-slate-900/50 border border-slate-800 rounded-xl">
          <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">Recent Leads</h2>
            <Link href="/admin/leads" className="text-sm text-violet-400 hover:text-violet-300">
              View all →
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-800">
                  <th className="text-left text-xs font-medium text-slate-400 uppercase tracking-wider px-6 py-3">Lead</th>
                  <th className="text-left text-xs font-medium text-slate-400 uppercase tracking-wider px-6 py-3">Type</th>
                  <th className="text-left text-xs font-medium text-slate-400 uppercase tracking-wider px-6 py-3">Status</th>
                  <th className="text-left text-xs font-medium text-slate-400 uppercase tracking-wider px-6 py-3">Created</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {stats.recentLeads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-slate-800/30 transition-colors">
                    <td className="px-6 py-4">
                      <Link href={`/admin/leads/${lead.id}`} className="block">
                        <p className="font-medium text-white">
                          {lead.firstName || lead.lastName 
                            ? `${lead.firstName || ''} ${lead.lastName || ''}`.trim()
                            : lead.email || 'Unknown'}
                        </p>
                        <p className="text-sm text-slate-400">{lead.company || 'No company'}</p>
                      </Link>
                    </td>
                    <td className="px-6 py-4">
                      <LeadTypeIndicator type={lead.leadType} />
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge status={lead.status} />
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-400">
                      {new Date(lead.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
                {stats.recentLeads.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-6 py-8 text-center text-slate-400">
                      No leads yet. Atlas is waiting for visitors.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
        
        {/* Activity feed */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl">
          <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">Activity Feed</h2>
            <Link href="/admin/security/audit" className="text-sm text-violet-400 hover:text-violet-300">
              Full log →
            </Link>
          </div>
          <div className="p-4 space-y-4 max-h-96 overflow-y-auto">
            {stats.recentEvents.map((event) => (
              <div key={event.id} className="flex items-start gap-3">
                <EventIcon type={event.eventType} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white">
                    {event.eventType.replace(/_/g, ' ')}
                  </p>
                  <p className="text-xs text-slate-400">
                    {new Date(event.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
            {stats.recentEvents.length === 0 && (
              <p className="text-center text-slate-400 py-8">No recent activity</p>
            )}
          </div>
        </div>
      </div>
      
      {/* Lead funnel visualization */}
      <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
        <h2 className="text-lg font-semibold text-white mb-6">Lead Pipeline</h2>
        <div className="flex items-center justify-between gap-4">
          {['new', 'qualified', 'contacted', 'meeting_scheduled', 'proposal_sent', 'won'].map((status, index) => {
            const count = stats.leadsByStatus[status] || 0;
            const maxCount = Math.max(...Object.values(stats.leadsByStatus), 1);
            const percentage = (count / maxCount) * 100;
            
            return (
              <div key={status} className="flex-1 text-center">
                <div className="relative mb-2">
                  <div className="h-24 bg-slate-800 rounded-lg overflow-hidden">
                    <div 
                      className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-violet-600 to-violet-400 transition-all duration-500"
                      style={{ height: `${Math.max(percentage, 10)}%` }}
                    ></div>
                  </div>
                </div>
                <p className="text-2xl font-bold text-white">{count}</p>
                <p className="text-xs text-slate-400 capitalize">{status.replace(/_/g, ' ')}</p>
              </div>
            );
          })}
        </div>
      </div>
      
      {/* Quick actions */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Link 
          href="/admin/leads?filter=emergency"
          className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 hover:border-red-500/50 transition-colors group"
        >
          <div className="flex items-center gap-3">
            <span className="text-2xl">🚨</span>
            <div>
              <p className="font-medium text-white group-hover:text-red-400 transition-colors">Emergency Queue</p>
              <p className="text-sm text-slate-400">Handle urgent leads</p>
            </div>
          </div>
        </Link>
        
        <Link 
          href="/admin/bookings?filter=upcoming"
          className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 hover:border-amber-500/50 transition-colors group"
        >
          <div className="flex items-center gap-3">
            <span className="text-2xl">📅</span>
            <div>
              <p className="font-medium text-white group-hover:text-amber-400 transition-colors">Upcoming Meetings</p>
              <p className="text-sm text-slate-400">Prepare for calls</p>
            </div>
          </div>
        </Link>
        
        <Link 
          href="/admin/analytics"
          className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 hover:border-emerald-500/50 transition-colors group"
        >
          <div className="flex items-center gap-3">
            <span className="text-2xl">📊</span>
            <div>
              <p className="font-medium text-white group-hover:text-emerald-400 transition-colors">Analytics</p>
              <p className="text-sm text-slate-400">Performance metrics</p>
            </div>
          </div>
        </Link>
        
        <Link 
          href="/admin/settings"
          className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 hover:border-violet-500/50 transition-colors group"
        >
          <div className="flex items-center gap-3">
            <span className="text-2xl">⚙️</span>
            <div>
              <p className="font-medium text-white group-hover:text-violet-400 transition-colors">Settings</p>
              <p className="text-sm text-slate-400">Configure Atlas</p>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}
