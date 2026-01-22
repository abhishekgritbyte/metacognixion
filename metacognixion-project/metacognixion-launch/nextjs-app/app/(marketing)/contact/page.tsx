// =============================================================================
// FILE: app/(marketing)/contact/page.tsx
// MetaCognixion Contact Page
// =============================================================================

import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact | Start Your Project | MetaCognixion',
  description: 'Get in touch to discuss your project. Schedule a discovery call or reach out for emergency assistance.',
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Left: Info */}
            <div>
              <span className="text-cyan-400 text-sm font-mono mb-4 block">// LET'S BUILD</span>
              <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
                Ready to Start Your Project?
              </h1>
              <p className="text-xl text-slate-400 mb-10 leading-relaxed">
                Whether you're facing an emergency or planning your next major initiative, we're here to help. Tell us about your project and we'll get back to you within 24 hours.
              </p>

              {/* Contact Methods */}
              <div className="space-y-6 mb-10">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-cyan-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Email</h3>
                    <a href="mailto:contact@metacognixion.com" className="text-cyan-400 hover:text-cyan-300 transition-colors">
                      contact@metacognixion.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-cyan-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Phone</h3>
                    <a href="tel:+18885556382" className="text-cyan-400 hover:text-cyan-300 transition-colors">
                      (888) 555-META
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-cyan-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Headquarters</h3>
                    <p className="text-slate-400">Florida, United States</p>
                  </div>
                </div>
              </div>

              {/* Emergency Box */}
              <div className="p-6 bg-red-950/30 rounded-xl border border-red-500/30">
                <div className="flex items-center gap-3 mb-3">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                  </span>
                  <h3 className="text-red-400 font-semibold">Emergency Project Help</h3>
                </div>
                <p className="text-slate-400 text-sm mb-4">
                  Project in crisis? Our emergency team can respond within 2 hours.
                </p>
                <Link
                  href="/emergency"
                  className="inline-flex items-center gap-2 text-red-400 hover:text-red-300 text-sm font-medium transition-colors"
                >
                  Get Emergency Assessment
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </div>

            {/* Right: Form */}
            <div className="bg-slate-800/50 rounded-2xl border border-slate-700/50 p-6 lg:p-8">
              <h2 className="text-2xl font-bold text-white mb-6">Tell Us About Your Project</h2>
              
              <form className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-white text-sm font-medium mb-2">First Name *</label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className="block text-white text-sm font-medium mb-2">Last Name *</label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-white text-sm font-medium mb-2">Email *</label>
                  <input
                    type="email"
                    required
                    className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
                    placeholder="john@company.com"
                  />
                </div>

                <div>
                  <label className="block text-white text-sm font-medium mb-2">Phone</label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
                    placeholder="(555) 555-5555"
                  />
                </div>

                <div>
                  <label className="block text-white text-sm font-medium mb-2">Company</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
                    placeholder="Your company"
                  />
                </div>

                <div>
                  <label className="block text-white text-sm font-medium mb-2">What service are you interested in?</label>
                  <select className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-cyan-500 transition-colors">
                    <option value="">Select a service</option>
                    <option value="emergency">🚨 Emergency Takeover</option>
                    <option value="ai">🤖 AI Development</option>
                    <option value="blockchain">⛓️ Blockchain</option>
                    <option value="xr">🎮 XR & Simulation</option>
                    <option value="lms">📚 LMS & Learning</option>
                    <option value="custom">☁️ Custom Software</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-white text-sm font-medium mb-2">Project Timeline</label>
                  <select className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-cyan-500 transition-colors">
                    <option value="">Select timeline</option>
                    <option value="immediate">Immediate (need help now)</option>
                    <option value="1month">Within 1 month</option>
                    <option value="3months">1-3 months</option>
                    <option value="6months">3-6 months</option>
                    <option value="planning">Just planning/exploring</option>
                  </select>
                </div>

                <div>
                  <label className="block text-white text-sm font-medium mb-2">Tell us about your project *</label>
                  <textarea
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors resize-none"
                    placeholder="Describe your project, goals, and any specific requirements..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-slate-900 py-4 rounded-lg text-lg font-semibold transition-all shadow-lg shadow-cyan-500/25"
                >
                  Send Message
                </button>

                <p className="text-slate-500 text-sm text-center">
                  We typically respond within 24 hours during business days.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Calendar Section */}
      <section id="call" className="py-20 lg:py-32 bg-slate-900/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-cyan-400 text-sm font-mono mb-4 block">// SCHEDULE A CALL</span>
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Prefer to Talk?
          </h2>
          <p className="text-slate-400 text-lg mb-10 max-w-2xl mx-auto">
            Schedule a 30-minute discovery call with our team. We'll discuss your project requirements and determine how we can help.
          </p>
          
          {/* Calendar Embed Placeholder */}
          <div className="bg-slate-800/50 rounded-2xl border border-slate-700/50 p-8 lg:p-12">
            <div className="text-slate-400 mb-6">
              {/* This would be replaced with actual calendar embed (Cal.com, Calendly, etc.) */}
              <p className="mb-4">📅 Calendar booking coming soon</p>
              <p className="text-sm">In the meantime, reach out via email or phone to schedule a call.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:contact@metacognixion.com?subject=Discovery Call Request"
                className="inline-flex items-center justify-center gap-2 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 px-6 py-3 rounded-lg font-medium transition-all hover:bg-cyan-500/20"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Email Us
              </a>
              <a
                href="tel:+18885556382"
                className="inline-flex items-center justify-center gap-2 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 px-6 py-3 rounded-lg font-medium transition-all hover:bg-cyan-500/20"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                (888) 555-META
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
