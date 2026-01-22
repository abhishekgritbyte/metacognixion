// =============================================================================
// FILE: app/admin/bookings/page.tsx
// Bookings Management — Calendar & Meeting Control
// MetaCognixion God Mode — Booking Operations
// =============================================================================

import React from 'react';
import Link from 'next/link';
import prisma from '@/lib/db';

interface BookingsPageProps {
  searchParams: { page?: string; filter?: string; type?: string };
}

async function getBookings(params: BookingsPageProps['searchParams']) {
  const page = parseInt(params.page || '1');
  const limit = 25;
  const skip = (page - 1) * limit;
  const now = new Date();
  
  const where: any = {};
  if (params.filter === 'upcoming') { where.startTime = { gte: now }; where.status = 'confirmed'; }
  if (params.filter === 'past') { where.startTime = { lt: now }; }
  if (params.filter === 'cancelled') { where.status = 'cancelled'; }
  if (params.type && params.type !== 'all') { where.meetingType = params.type; }

  const [bookings, total, stats] = await Promise.all([
    prisma.booking.findMany({ where, orderBy: { startTime: 'desc' }, skip, take: limit }),
    prisma.booking.count({ where }),
    Promise.all([
      prisma.booking.count(),
      prisma.booking.count({ where: { startTime: { gte: now }, status: 'confirmed' } }),
      prisma.booking.count({ where: { startTime: { lt: now } } }),
      prisma.booking.count({ where: { status: 'cancelled' } }),
      prisma.booking.count({ where: { meetingType: 'emergency_takeover' } }),
      prisma.booking.count({ where: { meetingType: 'gov_briefing' } }),
      prisma.booking.count({ where: { meetingType: 'discovery' } }),
    ]),
  ]);

  return {
    bookings,
    pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
    stats: { total: stats[0], upcoming: stats[1], past: stats[2], cancelled: stats[3], emergency: stats[4], government: stats[5], discovery: stats[6] },
  };
}

function MeetingTypeBadge({ type }: { type: string }) {
  const config: Record<string, { bg: string; text: string; icon: string }> = {
    emergency_takeover: { bg: 'bg-red-500/10', text: 'text-red-400', icon: '🚨' },
    gov_briefing: { bg: 'bg-amber-500/10', text: 'text-amber-400', icon: '🏛️' },
    discovery: { bg: 'bg-violet-500/10', text: 'text-violet-400', icon: '🔍' },
  };
  const style = config[type] || config.discovery;
  return <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded ${style.bg} ${style.text}`}>{style.icon} {type.replace(/_/g, ' ')}</span>;
}

function StatusBadge({ status }: { status: string }) {
  const config: Record<string, { bg: string; text: string }> = {
    confirmed: { bg: 'bg-emerald-500/10', text: 'text-emerald-400' },
    cancelled: { bg: 'bg-red-500/10', text: 'text-red-400' },
    completed: { bg: 'bg-slate-500/10', text: 'text-slate-400' },
  };
  const style = config[status] || config.confirmed;
  return <span className={`px-2 py-0.5 text-xs rounded ${style.bg} ${style.text}`}>{status}</span>;
}

function FilterTab({ label, value, current, count, paramName = 'filter' }: { label: string; value: string; current?: string; count?: number; paramName?: string }) {
  const isActive = current === value || (!current && value === 'all');
  const href = value === 'all' ? '/admin/bookings' : `/admin/bookings?${paramName}=${value}`;
  return (
    <Link href={href} className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${isActive ? 'bg-violet-500/20 text-violet-300 border border-violet-500/30' : 'text-slate-400 hover:text-white'}`}>
      {label} {count !== undefined && <span className="ml-1 opacity-60">({count})</span>}
    </Link>
  );
}

export default async function BookingsPage({ searchParams }: BookingsPageProps) {
  const { bookings, pagination, stats } = await getBookings(searchParams);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Bookings</h1>
          <p className="text-slate-400">Scheduled meetings and calendar management</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 text-sm font-medium bg-slate-800 border border-slate-700 rounded-lg text-slate-300 hover:border-slate-600">Sync Calendar</button>
          <button className="px-4 py-2 text-sm font-medium bg-violet-600 hover:bg-violet-500 rounded-lg text-white">+ Manual Booking</button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4">
          <p className="text-2xl font-bold text-white">{stats.total}</p>
          <p className="text-sm text-slate-400">Total Bookings</p>
        </div>
        <div className="bg-gradient-to-br from-emerald-900/30 to-emerald-950/30 border border-emerald-800/30 rounded-xl p-4">
          <p className="text-2xl font-bold text-emerald-400">{stats.upcoming}</p>
          <p className="text-sm text-emerald-300/70">Upcoming</p>
        </div>
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4">
          <p className="text-2xl font-bold text-slate-300">{stats.past}</p>
          <p className="text-sm text-slate-400">Completed</p>
        </div>
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4">
          <p className="text-2xl font-bold text-red-400">{stats.cancelled}</p>
          <p className="text-sm text-slate-400">Cancelled</p>
        </div>
      </div>

      {/* Meeting type breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-red-950/20 border border-red-900/30 rounded-xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-3"><span className="text-2xl">🚨</span><span className="text-red-400 font-medium">Emergency Takeover</span></div>
          <span className="text-2xl font-bold text-white">{stats.emergency}</span>
        </div>
        <div className="bg-amber-950/20 border border-amber-900/30 rounded-xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-3"><span className="text-2xl">🏛️</span><span className="text-amber-400 font-medium">Gov Briefing</span></div>
          <span className="text-2xl font-bold text-white">{stats.government}</span>
        </div>
        <div className="bg-violet-950/20 border border-violet-900/30 rounded-xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-3"><span className="text-2xl">🔍</span><span className="text-violet-400 font-medium">Discovery</span></div>
          <span className="text-2xl font-bold text-white">{stats.discovery}</span>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-2">
        <FilterTab label="All" value="all" current={searchParams.filter} count={stats.total} />
        <FilterTab label="Upcoming" value="upcoming" current={searchParams.filter} count={stats.upcoming} />
        <FilterTab label="Past" value="past" current={searchParams.filter} count={stats.past} />
        <FilterTab label="Cancelled" value="cancelled" current={searchParams.filter} count={stats.cancelled} />
      </div>

      {/* Table */}
      <div className="bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-800 bg-slate-800/30">
              <th className="text-left text-xs font-medium text-slate-400 uppercase px-6 py-4">Meeting</th>
              <th className="text-left text-xs font-medium text-slate-400 uppercase px-6 py-4">Type</th>
              <th className="text-left text-xs font-medium text-slate-400 uppercase px-6 py-4">Attendee</th>
              <th className="text-left text-xs font-medium text-slate-400 uppercase px-6 py-4">Date & Time</th>
              <th className="text-left text-xs font-medium text-slate-400 uppercase px-6 py-4">Status</th>
              <th className="text-left text-xs font-medium text-slate-400 uppercase px-6 py-4">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {bookings.map((booking) => {
              const isPast = new Date(booking.startTime) < new Date();
              const isToday = new Date(booking.startTime).toDateString() === new Date().toDateString();
              
              return (
                <tr key={booking.id} className="hover:bg-slate-800/30 transition-colors">
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-medium text-white">{booking.title}</p>
                      {booking.description && <p className="text-sm text-slate-500 truncate max-w-xs">{booking.description}</p>}
                    </div>
                  </td>
                  <td className="px-6 py-4"><MeetingTypeBadge type={booking.meetingType} /></td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-sm text-white">{booking.attendeeName || booking.attendeeEmail}</p>
                      <p className="text-xs text-slate-500">{booking.attendeeEmail}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className={`text-sm font-medium ${isToday ? 'text-amber-400' : 'text-white'}`}>{new Date(booking.startTime).toLocaleDateString()}</p>
                      <p className="text-xs text-slate-400">{new Date(booking.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - {new Date(booking.endTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                      {isToday && <span className="text-xs text-amber-400">Today</span>}
                    </div>
                  </td>
                  <td className="px-6 py-4"><StatusBadge status={isPast && booking.status === 'confirmed' ? 'completed' : booking.status} /></td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {booking.meetLink && !isPast && (
                        <a href={booking.meetLink} target="_blank" rel="noopener" className="px-3 py-1 text-xs bg-emerald-600 hover:bg-emerald-500 text-white rounded transition-colors">Join</a>
                      )}
                      <button className="px-3 py-1 text-xs bg-slate-700 hover:bg-slate-600 text-slate-300 rounded transition-colors">Reschedule</button>
                      {booking.status !== 'cancelled' && !isPast && (
                        <button className="px-3 py-1 text-xs bg-red-600/20 hover:bg-red-600/40 text-red-400 rounded transition-colors">Cancel</button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
            {bookings.length === 0 && (
              <tr><td colSpan={6} className="px-6 py-12 text-center text-slate-400">No bookings found</td></tr>
            )}
          </tbody>
        </table>

        {pagination.totalPages > 1 && (
          <div className="px-6 py-4 border-t border-slate-800 flex items-center justify-between">
            <p className="text-sm text-slate-400">Page {pagination.page} of {pagination.totalPages}</p>
            <div className="flex items-center gap-2">
              <Link href={`/admin/bookings?page=${Math.max(1, pagination.page - 1)}`} className="px-3 py-1.5 text-sm bg-slate-800 border border-slate-700 rounded-lg hover:border-slate-600">←</Link>
              <Link href={`/admin/bookings?page=${Math.min(pagination.totalPages, pagination.page + 1)}`} className="px-3 py-1.5 text-sm bg-slate-800 border border-slate-700 rounded-lg hover:border-slate-600">→</Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
