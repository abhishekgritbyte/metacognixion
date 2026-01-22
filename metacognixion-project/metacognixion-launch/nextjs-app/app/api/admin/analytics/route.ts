// =============================================================================
// FILE: app/api/admin/analytics/route.ts
// Admin API — Analytics & Metrics
// MetaCognixion God Mode — Business Intelligence
// =============================================================================

import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const period = searchParams.get('period') || '30'; // days
    const days = parseInt(period);
    
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const [
      totalLeads, periodLeads, emergencyLeads, govLeads,
      totalConversations, convertedConversations,
      totalBookings, confirmedBookings,
      leadsByStatus, leadsByType, leadsByIndustry,
      dailyLeads, dailyConversations,
    ] = await Promise.all([
      prisma.lead.count(),
      prisma.lead.count({ where: { createdAt: { gte: startDate } } }),
      prisma.lead.count({ where: { leadType: 'emergency', createdAt: { gte: startDate } } }),
      prisma.lead.count({ where: { leadType: 'government', createdAt: { gte: startDate } } }),
      prisma.conversation.count(),
      prisma.conversation.count({ where: { convertedToLead: true } }),
      prisma.booking.count(),
      prisma.booking.count({ where: { status: 'confirmed' } }),
      prisma.lead.groupBy({ by: ['status'], _count: { status: true } }),
      prisma.lead.groupBy({ by: ['leadType'], _count: { leadType: true } }),
      prisma.lead.groupBy({ by: ['industry'], _count: { industry: true }, where: { industry: { not: null } } }),
      prisma.$queryRaw<{ date: Date; count: bigint }[]>`
        SELECT DATE(created_at) as date, COUNT(*) as count 
        FROM "Lead" WHERE created_at >= ${startDate}
        GROUP BY DATE(created_at) ORDER BY date ASC
      `,
      prisma.$queryRaw<{ date: Date; count: bigint }[]>`
        SELECT DATE(started_at) as date, COUNT(*) as count 
        FROM "Conversation" WHERE started_at >= ${startDate}
        GROUP BY DATE(started_at) ORDER BY date ASC
      `,
    ]);

    const conversionRate = totalConversations > 0 ? (convertedConversations / totalConversations) * 100 : 0;
    const bookingRate = periodLeads > 0 ? (confirmedBookings / periodLeads) * 100 : 0;

    return NextResponse.json({
      success: true,
      data: {
        overview: {
          totalLeads,
          periodLeads,
          emergencyLeads,
          govLeads,
          totalConversations,
          convertedConversations,
          totalBookings,
          confirmedBookings,
          conversionRate: conversionRate.toFixed(1),
          bookingRate: bookingRate.toFixed(1),
        },
        distributions: {
          byStatus: leadsByStatus.map(s => ({ status: s.status, count: s._count.status })),
          byType: leadsByType.map(t => ({ type: t.leadType, count: t._count.leadType })),
          byIndustry: leadsByIndustry.map(i => ({ industry: i.industry, count: i._count.industry })),
        },
        timeSeries: {
          leads: dailyLeads.map(d => ({ date: d.date.toISOString().split('T')[0], count: Number(d.count) })),
          conversations: dailyConversations.map(d => ({ date: d.date.toISOString().split('T')[0], count: Number(d.count) })),
        },
        period: { days, startDate: startDate.toISOString(), endDate: new Date().toISOString() },
      },
    });
  } catch (error) {
    console.error('Admin analytics error:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch analytics' }, { status: 500 });
  }
}
