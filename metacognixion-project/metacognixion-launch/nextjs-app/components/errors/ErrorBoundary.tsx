'use client';

// =============================================================================
// FILE: components/errors/ErrorBoundary.tsx
// Error Boundary with Tracking and Recovery
// =============================================================================

import React, { Component, ErrorInfo, ReactNode } from 'react';
import Link from 'next/link';

// -----------------------------------------------------------------------------
// TYPES
// -----------------------------------------------------------------------------

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
}

interface State {
  hasError: boolean;
  error?: Error;
  errorInfo?: ErrorInfo;
}

// -----------------------------------------------------------------------------
// ERROR BOUNDARY CLASS
// -----------------------------------------------------------------------------

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Log to analytics
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'exception', {
        description: error.message,
        fatal: false,
        error_stack: error.stack?.slice(0, 500),
      });
    }

    // Call custom error handler
    this.props.onError?.(error, errorInfo);

    // Log in development
    if (process.env.NODE_ENV === 'development') {
      console.error('ErrorBoundary caught:', error, errorInfo);
    }

    this.setState({ error, errorInfo });
  }

  handleReset = () => {
    this.setState({ hasError: false, error: undefined, errorInfo: undefined });
  };

  render() {
    if (this.state.hasError) {
      // Custom fallback provided
      if (this.props.fallback) {
        return this.props.fallback;
      }

      // Default error UI
      return (
        <div className="min-h-[400px] flex items-center justify-center p-8">
          <div className="max-w-md w-full text-center">
            <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            
            <h2 className="text-2xl font-bold text-white mb-4">
              Something went wrong
            </h2>
            
            <p className="text-slate-400 mb-6">
              We apologize for the inconvenience. Our team has been notified.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={this.handleReset}
                className="px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-900 rounded-lg font-semibold transition-colors"
              >
                Try Again
              </button>
              <Link
                href="/"
                className="px-6 py-3 border border-slate-600 hover:border-slate-500 text-white rounded-lg font-semibold transition-colors"
              >
                Go Home
              </Link>
            </div>

            {process.env.NODE_ENV === 'development' && this.state.error && (
              <details className="mt-8 text-left">
                <summary className="text-slate-500 text-sm cursor-pointer hover:text-slate-400">
                  Error Details (Development Only)
                </summary>
                <pre className="mt-2 p-4 bg-slate-900 rounded-lg text-xs text-red-400 overflow-auto">
                  {this.state.error.toString()}
                  {this.state.errorInfo?.componentStack}
                </pre>
              </details>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

// -----------------------------------------------------------------------------
// PAGE ERROR BOUNDARY
// -----------------------------------------------------------------------------

export function PageErrorBoundary({ children }: { children: ReactNode }) {
  return (
    <ErrorBoundary
      fallback={
        <div className="min-h-screen bg-slate-950 flex items-center justify-center p-8">
          <div className="max-w-lg w-full text-center">
            <div className="w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-8">
              <svg className="w-10 h-10 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            
            <h1 className="text-3xl font-bold text-white mb-4">
              Page Error
            </h1>
            
            <p className="text-slate-400 mb-8">
              This page encountered an unexpected error. Please try refreshing or contact support if the problem persists.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => window.location.reload()}
                className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-slate-900 rounded-lg font-semibold"
              >
                Refresh Page
              </button>
              <Link
                href="/"
                className="px-8 py-4 border-2 border-slate-600 text-white rounded-lg font-semibold"
              >
                Return Home
              </Link>
            </div>

            <div className="mt-8 pt-8 border-t border-slate-800">
              <p className="text-slate-500 text-sm">
                Need immediate help?{' '}
                <a href="tel:+18885556382" className="text-cyan-400 hover:text-cyan-300">
                  Call (888) 555-META
                </a>
              </p>
            </div>
          </div>
        </div>
      }
    >
      {children}
    </ErrorBoundary>
  );
}

// -----------------------------------------------------------------------------
// SECTION ERROR BOUNDARY
// -----------------------------------------------------------------------------

export function SectionErrorBoundary({ 
  children, 
  sectionName 
}: { 
  children: ReactNode; 
  sectionName?: string;
}) {
  return (
    <ErrorBoundary
      onError={(error) => {
        console.error(`Error in section ${sectionName}:`, error);
      }}
      fallback={
        <div className="py-12 px-4 text-center">
          <p className="text-slate-500">
            This section failed to load.{' '}
            <button 
              onClick={() => window.location.reload()}
              className="text-cyan-400 hover:text-cyan-300 underline"
            >
              Refresh
            </button>
          </p>
        </div>
      }
    >
      {children}
    </ErrorBoundary>
  );
}

export default ErrorBoundary;
