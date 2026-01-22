// =============================================================================
// FILE: lib/brand.ts
// MetaCognixion Brand Configuration
// "Global Execution. American Command."
// =============================================================================

// -----------------------------------------------------------------------------
// BRAND COLORS — Extracted from logo
// -----------------------------------------------------------------------------

export const brandColors = {
  // Primary — Neural network blue glow
  primary: {
    50: '#e6f9ff',
    100: '#ccf3ff',
    200: '#99e7ff',
    300: '#66dbff',
    400: '#33cfff',
    500: '#00c3ff', // Core cyan glow
    600: '#009ccc',
    700: '#007599',
    800: '#004e66',
    900: '#002733',
  },
  
  // Secondary — Deep space blue
  secondary: {
    50: '#e8eef4',
    100: '#d1dde9',
    200: '#a3bbd3',
    300: '#7599bd',
    400: '#4777a7',
    500: '#1a5591',
    600: '#154474',
    700: '#103357',
    800: '#0a223a',
    900: '#05111d', // Background dark
  },
  
  // Accent — Patriotic red (from flag ribbon)
  accent: {
    red: '#b91c1c',
    white: '#ffffff',
    blue: '#1e3a5f',
  },
  
  // Node glow colors
  glow: {
    cyan: '#00d4ff',
    blue: '#0099ff',
    white: '#ffffff',
  },
  
  // Background gradients
  background: {
    dark: '#030810',
    medium: '#0a1628',
    light: '#152238',
  },
};

// -----------------------------------------------------------------------------
// TYPOGRAPHY
// -----------------------------------------------------------------------------

export const typography = {
  // Logo font should match — clean, modern sans-serif
  fontFamily: {
    heading: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif',
    body: '"Inter", "SF Pro Text", -apple-system, BlinkMacSystemFont, sans-serif',
    mono: '"JetBrains Mono", "SF Mono", "Fira Code", monospace',
  },
  
  // Tagline
  tagline: 'Global Execution. American Command.',
  taglineShort: 'Global Execution.',
};

// -----------------------------------------------------------------------------
// LOGO CONFIGURATIONS
// -----------------------------------------------------------------------------

export const logo = {
  // Full logo with tagline
  full: '/logo.png',
  
  // Icon only (for favicons, mobile)
  icon: '/logo-icon.png',
  
  // Light version (for dark backgrounds) — default
  light: '/logo.png',
  
  // Dark version (for light backgrounds)
  dark: '/logo-dark.png',
  
  // Sizes
  sizes: {
    favicon: 32,
    mobile: 40,
    tablet: 48,
    desktop: 56,
    hero: 120,
  },
  
  // Alt text
  alt: 'MetaCognixion - Global Execution. American Command.',
};

// -----------------------------------------------------------------------------
// CSS VARIABLES
// -----------------------------------------------------------------------------

export const cssVariables = `
  :root {
    /* Primary colors */
    --mc-primary: #00c3ff;
    --mc-primary-glow: #00d4ff;
    --mc-primary-dark: #007599;
    
    /* Background */
    --mc-bg-dark: #030810;
    --mc-bg-medium: #0a1628;
    --mc-bg-light: #152238;
    
    /* Accent */
    --mc-accent-red: #b91c1c;
    --mc-accent-white: #ffffff;
    --mc-accent-blue: #1e3a5f;
    
    /* Glow effects */
    --mc-glow-cyan: 0 0 20px rgba(0, 212, 255, 0.5);
    --mc-glow-blue: 0 0 20px rgba(0, 153, 255, 0.5);
    --mc-glow-white: 0 0 15px rgba(255, 255, 255, 0.8);
    
    /* Node pulse animation */
    --mc-pulse-duration: 2s;
    
    /* Gradients */
    --mc-gradient-primary: linear-gradient(135deg, #00c3ff, #0066ff);
    --mc-gradient-bg: radial-gradient(ellipse at center, #0a1628 0%, #030810 100%);
    --mc-gradient-glow: radial-gradient(circle, rgba(0, 212, 255, 0.3) 0%, transparent 70%);
  }
`;

// -----------------------------------------------------------------------------
// TAILWIND THEME EXTENSION
// -----------------------------------------------------------------------------

export const tailwindTheme = {
  colors: {
    mc: {
      primary: '#00c3ff',
      'primary-glow': '#00d4ff',
      'primary-dark': '#007599',
      'bg-dark': '#030810',
      'bg-medium': '#0a1628',
      'bg-light': '#152238',
      'accent-red': '#b91c1c',
      'accent-blue': '#1e3a5f',
    },
  },
  boxShadow: {
    'mc-glow': '0 0 20px rgba(0, 212, 255, 0.5)',
    'mc-glow-lg': '0 0 40px rgba(0, 212, 255, 0.6)',
    'mc-node': '0 0 15px rgba(255, 255, 255, 0.8)',
  },
  animation: {
    'mc-pulse': 'mc-pulse 2s ease-in-out infinite',
    'mc-glow': 'mc-glow 3s ease-in-out infinite',
  },
  keyframes: {
    'mc-pulse': {
      '0%, 100%': { opacity: '1', transform: 'scale(1)' },
      '50%': { opacity: '0.7', transform: 'scale(1.05)' },
    },
    'mc-glow': {
      '0%, 100%': { boxShadow: '0 0 20px rgba(0, 212, 255, 0.5)' },
      '50%': { boxShadow: '0 0 40px rgba(0, 212, 255, 0.8)' },
    },
  },
};

// -----------------------------------------------------------------------------
// SEO & META
// -----------------------------------------------------------------------------

export const meta = {
  siteName: 'MetaCognixion',
  title: 'MetaCognixion | Global Execution. American Command.',
  description: 'Enterprise AI development, blockchain solutions, XR simulation, and emergency project takeover services. American-led global technology execution.',
  keywords: [
    'AI development',
    'enterprise software',
    'blockchain',
    'XR simulation',
    'project takeover',
    'government contracts',
    'custom software',
    'American technology',
  ],
  ogImage: '/logo.png',
  twitterHandle: '@metacognixion',
};

// -----------------------------------------------------------------------------
// SOCIAL LINKS
// -----------------------------------------------------------------------------

export const social = {
  twitter: 'https://twitter.com/metacognixion',
  linkedin: 'https://linkedin.com/company/metacognixion',
  github: 'https://github.com/metacognixion',
};

export default {
  brandColors,
  typography,
  logo,
  cssVariables,
  tailwindTheme,
  meta,
  social,
};
