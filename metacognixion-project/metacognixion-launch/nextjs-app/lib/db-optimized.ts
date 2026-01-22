// =============================================================================
// FILE: lib/db-optimized.ts
// Optimized Database Queries — Reduces 15 queries to 3-5
// MetaCognixion Performance Optimization
// =============================================================================

import prisma from './db';
import { Prisma } from '@prisma/client';

// -----------------------------------------------------------------------------
// TYPES
// -----------------------------------------------------------------------------

export interface DashboardStats {
  totals: {
    leads: number;
    todayLeads: number;
    weekLeads: number;
    monthLeads: number;
    emergencyLeads: number;
    governmentLeads: number;
    conversations: number;
    activeConversations: number;
    bookings: number;
    upcomingBookings: number;
    conversionRate: string;
  };
  recentLeads: RecentLead[];
  recentEvents: RecentEvent[];
  leadsByStatus: Record<string, number>;
  leadsByType: Record<string, number>;
}

export interface RecentLead {
  id: string;
  firstName: string | null;
  lastName: string | null;
  email: string | null;
  company: string | null;
  leadType: string;
  status: string;
  priority: number;
  createdAt: Date;
  serviceInterest: string[];
}

export interface RecentEvent {
  id: string;
  eventType: string;
  createdAt: Date;
  leadId: string | null;
  sessionId: string | null;
}

export interface AnalyticsData {
  overview: {
    totalLeads: number;
    periodLeads: number;
    emergencyLeads: number;
    govLeads: number;
    totalConversations: number;
    convertedConversations: number;
    totalBookings: number;
    confirmedBookings: number;
    conversionRate: string;
    bookingRate: string;
  };
  distributions: {
    byStatus: { status: string; count: number }[];
    byType: { type: string; count: number }[];
    byIndustry: { industry: string; count: number }[];
  };
  timeSeries: {
    leads: { date: string; count: number }[];
    conversations: { date: string; count: number }[];
  };
}

// -----------------------------------------------------------------------------
// OPTIMIZED DASHBOARD QUERY — Single transaction, 3 queries instead of 15
// -----------------------------------------------------------------------------

export async function getDashboardStatsOptimized(): Promise<DashboardStats> {
  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const weekStart = new Date(todayStart.getTime() - 7 * 24 * 60 * 60 * 1000);
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);

  // Use a single transaction with raw SQL for aggregations
  const result = await prisma.$transaction(async (tx) => {
    // Query 1: All lead counts in one query using FILTER
    const leadCounts = await tx.$queryRaw<[{
      total: bigint;
      today: bigint;
      week: bigint;
      month: bigint;
      emergency: bigint;
      government: bigint;
      status_new: bigint;
      status_qualified: bigint;
      status_contacted: bigint;
      status_meeting_scheduled: bigint;
      status_proposal_sent: bigint;
      status_won: bigint;
      status_lost: bigint;
    }]>`
      SELECT 
        COUNT(*) as total,
        COUNT(*) FILTER (WHERE created_at >= ${todayStart}) as today,
        COUNT(*) FILTER (WHERE created_at >= ${weekStart}) as week,
        COUNT(*) FILTER (WHERE created_at >= ${monthStart}) as month,
        COUNT(*) FILTER (WHERE lead_type = 'emergency') as emergency,
        COUNT(*) FILTER (WHERE lead_type = 'government') as government,
        COUNT(*) FILTER (WHERE status = 'new') as status_new,
        COUNT(*) FILTER (WHERE status = 'qualified') as status_qualified,
        COUNT(*) FILTER (WHERE status = 'contacted') as status_contacted,
        COUNT(*) FILTER (WHERE status = 'meeting_scheduled') as status_meeting_scheduled,
        COUNT(*) FILTER (WHERE status = 'proposal_sent') as status_proposal_sent,
        COUNT(*) FILTER (WHERE status = 'won') as status_won,
        COUNT(*) FILTER (WHERE status = 'lost') as status_lost
      FROM "Lead"
    `;

    // Query 2: Conversation and booking counts
    const otherCounts = await tx.$queryRaw<[{
      total_conversations: bigint;
      active_conversations: bigint;
      converted_conversations: bigint;
      total_bookings: bigint;
      upcoming_bookings: bigint;
    }]>`
      SELECT
        (SELECT COUNT(*) FROM "Conversation") as total_conversations,
        (SELECT COUNT(*) FROM "Conversation" WHERE is_complete = false) as active_conversations,
        (SELECT COUNT(*) FROM "Conversation" WHERE converted_to_lead = true) as converted_conversations,
        (SELECT COUNT(*) FROM "Booking") as total_bookings,
        (SELECT COUNT(*) FROM "Booking" WHERE start_time >= ${now} AND status = 'confirmed') as upcoming_bookings
    `;

    // Query 3: Recent data (still using Prisma for type safety)
    const [recentLeads, recentEvents] = await Promise.all([
      tx.lead.findMany({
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
      tx.eventLog.findMany({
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
    ]);

    return { leadCounts: leadCounts[0], otherCounts: otherCounts[0], recentLeads, recentEvents };
  });

  const { leadCounts, otherCounts, recentLeads, recentEvents } = result;

  // Calculate conversion rate
  const totalConversations = Number(otherCounts.total_conversations);
  const convertedConversations = Number(otherCounts.converted_conversations);
  const conversionRate = totalConversations > 0
    ? ((convertedConversations / totalConversations) * 100).toFixed(1)
    : '0.0';

  return {
    totals: {
      leads: Number(leadCounts.total),
      todayLeads: Number(leadCounts.today),
      weekLeads: Number(leadCounts.week),
      monthLeads: Number(leadCounts.month),
      emergencyLeads: Number(leadCounts.emergency),
      governmentLeads: Number(leadCounts.government),
      conversations: totalConversations,
      activeConversations: Number(otherCounts.active_conversations),
      bookings: Number(otherCounts.total_bookings),
      upcomingBookings: Number(otherCounts.upcoming_bookings),
      conversionRate,
    },
    recentLeads: recentLeads as RecentLead[],
    recentEvents: recentEvents as RecentEvent[],
    leadsByStatus: {
      new: Number(leadCounts.status_new),
      qualified: Number(leadCounts.status_qualified),
      contacted: Number(leadCounts.status_contacted),
      meeting_scheduled: Number(leadCounts.status_meeting_scheduled),
      proposal_sent: Number(leadCounts.status_proposal_sent),
      won: Number(leadCounts.status_won),
      lost: Number(leadCounts.status_lost),
    },
    leadsByType: {
      emergency: Number(leadCounts.emergency),
      government: Number(leadCounts.government),
      standard: Number(leadCounts.total) - Number(leadCounts.emergency) - Number(leadCounts.government),
    },
  };
}

// -----------------------------------------------------------------------------
// OPTIMIZED ANALYTICS QUERY
// -----------------------------------------------------------------------------

export async function getAnalyticsOptimized(days: number = 30): Promise<AnalyticsData> {
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);

  const result = await prisma.$transaction(async (tx) => {
    // Query 1: All counts
    const counts = await tx.$queryRaw<[{
      total_leads: bigint;
      period_leads: bigint;
      emergency_leads: bigint;
      gov_leads: bigint;
      total_conversations: bigint;
      converted_conversations: bigint;
      total_bookings: bigint;
      confirmed_bookings: bigint;
    }]>`
      SELECT
        (SELECT COUNT(*) FROM "Lead") as total_leads,
        (SELECT COUNT(*) FROM "Lead" WHERE created_at >= ${startDate}) as period_leads,
        (SELECT COUNT(*) FROM "Lead" WHERE lead_type = 'emergency' AND created_at >= ${startDate}) as emergency_leads,
        (SELECT COUNT(*) FROM "Lead" WHERE lead_type = 'government' AND created_at >= ${startDate}) as gov_leads,
        (SELECT COUNT(*) FROM "Conversation") as total_conversations,
        (SELECT COUNT(*) FROM "Conversation" WHERE converted_to_lead = true) as converted_conversations,
        (SELECT COUNT(*) FROM "Booking") as total_bookings,
        (SELECT COUNT(*) FROM "Booking" WHERE status = 'confirmed') as confirmed_bookings
    `;

    // Query 2: Distributions
    const [byStatus, byType, byIndustry] = await Promise.all([
      tx.lead.groupBy({ by: ['status'], _count: { status: true } }),
      tx.lead.groupBy({ by: ['leadType'], _count: { leadType: true } }),
      tx.lead.groupBy({ by: ['industry'], _count: { industry: true }, where: { industry: { not: null } } }),
    ]);

    // Query 3: Time series
    const [dailyLeads, dailyConversations] = await Promise.all([
      tx.$queryRaw<{ date: Date; count: bigint }[]>`
        SELECT DATE(created_at) as date, COUNT(*) as count 
        FROM "Lead" WHERE created_at >= ${startDate}
        GROUP BY DATE(created_at) ORDER BY date ASC
      `,
      tx.$queryRaw<{ date: Date; count: bigint }[]>`
        SELECT DATE(started_at) as date, COUNT(*) as count 
        FROM "Conversation" WHERE started_at >= ${startDate}
        GROUP BY DATE(started_at) ORDER BY date ASC
      `,
    ]);

    return { counts: counts[0], byStatus, byType, byIndustry, dailyLeads, dailyConversations };
  });

  const { counts, byStatus, byType, byIndustry, dailyLeads, dailyConversations } = result;

  const totalConversations = Number(counts.total_conversations);
  const convertedConversations = Number(counts.converted_conversations);
  const periodLeads = Number(counts.period_leads);
  const confirmedBookings = Number(counts.confirmed_bookings);

  return {
    overview: {
      totalLeads: Number(counts.total_leads),
      periodLeads,
      emergencyLeads: Number(counts.emergency_leads),
      govLeads: Number(counts.gov_leads),
      totalConversations,
      convertedConversations,
      totalBookings: Number(counts.total_bookings),
      confirmedBookings,
      conversionRate: totalConversations > 0 ? ((convertedConversations / totalConversations) * 100).toFixed(1) : '0',
      bookingRate: periodLeads > 0 ? ((confirmedBookings / periodLeads) * 100).toFixed(1) : '0',
    },
    distributions: {
      byStatus: byStatus.map(s => ({ status: s.status, count: s._count.status })),
      byType: byType.map(t => ({ type: t.leadType, count: t._count.leadType })),
      byIndustry: byIndustry.map(i => ({ industry: i.industry!, count: i._count.industry })),
    },
    timeSeries: {
      leads: dailyLeads.map(d => ({ date: d.date.toISOString().split('T')[0], count: Number(d.count) })),
      conversations: dailyConversations.map(d => ({ date: d.date.toISOString().split('T')[0], count: Number(d.count) })),
    },
  };
}

// -----------------------------------------------------------------------------
// OPTIMIZED LEAD LISTING WITH CURSOR PAGINATION
// -----------------------------------------------------------------------------

export interface LeadListParams {
  cursor?: string;
  limit?: number;
  status?: string;
  type?: string;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface LeadListResult {
  leads: RecentLead[];
  nextCursor: string | null;
  total: number;
}

export async function getLeadsOptimized(params: LeadListParams): Promise<LeadListResult> {
  const limit = params.limit || 25;
  
  const where: Prisma.LeadWhereInput = {};
  
  if (params.status && params.status !== 'all') {
    where.status = params.status as any;
  }
  if (params.type && params.type !== 'all') {
    where.leadType = params.type as any;
  }
  if (params.search) {
    where.OR = [
      { email: { contains: params.search, mode: 'insensitive' } },
      { firstName: { contains: params.search, mode: 'insensitive' } },
      { lastName: { contains: params.search, mode: 'insensitive' } },
      { company: { contains: params.search, mode: 'insensitive' } },
    ];
  }

  const [leads, total] = await prisma.$transaction([
    prisma.lead.findMany({
      where,
      take: limit + 1, // Fetch one extra to determine if there's a next page
      cursor: params.cursor ? { id: params.cursor } : undefined,
      skip: params.cursor ? 1 : 0,
      orderBy: { [params.sortBy || 'createdAt']: params.sortOrder || 'desc' },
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
    prisma.lead.count({ where }),
  ]);

  const hasMore = leads.length > limit;
  const resultLeads = hasMore ? leads.slice(0, limit) : leads;
  const nextCursor = hasMore ? resultLeads[resultLeads.length - 1].id : null;

  return {
    leads: resultLeads as RecentLead[],
    nextCursor,
    total,
  };
}

// -----------------------------------------------------------------------------
// BATCH OPERATIONS
// -----------------------------------------------------------------------------

export async function batchUpdateLeadStatus(
  leadIds: string[],
  status: string
): Promise<number> {
  const result = await prisma.lead.updateMany({
    where: { id: { in: leadIds } },
    data: { status: status as any, updatedAt: new Date() },
  });
  return result.count;
}

export async function batchDeleteLeads(leadIds: string[]): Promise<number> {
  // Delete in transaction to maintain referential integrity
  const result = await prisma.$transaction(async (tx) => {
    await tx.eventLog.deleteMany({ where: { leadId: { in: leadIds } } });
    await tx.conversation.deleteMany({ where: { leadId: { in: leadIds } } });
    const deleted = await tx.lead.deleteMany({ where: { id: { in: leadIds } } });
    return deleted.count;
  });
  return result;
}

// -----------------------------------------------------------------------------
// CLEANUP UTILITIES
// -----------------------------------------------------------------------------

export async function cleanupOldEventLogs(daysToKeep: number = 90): Promise<number> {
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - daysToKeep);
  
  const result = await prisma.eventLog.deleteMany({
    where: { createdAt: { lt: cutoffDate } },
  });
  
  return result.count;
}

export async function cleanupAbandonedConversations(hoursOld: number = 24): Promise<number> {
  const cutoffDate = new Date();
  cutoffDate.setHours(cutoffDate.getHours() - hoursOld);
  
  const result = await prisma.conversation.updateMany({
    where: {
      isComplete: false,
      convertedToLead: false,
      startedAt: { lt: cutoffDate },
    },
    data: { isComplete: true, endedAt: new Date() },
  });
  
  return result.count;
}
