// =============================================================================
// FILE: lib/admin/auth.ts
// Admin Authentication & Authorization System
// MetaCognixion God Mode — Omniscient Security Layer
// =============================================================================

import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { z } from 'zod';

// -----------------------------------------------------------------------------
// TYPES & SCHEMAS
// -----------------------------------------------------------------------------

export const AdminRoleEnum = z.enum(['SUPER_ADMIN', 'ADMIN', 'OPERATOR', 'VIEWER']);
export type AdminRole = z.infer<typeof AdminRoleEnum>;

export const PermissionEnum = z.enum([
  // Lead permissions
  'leads:read', 'leads:write', 'leads:delete', 'leads:export',
  // Conversation permissions
  'conversations:read', 'conversations:delete',
  // Booking permissions
  'bookings:read', 'bookings:write', 'bookings:cancel',
  // Analytics permissions
  'analytics:read', 'analytics:export',
  // Settings permissions
  'settings:read', 'settings:write',
  // Security permissions
  'security:read', 'security:write', 'security:audit',
  // User management
  'users:read', 'users:write', 'users:delete', 'users:impersonate',
  // System permissions
  'system:maintenance', 'system:api_keys',
]);
export type Permission = z.infer<typeof PermissionEnum>;

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: AdminRole;
  permissions: Permission[];
  avatarUrl?: string;
  lastLoginAt?: Date;
  createdAt: Date;
}

export interface AdminSession {
  userId: string;
  email: string;
  name: string;
  role: AdminRole;
  permissions: Permission[];
  expiresAt: Date;
  ipAddress?: string;
}

// -----------------------------------------------------------------------------
// ROLE-PERMISSION MAPPING
// -----------------------------------------------------------------------------

export const ROLE_PERMISSIONS: Record<AdminRole, Permission[]> = {
  SUPER_ADMIN: [
    'leads:read', 'leads:write', 'leads:delete', 'leads:export',
    'conversations:read', 'conversations:delete',
    'bookings:read', 'bookings:write', 'bookings:cancel',
    'analytics:read', 'analytics:export',
    'settings:read', 'settings:write',
    'security:read', 'security:write', 'security:audit',
    'users:read', 'users:write', 'users:delete', 'users:impersonate',
    'system:maintenance', 'system:api_keys',
  ],
  ADMIN: [
    'leads:read', 'leads:write', 'leads:export',
    'conversations:read',
    'bookings:read', 'bookings:write', 'bookings:cancel',
    'analytics:read', 'analytics:export',
    'settings:read', 'settings:write',
    'security:read', 'security:audit',
    'users:read', 'users:write',
  ],
  OPERATOR: [
    'leads:read', 'leads:write',
    'conversations:read',
    'bookings:read', 'bookings:write',
    'analytics:read',
    'settings:read',
  ],
  VIEWER: [
    'leads:read',
    'conversations:read',
    'bookings:read',
    'analytics:read',
  ],
};

// -----------------------------------------------------------------------------
// SESSION MANAGEMENT
// -----------------------------------------------------------------------------

const SESSION_COOKIE_NAME = 'mcx_admin_session';
const SESSION_DURATION_HOURS = 8;

// In production, use database/Redis for sessions
const sessionStore = new Map<string, AdminSession>();

export function generateSessionId(): string {
  return `sess_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`;
}

export async function createSession(user: AdminUser, ipAddress?: string): Promise<string> {
  const sessionId = generateSessionId();
  const session: AdminSession = {
    userId: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    permissions: user.permissions.length > 0 ? user.permissions : ROLE_PERMISSIONS[user.role],
    expiresAt: new Date(Date.now() + SESSION_DURATION_HOURS * 60 * 60 * 1000),
    ipAddress,
  };
  
  sessionStore.set(sessionId, session);
  return sessionId;
}

export async function getSession(sessionId: string): Promise<AdminSession | null> {
  const session = sessionStore.get(sessionId);
  
  if (!session) return null;
  if (new Date() > session.expiresAt) {
    sessionStore.delete(sessionId);
    return null;
  }
  
  return session;
}

export async function destroySession(sessionId: string): Promise<void> {
  sessionStore.delete(sessionId);
}

// -----------------------------------------------------------------------------
// MIDDLEWARE HELPERS
// -----------------------------------------------------------------------------

export async function getSessionFromRequest(request: NextRequest): Promise<AdminSession | null> {
  const cookieStore = cookies();
  const sessionCookie = cookieStore.get(SESSION_COOKIE_NAME);
  
  if (!sessionCookie?.value) return null;
  
  return getSession(sessionCookie.value);
}

export function hasPermission(session: AdminSession, permission: Permission): boolean {
  if (session.role === 'SUPER_ADMIN') return true;
  return session.permissions.includes(permission);
}

export function hasAnyPermission(session: AdminSession, permissions: Permission[]): boolean {
  if (session.role === 'SUPER_ADMIN') return true;
  return permissions.some(p => session.permissions.includes(p));
}

export function hasAllPermissions(session: AdminSession, permissions: Permission[]): boolean {
  if (session.role === 'SUPER_ADMIN') return true;
  return permissions.every(p => session.permissions.includes(p));
}

// -----------------------------------------------------------------------------
// API ROUTE PROTECTION
// -----------------------------------------------------------------------------

export type AdminRouteHandler = (
  request: NextRequest,
  session: AdminSession,
  context?: { params?: Record<string, string> }
) => Promise<NextResponse>;

export function withAdminAuth(
  handler: AdminRouteHandler,
  requiredPermissions?: Permission[]
) {
  return async (request: NextRequest, context?: { params?: Record<string, string> }) => {
    const session = await getSessionFromRequest(request);
    
    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized', code: 'AUTH_REQUIRED' },
        { status: 401 }
      );
    }
    
    if (requiredPermissions && requiredPermissions.length > 0) {
      if (!hasAnyPermission(session, requiredPermissions)) {
        return NextResponse.json(
          { error: 'Forbidden', code: 'INSUFFICIENT_PERMISSIONS' },
          { status: 403 }
        );
      }
    }
    
    return handler(request, session, context);
  };
}

// -----------------------------------------------------------------------------
// DEMO ADMIN USERS (Replace with database in production)
// -----------------------------------------------------------------------------

export const DEMO_ADMIN_USERS: AdminUser[] = [
  {
    id: 'admin_super_001',
    email: 'admin@metacognixion.com',
    name: 'Super Admin',
    role: 'SUPER_ADMIN',
    permissions: ROLE_PERMISSIONS.SUPER_ADMIN,
    createdAt: new Date('2024-01-01'),
  },
  {
    id: 'admin_ops_001',
    email: 'operator@metacognixion.com',
    name: 'Site Operator',
    role: 'OPERATOR',
    permissions: ROLE_PERMISSIONS.OPERATOR,
    createdAt: new Date('2024-01-15'),
  },
];

export async function validateCredentials(
  email: string,
  password: string
): Promise<AdminUser | null> {
  // Demo validation - replace with proper auth in production
  const adminPassword = process.env.ADMIN_PASSWORD || 'metacognixion2024!';
  
  const user = DEMO_ADMIN_USERS.find(u => u.email === email);
  if (user && password === adminPassword) {
    return user;
  }
  
  return null;
}

// -----------------------------------------------------------------------------
// AUDIT LOGGING
// -----------------------------------------------------------------------------

export interface AuditLogEntry {
  id: string;
  timestamp: Date;
  userId: string;
  userEmail: string;
  action: string;
  resource: string;
  resourceId?: string;
  details?: Record<string, unknown>;
  ipAddress?: string;
  userAgent?: string;
}

// In-memory audit log (use database in production)
const auditLog: AuditLogEntry[] = [];

export async function logAdminAction(
  session: AdminSession,
  action: string,
  resource: string,
  resourceId?: string,
  details?: Record<string, unknown>,
  request?: NextRequest
): Promise<void> {
  const entry: AuditLogEntry = {
    id: `audit_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`,
    timestamp: new Date(),
    userId: session.userId,
    userEmail: session.email,
    action,
    resource,
    resourceId,
    details,
    ipAddress: session.ipAddress,
    userAgent: request?.headers.get('user-agent') || undefined,
  };
  
  auditLog.unshift(entry);
  
  // Keep only last 10000 entries in memory
  if (auditLog.length > 10000) {
    auditLog.pop();
  }
  
  console.log(`[AUDIT] ${session.email} | ${action} | ${resource}${resourceId ? `:${resourceId}` : ''}`);
}

export async function getAuditLog(
  limit: number = 100,
  offset: number = 0,
  filters?: {
    userId?: string;
    action?: string;
    resource?: string;
    startDate?: Date;
    endDate?: Date;
  }
): Promise<{ entries: AuditLogEntry[]; total: number }> {
  let filtered = [...auditLog];
  
  if (filters) {
    if (filters.userId) {
      filtered = filtered.filter(e => e.userId === filters.userId);
    }
    if (filters.action) {
      filtered = filtered.filter(e => e.action === filters.action);
    }
    if (filters.resource) {
      filtered = filtered.filter(e => e.resource === filters.resource);
    }
    if (filters.startDate) {
      filtered = filtered.filter(e => e.timestamp >= filters.startDate!);
    }
    if (filters.endDate) {
      filtered = filtered.filter(e => e.timestamp <= filters.endDate!);
    }
  }
  
  return {
    entries: filtered.slice(offset, offset + limit),
    total: filtered.length,
  };
}
