// =============================================================================
// FILE: app/admin/conversations/page.tsx
// Conversation Management — Atlas Chat History
// MetaCognixion God Mode — Conversation Intelligence
// =============================================================================

import React from 'react';
import Link from 'next/link';
import prisma from '@/lib/db';

interface ConversationsPageProps {
  searchParams: { page?: string; filter?: string; search?: string };
}

async function getConversations(params: ConversationsPageProps['searchParams']) {
  const page = parseInt(params.page || '1');
  const limit = 25;
  const skip = (page - 1) * limit;
  
  const where: any = {};
  if (params.filter === 'active') where.isComplete = false;
  if (params.filter === 'converted') where.convertedToLead = true;
  if (params.filter === 'abandoned') { where.isComplete = true; where.convertedToLead = false; }
  if (params.search) where.sessionId = { contains: params.search };

  const [conversations, total] = await Promise.all([
    prisma.conversation.findMany({
      where,
      orderBy: { startedAt: 'desc' },
      skip,
      take: limit,
      include: { lead: { select: { id: true, firstName: true, lastName: true, email: true, company: true, leadType: true } } },
    }),
    prisma.conversation.count({ where }),
  ]);

  return { conversations, pagination: { page, limit, total, totalPages: Math.ceil(total / limit) } };
}

async function getStats() {
  const [total, active, converted, avgMessages] = await Promise.all([
    prisma.conversation.count(),
    prisma.conversation.count({ where: { isComplete: false } }),
    prisma.conversation.count({ where: { convertedToLead: true } }),
    prisma.conversation.findMany({ select: { transcript: true } }),
  ]);
  
  const totalMessages = avgMessages.reduce((sum, c) => {
    const t = c.transcript as any[];
    return sum + (Array.isArray(t) ? t.length : 0);
  }, 0);
  
  return { total, active, converted, conversionRate: total > 0 ? ((converted / total) * 100).toFixed(1) : '0', avgMessages: total > 0 ? (totalMessages / total).toFixed(1) : '0' };
}

function FilterTab({ label, value, current, count }: { label: string; value: string; current?: string; count?: number }) {
  const isActive = current === value || (!current && value === 'all');
  const href = value === 'all' ? '/admin/conversations' : `/admin/conversations?filter=${value}`;
  return (
    <Link href={href} className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${isActive ? 'bg-violet-500/20 text-violet-300 border border-violet-500/30' : 'text-slate-400 hover:text-white'}`}>
      {label} {count !== undefined && <span className="ml-1 opacity-60">({count})</span>}
    </Link>
  );
}

function SentimentBadge({ sentiment }: { sentiment: string | null }) {
  if (!sentiment) return null;
  const config: Record<string, string> = { positive: 'bg-emerald-500/10 text-emerald-400', negative: 'bg-red-500/10 text-red-400', neutral: 'bg-slate-500/10 text-slate-400' };
  return <span className={`px-2 py-0.5 text-xs rounded ${config[sentiment] || config.neutral}`}>{sentiment}</span>;
}

export default async function ConversationsPage({ searchParams }: ConversationsPageProps) {
  const { conversations, pagination } = await getConversations(searchParams);
  const stats = await getStats();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Conversations</h1>
          <p className="text-slate-400">Atlas AI chat sessions and transcripts</p>
        </div>
        <button className="px-4 py-2 text-sm font-medium bg-slate-800 border border-slate-700 rounded-lg text-slate-300 hover:border-slate-600">Export All</button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4">
          <p className="text-2xl font-bold text-white">{stats.total}</p>
          <p className="text-sm text-slate-400">Total Conversations</p>
        </div>
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4">
          <p className="text-2xl font-bold text-emerald-400">{stats.active}</p>
          <p className="text-sm text-slate-400">Active Now</p>
        </div>
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4">
          <p className="text-2xl font-bold text-violet-400">{stats.converted}</p>
          <p className="text-sm text-slate-400">Converted to Lead</p>
        </div>
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4">
          <p className="text-2xl font-bold text-amber-400">{stats.conversionRate}%</p>
          <p className="text-sm text-slate-400">Conversion Rate</p>
        </div>
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4">
          <p className="text-2xl font-bold text-cyan-400">{stats.avgMessages}</p>
          <p className="text-sm text-slate-400">Avg Messages</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-2">
        <FilterTab label="All" value="all" current={searchParams.filter} count={stats.total} />
        <FilterTab label="Active" value="active" current={searchParams.filter} count={stats.active} />
        <FilterTab label="Converted" value="converted" current={searchParams.filter} count={stats.converted} />
        <FilterTab label="Abandoned" value="abandoned" current={searchParams.filter} />
      </div>

      {/* Table */}
      <div className="bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-800 bg-slate-800/30">
              <th className="text-left text-xs font-medium text-slate-400 uppercase px-6 py-4">Session</th>
              <th className="text-left text-xs font-medium text-slate-400 uppercase px-6 py-4">Lead</th>
              <th className="text-left text-xs font-medium text-slate-400 uppercase px-6 py-4">Messages</th>
              <th className="text-left text-xs font-medium text-slate-400 uppercase px-6 py-4">Sentiment</th>
              <th className="text-left text-xs font-medium text-slate-400 uppercase px-6 py-4">Status</th>
              <th className="text-left text-xs font-medium text-slate-400 uppercase px-6 py-4">Started</th>
              <th className="text-left text-xs font-medium text-slate-400 uppercase px-6 py-4">Duration</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {conversations.map((conv) => {
              const transcript = conv.transcript as any[];
              const messageCount = Array.isArray(transcript) ? transcript.length : 0;
              const duration = conv.endedAt ? Math.round((new Date(conv.endedAt).getTime() - new Date(conv.startedAt).getTime()) / 60000) : null;
              
              return (
                <tr key={conv.id} className="hover:bg-slate-800/30 transition-colors group">
                  <td className="px-6 py-4">
                    <Link href={`/admin/conversations/${conv.id}`} className="font-mono text-sm text-violet-400 hover:text-violet-300">{conv.sessionId.substring(0, 16)}...</Link>
                  </td>
                  <td className="px-6 py-4">
                    {conv.lead ? (
                      <Link href={`/admin/leads/${conv.lead.id}`} className="block">
                        <p className="text-white text-sm">{conv.lead.firstName || conv.lead.email || 'Unknown'}</p>
                        <p className="text-xs text-slate-500">{conv.lead.company || '—'}</p>
                      </Link>
                    ) : (
                      <span className="text-slate-500 text-sm">Not converted</span>
                    )}
                  </td>
                  <td className="px-6 py-4"><span className="text-white">{messageCount}</span></td>
                  <td className="px-6 py-4"><SentimentBadge sentiment={conv.sentiment} /></td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {!conv.isComplete && <span className="px-2 py-0.5 text-xs bg-emerald-500/10 text-emerald-400 rounded animate-pulse">Active</span>}
                      {conv.convertedToLead && <span className="px-2 py-0.5 text-xs bg-violet-500/10 text-violet-400 rounded">Converted</span>}
                      {conv.isComplete && !conv.convertedToLead && <span className="px-2 py-0.5 text-xs bg-slate-500/10 text-slate-400 rounded">Ended</span>}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-300">{new Date(conv.startedAt).toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm text-slate-400">{duration !== null ? `${duration}m` : <span className="text-emerald-400">Ongoing</span>}</td>
                </tr>
              );
            })}
            {conversations.length === 0 && (
              <tr><td colSpan={7} className="px-6 py-12 text-center text-slate-400">No conversations found</td></tr>
            )}
          </tbody>
        </table>

        {pagination.totalPages > 1 && (
          <div className="px-6 py-4 border-t border-slate-800 flex items-center justify-between">
            <p className="text-sm text-slate-400">Page {pagination.page} of {pagination.totalPages}</p>
            <div className="flex items-center gap-2">
              <Link href={`/admin/conversations?page=${Math.max(1, pagination.page - 1)}${searchParams.filter ? `&filter=${searchParams.filter}` : ''}`} className="px-3 py-1.5 text-sm bg-slate-800 border border-slate-700 rounded-lg hover:border-slate-600">←</Link>
              <Link href={`/admin/conversations?page=${Math.min(pagination.totalPages, pagination.page + 1)}${searchParams.filter ? `&filter=${searchParams.filter}` : ''}`} className="px-3 py-1.5 text-sm bg-slate-800 border border-slate-700 rounded-lg hover:border-slate-600">→</Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
