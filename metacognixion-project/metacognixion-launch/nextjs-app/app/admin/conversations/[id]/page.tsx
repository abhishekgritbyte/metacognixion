// =============================================================================
// FILE: app/admin/conversations/[id]/page.tsx
// Conversation Detail — Full Transcript View
// MetaCognixion God Mode — Conversation Intelligence
// =============================================================================

import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import prisma from '@/lib/db';

interface ConversationDetailPageProps {
  params: { id: string };
}

async function getConversation(id: string) {
  const conversation = await prisma.conversation.findUnique({
    where: { id },
    include: { lead: true },
  });
  return conversation;
}

export default async function ConversationDetailPage({ params }: ConversationDetailPageProps) {
  const conversation = await getConversation(params.id);
  if (!conversation) notFound();

  const transcript = conversation.transcript as { role: string; content: string; timestamp?: string }[] | null;
  const metadata = conversation.metadata as Record<string, any> | null;
  const extractedData = conversation.extractedData as Record<string, any> | null;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-sm text-slate-400">
        <Link href="/admin/conversations" className="hover:text-white">Conversations</Link>
        <span>/</span>
        <span className="text-white font-mono">{conversation.sessionId.substring(0, 20)}...</span>
      </div>

      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Conversation Transcript</h1>
          <p className="text-slate-400">Session: {conversation.sessionId}</p>
        </div>
        <div className="flex items-center gap-3">
          {conversation.lead && (
            <Link href={`/admin/leads/${conversation.lead.id}`} className="px-4 py-2 text-sm font-medium bg-violet-600 hover:bg-violet-500 rounded-lg text-white">
              View Lead →
            </Link>
          )}
          <button className="px-4 py-2 text-sm font-medium bg-slate-800 border border-slate-700 rounded-lg text-slate-300 hover:border-slate-600">
            Export
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Transcript */}
        <div className="lg:col-span-2 bg-slate-900/50 border border-slate-800 rounded-xl">
          <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
            <h3 className="font-semibold text-white">Full Transcript</h3>
            <span className="text-sm text-slate-400">{transcript?.length || 0} messages</span>
          </div>
          <div className="p-6 space-y-4 max-h-[600px] overflow-y-auto">
            {transcript?.map((msg, i) => (
              <div key={i} className={`flex gap-3 ${msg.role === 'assistant' ? '' : 'flex-row-reverse'}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${msg.role === 'assistant' ? 'bg-violet-500/20 text-violet-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
                  {msg.role === 'assistant' ? '♾️' : 'U'}
                </div>
                <div className={`max-w-[80%] rounded-xl px-4 py-3 ${msg.role === 'assistant' ? 'bg-slate-800 text-slate-200' : 'bg-violet-600/20 text-violet-100'}`}>
                  <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                  {msg.timestamp && <p className="text-xs text-slate-500 mt-2">{new Date(msg.timestamp).toLocaleTimeString()}</p>}
                </div>
              </div>
            ))}
            {(!transcript || transcript.length === 0) && (
              <p className="text-center text-slate-500 py-8">No messages in this conversation</p>
            )}
          </div>
        </div>

        {/* Metadata & Analysis */}
        <div className="space-y-6">
          {/* Status */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
            <h3 className="font-semibold text-white mb-4">Status</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">State</span>
                <span className={`px-2 py-0.5 text-xs rounded ${conversation.isComplete ? 'bg-slate-500/20 text-slate-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
                  {conversation.isComplete ? 'Completed' : 'Active'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">Converted</span>
                <span className={`px-2 py-0.5 text-xs rounded ${conversation.convertedToLead ? 'bg-violet-500/20 text-violet-400' : 'bg-slate-500/20 text-slate-400'}`}>
                  {conversation.convertedToLead ? 'Yes' : 'No'}
                </span>
              </div>
              {conversation.sentiment && (
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-400">Sentiment</span>
                  <span className="text-sm text-white capitalize">{conversation.sentiment}</span>
                </div>
              )}
              {conversation.intent && (
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-400">Intent</span>
                  <span className="text-sm text-white">{conversation.intent}</span>
                </div>
              )}
            </div>
          </div>

          {/* Timeline */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
            <h3 className="font-semibold text-white mb-4">Timeline</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Started</span>
                <span className="text-white">{new Date(conversation.startedAt).toLocaleString()}</span>
              </div>
              {conversation.endedAt && (
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Ended</span>
                  <span className="text-white">{new Date(conversation.endedAt).toLocaleString()}</span>
                </div>
              )}
              {conversation.endedAt && (
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Duration</span>
                  <span className="text-white">
                    {Math.round((new Date(conversation.endedAt).getTime() - new Date(conversation.startedAt).getTime()) / 60000)} min
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Lead Info */}
          {conversation.lead && (
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
              <h3 className="font-semibold text-white mb-4">Linked Lead</h3>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-white font-bold">
                  {(conversation.lead.firstName?.[0] || conversation.lead.email?.[0] || '?').toUpperCase()}
                </div>
                <div>
                  <p className="text-white font-medium">{conversation.lead.firstName || conversation.lead.email}</p>
                  <p className="text-xs text-slate-500">{conversation.lead.company || 'No company'}</p>
                </div>
              </div>
              <Link href={`/admin/leads/${conversation.lead.id}`} className="block w-full text-center px-3 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-sm text-slate-300 transition-colors">
                View Lead Profile
              </Link>
            </div>
          )}

          {/* Metadata */}
          {metadata && Object.keys(metadata).length > 0 && (
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
              <h3 className="font-semibold text-white mb-4">Session Metadata</h3>
              <div className="space-y-2 text-sm">
                {metadata.leadType && (
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Lead Type</span>
                    <span className="text-white capitalize">{metadata.leadType}</span>
                  </div>
                )}
                {metadata.phase && (
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Last Phase</span>
                    <span className="text-white">{metadata.phase}</span>
                  </div>
                )}
                {metadata.device?.type && (
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Device</span>
                    <span className="text-white capitalize">{metadata.device.type}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Extracted Data */}
          {extractedData && Object.keys(extractedData).length > 0 && (
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
              <h3 className="font-semibold text-white mb-4">AI Extracted Data</h3>
              <pre className="text-xs text-slate-300 bg-slate-800/50 rounded-lg p-3 overflow-x-auto max-h-48">
                {JSON.stringify(extractedData, null, 2)}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
