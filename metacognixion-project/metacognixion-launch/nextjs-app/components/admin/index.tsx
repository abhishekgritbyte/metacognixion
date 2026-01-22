// =============================================================================
// FILE: components/admin/index.tsx
// Admin UI Components — Reusable God Mode Components
// MetaCognixion Admin Design System
// =============================================================================

import React from 'react';
import Link from 'next/link';

// -----------------------------------------------------------------------------
// STAT CARD
// -----------------------------------------------------------------------------

export function StatCard({
  title,
  value,
  subtitle,
  icon,
  trend,
  trendDirection,
  href,
}: {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: string;
  trend?: string;
  trendDirection?: 'up' | 'down' | 'neutral';
  href?: string;
}) {
  const trendColors = {
    up: 'text-emerald-400',
    down: 'text-red-400',
    neutral: 'text-slate-400',
  };

  const content = (
    <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 hover:border-slate-700 transition-colors">
      <div className="flex items-start justify-between mb-4">
        {icon && <span className="text-2xl">{icon}</span>}
        {trend && (
          <span className={`text-sm font-medium ${trendColors[trendDirection || 'neutral']}`}>
            {trendDirection === 'up' && '↑'}{trendDirection === 'down' && '↓'} {trend}
          </span>
        )}
      </div>
      <p className="text-3xl font-bold text-white mb-1">{value}</p>
      <p className="text-sm text-slate-400">{title}</p>
      {subtitle && <p className="text-xs text-slate-500 mt-1">{subtitle}</p>}
    </div>
  );

  return href ? <Link href={href}>{content}</Link> : content;
}

// -----------------------------------------------------------------------------
// DATA TABLE
// -----------------------------------------------------------------------------

export function DataTable({
  columns,
  data,
  onRowClick,
}: {
  columns: { key: string; header: string; render?: (value: any, row: any) => React.ReactNode }[];
  data: Record<string, any>[];
  onRowClick?: (row: any) => void;
}) {
  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-800 bg-slate-800/30">
              {columns.map((col) => (
                <th key={col.key} className="text-left text-xs font-medium text-slate-400 uppercase tracking-wider px-6 py-4">
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {data.map((row, i) => (
              <tr
                key={i}
                className={`hover:bg-slate-800/30 transition-colors ${onRowClick ? 'cursor-pointer' : ''}`}
                onClick={() => onRowClick?.(row)}
              >
                {columns.map((col) => (
                  <td key={col.key} className="px-6 py-4">
                    {col.render ? col.render(row[col.key], row) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))}
            {data.length === 0 && (
              <tr>
                <td colSpan={columns.length} className="px-6 py-12 text-center text-slate-400">
                  No data available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// -----------------------------------------------------------------------------
// BADGES
// -----------------------------------------------------------------------------

export function Badge({
  children,
  variant = 'default',
}: {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'purple';
}) {
  const variants = {
    default: 'bg-slate-500/10 text-slate-400',
    success: 'bg-emerald-500/10 text-emerald-400',
    warning: 'bg-amber-500/10 text-amber-400',
    danger: 'bg-red-500/10 text-red-400',
    info: 'bg-blue-500/10 text-blue-400',
    purple: 'bg-violet-500/10 text-violet-400',
  };

  return (
    <span className={`inline-flex items-center px-2 py-0.5 text-xs font-medium rounded ${variants[variant]}`}>
      {children}
    </span>
  );
}

export function LeadTypeBadge({ type }: { type: string }) {
  const config: Record<string, { variant: 'danger' | 'warning' | 'default'; icon: string }> = {
    emergency: { variant: 'danger', icon: '🚨' },
    government: { variant: 'warning', icon: '🏛️' },
    standard: { variant: 'default', icon: '📋' },
  };
  const { variant, icon } = config[type] || config.standard;
  return <Badge variant={variant}>{icon} {type}</Badge>;
}

export function StatusBadge({ status }: { status: string }) {
  const config: Record<string, 'success' | 'warning' | 'danger' | 'info' | 'purple' | 'default'> = {
    new: 'info',
    qualified: 'success',
    contacted: 'purple',
    meeting_scheduled: 'warning',
    proposal_sent: 'info',
    won: 'success',
    lost: 'danger',
    confirmed: 'success',
    cancelled: 'danger',
    completed: 'default',
  };
  return <Badge variant={config[status] || 'default'}>{status.replace(/_/g, ' ')}</Badge>;
}

// -----------------------------------------------------------------------------
// BUTTONS
// -----------------------------------------------------------------------------

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  disabled,
  onClick,
  href,
  className = '',
}: {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  onClick?: () => void;
  href?: string;
  className?: string;
}) {
  const variants = {
    primary: 'bg-violet-600 hover:bg-violet-500 text-white',
    secondary: 'bg-slate-800 border border-slate-700 text-slate-300 hover:border-slate-600',
    danger: 'bg-red-600 hover:bg-red-500 text-white',
    ghost: 'text-slate-400 hover:text-white hover:bg-slate-800',
  };
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  const classes = `inline-flex items-center justify-center font-medium rounded-lg transition-colors ${variants[variant]} ${sizes[size]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`;

  if (href) {
    return <Link href={href} className={classes}>{children}</Link>;
  }

  return (
    <button onClick={onClick} disabled={disabled} className={classes}>
      {children}
    </button>
  );
}

// -----------------------------------------------------------------------------
// CARDS
// -----------------------------------------------------------------------------

export function Card({
  title,
  action,
  children,
  className = '',
}: {
  title?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`bg-slate-900/50 border border-slate-800 rounded-xl ${className}`}>
      {title && (
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <h3 className="font-semibold text-white">{title}</h3>
          {action}
        </div>
      )}
      <div className="p-6">{children}</div>
    </div>
  );
}

// -----------------------------------------------------------------------------
// EMPTY STATE
// -----------------------------------------------------------------------------

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="text-center py-12">
      {icon && <span className="text-4xl mb-4 block">{icon}</span>}
      <p className="text-lg text-white font-medium mb-2">{title}</p>
      {description && <p className="text-sm text-slate-400 mb-4">{description}</p>}
      {action}
    </div>
  );
}

// -----------------------------------------------------------------------------
// LOADING
// -----------------------------------------------------------------------------

export function LoadingSpinner({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const sizes = { sm: 'w-4 h-4', md: 'w-8 h-8', lg: 'w-12 h-12' };
  return (
    <div className={`${sizes[size]} border-2 border-slate-600 border-t-violet-500 rounded-full animate-spin`}></div>
  );
}

export function PageLoading() {
  return (
    <div className="flex items-center justify-center py-24">
      <LoadingSpinner size="lg" />
    </div>
  );
}
