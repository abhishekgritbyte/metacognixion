// =============================================================================
// FILE: app/api/admin/leads/route.ts
// Admin API — Lead CRUD Operations
// MetaCognixion God Mode — Lead Management API
// =============================================================================

import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { z } from 'zod';

// Schema for lead updates
const LeadUpdateSchema = z.object({
  status: z.enum(['new', 'qualified', 'contacted', 'meeting_scheduled', 'proposal_sent', 'won', 'lost']).optional(),
  priority: z.number().int().min(1).max(10).optional(),
  firstName: z.string().max(100).optional(),
  lastName: z.string().max(100).optional(),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  company: z.string().max(200).optional(),
  jobTitle: z.string().max(100).optional(),
  assignedTo: z.string().optional(),
  projectSummary: z.string().max(5000).optional(),
});

// GET - List leads with filters
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '25');
    const status = searchParams.get('status');
    const type = searchParams.get('type');
    const search = searchParams.get('search');
    
    const where: any = {};
    if (status && status !== 'all') where.status = status;
    if (type && type !== 'all') where.leadType = type;
    if (search) {
      where.OR = [
        { email: { contains: search, mode: 'insensitive' } },
        { firstName: { contains: search, mode: 'insensitive' } },
        { lastName: { contains: search, mode: 'insensitive' } },
        { company: { contains: search, mode: 'insensitive' } },
      ];
    }

    const [leads, total] = await Promise.all([
      prisma.lead.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.lead.count({ where }),
    ]);

    return NextResponse.json({
      success: true,
      data: leads,
      pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
    });
  } catch (error) {
    console.error('Admin leads GET error:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch leads' }, { status: 500 });
  }
}

// POST - Create new lead manually
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const lead = await prisma.lead.create({
      data: {
        leadType: body.leadType || 'standard',
        status: 'new',
        priority: body.priority || 5,
        firstName: body.firstName,
        lastName: body.lastName,
        email: body.email,
        phone: body.phone,
        company: body.company,
        jobTitle: body.jobTitle,
        industry: body.industry,
        serviceInterest: body.serviceInterest || [],
        timeline: body.timeline,
        projectSummary: body.projectSummary,
        source: 'admin_manual',
        consentDataUse: true,
      },
    });

    await prisma.eventLog.create({
      data: { eventType: 'lead_created', payload: { source: 'admin_manual', adminCreated: true }, leadId: lead.id },
    });

    return NextResponse.json({ success: true, data: lead }, { status: 201 });
  } catch (error) {
    console.error('Admin leads POST error:', error);
    return NextResponse.json({ success: false, error: 'Failed to create lead' }, { status: 500 });
  }
}
