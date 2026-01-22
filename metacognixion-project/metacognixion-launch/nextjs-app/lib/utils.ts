// =============================================================================
// FILE: lib/utils.ts
// Shared Utilities
// =============================================================================

import { nanoid } from 'nanoid';

// -----------------------------------------------------------------------------
// SESSION ID GENERATION
// -----------------------------------------------------------------------------

export function generateSessionId(): string {
  return `ses_${nanoid(16)}`;
}

export function generateLeadId(): string {
  return `lead_${nanoid(12)}`;
}

// -----------------------------------------------------------------------------
// VALIDATION HELPERS
// -----------------------------------------------------------------------------

export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function isValidPhone(phone: string): boolean {
  // E.164 format or common formats
  const phoneRegex = /^\+?[1-9]\d{1,14}$/;
  const cleanPhone = phone.replace(/[\s\-\(\)\.]/g, '');
  return phoneRegex.test(cleanPhone);
}

export function normalizePhone(phone: string): string {
  // Remove all non-digit characters except leading +
  let cleaned = phone.replace(/[^\d+]/g, '');
  
  // Add US country code if not present
  if (!cleaned.startsWith('+')) {
    if (cleaned.length === 10) {
      cleaned = '+1' + cleaned;
    } else if (cleaned.length === 11 && cleaned.startsWith('1')) {
      cleaned = '+' + cleaned;
    }
  }
  
  return cleaned;
}

// -----------------------------------------------------------------------------
// TEXT PROCESSING
// -----------------------------------------------------------------------------

export function truncate(str: string, maxLength: number): string {
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength - 3) + '...';
}

export function sanitizeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export function extractQuickReplies(content: string): {
  text: string;
  quickReplies: Array<{ id: string; label: string; value: string }>;
} {
  const qrMatch = content.match(/\[QR:\s*(.+?)\]/);
  
  if (!qrMatch) {
    return { text: content, quickReplies: [] };
  }
  
  const text = content.replace(/\[QR:\s*.+?\]/, '').trim();
  const options = qrMatch[1].split('|').map((opt) => opt.trim());
  
  const quickReplies = options.map((opt, i) => ({
    id: `qr_${i}`,
    label: opt,
    value: opt.replace(/^[^\w]*/, ''), // Remove leading emoji/symbol
  }));
  
  return { text, quickReplies };
}

// -----------------------------------------------------------------------------
// DATE HELPERS
// -----------------------------------------------------------------------------

export function formatDateForDisplay(
  date: Date | string,
  timezone: string = 'America/New_York'
): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  
  return d.toLocaleString('en-US', {
    timeZone: timezone,
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}

export function getTimezoneAbbreviation(timezone: string): string {
  const abbrevMap: Record<string, string> = {
    'America/New_York': 'EST',
    'America/Chicago': 'CST',
    'America/Denver': 'MST',
    'America/Los_Angeles': 'PST',
  };
  return abbrevMap[timezone] || timezone;
}

// -----------------------------------------------------------------------------
// ORIGIN VALIDATION
// -----------------------------------------------------------------------------

export function isAllowedOrigin(origin: string | null): boolean {
  if (!origin) return false;
  
  const allowedOrigins = (process.env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean);
  
  // In development, allow localhost
  if (process.env.NODE_ENV === 'development') {
    if (origin.includes('localhost') || origin.includes('127.0.0.1')) {
      return true;
    }
  }
  
  return allowedOrigins.some((allowed) => {
    if (allowed.startsWith('*.')) {
      const domain = allowed.slice(2);
      return origin.endsWith(domain) || origin.endsWith('.' + domain);
    }
    return origin === allowed || origin === `https://${allowed}`;
  });
}

// -----------------------------------------------------------------------------
// ERROR HANDLING
// -----------------------------------------------------------------------------

export class AppError extends Error {
  constructor(
    message: string,
    public statusCode: number = 500,
    public code?: string
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export function handleApiError(error: unknown): {
  message: string;
  statusCode: number;
  code?: string;
} {
  if (error instanceof AppError) {
    return {
      message: error.message,
      statusCode: error.statusCode,
      code: error.code,
    };
  }
  
  if (error instanceof Error) {
    console.error('Unhandled error:', error);
    return {
      message: 'An unexpected error occurred',
      statusCode: 500,
    };
  }
  
  return {
    message: 'Unknown error',
    statusCode: 500,
  };
}

// -----------------------------------------------------------------------------
// LOGGING (PII Safe)
// -----------------------------------------------------------------------------

export function maskEmail(email: string): string {
  const [local, domain] = email.split('@');
  if (!domain) return '***@***';
  
  const maskedLocal = local.length > 2
    ? local[0] + '*'.repeat(local.length - 2) + local[local.length - 1]
    : '**';
  
  return `${maskedLocal}@${domain}`;
}

export function maskPhone(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 4) return '****';
  
  return '*'.repeat(digits.length - 4) + digits.slice(-4);
}

export function sanitizeLogData<T extends Record<string, unknown>>(data: T): T {
  const sensitiveFields = ['email', 'phone', 'password', 'token', 'apiKey', 'secret'];
  const sanitized = { ...data };
  
  for (const key of Object.keys(sanitized)) {
    const lowerKey = key.toLowerCase();
    
    if (sensitiveFields.some((f) => lowerKey.includes(f))) {
      const value = sanitized[key];
      if (typeof value === 'string') {
        if (lowerKey.includes('email')) {
          (sanitized as Record<string, unknown>)[key] = maskEmail(value);
        } else if (lowerKey.includes('phone')) {
          (sanitized as Record<string, unknown>)[key] = maskPhone(value);
        } else {
          (sanitized as Record<string, unknown>)[key] = '[REDACTED]';
        }
      }
    }
  }
  
  return sanitized;
}
