// =============================================================================
// FILE: app/api/admin/leads/[id]/route.ts
// Admin API — Individual Lead Operations
// MetaCognixion God Mode — Lead CRUD
// =============================================================================

import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { z } from 'zod';

const LeadUpdateSchema = z.object({
  status: z.enum(['new', 'qualified', 'contacted', 'meeting_scheduled', 'proposal_sent', 'won', 'lost']).optional(),
  priority: z.number().int().min(1).max(10).optional(),
  firstName: z.string().max(100).optional(),
  lastName: z.string().max(100).optional(),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  company: z.string().max(200).optional(),
  jobTitle: z.string().max(100).optional(),
  industry: z.enum(['government', 'education', 'enterprise', 'retail', 'healthcare', 'finance', 'other']).optional(),
  assignedTo: z.string().optional(),
  projectSummary: z.string().max(5000).optional(),
});

// GET - Single lead
export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const lead = await prisma.lead.findUnique({
      where: { id: params.id },
      include: {
        conversations: { orderBy: { startedAt: 'desc' } },
        events: { orderBy: { createdAt: 'desc' }, take: 50 },
      },
    });

    if (!lead) {
      return NextResponse.json({ success: false, error: 'Lead not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: lead });
  } catch (error) {
    console.error('Admin lead GET error:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch lead' }, { status: 500 });
  }
}

// PATCH - Update lead
export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const body = await request.json();
    const validation = LeadUpdateSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json({ success: false, error: 'Invalid data', details: validation.error.flatten() }, { status: 400 });
    }

    const existingLead = await prisma.lead.findUnique({ where: { id: params.id } });
    if (!existingLead) {
      return NextResponse.json({ success: false, error: 'Lead not found' }, { status: 404 });
    }

    const lead = await prisma.lead.update({
      where: { id: params.id },
      data: { ...validation.data, lastContactedAt: validation.data.status === 'contacted' ? new Date() : undefined },
    });

    // Log status changes
    if (validation.data.status && validation.data.status !== existingLead.status) {
      await prisma.eventLog.create({
        data: { eventType: 'lead_created', payload: { action: 'status_change', from: existingLead.status, to: validation.data.status }, leadId: lead.id },
      });
    }

    return NextResponse.json({ success: true, data: lead });
  } catch (error) {
    console.error('Admin lead PATCH error:', error);
    return NextResponse.json({ success: false, error: 'Failed to update lead' }, { status: 500 });
  }
}

// DELETE - Delete lead
export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const lead = await prisma.lead.findUnique({ where: { id: params.id } });
    if (!lead) {
      return NextResponse.json({ success: false, error: 'Lead not found' }, { status: 404 });
    }

    // Delete related records first
    await prisma.eventLog.deleteMany({ where: { leadId: params.id } });
    await prisma.conversation.deleteMany({ where: { leadId: params.id } });
    await prisma.lead.delete({ where: { id: params.id } });

    return NextResponse.json({ success: true, message: 'Lead deleted' });
  } catch (error) {
    console.error('Admin lead DELETE error:', error);
    return NextResponse.json({ success: false, error: 'Failed to delete lead' }, { status: 500 });
  }
}
