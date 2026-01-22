// =============================================================================
// FILE: components/index.ts
// Central component exports
// =============================================================================

// UI Components
export * from './ui/index';
export * from './ui/OptimizedImage';

// Navigation
export { MobileNav, Header } from './navigation/MobileNav';

// Forms
export { ContactForm, EmergencyForm } from './forms/ContactForm';

// Analytics
export { 
  GoogleAnalytics, 
  AnalyticsProvider,
  useAnalytics,
  useScrollDepthTracking,
  useTimeOnPageTracking,
  trackError,
} from './analytics/Analytics';

// Errors
export { 
  ErrorBoundary, 
  PageErrorBoundary, 
  SectionErrorBoundary 
} from './errors/ErrorBoundary';

// Admin (existing)
export * from './admin/index';

// Logo
export { default as Logo } from './Logo';
