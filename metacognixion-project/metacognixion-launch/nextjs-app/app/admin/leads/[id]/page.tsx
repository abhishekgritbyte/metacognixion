// =============================================================================
// FILE: app/admin/leads/[id]/page.tsx
// Lead Detail View — Complete Lead Profile
// MetaCognixion God Mode — Lead Intelligence
// =============================================================================

import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import prisma from '@/lib/db';

interface LeadDetailPageProps {
  params: { id: string };
}

async function getLead(id: string) {
  const lead = await prisma.lead.findUnique({
    where: { id },
    include: {
      conversations: { orderBy: { startedAt: 'desc' }, take: 1 },
      events: { orderBy: { createdAt: 'desc' }, take: 50 },
    },
  });
  if (!lead) return null;
  let booking = null;
  if (lead.calendarEventId) {
    booking = await prisma.booking.findUnique({ where: { calendarEventId: lead.calendarEventId } });
  }
  return { lead, booking };
}

function LeadTypeIndicator({ type }: { type: string }) {
  const config: Record<string, { bg: string; text: string; icon: string; label: string }> = {
    emergency: { bg: 'bg-red-500/20', text: 'text-red-400', icon: '🚨', label: 'Emergency' },
    government: { bg: 'bg-amber-500/20', text: 'text-amber-400', icon: '🏛️', label: 'Government' },
    standard: { bg: 'bg-slate-500/20', text: 'text-slate-400', icon: '📋', label: 'Standard' },
  };
  const style = config[type] || config.standard;
  return <span className={`inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-lg ${style.bg} ${style.text}`}>{style.icon} {style.label}</span>;
}

function StatusBadge({ status }: { status: string }) {
  const config: Record<string, { bg: string; text: string }> = {
    new: { bg: 'bg-blue-500/20', text: 'text-blue-400' },
    qualified: { bg: 'bg-emerald-500/20', text: 'text-emerald-400' },
    contacted: { bg: 'bg-violet-500/20', text: 'text-violet-400' },
    meeting_scheduled: { bg: 'bg-amber-500/20', text: 'text-amber-400' },
    proposal_sent: { bg: 'bg-cyan-500/20', text: 'text-cyan-400' },
    won: { bg: 'bg-green-500/20', text: 'text-green-400' },
    lost: { bg: 'bg-red-500/20', text: 'text-red-400' },
  };
  const style = config[status] || config.new;
  return <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-lg ${style.bg} ${style.text}`}>{status.replace(/_/g, ' ')}</span>;
}

function InfoCard({ title, children, action }: { title: string; children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-xl">
      <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
        <h3 className="font-semibold text-white">{title}</h3>
        {action}
      </div>
      <div className="p-6">{children}</div>
    </div>
  );
}

function InfoRow({ label, value, copyable = false }: { label: string; value: string | null | undefined; copyable?: boolean }) {
  if (!value) return null;
  return (
    <div className="flex items-start justify-between py-2 border-b border-slate-800/50 last:border-0">
      <span className="text-sm text-slate-400">{label}</span>
      <span className="text-sm text-white text-right">{value}</span>
    </div>
  );
}

function EventIcon({ type }: { type: string }) {
  const icons: Record<string, string> = { lead_created: '👤', conversation_started: '💬', booking_confirmed: '✅', ghl_contact_created: '🔗', error: '⚠️' };
  return <span>{icons[type] || '📋'}</span>;
}

export default async function LeadDetailPage({ params }: LeadDetailPageProps) {
  const data = await getLead(params.id);
  if (!data) notFound();
  const { lead, booking } = data;
  const transcript = lead.conversations[0]?.transcript as { role: string; content: string }[] | null;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-sm text-slate-400">
        <Link href="/admin/leads" className="hover:text-white">Leads</Link>
        <span>/</span>
        <span className="text-white">{lead.firstName || lead.email || lead.id}</span>
      </div>

      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-white font-bold text-2xl">
            {(lead.firstName?.[0] || lead.email?.[0] || '?').toUpperCase()}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">{lead.firstName || lead.lastName ? `${lead.firstName || ''} ${lead.lastName || ''}`.trim() : lead.email || 'Unknown Lead'}</h1>
            <div className="flex items-center gap-3 mt-1">
              {lead.company && <span className="text-slate-400">{lead.company}</span>}
              {lead.jobTitle && <span className="text-slate-500">• {lead.jobTitle}</span>}
            </div>
            <div className="flex items-center gap-2 mt-2">
              <LeadTypeIndicator type={lead.leadType} />
              <StatusBadge status={lead.status} />
              <span className="px-2 py-1 bg-slate-800 rounded text-sm font-mono text-slate-300">P{lead.priority}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 text-sm font-medium bg-slate-800 border border-slate-700 rounded-lg text-slate-300 hover:border-slate-600">Send Email</button>
          <button className="px-4 py-2 text-sm font-medium bg-violet-600 hover:bg-violet-500 rounded-lg text-white">Edit Lead</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <InfoCard title="Contact Information" action={<button className="text-sm text-violet-400 hover:text-violet-300">Edit</button>}>
            <div className="grid grid-cols-2 gap-x-8">
              <div><InfoRow label="Email" value={lead.email} copyable /><InfoRow label="Phone" value={lead.phone} copyable /><InfoRow label="Company" value={lead.company} /></div>
              <div><InfoRow label="Job Title" value={lead.jobTitle} /><InfoRow label="Industry" value={lead.industry} /><InfoRow label="Source" value={lead.source} /></div>
            </div>
          </InfoCard>

          <InfoCard title="Project Details">
            <div className="space-y-4">
              {lead.projectSummary && (
                <div><p className="text-sm text-slate-400 mb-2">Project Summary</p><p className="text-white bg-slate-800/50 rounded-lg p-4 text-sm">{lead.projectSummary}</p></div>
              )}
              <div className="grid grid-cols-2 gap-4">
                <div><p className="text-sm text-slate-400 mb-2">Services</p><div className="flex flex-wrap gap-2">{lead.serviceInterest.map((s) => <span key={s} className="px-2 py-1 bg-violet-500/10 text-violet-300 text-sm rounded border border-violet-500/20">{s.replace(/_/g, ' ')}</span>)}</div></div>
                <div><p className="text-sm text-slate-400 mb-2">Tech Stack</p><div className="flex flex-wrap gap-2">{lead.techStack.length > 0 ? lead.techStack.map((t) => <span key={t} className="px-2 py-1 bg-slate-700 text-slate-300 text-sm rounded">{t}</span>) : <span className="text-slate-500 text-sm">Not specified</span>}</div></div>
              </div>
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-800">
                <div><p className="text-sm text-slate-400">Timeline</p><p className="text-white font-medium capitalize">{lead.timeline?.replace(/_/g, ' ') || 'Not specified'}</p></div>
                <div><p className="text-sm text-slate-400">Budget</p><p className="text-white font-medium">{lead.budgetMin || lead.budgetMax ? `$${(lead.budgetMin || 0).toLocaleString()} - $${(lead.budgetMax || 0).toLocaleString()}` : 'Not specified'}</p></div>
                <div><p className="text-sm text-slate-400">Priority</p><p className="text-white font-medium">P{lead.priority} / 10</p></div>
              </div>
            </div>
          </InfoCard>

          {transcript && transcript.length > 0 && (
            <InfoCard title="Atlas Conversation" action={<Link href={`/admin/conversations/${lead.conversations[0].id}`} className="text-sm text-violet-400 hover:text-violet-300">View full →</Link>}>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {transcript.map((msg, i) => (
                  <div key={i} className={`flex gap-3 ${msg.role === 'assistant' ? '' : 'flex-row-reverse'}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${msg.role === 'assistant' ? 'bg-violet-500/20 text-violet-400' : 'bg-emerald-500/20 text-emerald-400'}`}>{msg.role === 'assistant' ? '♾️' : lead.firstName?.[0] || 'U'}</div>
                    <div className={`max-w-[80%] rounded-lg px-4 py-2 text-sm ${msg.role === 'assistant' ? 'bg-slate-800 text-slate-200' : 'bg-violet-600/20 text-violet-100'}`}>{msg.content}</div>
                  </div>
                ))}
              </div>
            </InfoCard>
          )}
        </div>

        <div className="space-y-6">
          {booking && (
            <InfoCard title="📅 Scheduled Meeting">
              <div className="space-y-3">
                <div><p className="text-sm text-slate-400">Type</p><p className="text-white font-medium capitalize">{booking.meetingType.replace(/_/g, ' ')}</p></div>
                <div><p className="text-sm text-slate-400">Date</p><p className="text-white font-medium">{new Date(booking.startTime).toLocaleString()}</p></div>
                {booking.meetLink && <a href={booking.meetLink} target="_blank" className="block w-full text-center px-4 py-2 bg-emerald-600 hover:bg-emerald-500 rounded-lg text-white text-sm font-medium">Join Meet</a>}
              </div>
            </InfoCard>
          )}

          <InfoCard title="🔗 Integrations">
            <div className="space-y-2">
              <InfoRow label="GHL Contact" value={lead.ghlContactId} copyable />
              <InfoRow label="GHL Opportunity" value={lead.ghlOpportunityId} copyable />
              <InfoRow label="Calendar Event" value={lead.calendarEventId} copyable />
              {!lead.ghlContactId && <p className="text-sm text-slate-500">Not synced to CRM</p>}
            </div>
          </InfoCard>

          <InfoCard title="📊 Attribution">
            <div className="space-y-2">
              <InfoRow label="Source" value={lead.utmSource || 'Direct'} />
              <InfoRow label="Medium" value={lead.utmMedium} />
              <InfoRow label="Campaign" value={lead.utmCampaign} />
              <InfoRow label="Landing Page" value={lead.landingPage} />
            </div>
          </InfoCard>

          <InfoCard title="🛡️ Compliance">
            <div className="space-y-3">
              <div className="flex items-center justify-between"><span className="text-sm text-slate-400">Data Consent</span><span className={`px-2 py-0.5 text-xs rounded ${lead.consentDataUse ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>{lead.consentDataUse ? '✓ Granted' : '✗ Missing'}</span></div>
              <div className="flex items-center justify-between"><span className="text-sm text-slate-400">Marketing</span><span className={`px-2 py-0.5 text-xs rounded ${lead.consentMarketing ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-500/20 text-slate-400'}`}>{lead.consentMarketing ? '✓ Opted in' : '— Opted out'}</span></div>
              <p className="text-xs text-slate-500 pt-2 border-t border-slate-800">IP: {lead.ipAddress || 'N/A'}</p>
            </div>
          </InfoCard>

          <InfoCard title="📋 Activity">
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {lead.events.map((e) => (
                <div key={e.id} className="flex items-start gap-2 text-sm">
                  <EventIcon type={e.eventType} />
                  <div><p className="text-slate-300">{e.eventType.replace(/_/g, ' ')}</p><p className="text-xs text-slate-500">{new Date(e.createdAt).toLocaleString()}</p></div>
                </div>
              ))}
              {lead.events.length === 0 && <p className="text-sm text-slate-500">No activity</p>}
            </div>
          </InfoCard>
        </div>
      </div>

      <div className="bg-red-950/20 border border-red-900/30 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-red-400 mb-4">Danger Zone</h3>
        <div className="flex items-center justify-between">
          <div><p className="text-white font-medium">Delete this lead</p><p className="text-sm text-slate-400">Permanent action, cannot be undone.</p></div>
          <button className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white text-sm font-medium rounded-lg">Delete Lead</button>
        </div>
      </div>
    </div>
  );
}
