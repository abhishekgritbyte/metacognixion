// =============================================================================
// FILE: lib/sanitize.ts
// Input Sanitization & PII-Safe Logging
// MetaCognixion Security — GDPR/CCPA Compliant
// =============================================================================

// -----------------------------------------------------------------------------
// PII PATTERNS
// -----------------------------------------------------------------------------

const PII_PATTERNS = {
  email: /\b[\w.-]+@[\w.-]+\.\w{2,}\b/gi,
  phone: /\b(?:\+?1[-.\s]?)?(?:\(?\d{3}\)?[-.\s]?)?\d{3}[-.\s]?\d{4}\b/g,
  ssn: /\b\d{3}[-\s]?\d{2}[-\s]?\d{4}\b/g,
  creditCard: /\b(?:\d{4}[-\s]?){3}\d{4}\b/g,
  ipv4: /\b(?:\d{1,3}\.){3}\d{1,3}\b/g,
  ipv6: /\b(?:[a-fA-F0-9]{1,4}:){7}[a-fA-F0-9]{1,4}\b/gi,
  dateOfBirth: /\b(?:0?[1-9]|1[0-2])[-/](?:0?[1-9]|[12]\d|3[01])[-/](?:19|20)\d{2}\b/g,
  passport: /\b[A-Z]{1,2}\d{6,9}\b/gi,
  ein: /\b\d{2}[-]?\d{7}\b/g,
};

// Sensitive field names
const SENSITIVE_FIELDS = new Set([
  'password', 'passwd', 'secret', 'token', 'apikey', 'api_key',
  'authorization', 'auth', 'credential', 'ssn', 'social_security',
  'credit_card', 'card_number', 'cvv', 'pin', 'dob', 'date_of_birth',
  'bank_account', 'routing_number', 'tax_id', 'ein', 'passport',
]);

// -----------------------------------------------------------------------------
// REDACTION FUNCTIONS
// -----------------------------------------------------------------------------

export function redactEmail(email: string): string {
  const [local, domain] = email.split('@');
  if (!domain) return '[REDACTED_EMAIL]';
  const redactedLocal = local.length > 2 
    ? local[0] + '***' + local[local.length - 1]
    : '***';
  return `${redactedLocal}@${domain}`;
}

export function redactPhone(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 4) return '[REDACTED_PHONE]';
  return '***-***-' + digits.slice(-4);
}

export function redactSSN(ssn: string): string {
  return '***-**-' + ssn.replace(/\D/g, '').slice(-4);
}

export function redactCreditCard(cc: string): string {
  const digits = cc.replace(/\D/g, '');
  return '****-****-****-' + digits.slice(-4);
}

export function redactIP(ip: string): string {
  if (ip.includes(':')) {
    // IPv6
    return ip.split(':').slice(0, 4).join(':') + ':****:****:****:****';
  }
  // IPv4
  const parts = ip.split('.');
  return parts.slice(0, 2).join('.') + '.***.*' + parts[3]?.slice(-1);
}

// -----------------------------------------------------------------------------
// MAIN REDACTION FUNCTION
// -----------------------------------------------------------------------------

export function redactPII(input: string): string {
  let result = input;
  
  // Redact emails (partial)
  result = result.replace(PII_PATTERNS.email, (match) => redactEmail(match));
  
  // Redact phone numbers
  result = result.replace(PII_PATTERNS.phone, (match) => redactPhone(match));
  
  // Redact SSN
  result = result.replace(PII_PATTERNS.ssn, (match) => redactSSN(match));
  
  // Redact credit cards
  result = result.replace(PII_PATTERNS.creditCard, (match) => redactCreditCard(match));
  
  // Redact IPs
  result = result.replace(PII_PATTERNS.ipv4, (match) => redactIP(match));
  result = result.replace(PII_PATTERNS.ipv6, (match) => redactIP(match));
  
  return result;
}

export function redactObject(obj: any, depth = 0): any {
  if (depth > 10) return '[MAX_DEPTH]';
  
  if (obj === null || obj === undefined) return obj;
  
  if (typeof obj === 'string') {
    return redactPII(obj);
  }
  
  if (Array.isArray(obj)) {
    return obj.map(item => redactObject(item, depth + 1));
  }
  
  if (typeof obj === 'object') {
    const result: any = {};
    
    for (const [key, value] of Object.entries(obj)) {
      const lowerKey = key.toLowerCase();
      
      // Fully redact sensitive fields
      if (SENSITIVE_FIELDS.has(lowerKey)) {
        result[key] = '[REDACTED]';
        continue;
      }
      
      // Partial redaction for PII fields
      if (lowerKey.includes('email')) {
        result[key] = typeof value === 'string' ? redactEmail(value) : redactObject(value, depth + 1);
      } else if (lowerKey.includes('phone') || lowerKey.includes('mobile') || lowerKey.includes('cell')) {
        result[key] = typeof value === 'string' ? redactPhone(value) : redactObject(value, depth + 1);
      } else if (lowerKey.includes('ip') || lowerKey === 'ipaddress') {
        result[key] = typeof value === 'string' ? redactIP(value) : redactObject(value, depth + 1);
      } else {
        result[key] = redactObject(value, depth + 1);
      }
    }
    
    return result;
  }
  
  return obj;
}

// -----------------------------------------------------------------------------
// INPUT SANITIZATION
// -----------------------------------------------------------------------------

export function sanitizeString(input: string, maxLength = 1000): string {
  if (typeof input !== 'string') return '';
  
  return input
    .trim()
    .slice(0, maxLength)
    // Remove null bytes
    .replace(/\0/g, '')
    // Remove control characters except newlines and tabs
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '')
    // Normalize whitespace
    .replace(/\s+/g, ' ');
}

export function sanitizeEmail(email: string): string {
  if (typeof email !== 'string') return '';
  
  return email
    .toLowerCase()
    .trim()
    .slice(0, 254)
    // Remove any characters that shouldn't be in emails
    .replace(/[^\w.@+-]/g, '');
}

export function sanitizePhone(phone: string): string {
  if (typeof phone !== 'string') return '';
  
  return phone
    .replace(/[^\d+\-.\s()]/g, '')
    .trim()
    .slice(0, 20);
}

export function sanitizeHTML(html: string): string {
  if (typeof html !== 'string') return '';
  
  // Basic HTML entity encoding
  return html
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;');
}

export function sanitizeURL(url: string): string {
  if (typeof url !== 'string') return '';
  
  try {
    const parsed = new URL(url);
    // Only allow http and https
    if (!['http:', 'https:'].includes(parsed.protocol)) {
      return '';
    }
    return parsed.href;
  } catch {
    return '';
  }
}

// -----------------------------------------------------------------------------
// SAFE LOGGING
// -----------------------------------------------------------------------------

type LogLevel = 'debug' | 'info' | 'warn' | 'error';

interface LogEntry {
  timestamp: string;
  level: LogLevel;
  message: string;
  data?: any;
  source?: string;
}

class SafeLogger {
  private source: string;
  private enabled: boolean;
  
  constructor(source = 'app') {
    this.source = source;
    this.enabled = process.env.NODE_ENV !== 'test';
  }
  
  private formatEntry(level: LogLevel, message: string, data?: any): LogEntry {
    return {
      timestamp: new Date().toISOString(),
      level,
      message: redactPII(message),
      data: data ? redactObject(data) : undefined,
      source: this.source,
    };
  }
  
  private output(entry: LogEntry): void {
    if (!this.enabled) return;
    
    const formatted = JSON.stringify(entry);
    
    switch (entry.level) {
      case 'debug':
        if (process.env.NODE_ENV === 'development') {
          console.debug(formatted);
        }
        break;
      case 'info':
        console.info(formatted);
        break;
      case 'warn':
        console.warn(formatted);
        break;
      case 'error':
        console.error(formatted);
        break;
    }
  }
  
  debug(message: string, data?: any): void {
    this.output(this.formatEntry('debug', message, data));
  }
  
  info(message: string, data?: any): void {
    this.output(this.formatEntry('info', message, data));
  }
  
  warn(message: string, data?: any): void {
    this.output(this.formatEntry('warn', message, data));
  }
  
  error(message: string, error?: Error | any, data?: any): void {
    const entry = this.formatEntry('error', message, data);
    
    if (error instanceof Error) {
      entry.data = {
        ...entry.data,
        error: {
          name: error.name,
          message: redactPII(error.message),
          stack: process.env.NODE_ENV === 'development' ? error.stack : undefined,
        },
      };
    } else if (error) {
      entry.data = { ...entry.data, error: redactObject(error) };
    }
    
    this.output(entry);
  }
  
  child(source: string): SafeLogger {
    return new SafeLogger(`${this.source}:${source}`);
  }
}

// Export singleton logger
export const logger = new SafeLogger('metacognixion');

// Create child loggers for different modules
export const atlasLogger = logger.child('atlas');
export const apiLogger = logger.child('api');
export const dbLogger = logger.child('db');
export const ghlLogger = logger.child('ghl');
export const calendarLogger = logger.child('calendar');

// -----------------------------------------------------------------------------
// EXPORTS
// -----------------------------------------------------------------------------

export default {
  redactPII,
  redactObject,
  redactEmail,
  redactPhone,
  sanitizeString,
  sanitizeEmail,
  sanitizePhone,
  sanitizeHTML,
  sanitizeURL,
  logger,
};
