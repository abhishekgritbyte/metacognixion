// =============================================================================
// FILE: components/Logo.tsx
// MetaCognixion Logo Component
// Responsive, animated, accessible
// =============================================================================

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

// -----------------------------------------------------------------------------
// TYPES
// -----------------------------------------------------------------------------

interface LogoProps {
  variant?: 'full' | 'icon' | 'text';
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'hero';
  showTagline?: boolean;
  animated?: boolean;
  linkToHome?: boolean;
  className?: string;
}

// -----------------------------------------------------------------------------
// SIZE CONFIGURATIONS
// -----------------------------------------------------------------------------

const sizes = {
  sm: { width: 120, height: 40, iconSize: 32, textSize: 'text-lg' },
  md: { width: 160, height: 53, iconSize: 40, textSize: 'text-xl' },
  lg: { width: 200, height: 67, iconSize: 48, textSize: 'text-2xl' },
  xl: { width: 280, height: 93, iconSize: 56, textSize: 'text-3xl' },
  hero: { width: 400, height: 133, iconSize: 80, textSize: 'text-4xl' },
};

// -----------------------------------------------------------------------------
// ANIMATED NEURAL GLOBE SVG
// -----------------------------------------------------------------------------

function NeuralGlobeSVG({ size = 48, animated = true }: { size?: number; animated?: boolean }) {
  const animationClass = animated ? 'animate-pulse' : '';
  
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 100 100" 
      className={animationClass}
      aria-hidden="true"
    >
      <defs>
        {/* Glow filter */}
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        
        {/* Gradient for lines */}
        <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00d4ff" stopOpacity="1"/>
          <stop offset="100%" stopColor="#0066ff" stopOpacity="0.8"/>
        </linearGradient>
        
        {/* Radial glow */}
        <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="1"/>
          <stop offset="100%" stopColor="#00d4ff" stopOpacity="0"/>
        </radialGradient>
      </defs>
      
      {/* Background glow */}
      <circle cx="50" cy="50" r="45" fill="url(#nodeGlow)" opacity="0.2"/>
      
      {/* Outer ring */}
      <ellipse 
        cx="50" cy="50" rx="40" ry="40" 
        fill="none" 
        stroke="url(#lineGradient)" 
        strokeWidth="1.5"
        filter="url(#glow)"
        opacity="0.6"
      />
      
      {/* Orbital rings */}
      <ellipse 
        cx="50" cy="50" rx="40" ry="20" 
        fill="none" 
        stroke="url(#lineGradient)" 
        strokeWidth="1.5"
        filter="url(#glow)"
        transform="rotate(-30 50 50)"
      />
      <ellipse 
        cx="50" cy="50" rx="40" ry="20" 
        fill="none" 
        stroke="url(#lineGradient)" 
        strokeWidth="1.5"
        filter="url(#glow)"
        transform="rotate(30 50 50)"
      />
      <ellipse 
        cx="50" cy="50" rx="40" ry="20" 
        fill="none" 
        stroke="url(#lineGradient)" 
        strokeWidth="1.5"
        filter="url(#glow)"
        transform="rotate(90 50 50)"
      />
      
      {/* Connection lines */}
      <line x1="50" y1="10" x2="50" y2="90" stroke="url(#lineGradient)" strokeWidth="1" opacity="0.4"/>
      <line x1="10" y1="50" x2="90" y2="50" stroke="url(#lineGradient)" strokeWidth="1" opacity="0.4"/>
      
      {/* Nodes */}
      {[
        { cx: 50, cy: 10 },
        { cx: 50, cy: 90 },
        { cx: 10, cy: 50 },
        { cx: 90, cy: 50 },
        { cx: 25, cy: 25 },
        { cx: 75, cy: 25 },
        { cx: 25, cy: 75 },
        { cx: 75, cy: 75 },
        { cx: 50, cy: 50 },
      ].map((node, i) => (
        <g key={i}>
          {/* Glow */}
          <circle 
            cx={node.cx} cy={node.cy} r="6" 
            fill="url(#nodeGlow)"
            className={animated ? 'animate-ping' : ''}
            style={{ animationDelay: `${i * 0.2}s`, animationDuration: '2s' }}
          />
          {/* Core */}
          <circle 
            cx={node.cx} cy={node.cy} r="3" 
            fill="#ffffff"
            filter="url(#glow)"
          />
        </g>
      ))}
      
      {/* American flag ribbon hint */}
      <path 
        d="M 15 85 Q 50 75 85 85" 
        fill="none" 
        stroke="#b91c1c" 
        strokeWidth="2"
        opacity="0.8"
      />
      <path 
        d="M 15 88 Q 50 78 85 88" 
        fill="none" 
        stroke="#ffffff" 
        strokeWidth="1.5"
        opacity="0.9"
      />
      <path 
        d="M 15 91 Q 50 81 85 91" 
        fill="none" 
        stroke="#1e3a5f" 
        strokeWidth="2"
        opacity="0.8"
      />
    </svg>
  );
}

// -----------------------------------------------------------------------------
// MAIN LOGO COMPONENT
// -----------------------------------------------------------------------------

export default function Logo({
  variant = 'full',
  size = 'md',
  showTagline = false,
  animated = false,
  linkToHome = true,
  className = '',
}: LogoProps) {
  const { width, height, iconSize, textSize } = sizes[size];
  
  const content = (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Logo Image or SVG Icon */}
      {variant === 'full' ? (
        <Image
          src="/logo.png"
          alt="MetaCognixion - Global Execution. American Command."
          width={width}
          height={height}
          priority
          className={animated ? 'animate-pulse' : ''}
        />
      ) : variant === 'icon' ? (
        <NeuralGlobeSVG size={iconSize} animated={animated} />
      ) : null}
      
      {/* Text variant */}
      {variant === 'text' && (
        <div className="flex flex-col">
          <span className={`font-bold text-white ${textSize}`}>
            Meta<span className="text-cyan-400">Cognixion</span>
          </span>
          {showTagline && (
            <span className="text-xs text-slate-400 tracking-wider uppercase">
              Global Execution. American Command.
            </span>
          )}
        </div>
      )}
      
      {/* Icon + Text combo */}
      {variant === 'icon' && showTagline && (
        <div className="flex flex-col">
          <span className={`font-bold text-white ${textSize}`}>
            Meta<span className="text-cyan-400">Cognixion</span>
          </span>
          <span className="text-xs text-slate-400 tracking-wider uppercase">
            Global Execution. American Command.
          </span>
        </div>
      )}
    </div>
  );
  
  if (linkToHome) {
    return (
      <Link href="/" className="inline-flex" aria-label="MetaCognixion Home">
        {content}
      </Link>
    );
  }
  
  return content;
}

// -----------------------------------------------------------------------------
// ADMIN LOGO VARIANT
// -----------------------------------------------------------------------------

export function AdminLogo({ collapsed = false }: { collapsed?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className="relative">
        <NeuralGlobeSVG size={collapsed ? 32 : 40} animated />
        {/* God Mode indicator */}
        <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-slate-900" />
      </div>
      
      {!collapsed && (
        <div>
          <h1 className="font-bold text-white text-lg leading-tight">
            Meta<span className="text-cyan-400">Cognixion</span>
          </h1>
          <p className="text-xs text-slate-400">God Mode • Admin</p>
        </div>
      )}
    </div>
  );
}

// -----------------------------------------------------------------------------
// WIDGET LOGO (Compact for chat widget)
// -----------------------------------------------------------------------------

export function WidgetLogo() {
  return (
    <div className="flex items-center gap-2">
      <NeuralGlobeSVG size={28} animated={false} />
      <div>
        <span className="font-semibold text-white text-sm">Atlas</span>
        <span className="text-cyan-400 text-xs ml-1">AI</span>
      </div>
    </div>
  );
}

// -----------------------------------------------------------------------------
// LOADING LOGO (Full-screen branded loader)
// -----------------------------------------------------------------------------

export function LoadingLogo() {
  return (
    <div className="fixed inset-0 bg-slate-950 flex flex-col items-center justify-center z-50">
      <div className="relative">
        <NeuralGlobeSVG size={80} animated />
        {/* Orbiting dots */}
        <div className="absolute inset-0 animate-spin" style={{ animationDuration: '3s' }}>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-cyan-400 rounded-full" />
        </div>
      </div>
      <div className="mt-6 text-center">
        <h1 className="text-2xl font-bold text-white">
          Meta<span className="text-cyan-400">Cognixion</span>
        </h1>
        <p className="text-sm text-slate-400 mt-1 tracking-wider uppercase">
          Global Execution. American Command.
        </p>
      </div>
      <div className="mt-8 flex gap-1">
        <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
        <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
        <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
      </div>
    </div>
  );
}
