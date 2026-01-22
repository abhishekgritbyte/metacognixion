// =============================================================================
// FILE: app/admin/security/page.tsx
// Security Center — Audit & Access Control
// MetaCognixion God Mode — Sentinel Security
// =============================================================================

import React from 'react';
import Link from 'next/link';
import prisma from '@/lib/db';

async function getSecurityData() {
  const now = new Date();
  const twentyFourHoursAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);
  const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

  const [totalEvents, recentEvents, errorEvents, recentErrors, eventsByType] = await Promise.all([
    prisma.eventLog.count(),
    prisma.eventLog.count({ where: { createdAt: { gte: twentyFourHoursAgo } } }),
    prisma.eventLog.count({ where: { eventType: 'error' } }),
    prisma.eventLog.findMany({ where: { eventType: 'error', createdAt: { gte: sevenDaysAgo } }, orderBy: { createdAt: 'desc' }, take: 20 }),
    prisma.eventLog.groupBy({ by: ['eventType'], _count: { eventType: true }, where: { createdAt: { gte: sevenDaysAgo } } }),
  ]);

  return {
    stats: { totalEvents, recentEvents, errorEvents, errorRate: totalEvents > 0 ? ((errorEvents / totalEvents) * 100).toFixed(2) : '0' },
    recentErrors,
    eventsByType: eventsByType.map(e => ({ type: e.eventType, count: e._count.eventType })),
  };
}

function EventIcon({ type }: { type: string }) {
  const icons: Record<string, string> = { lead_created: '👤', conversation_started: '💬', booking_confirmed: '✅', ghl_contact_created: '🔗', error: '⚠️' };
  return <span className="text-lg">{icons[type] || '📋'}</span>;
}

export default async function SecurityPage() {
  const data = await getSecurityData();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-bold text-white">Security Center</h1><p className="text-slate-400">System security, audit logs, and access control</p></div>
        <div className="flex items-center gap-3">
          <Link href="/admin/security/audit" className="px-4 py-2 text-sm font-medium bg-slate-800 border border-slate-700 rounded-lg text-slate-300 hover:border-slate-600">Full Audit Log</Link>
          <button className="px-4 py-2 text-sm font-medium bg-violet-600 hover:bg-violet-500 rounded-lg text-white">Export Report</button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6"><p className="text-3xl font-bold text-white">{data.stats.totalEvents.toLocaleString()}</p><p className="text-sm text-slate-400">Total Events</p></div>
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6"><p className="text-3xl font-bold text-emerald-400">{data.stats.recentEvents}</p><p className="text-sm text-slate-400">Last 24 Hours</p></div>
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6"><p className="text-3xl font-bold text-amber-400">{data.stats.errorEvents}</p><p className="text-sm text-slate-400">Total Errors</p></div>
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6"><p className="text-3xl font-bold text-red-400">{data.stats.errorRate}%</p><p className="text-sm text-slate-400">Error Rate</p></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Event Distribution */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl">
          <div className="px-6 py-4 border-b border-slate-800"><h3 className="font-semibold text-white">Event Distribution (7 days)</h3></div>
          <div className="p-6 space-y-3">
            {data.eventsByType.sort((a, b) => b.count - a.count).map((event) => {
              const max = Math.max(...data.eventsByType.map(e => e.count), 1);
              return (
                <div key={event.type} className="flex items-center gap-3">
                  <EventIcon type={event.type} />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1"><span className="text-sm text-slate-300">{event.type.replace(/_/g, ' ')}</span><span className="text-sm text-slate-400">{event.count}</span></div>
                    <div className="w-full bg-slate-800 rounded-full h-2"><div className="h-full bg-violet-600 rounded-full" style={{ width: `${(event.count / max) * 100}%` }}></div></div>
                  </div>
                </div>
              );
            })}
            {data.eventsByType.length === 0 && <p className="text-sm text-slate-500 text-center py-4">No events recorded</p>}
          </div>
        </div>

        {/* Recent Errors */}
        <div className="lg:col-span-2 bg-slate-900/50 border border-slate-800 rounded-xl">
          <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between"><h3 className="font-semibold text-white">Recent Errors</h3><span className="px-2 py-0.5 text-xs bg-red-500/20 text-red-400 rounded">{data.recentErrors.length} errors</span></div>
          <div className="p-6 space-y-3 max-h-80 overflow-y-auto">
            {data.recentErrors.map((error) => (
              <div key={error.id} className="p-3 bg-red-950/20 border border-red-900/30 rounded-lg">
                <div className="flex items-start justify-between"><p className="text-sm text-red-400 font-mono">{error.error || 'Unknown error'}</p><span className="text-xs text-slate-500">{new Date(error.createdAt).toLocaleString()}</span></div>
                {error.sessionId && <p className="text-xs text-slate-500 mt-1">Session: {error.sessionId.substring(0, 20)}...</p>}
              </div>
            ))}
            {data.recentErrors.length === 0 && <p className="text-sm text-emerald-400 text-center py-8">✓ No errors in the last 7 days</p>}
          </div>
        </div>
      </div>

      {/* Access Control */}
      <div className="bg-slate-900/50 border border-slate-800 rounded-xl">
        <div className="px-6 py-4 border-b border-slate-800"><h3 className="font-semibold text-white">Access Control & API Keys</h3></div>
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-slate-800/50 rounded-lg">
              <div className="flex items-center justify-between mb-2"><span className="text-white font-medium">Allowed Origins (CORS)</span><button className="text-sm text-violet-400 hover:text-violet-300">Edit</button></div>
              <div className="space-y-1 text-sm text-slate-400">
                <p>• https://www.metacognixion.com</p>
                <p>• https://metacognixion.webflow.io</p>
              </div>
            </div>
            <div className="p-4 bg-slate-800/50 rounded-lg">
              <div className="flex items-center justify-between mb-2"><span className="text-white font-medium">API Keys</span><button className="text-sm text-violet-400 hover:text-violet-300">Manage</button></div>
              <div className="space-y-1 text-sm">
                <div className="flex items-center justify-between"><span className="text-slate-400">Production Key</span><span className="text-emerald-400">Active</span></div>
                <div className="flex items-center justify-between"><span className="text-slate-400">Test Key</span><span className="text-amber-400">Limited</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Admin Users */}
      <div className="bg-slate-900/50 border border-slate-800 rounded-xl">
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between"><h3 className="font-semibold text-white">Admin Users</h3><button className="px-3 py-1.5 text-sm bg-violet-600 hover:bg-violet-500 rounded-lg text-white">+ Add User</button></div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead><tr className="border-b border-slate-800"><th className="text-left text-xs font-medium text-slate-400 uppercase px-6 py-3">User</th><th className="text-left text-xs font-medium text-slate-400 uppercase px-6 py-3">Role</th><th className="text-left text-xs font-medium text-slate-400 uppercase px-6 py-3">Status</th><th className="text-left text-xs font-medium text-slate-400 uppercase px-6 py-3">Last Login</th><th className="text-left text-xs font-medium text-slate-400 uppercase px-6 py-3">Actions</th></tr></thead>
            <tbody className="divide-y divide-slate-800">
              <tr className="hover:bg-slate-800/30">
                <td className="px-6 py-4"><div className="flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-violet-500/20 flex items-center justify-center text-violet-400 font-bold">SA</div><div><p className="text-white">Super Admin</p><p className="text-xs text-slate-500">admin@metacognixion.com</p></div></div></td>
                <td className="px-6 py-4"><span className="px-2 py-0.5 text-xs bg-violet-500/20 text-violet-400 rounded">SUPER_ADMIN</span></td>
                <td className="px-6 py-4"><span className="px-2 py-0.5 text-xs bg-emerald-500/20 text-emerald-400 rounded">Active</span></td>
                <td className="px-6 py-4 text-sm text-slate-400">Today, 10:30 AM</td>
                <td className="px-6 py-4"><button className="text-sm text-slate-400 hover:text-white">Edit</button></td>
              </tr>
              <tr className="hover:bg-slate-800/30">
                <td className="px-6 py-4"><div className="flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold">OP</div><div><p className="text-white">Site Operator</p><p className="text-xs text-slate-500">operator@metacognixion.com</p></div></div></td>
                <td className="px-6 py-4"><span className="px-2 py-0.5 text-xs bg-emerald-500/20 text-emerald-400 rounded">OPERATOR</span></td>
                <td className="px-6 py-4"><span className="px-2 py-0.5 text-xs bg-emerald-500/20 text-emerald-400 rounded">Active</span></td>
                <td className="px-6 py-4 text-sm text-slate-400">Yesterday, 3:45 PM</td>
                <td className="px-6 py-4"><button className="text-sm text-slate-400 hover:text-white">Edit</button></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Security Checklist */}
      <div className="bg-slate-900/50 border border-slate-800 rounded-xl">
        <div className="px-6 py-4 border-b border-slate-800"><h3 className="font-semibold text-white">Security Checklist</h3></div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { name: 'Rate Limiting', status: true, desc: 'API rate limits configured' },
            { name: 'CORS Protection', status: true, desc: 'Origins whitelist active' },
            { name: 'Input Validation', status: true, desc: 'Zod schemas on all endpoints' },
            { name: 'PII Encryption', status: true, desc: 'Data encrypted at rest' },
            { name: 'Audit Logging', status: true, desc: 'All actions tracked' },
            { name: 'SSL/TLS', status: true, desc: 'HTTPS enforced' },
            { name: 'API Key Rotation', status: false, desc: 'Rotate keys quarterly' },
            { name: '2FA for Admins', status: false, desc: 'Enable two-factor auth' },
          ].map((item) => (
            <div key={item.name} className="flex items-center gap-3 p-3 bg-slate-800/30 rounded-lg">
              <span className={`text-lg ${item.status ? 'text-emerald-400' : 'text-amber-400'}`}>{item.status ? '✓' : '○'}</span>
              <div><p className="text-white">{item.name}</p><p className="text-xs text-slate-500">{item.desc}</p></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
