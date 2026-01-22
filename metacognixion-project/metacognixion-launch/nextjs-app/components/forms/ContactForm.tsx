'use client';

// =============================================================================
// FILE: components/forms/ContactForm.tsx
// Contact Form with Validation and API Integration
// =============================================================================

import React, { useState, useTransition } from 'react';

// -----------------------------------------------------------------------------
// TYPES
// -----------------------------------------------------------------------------

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  timeline: string;
  message: string;
}

interface FormErrors {
  [key: string]: string;
}

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

// -----------------------------------------------------------------------------
// VALIDATION
// -----------------------------------------------------------------------------

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePhone(phone: string): boolean {
  if (!phone) return true; // Optional
  return /^[\d\s\-\+\(\)]{10,}$/.test(phone.replace(/\s/g, ''));
}

function validateForm(data: FormData): FormErrors {
  const errors: FormErrors = {};

  if (!data.firstName.trim()) {
    errors.firstName = 'First name is required';
  }

  if (!data.lastName.trim()) {
    errors.lastName = 'Last name is required';
  }

  if (!data.email.trim()) {
    errors.email = 'Email is required';
  } else if (!validateEmail(data.email)) {
    errors.email = 'Please enter a valid email';
  }

  if (data.phone && !validatePhone(data.phone)) {
    errors.phone = 'Please enter a valid phone number';
  }

  if (!data.message.trim()) {
    errors.message = 'Please describe your project';
  } else if (data.message.trim().length < 20) {
    errors.message = 'Please provide more detail (at least 20 characters)';
  }

  return errors;
}

// -----------------------------------------------------------------------------
// FORM INPUT COMPONENT
// -----------------------------------------------------------------------------

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

function Input({ label, error, id, ...props }: InputProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-white text-sm font-medium mb-2">
        {label}
        {props.required && <span className="text-red-400 ml-1">*</span>}
      </label>
      <input
        id={id}
        className={`
          w-full px-4 py-3 bg-slate-900 border rounded-lg text-white placeholder-slate-500
          focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all
          ${error ? 'border-red-500 focus:border-red-500' : 'border-slate-700 focus:border-cyan-500'}
        `}
        {...props}
      />
      {error && <p className="mt-1 text-red-400 text-sm">{error}</p>}
    </div>
  );
}

// -----------------------------------------------------------------------------
// TEXTAREA COMPONENT
// -----------------------------------------------------------------------------

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

function Textarea({ label, error, id, ...props }: TextareaProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-white text-sm font-medium mb-2">
        {label}
        {props.required && <span className="text-red-400 ml-1">*</span>}
      </label>
      <textarea
        id={id}
        className={`
          w-full px-4 py-3 bg-slate-900 border rounded-lg text-white placeholder-slate-500
          focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all resize-none
          ${error ? 'border-red-500 focus:border-red-500' : 'border-slate-700 focus:border-cyan-500'}
        `}
        {...props}
      />
      {error && <p className="mt-1 text-red-400 text-sm">{error}</p>}
    </div>
  );
}

// -----------------------------------------------------------------------------
// SELECT COMPONENT
// -----------------------------------------------------------------------------

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: { value: string; label: string }[];
  error?: string;
}

function Select({ label, options, error, id, ...props }: SelectProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-white text-sm font-medium mb-2">
        {label}
      </label>
      <select
        id={id}
        className={`
          w-full px-4 py-3 bg-slate-900 border rounded-lg text-white
          focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all
          ${error ? 'border-red-500' : 'border-slate-700 focus:border-cyan-500'}
        `}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
      {error && <p className="mt-1 text-red-400 text-sm">{error}</p>}
    </div>
  );
}

// -----------------------------------------------------------------------------
// MAIN CONTACT FORM
// -----------------------------------------------------------------------------

const serviceOptions = [
  { value: '', label: 'Select a service' },
  { value: 'emergency', label: '🚨 Emergency Takeover' },
  { value: 'ai', label: '🤖 AI Development' },
  { value: 'blockchain', label: '⛓️ Blockchain' },
  { value: 'xr', label: '🎮 XR & Simulation' },
  { value: 'lms', label: '📚 LMS & Learning' },
  { value: 'custom', label: '☁️ Custom Software' },
  { value: 'other', label: 'Other' },
];

const timelineOptions = [
  { value: '', label: 'Select timeline' },
  { value: 'immediate', label: 'Immediate (need help now)' },
  { value: '1month', label: 'Within 1 month' },
  { value: '3months', label: '1-3 months' },
  { value: '6months', label: '3-6 months' },
  { value: 'planning', label: 'Just planning/exploring' },
];

export function ContactForm() {
  const [isPending, startTransition] = useTransition();
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errors, setErrors] = useState<FormErrors>({});
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    timeline: '',
    message: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate
    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('submitting');

    startTransition(async () => {
      try {
        const response = await fetch('/api/lead/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: `${formData.firstName} ${formData.lastName}`,
            email: formData.email,
            phone: formData.phone || undefined,
            company: formData.company || undefined,
            service: formData.service || undefined,
            timeline: formData.timeline || undefined,
            message: formData.message,
            source: 'contact_form',
          }),
        });

        if (!response.ok) {
          throw new Error('Failed to submit');
        }

        setStatus('success');
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          company: '',
          service: '',
          timeline: '',
          message: '',
        });
      } catch (error) {
        console.error('Form submission error:', error);
        setStatus('error');
      }
    });
  };

  // Success State
  if (status === 'success') {
    return (
      <div className="bg-slate-800/50 rounded-2xl border border-emerald-500/30 p-8 text-center">
        <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
        <p className="text-slate-400 mb-6">
          Thank you for reaching out. We'll get back to you within 24 hours.
        </p>
        <button
          onClick={() => setStatus('idle')}
          className="text-cyan-400 hover:text-cyan-300 font-medium"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <div className="bg-slate-800/50 rounded-2xl border border-slate-700/50 p-6 lg:p-8">
      <h2 className="text-2xl font-bold text-white mb-6">Tell Us About Your Project</h2>

      {status === 'error' && (
        <div className="mb-6 p-4 bg-red-950/50 border border-red-500/30 rounded-lg">
          <p className="text-red-400 text-sm">
            Something went wrong. Please try again or email us directly at{' '}
            <a href="mailto:contact@metacognixion.com" className="underline">
              contact@metacognixion.com
            </a>
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid sm:grid-cols-2 gap-6">
          <Input
            id="firstName"
            name="firstName"
            label="First Name"
            placeholder="John"
            value={formData.firstName}
            onChange={handleChange}
            error={errors.firstName}
            required
            disabled={isPending}
          />
          <Input
            id="lastName"
            name="lastName"
            label="Last Name"
            placeholder="Doe"
            value={formData.lastName}
            onChange={handleChange}
            error={errors.lastName}
            required
            disabled={isPending}
          />
        </div>

        <Input
          id="email"
          name="email"
          type="email"
          label="Email"
          placeholder="john@company.com"
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
          required
          disabled={isPending}
        />

        <Input
          id="phone"
          name="phone"
          type="tel"
          label="Phone"
          placeholder="(555) 555-5555"
          value={formData.phone}
          onChange={handleChange}
          error={errors.phone}
          disabled={isPending}
        />

        <Input
          id="company"
          name="company"
          label="Company"
          placeholder="Your company"
          value={formData.company}
          onChange={handleChange}
          disabled={isPending}
        />

        <Select
          id="service"
          name="service"
          label="What service are you interested in?"
          options={serviceOptions}
          value={formData.service}
          onChange={handleChange}
          disabled={isPending}
        />

        <Select
          id="timeline"
          name="timeline"
          label="Project Timeline"
          options={timelineOptions}
          value={formData.timeline}
          onChange={handleChange}
          disabled={isPending}
        />

        <Textarea
          id="message"
          name="message"
          label="Tell us about your project"
          placeholder="Describe your project, goals, and any specific requirements..."
          rows={5}
          value={formData.message}
          onChange={handleChange}
          error={errors.message}
          required
          disabled={isPending}
        />

        <button
          type="submit"
          disabled={isPending}
          className={`
            w-full py-4 rounded-lg text-lg font-semibold transition-all
            ${isPending
              ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
              : 'bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-slate-900 shadow-lg shadow-cyan-500/25'
            }
          `}
        >
          {isPending ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Sending...
            </span>
          ) : (
            'Send Message'
          )}
        </button>

        <p className="text-slate-500 text-sm text-center">
          We typically respond within 24 hours during business days.
        </p>
      </form>
    </div>
  );
}

// -----------------------------------------------------------------------------
// EMERGENCY FORM
// -----------------------------------------------------------------------------

interface EmergencyFormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  urgency: string;
  situation: string;
}

export function EmergencyForm() {
  const [isPending, startTransition] = useTransition();
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errors, setErrors] = useState<FormErrors>({});
  const [formData, setFormData] = useState<EmergencyFormData>({
    name: '',
    email: '',
    phone: '',
    company: '',
    urgency: '24',
    situation: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationErrors: FormErrors = {};
    if (!formData.name.trim()) validationErrors.name = 'Name is required';
    if (!formData.email.trim()) validationErrors.email = 'Email is required';
    else if (!validateEmail(formData.email)) validationErrors.email = 'Invalid email';
    if (!formData.phone.trim()) validationErrors.phone = 'Phone is required for emergency callback';
    if (!formData.situation.trim()) validationErrors.situation = 'Please describe your situation';

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('submitting');

    startTransition(async () => {
      try {
        const response = await fetch('/api/lead/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            company: formData.company,
            service: 'emergency',
            urgency: formData.urgency,
            message: formData.situation,
            source: 'emergency_form',
            priority: 'urgent',
          }),
        });

        if (!response.ok) throw new Error('Failed to submit');
        setStatus('success');
      } catch (error) {
        console.error('Emergency form error:', error);
        setStatus('error');
      }
    });
  };

  if (status === 'success') {
    return (
      <div className="bg-slate-800/50 rounded-2xl border border-emerald-500/30 p-8 text-center">
        <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-white mb-2">Request Received!</h3>
        <p className="text-slate-400 mb-4">
          Our emergency team has been notified. Expect a callback within 2 hours.
        </p>
        <p className="text-red-400 font-medium">
          Need immediate help? Call (888) 555-META
        </p>
      </div>
    );
  }

  return (
    <div className="bg-slate-800/50 rounded-2xl border border-red-500/30 p-8 lg:p-12">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <Input
            id="name"
            name="name"
            label="Name"
            placeholder="Your name"
            value={formData.name}
            onChange={handleChange}
            error={errors.name}
            required
            disabled={isPending}
          />
          <Input
            id="email"
            name="email"
            type="email"
            label="Email"
            placeholder="your@email.com"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
            required
            disabled={isPending}
          />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Input
            id="phone"
            name="phone"
            type="tel"
            label="Phone (for callback)"
            placeholder="(555) 555-5555"
            value={formData.phone}
            onChange={handleChange}
            error={errors.phone}
            required
            disabled={isPending}
          />
          <Input
            id="company"
            name="company"
            label="Company"
            placeholder="Your company"
            value={formData.company}
            onChange={handleChange}
            disabled={isPending}
          />
        </div>

        <Select
          id="urgency"
          name="urgency"
          label="Urgency Level"
          options={[
            { value: '24', label: 'Within 24 hours' },
            { value: '72', label: 'Within 72 hours' },
            { value: 'week', label: 'Within 1 week' },
          ]}
          value={formData.urgency}
          onChange={handleChange}
          disabled={isPending}
        />

        <Textarea
          id="situation"
          name="situation"
          label="Brief Situation Description"
          placeholder="Describe your situation: What's happening? What's at risk? What's your deadline?"
          rows={4}
          value={formData.situation}
          onChange={handleChange}
          error={errors.situation}
          required
          disabled={isPending}
        />

        <button
          type="submit"
          disabled={isPending}
          className={`
            w-full py-4 rounded-lg text-lg font-bold transition-all
            ${isPending
              ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
              : 'bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-500/30'
            }
          `}
        >
          {isPending ? 'Submitting...' : 'Get Emergency Assessment Now'}
        </button>
      </form>

      {status === 'error' && (
        <div className="mt-4 p-4 bg-red-950/50 border border-red-500/30 rounded-lg text-center">
          <p className="text-red-400">
            Submission failed. Please call (888) 555-META directly.
          </p>
        </div>
      )}
    </div>
  );
}

export default ContactForm;
