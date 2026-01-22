// =============================================================================
// FILE: app/admin/leads/page.tsx
// Lead Management — Full CRUD with Advanced Filtering
// MetaCognixion God Mode — Lead Operations Center
// =============================================================================

import React from 'react';
import Link from 'next/link';
import prisma from '@/lib/db';
import { LeadStatus, LeadType, Industry, Timeline } from '@prisma/client';

// -----------------------------------------------------------------------------
// TYPES
// -----------------------------------------------------------------------------

interface LeadsPageProps {
  searchParams: {
    page?: string;
    limit?: string;
    status?: string;
    type?: string;
    industry?: string;
    timeline?: string;
    search?: string;
    sort?: string;
    order?: string;
  };
}

// -----------------------------------------------------------------------------
// DATA FETCHING
// -----------------------------------------------------------------------------

async function getLeads(params: LeadsPageProps['searchParams']) {
  const page = parseInt(params.page || '1');
  const limit = parseInt(params.limit || '25');
  const skip = (page - 1) * limit;
  
  const where: any = {};
  
  // Filters
  if (params.status && params.status !== 'all') {
    where.status = params.status as LeadStatus;
  }
  if (params.type && params.type !== 'all') {
    where.leadType = params.type as LeadType;
  }
  if (params.industry && params.industry !== 'all') {
    where.industry = params.industry as Industry;
  }
  if (params.timeline && params.timeline !== 'all') {
    where.timeline = params.timeline as Timeline;
  }
  if (params.search) {
    where.OR = [
      { email: { contains: params.search, mode: 'insensitive' } },
      { firstName: { contains: params.search, mode: 'insensitive' } },
      { lastName: { contains: params.search, mode: 'insensitive' } },
      { company: { contains: params.search, mode: 'insensitive' } },
      { phone: { contains: params.search } },
    ];
  }
  
  // Sorting
  const sortField = params.sort || 'createdAt';
  const sortOrder = params.order || 'desc';
  const orderBy: any = { [sortField]: sortOrder };
  
  const [leads, total] = await Promise.all([
    prisma.lead.findMany({
      where,
      orderBy,
      skip,
      take: limit,
      include: {
        conversations: {
          select: { id: true },
        },
        _count: {
          select: { conversations: true, events: true },
        },
      },
    }),
    prisma.lead.count({ where }),
  ]);
  
  return {
    leads,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
}

async function getFilterCounts() {
  const [statusCounts, typeCounts, industryCounts] = await Promise.all([
    prisma.lead.groupBy({
      by: ['status'],
      _count: { status: true },
    }),
    prisma.lead.groupBy({
      by: ['leadType'],
      _count: { leadType: true },
    }),
    prisma.lead.groupBy({
      by: ['industry'],
      _count: { industry: true },
    }),
  ]);
  
  return {
    statusCounts: statusCounts.reduce((acc, item) => {
      acc[item.status] = item._count.status;
      return acc;
    }, {} as Record<string, number>),
    typeCounts: typeCounts.reduce((acc, item) => {
      acc[item.leadType] = item._count.leadType;
      return acc;
    }, {} as Record<string, number>),
    industryCounts: industryCounts.reduce((acc, item) => {
      if (item.industry) acc[item.industry] = item._count.industry;
      return acc;
    }, {} as Record<string, number>),
  };
}

// -----------------------------------------------------------------------------
// COMPONENTS
// -----------------------------------------------------------------------------

function LeadTypeIndicator({ type }: { type: string }) {
  const config: Record<string, { bg: string; text: string; label: string }> = {
    emergency: { bg: 'bg-red-500/10', text: 'text-red-400', label: '🚨 Emergency' },
    government: { bg: 'bg-amber-500/10', text: 'text-amber-400', label: '🏛️ Government' },
    standard: { bg: 'bg-slate-500/10', text: 'text-slate-400', label: '📋 Standard' },
  };
  const style = config[type] || config.standard;
  
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded ${style.bg} ${style.text}`}>
      {style.label}
    </span>
  );
}

function StatusBadge({ status }: { status: string }) {
  const config: Record<string, { bg: string; text: string; dot: string }> = {
    new: { bg: 'bg-blue-500/10', text: 'text-blue-400', dot: 'bg-blue-400' },
    qualified: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', dot: 'bg-emerald-400' },
    contacted: { bg: 'bg-violet-500/10', text: 'text-violet-400', dot: 'bg-violet-400' },
    meeting_scheduled: { bg: 'bg-amber-500/10', text: 'text-amber-400', dot: 'bg-amber-400' },
    proposal_sent: { bg: 'bg-cyan-500/10', text: 'text-cyan-400', dot: 'bg-cyan-400' },
    won: { bg: 'bg-green-500/10', text: 'text-green-400', dot: 'bg-green-400' },
    lost: { bg: 'bg-red-500/10', text: 'text-red-400', dot: 'bg-red-400' },
  };
  const style = config[status] || config.new;
  
  return (
    <span className={`inline-flex items-center gap-1.5 px-2 py-1 text-xs font-medium rounded ${style.bg} ${style.text}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`}></span>
      {status.replace(/_/g, ' ')}
    </span>
  );
}

function PriorityIndicator({ priority }: { priority: number }) {
  const getColor = (p: number) => {
    if (p <= 2) return 'text-red-400';
    if (p <= 4) return 'text-amber-400';
    if (p <= 6) return 'text-blue-400';
    return 'text-slate-400';
  };
  
  return (
    <span className={`font-mono text-sm font-bold ${getColor(priority)}`}>
      P{priority}
    </span>
  );
}

function FilterButton({ 
  label, 
  value, 
  currentValue, 
  count,
  paramName,
  baseUrl,
}: { 
  label: string;
  value: string;
  currentValue: string | undefined;
  count?: number;
  paramName: string;
  baseUrl: string;
}) {
  const isActive = currentValue === value || (!currentValue && value === 'all');
  const url = value === 'all' 
    ? baseUrl.replace(new RegExp(`[?&]${paramName}=[^&]*`), '').replace(/^&/, '?')
    : `${baseUrl}${baseUrl.includes('?') ? '&' : '?'}${paramName}=${value}`;
  
  return (
    <Link
      href={url}
      className={`
        px-3 py-1.5 text-sm rounded-lg transition-colors
        ${isActive 
          ? 'bg-violet-500/20 text-violet-300 border border-violet-500/30' 
          : 'bg-slate-800/50 text-slate-400 border border-slate-700 hover:border-slate-600'
        }
      `}
    >
      {label}
      {count !== undefined && (
        <span className="ml-1.5 text-xs opacity-60">({count})</span>
      )}
    </Link>
  );
}

function Pagination({ 
  page, 
  totalPages, 
  baseUrl 
}: { 
  page: number;
  totalPages: number;
  baseUrl: string;
}) {
  const pages = [];
  const maxVisible = 5;
  let start = Math.max(1, page - Math.floor(maxVisible / 2));
  const end = Math.min(totalPages, start + maxVisible - 1);
  
  if (end - start < maxVisible - 1) {
    start = Math.max(1, end - maxVisible + 1);
  }
  
  for (let i = start; i <= end; i++) {
    pages.push(i);
  }
  
  const getPageUrl = (p: number) => {
    const url = new URL(baseUrl, 'http://localhost');
    url.searchParams.set('page', String(p));
    return url.pathname + url.search;
  };
  
  return (
    <div className="flex items-center gap-2">
      <Link
        href={getPageUrl(Math.max(1, page - 1))}
        className={`px-3 py-1.5 text-sm rounded-lg bg-slate-800/50 border border-slate-700 ${
          page === 1 ? 'opacity-50 pointer-events-none' : 'hover:border-slate-600'
        }`}
      >
        ←
      </Link>
      
      {start > 1 && (
        <>
          <Link href={getPageUrl(1)} className="px-3 py-1.5 text-sm rounded-lg bg-slate-800/50 border border-slate-700 hover:border-slate-600">1</Link>
          {start > 2 && <span className="text-slate-500">...</span>}
        </>
      )}
      
      {pages.map(p => (
        <Link
          key={p}
          href={getPageUrl(p)}
          className={`px-3 py-1.5 text-sm rounded-lg border ${
            p === page 
              ? 'bg-violet-500/20 text-violet-300 border-violet-500/30' 
              : 'bg-slate-800/50 border-slate-700 hover:border-slate-600'
          }`}
        >
          {p}
        </Link>
      ))}
      
      {end < totalPages && (
        <>
          {end < totalPages - 1 && <span className="text-slate-500">...</span>}
          <Link href={getPageUrl(totalPages)} className="px-3 py-1.5 text-sm rounded-lg bg-slate-800/50 border border-slate-700 hover:border-slate-600">{totalPages}</Link>
        </>
      )}
      
      <Link
        href={getPageUrl(Math.min(totalPages, page + 1))}
        className={`px-3 py-1.5 text-sm rounded-lg bg-slate-800/50 border border-slate-700 ${
          page === totalPages ? 'opacity-50 pointer-events-none' : 'hover:border-slate-600'
        }`}
      >
        →
      </Link>
    </div>
  );
}

// -----------------------------------------------------------------------------
// MAIN PAGE
// -----------------------------------------------------------------------------

export default async function LeadsPage({ searchParams }: LeadsPageProps) {
  const { leads, pagination } = await getLeads(searchParams);
  const filterCounts = await getFilterCounts();
  
  const baseUrl = '/admin/leads';
  const currentParams = new URLSearchParams();
  Object.entries(searchParams).forEach(([key, value]) => {
    if (value) currentParams.set(key, value);
  });
  const queryString = currentParams.toString();
  const fullUrl = queryString ? `${baseUrl}?${queryString}` : baseUrl;
  
  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Lead Management</h1>
          <p className="text-slate-400">
            {pagination.total} total leads • Page {pagination.page} of {pagination.totalPages}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 text-sm font-medium bg-slate-800 border border-slate-700 rounded-lg text-slate-300 hover:border-slate-600 transition-colors">
            Export CSV
          </button>
          <button className="px-4 py-2 text-sm font-medium bg-violet-600 hover:bg-violet-500 rounded-lg text-white transition-colors">
            + Add Lead
          </button>
        </div>
      </div>
      
      {/* Search and filters */}
      <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 space-y-4">
        {/* Search */}
        <div className="flex items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <input
              type="text"
              placeholder="Search by name, email, company, phone..."
              defaultValue={searchParams.search}
              className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-2 pl-10 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-violet-500"
            />
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
        
        {/* Filter rows */}
        <div className="space-y-3">
          {/* Lead Type */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 uppercase tracking-wider w-16">Type</span>
            <div className="flex items-center gap-2 flex-wrap">
              <FilterButton label="All" value="all" currentValue={searchParams.type} paramName="type" baseUrl={fullUrl} />
              <FilterButton label="🚨 Emergency" value="emergency" currentValue={searchParams.type} count={filterCounts.typeCounts.emergency} paramName="type" baseUrl={fullUrl} />
              <FilterButton label="🏛️ Government" value="government" currentValue={searchParams.type} count={filterCounts.typeCounts.government} paramName="type" baseUrl={fullUrl} />
              <FilterButton label="📋 Standard" value="standard" currentValue={searchParams.type} count={filterCounts.typeCounts.standard} paramName="type" baseUrl={fullUrl} />
            </div>
          </div>
          
          {/* Status */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 uppercase tracking-wider w-16">Status</span>
            <div className="flex items-center gap-2 flex-wrap">
              <FilterButton label="All" value="all" currentValue={searchParams.status} paramName="status" baseUrl={fullUrl} />
              {['new', 'qualified', 'contacted', 'meeting_scheduled', 'proposal_sent', 'won', 'lost'].map(status => (
                <FilterButton 
                  key={status}
                  label={status.replace(/_/g, ' ')} 
                  value={status} 
                  currentValue={searchParams.status} 
                  count={filterCounts.statusCounts[status]}
                  paramName="status" 
                  baseUrl={fullUrl} 
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      
      {/* Leads table */}
      <div className="bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-800/30">
                <th className="text-left text-xs font-medium text-slate-400 uppercase tracking-wider px-6 py-4">
                  <input type="checkbox" className="rounded bg-slate-700 border-slate-600" />
                </th>
                <th className="text-left text-xs font-medium text-slate-400 uppercase tracking-wider px-6 py-4">Lead</th>
                <th className="text-left text-xs font-medium text-slate-400 uppercase tracking-wider px-6 py-4">Type</th>
                <th className="text-left text-xs font-medium text-slate-400 uppercase tracking-wider px-6 py-4">Status</th>
                <th className="text-left text-xs font-medium text-slate-400 uppercase tracking-wider px-6 py-4">Priority</th>
                <th className="text-left text-xs font-medium text-slate-400 uppercase tracking-wider px-6 py-4">Services</th>
                <th className="text-left text-xs font-medium text-slate-400 uppercase tracking-wider px-6 py-4">Timeline</th>
                <th className="text-left text-xs font-medium text-slate-400 uppercase tracking-wider px-6 py-4">Created</th>
                <th className="text-left text-xs font-medium text-slate-400 uppercase tracking-wider px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {leads.map((lead) => (
                <tr key={lead.id} className="hover:bg-slate-800/30 transition-colors group">
                  <td className="px-6 py-4">
                    <input type="checkbox" className="rounded bg-slate-700 border-slate-600" />
                  </td>
                  <td className="px-6 py-4">
                    <Link href={`/admin/leads/${lead.id}`} className="block">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-white font-bold text-sm">
                          {(lead.firstName?.[0] || lead.email?.[0] || '?').toUpperCase()}
                        </div>
                        <div>
                          <p className="font-medium text-white group-hover:text-violet-300 transition-colors">
                            {lead.firstName || lead.lastName 
                              ? `${lead.firstName || ''} ${lead.lastName || ''}`.trim()
                              : 'Unknown'}
                          </p>
                          <p className="text-sm text-slate-400">{lead.email || 'No email'}</p>
                          {lead.company && (
                            <p className="text-xs text-slate-500">{lead.company}</p>
                          )}
                        </div>
                      </div>
                    </Link>
                  </td>
                  <td className="px-6 py-4">
                    <LeadTypeIndicator type={lead.leadType} />
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={lead.status} />
                  </td>
                  <td className="px-6 py-4">
                    <PriorityIndicator priority={lead.priority} />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1 max-w-48">
                      {lead.serviceInterest.slice(0, 2).map((service) => (
                        <span key={service} className="px-1.5 py-0.5 text-xs bg-slate-700 text-slate-300 rounded">
                          {service.replace(/_/g, ' ')}
                        </span>
                      ))}
                      {lead.serviceInterest.length > 2 && (
                        <span className="px-1.5 py-0.5 text-xs bg-slate-700 text-slate-400 rounded">
                          +{lead.serviceInterest.length - 2}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-slate-300 capitalize">
                      {lead.timeline?.replace(/_/g, ' ') || '—'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-sm text-slate-300">
                        {new Date(lead.createdAt).toLocaleDateString()}
                      </p>
                      <p className="text-xs text-slate-500">
                        {new Date(lead.createdAt).toLocaleTimeString()}
                      </p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Link
                        href={`/admin/leads/${lead.id}`}
                        className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded transition-colors"
                        title="View details"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      </Link>
                      <button
                        className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded transition-colors"
                        title="Edit"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                      <button
                        className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded transition-colors"
                        title="Delete"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {leads.length === 0 && (
                <tr>
                  <td colSpan={9} className="px-6 py-12 text-center">
                    <div className="text-slate-400">
                      <p className="text-lg mb-2">No leads found</p>
                      <p className="text-sm">Try adjusting your filters or search query</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        {pagination.totalPages > 1 && (
          <div className="px-6 py-4 border-t border-slate-800 flex items-center justify-between">
            <p className="text-sm text-slate-400">
              Showing {((pagination.page - 1) * pagination.limit) + 1} to {Math.min(pagination.page * pagination.limit, pagination.total)} of {pagination.total} leads
            </p>
            <Pagination page={pagination.page} totalPages={pagination.totalPages} baseUrl={fullUrl} />
          </div>
        )}
      </div>
    </div>
  );
}
