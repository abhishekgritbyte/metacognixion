// =============================================================================
// FILE: components/ui/index.tsx
// Shared UI Components - Reusable across marketing pages
// =============================================================================

import React from 'react';
import Link from 'next/link';

// -----------------------------------------------------------------------------
// BUTTON COMPONENTS
// -----------------------------------------------------------------------------

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'emergency' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export function Button({ 
  variant = 'primary', 
  size = 'md', 
  children, 
  className = '', 
  ...props 
}: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 rounded-lg';
  
  const variants = {
    primary: 'bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-slate-900 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02]',
    secondary: 'border-2 border-slate-600 hover:border-cyan-500 text-white',
    emergency: 'bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-500/25',
    ghost: 'text-slate-400 hover:text-white hover:bg-slate-800/50',
  };
  
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

// -----------------------------------------------------------------------------
// LINK BUTTON
// -----------------------------------------------------------------------------

interface LinkButtonProps {
  href: string;
  variant?: 'primary' | 'secondary' | 'emergency' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  className?: string;
  external?: boolean;
}

export function LinkButton({ 
  href, 
  variant = 'primary', 
  size = 'md', 
  children, 
  className = '',
  external = false,
}: LinkButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 rounded-lg';
  
  const variants = {
    primary: 'bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-slate-900 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02]',
    secondary: 'border-2 border-slate-600 hover:border-cyan-500 text-white',
    emergency: 'bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-500/25',
    ghost: 'text-cyan-400 hover:text-cyan-300',
  };
  
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  if (external) {
    return (
      <a 
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      >
        {children}
      </a>
    );
  }

  return (
    <Link 
      href={href}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </Link>
  );
}

// -----------------------------------------------------------------------------
// SECTION WRAPPER
// -----------------------------------------------------------------------------

interface SectionProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
  bgVariant?: 'default' | 'dark' | 'gradient';
}

export function Section({ id, className = '', children, bgVariant = 'default' }: SectionProps) {
  const bgStyles = {
    default: '',
    dark: 'bg-slate-900/50',
    gradient: 'bg-gradient-to-b from-slate-900 to-slate-950',
  };

  return (
    <section id={id} className={`py-20 lg:py-32 ${bgStyles[bgVariant]} ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  );
}

// -----------------------------------------------------------------------------
// SECTION HEADER
// -----------------------------------------------------------------------------

interface SectionHeaderProps {
  label?: string;
  title: string;
  description?: string;
  centered?: boolean;
}

export function SectionHeader({ label, title, description, centered = false }: SectionHeaderProps) {
  return (
    <div className={`mb-16 ${centered ? 'text-center' : ''}`}>
      {label && (
        <span className="text-cyan-400 text-sm font-mono mb-4 block">{label}</span>
      )}
      <h2 className="text-3xl lg:text-5xl font-bold text-white mb-4">
        {title}
      </h2>
      {description && (
        <p className={`text-slate-400 text-lg ${centered ? 'max-w-2xl mx-auto' : 'max-w-2xl'}`}>
          {description}
        </p>
      )}
    </div>
  );
}

// -----------------------------------------------------------------------------
// CARD
// -----------------------------------------------------------------------------

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  padding?: 'sm' | 'md' | 'lg';
}

export function Card({ children, className = '', hover = true, padding = 'md' }: CardProps) {
  const paddings = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  return (
    <div 
      className={`
        rounded-2xl bg-slate-800/30 border border-slate-700/50
        ${hover ? 'hover:border-cyan-500/30 transition-colors' : ''}
        ${paddings[padding]}
        ${className}
      `}
    >
      {children}
    </div>
  );
}

// -----------------------------------------------------------------------------
// STAT
// -----------------------------------------------------------------------------

interface StatProps {
  value: string;
  label: string;
  valueColor?: 'default' | 'cyan' | 'red';
}

export function Stat({ value, label, valueColor = 'default' }: StatProps) {
  const colors = {
    default: 'text-white',
    cyan: 'text-cyan-400',
    red: 'text-red-400',
  };

  return (
    <div className="text-center">
      <div className={`text-3xl lg:text-4xl font-bold ${colors[valueColor]}`}>{value}</div>
      <div className="text-slate-500 text-sm">{label}</div>
    </div>
  );
}

// -----------------------------------------------------------------------------
// BADGE
// -----------------------------------------------------------------------------

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'emergency' | 'success';
  pulse?: boolean;
}

export function Badge({ children, variant = 'default', pulse = false }: BadgeProps) {
  const variants = {
    default: 'bg-slate-800/50 border-cyan-500/20 text-slate-300',
    emergency: 'bg-red-950/50 border-red-500/30 text-red-400',
    success: 'bg-emerald-950/50 border-emerald-500/30 text-emerald-400',
  };

  return (
    <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border ${variants[variant]}`}>
      {pulse && (
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-current" />
        </span>
      )}
      <span className="text-sm font-medium">{children}</span>
    </div>
  );
}

// -----------------------------------------------------------------------------
// ICON ARROW
// -----------------------------------------------------------------------------

export function ArrowIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
    </svg>
  );
}

// -----------------------------------------------------------------------------
// FEATURE LIST
// -----------------------------------------------------------------------------

interface FeatureListProps {
  features: string[];
  columns?: 1 | 2;
  iconColor?: string;
}

export function FeatureList({ features, columns = 1, iconColor = 'text-cyan-400' }: FeatureListProps) {
  return (
    <ul className={`space-y-3 ${columns === 2 ? 'grid grid-cols-2 gap-3 space-y-0' : ''}`}>
      {features.map((feature) => (
        <li key={feature} className="flex items-start gap-3">
          <svg className={`w-5 h-5 ${iconColor} flex-shrink-0 mt-0.5`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          <span className="text-slate-300">{feature}</span>
        </li>
      ))}
    </ul>
  );
}

// -----------------------------------------------------------------------------
// NEURAL GLOBE LOGO
// -----------------------------------------------------------------------------

export function NeuralGlobeLogo({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const sizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10 lg:w-12 lg:h-12',
    lg: 'w-16 h-16',
  };

  return (
    <div className={sizes[size]}>
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <defs>
          <linearGradient id="globeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00d4ff" />
            <stop offset="100%" stopColor="#0066ff" />
          </linearGradient>
          <filter id="globeGlow">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <ellipse cx="50" cy="50" rx="38" ry="38" fill="none" stroke="url(#globeGrad)" strokeWidth="1.5" opacity="0.6" />
        <ellipse cx="50" cy="50" rx="38" ry="16" fill="none" stroke="url(#globeGrad)" strokeWidth="1.5" filter="url(#globeGlow)" transform="rotate(-30 50 50)" />
        <ellipse cx="50" cy="50" rx="38" ry="16" fill="none" stroke="url(#globeGrad)" strokeWidth="1.5" filter="url(#globeGlow)" transform="rotate(30 50 50)" />
        <ellipse cx="50" cy="50" rx="38" ry="16" fill="none" stroke="url(#globeGrad)" strokeWidth="1.5" filter="url(#globeGlow)" transform="rotate(90 50 50)" />
        {[[50, 12], [50, 88], [12, 50], [88, 50], [28, 28], [72, 28], [28, 72], [72, 72], [50, 50]].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="4" fill="#ffffff" filter="url(#globeGlow)" />
        ))}
        <path d="M 20 82 Q 50 72 80 82" fill="none" stroke="#dc2626" strokeWidth="2.5" opacity="0.9" />
        <path d="M 20 86 Q 50 76 80 86" fill="none" stroke="#ffffff" strokeWidth="2" />
        <path d="M 20 90 Q 50 80 80 90" fill="none" stroke="#1e3a8a" strokeWidth="2.5" opacity="0.9" />
      </svg>
    </div>
  );
}
