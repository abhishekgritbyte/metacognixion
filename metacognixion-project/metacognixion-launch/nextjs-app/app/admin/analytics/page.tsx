// =============================================================================
// FILE: app/admin/analytics/page.tsx
// Analytics Dashboard — Performance Intelligence
// MetaCognixion God Mode — Data Insights
// =============================================================================

import React from 'react';
import Link from 'next/link';
import prisma from '@/lib/db';

async function getAnalytics() {
  const now = new Date();
  const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
  const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

  // Daily leads for last 30 days
  const dailyLeads = await prisma.$queryRaw<{ date: Date; count: bigint }[]>`
    SELECT DATE(created_at) as date, COUNT(*) as count 
    FROM "Lead" 
    WHERE created_at >= ${thirtyDaysAgo}
    GROUP BY DATE(created_at) 
    ORDER BY date ASC
  `;

  // Get all key metrics
  const [
    totalLeads, weekLeads, monthLeads,
    totalConversations, convertedConversations,
    totalBookings, emergencyCount, govCount,
    leadsBySource, leadsByIndustry, leadsByService,
  ] = await Promise.all([
    prisma.lead.count(),
    prisma.lead.count({ where: { createdAt: { gte: sevenDaysAgo } } }),
    prisma.lead.count({ where: { createdAt: { gte: thirtyDaysAgo } } }),
    prisma.conversation.count(),
    prisma.conversation.count({ where: { convertedToLead: true } }),
    prisma.booking.count(),
    prisma.lead.count({ where: { leadType: 'emergency' } }),
    prisma.lead.count({ where: { leadType: 'government' } }),
    prisma.lead.groupBy({ by: ['source'], _count: { source: true }, orderBy: { _count: { source: 'desc' } }, take: 5 }),
    prisma.lead.groupBy({ by: ['industry'], _count: { industry: true }, where: { industry: { not: null } } }),
    prisma.lead.findMany({ select: { serviceInterest: true } }),
  ]);

  // Calculate service interest distribution
  const serviceCount: Record<string, number> = {};
  leadsByService.forEach(lead => {
    lead.serviceInterest.forEach(service => {
      serviceCount[service] = (serviceCount[service] || 0) + 1;
    });
  });

  const conversionRate = totalConversations > 0 ? ((convertedConversations / totalConversations) * 100).toFixed(1) : '0';
  const avgLeadsPerDay = monthLeads > 0 ? (monthLeads / 30).toFixed(1) : '0';

  return {
    overview: { totalLeads, weekLeads, monthLeads, totalConversations, convertedConversations, totalBookings, emergencyCount, govCount, conversionRate, avgLeadsPerDay },
    dailyLeads: dailyLeads.map(d => ({ date: d.date.toISOString().split('T')[0], count: Number(d.count) })),
    sources: leadsBySource.map(s => ({ source: s.source || 'Direct', count: s._count.source })),
    industries: leadsByIndustry.map(i => ({ industry: i.industry!, count: i._count.industry })),
    services: Object.entries(serviceCount).map(([service, count]) => ({ service, count })).sort((a, b) => b.count - a.count),
  };
}

function StatCard({ title, value, subtitle, icon, color = 'violet' }: { title: string; value: string | number; subtitle?: string; icon: string; color?: string }) {
  const colorClasses: Record<string, string> = {
    violet: 'from-violet-900/30 to-violet-950/30 border-violet-800/30',
    emerald: 'from-emerald-900/30 to-emerald-950/30 border-emerald-800/30',
    amber: 'from-amber-900/30 to-amber-950/30 border-amber-800/30',
    red: 'from-red-900/30 to-red-950/30 border-red-800/30',
    cyan: 'from-cyan-900/30 to-cyan-950/30 border-cyan-800/30',
  };
  return (
    <div className={`bg-gradient-to-br ${colorClasses[color]} border rounded-xl p-6`}>
      <div className="flex items-start justify-between mb-2">
        <span className="text-2xl">{icon}</span>
      </div>
      <p className="text-3xl font-bold text-white">{value}</p>
      <p className="text-sm text-slate-400">{title}</p>
      {subtitle && <p className="text-xs text-slate-500 mt-1">{subtitle}</p>}
    </div>
  );
}

function BarChart({ data, labelKey, valueKey, maxBars = 10 }: { data: Record<string, any>[]; labelKey: string; valueKey: string; maxBars?: number }) {
  const items = data.slice(0, maxBars);
  const max = Math.max(...items.map(d => d[valueKey]), 1);
  
  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <div key={i} className="flex items-center gap-3">
          <span className="text-sm text-slate-400 w-32 truncate capitalize">{String(item[labelKey]).replace(/_/g, ' ')}</span>
          <div className="flex-1 bg-slate-800 rounded-full h-6 overflow-hidden">
            <div className="h-full bg-gradient-to-r from-violet-600 to-fuchsia-500 rounded-full flex items-center justify-end px-2" style={{ width: `${(item[valueKey] / max) * 100}%` }}>
              <span className="text-xs text-white font-medium">{item[valueKey]}</span>
            </div>
          </div>
        </div>
      ))}
      {data.length === 0 && <p className="text-sm text-slate-500 text-center py-4">No data available</p>}
    </div>
  );
}

function MiniChart({ data }: { data: { date: string; count: number }[] }) {
  const max = Math.max(...data.map(d => d.count), 1);
  const recent = data.slice(-14); // Last 14 days
  
  return (
    <div className="flex items-end gap-1 h-24">
      {recent.map((d, i) => (
        <div key={i} className="flex-1 flex flex-col items-center gap-1">
          <div className="w-full bg-violet-600/80 rounded-t transition-all hover:bg-violet-500" style={{ height: `${Math.max((d.count / max) * 100, 5)}%` }} title={`${d.date}: ${d.count} leads`}></div>
        </div>
      ))}
    </div>
  );
}

export default async function AnalyticsPage() {
  const data = await getAnalytics();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Analytics</h1>
          <p className="text-slate-400">Performance metrics and business intelligence</p>
        </div>
        <div className="flex items-center gap-3">
          <select className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-sm text-white">
            <option>Last 30 days</option>
            <option>Last 7 days</option>
            <option>Last 90 days</option>
            <option>This year</option>
          </select>
          <button className="px-4 py-2 text-sm font-medium bg-slate-800 border border-slate-700 rounded-lg text-slate-300 hover:border-slate-600">Export Report</button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Leads" value={data.overview.totalLeads} subtitle="All time" icon="👥" color="violet" />
        <StatCard title="This Week" value={data.overview.weekLeads} subtitle="Last 7 days" icon="📈" color="emerald" />
        <StatCard title="Conversion Rate" value={`${data.overview.conversionRate}%`} subtitle="Chat → Lead" icon="🎯" color="cyan" />
        <StatCard title="Total Bookings" value={data.overview.totalBookings} subtitle="Meetings scheduled" icon="📅" color="amber" />
      </div>

      {/* Lead Type Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-red-950/20 border border-red-900/30 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div><span className="text-2xl">🚨</span><p className="text-sm text-red-400 mt-1">Emergency Leads</p></div>
            <p className="text-4xl font-bold text-white">{data.overview.emergencyCount}</p>
          </div>
          <p className="text-xs text-red-300/60 mt-2">{data.overview.totalLeads > 0 ? ((data.overview.emergencyCount / data.overview.totalLeads) * 100).toFixed(1) : 0}% of total</p>
        </div>
        <div className="bg-amber-950/20 border border-amber-900/30 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div><span className="text-2xl">🏛️</span><p className="text-sm text-amber-400 mt-1">Government Leads</p></div>
            <p className="text-4xl font-bold text-white">{data.overview.govCount}</p>
          </div>
          <p className="text-xs text-amber-300/60 mt-2">{data.overview.totalLeads > 0 ? ((data.overview.govCount / data.overview.totalLeads) * 100).toFixed(1) : 0}% of total</p>
        </div>
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div><span className="text-2xl">📋</span><p className="text-sm text-slate-400 mt-1">Standard Leads</p></div>
            <p className="text-4xl font-bold text-white">{data.overview.totalLeads - data.overview.emergencyCount - data.overview.govCount}</p>
          </div>
          <p className="text-xs text-slate-500 mt-2">Discovery track</p>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Daily Leads Trend */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-white">Lead Trend</h3>
              <p className="text-sm text-slate-400">Last 14 days</p>
            </div>
            <span className="text-2xl font-bold text-violet-400">{data.overview.avgLeadsPerDay}/day avg</span>
          </div>
          <MiniChart data={data.dailyLeads} />
          <div className="flex justify-between mt-2 text-xs text-slate-500">
            <span>{data.dailyLeads[data.dailyLeads.length - 14]?.date || ''}</span>
            <span>{data.dailyLeads[data.dailyLeads.length - 1]?.date || ''}</span>
          </div>
        </div>

        {/* Conversion Funnel */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-6">Conversion Funnel</h3>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-full bg-slate-800 rounded-lg h-12 overflow-hidden">
                <div className="h-full bg-violet-600 flex items-center px-4" style={{ width: '100%' }}><span className="text-white font-medium">Conversations: {data.overview.totalConversations}</span></div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-full bg-slate-800 rounded-lg h-12 overflow-hidden">
                <div className="h-full bg-emerald-600 flex items-center px-4" style={{ width: `${data.overview.totalConversations > 0 ? (data.overview.convertedConversations / data.overview.totalConversations) * 100 : 0}%` }}><span className="text-white font-medium">Leads: {data.overview.convertedConversations}</span></div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-full bg-slate-800 rounded-lg h-12 overflow-hidden">
                <div className="h-full bg-amber-600 flex items-center px-4" style={{ width: `${data.overview.totalConversations > 0 ? (data.overview.totalBookings / data.overview.totalConversations) * 100 : 0}%` }}><span className="text-white font-medium">Bookings: {data.overview.totalBookings}</span></div>
              </div>
            </div>
          </div>
        </div>

        {/* Service Interest */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-6">Services of Interest</h3>
          <BarChart data={data.services} labelKey="service" valueKey="count" />
        </div>

        {/* Industry Distribution */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-6">Industry Distribution</h3>
          <BarChart data={data.industries} labelKey="industry" valueKey="count" />
        </div>

        {/* Traffic Sources */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-6">Traffic Sources</h3>
          <BarChart data={data.sources} labelKey="source" valueKey="count" />
        </div>

        {/* Quick Actions */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-6">Quick Reports</h3>
          <div className="space-y-3">
            <Link href="/admin/analytics/atlas" className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg hover:bg-slate-800 transition-colors">
              <div className="flex items-center gap-3"><span className="text-xl">🤖</span><span className="text-slate-300">Atlas AI Performance</span></div>
              <span className="text-slate-500">→</span>
            </Link>
            <Link href="/admin/analytics/funnel" className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg hover:bg-slate-800 transition-colors">
              <div className="flex items-center gap-3"><span className="text-xl">🔻</span><span className="text-slate-300">Funnel Analysis</span></div>
              <span className="text-slate-500">→</span>
            </Link>
            <Link href="/admin/leads?filter=emergency" className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg hover:bg-slate-800 transition-colors">
              <div className="flex items-center gap-3"><span className="text-xl">🚨</span><span className="text-slate-300">Emergency Pipeline</span></div>
              <span className="text-slate-500">→</span>
            </Link>
            <Link href="/admin/bookings?filter=upcoming" className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg hover:bg-slate-800 transition-colors">
              <div className="flex items-center gap-3"><span className="text-xl">📅</span><span className="text-slate-300">Upcoming Meetings</span></div>
              <span className="text-slate-500">→</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
