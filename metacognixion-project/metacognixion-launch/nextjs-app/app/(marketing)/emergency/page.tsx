// =============================================================================
// FILE: app/(marketing)/emergency/page.tsx
// MetaCognixion Emergency Takeover Page
// 🚨 Development On The Go™
// =============================================================================

import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Emergency Project Takeover | Development On The Go™ | MetaCognixion',
  description: 'Urgent project rescue and emergency takeover services. 24/7 response team. Florida-based command with global execution. Recover your project in 72 hours.',
};

// =============================================================================
// EMERGENCY HERO
// =============================================================================

function EmergencyHero() {
  return (
    <section className="relative min-h-[80vh] flex items-center overflow-hidden">
      {/* Urgent Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-red-950/30 via-slate-950 to-slate-950" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(220,38,38,0.2),transparent_60%)]" />
      
      {/* Pulsing Warning Circles */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-red-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-64 h-64 bg-red-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '0.5s' }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl">
          {/* Emergency Badge */}
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-red-950/50 rounded-full border border-red-500/50 mb-8 animate-pulse">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
            </span>
            <span className="text-red-400 font-semibold">🚨 EMERGENCY RESPONSE AVAILABLE</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6 leading-tight">
            <span className="text-white">Your Project Is In Crisis.</span>
            <br />
            <span className="text-red-500">We Fix That.</span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl text-slate-300 mb-10 max-w-2xl leading-relaxed">
            Development team walked out. Deadline isn't moving. Production is down. MetaCognixion's <span className="text-white font-semibold">Development On The Go™</span> team deploys within hours—not weeks.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Link
              href="#assessment"
              className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 text-white px-8 py-4 rounded-lg text-lg font-bold transition-all shadow-lg shadow-red-500/30 hover:shadow-red-500/50 hover:scale-105"
            >
              Get Emergency Assessment Now
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <a
              href="tel:+18885556382"
              className="inline-flex items-center justify-center gap-3 border-2 border-white/30 hover:border-white/60 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all hover:bg-white/5"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              (888) 555-META
            </a>
          </div>

          {/* Response Times */}
          <div className="flex flex-wrap gap-6 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-2xl">⚡</span>
              <span className="text-slate-400">Average response: <span className="text-white font-semibold">2 hours</span></span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">🚀</span>
              <span className="text-slate-400">Team deployment: <span className="text-white font-semibold">24-72 hours</span></span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// =============================================================================
// SCENARIOS SECTION
// =============================================================================

const scenarios = [
  {
    title: 'Team Departure',
    description: 'Your development team quit, got poached, or disappeared',
    timeline: 'Timeline: Still there',
    solution: 'Complete takeover or rapid augmentation',
    icon: '👥',
  },
  {
    title: 'Vendor Failure',
    description: 'Your agency/vendor missed milestones and delivery is at risk',
    timeline: 'Deadline: Not moving',
    solution: 'Rescue team deployment',
    icon: '⚠️',
  },
  {
    title: 'Production Emergency',
    description: 'Systems down, users impacted, revenue bleeding',
    timeline: 'Every minute: Costs money',
    solution: 'Incident response team',
    icon: '🔥',
  },
  {
    title: 'Deadline Compression',
    description: 'Timeline just got cut in half',
    timeline: 'Scope: Same',
    solution: 'Capacity surge and acceleration',
    icon: '⏰',
  },
];

function ScenariosSection() {
  return (
    <section className="py-20 lg:py-32 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            We Know Why You're Here
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {scenarios.map((scenario) => (
            <div
              key={scenario.title}
              className="p-6 lg:p-8 bg-slate-800/50 rounded-2xl border border-red-500/20 hover:border-red-500/40 transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="text-4xl">{scenario.icon}</div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">{scenario.title}</h3>
                  <p className="text-slate-400 mb-3">{scenario.description}</p>
                  <p className="text-red-400 text-sm mb-2">{scenario.timeline}</p>
                  <p className="text-cyan-400 text-sm font-medium">→ {scenario.solution}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// =============================================================================
// PROCESS TIMELINE
// =============================================================================

const processSteps = [
  {
    time: 'Hour 0-2',
    title: 'Initial Contact',
    items: [
      'You call or submit emergency form',
      'Senior technical lead contacts you within 2 hours',
      'Initial situation assessment',
      'Determine immediate needs and access requirements',
    ],
  },
  {
    time: 'Hour 2-24',
    title: 'Assessment',
    items: [
      'Rapid codebase analysis (if applicable)',
      'Status documentation',
      'Risk identification',
      'Resource allocation planning',
      'Realistic timeline development',
    ],
  },
  {
    time: 'Hour 24-72',
    title: 'Deployment',
    items: [
      'Team assembled based on technology and requirements',
      'Access and environment setup',
      'Communication channels established',
      'First sprint begins',
    ],
  },
  {
    time: 'Week 1-2',
    title: 'Stabilization',
    items: [
      'Critical path execution',
      'Daily progress updates',
      'Risk mitigation implementation',
      'Stakeholder communication support',
    ],
  },
];

function ProcessSection() {
  return (
    <section className="py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            What Happens When You Call
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {processSteps.map((step, index) => (
            <div key={step.time} className="relative">
              {/* Connector Line */}
              {index < processSteps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-cyan-500/50 to-transparent" />
              )}
              
              <div className="p-6 bg-slate-800/30 rounded-2xl border border-slate-700/50 h-full">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-500/10 rounded-full border border-cyan-500/30 mb-4">
                  <span className="text-cyan-400 text-sm font-mono font-bold">{step.time}</span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-4">{step.title}</h3>
                <ul className="space-y-2">
                  {step.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-slate-400 text-sm">
                      <span className="text-cyan-400 mt-1">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// =============================================================================
// WHY WE CAN DO THIS
// =============================================================================

function WhySection() {
  return (
    <section className="py-20 lg:py-32 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
              This Is What We Built For
            </h2>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              MetaCognixion maintains emergency response capability as a core competency, not an afterthought. Here's why we can move when others can't:
            </p>

            <div className="space-y-6">
              {[
                {
                  title: 'Global Execution Network',
                  description: 'Elite partner nodes in Dubai, Korea, and India mean we always have senior talent available—regardless of your timezone or urgency.',
                },
                {
                  title: 'Battle-Tested Processes',
                  description: 'We\'ve recovered projects for international customs authorities, enterprise software companies, and funded startups.',
                },
                {
                  title: 'No Overhead Lag',
                  description: 'As a specialized development powerhouse, we don\'t have the bureaucratic drag of large consultancies.',
                },
                {
                  title: 'Technical Depth',
                  description: 'Senior engineers who\'ve seen production fires, technical debt disasters, and impossible deadlines.',
                },
              ].map((point) => (
                <div key={point.title} className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-cyan-500/20 flex items-center justify-center">
                    <svg className="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">{point.title}</h3>
                    <p className="text-slate-400 text-sm">{point.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Proof Card */}
          <div className="bg-slate-800/50 rounded-2xl border border-cyan-500/20 p-8">
            <span className="text-cyan-400 text-sm font-mono mb-4 block">// PROVEN</span>
            <h3 className="text-2xl font-bold text-white mb-6">We've Done This Before</h3>
            
            <div className="space-y-6">
              <div className="pb-6 border-b border-slate-700">
                <p className="text-slate-500 text-sm mb-2">International Customs Authority</p>
                <p className="text-slate-300 italic mb-3">"Regulatory deadline in 90 days, previous vendor failed"</p>
                <p className="text-cyan-400 text-sm">→ Full platform delivered 2 weeks early</p>
                <p className="text-cyan-400 text-sm">→ Zero critical defects in production</p>
              </div>
              
              <div className="pb-6 border-b border-slate-700">
                <p className="text-slate-500 text-sm mb-2">Enterprise SaaS Company</p>
                <p className="text-slate-300 italic mb-3">"Development team departed, customer deployment in 6 weeks"</p>
                <p className="text-cyan-400 text-sm">→ Complete codebase takeover in 48 hours</p>
                <p className="text-cyan-400 text-sm">→ Customer deployment completed on schedule</p>
              </div>
              
              <div>
                <p className="text-slate-500 text-sm mb-2">Funded Startup</p>
                <p className="text-slate-300 italic mb-3">"Series A dependent on product launch, team couldn't deliver"</p>
                <p className="text-cyan-400 text-sm">→ Development acceleration with parallel tracks</p>
                <p className="text-cyan-400 text-sm">→ Launch completed, funding secured</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// =============================================================================
// EMERGENCY FORM SECTION
// =============================================================================

function EmergencyFormSection() {
  return (
    <section id="assessment" className="py-20 lg:py-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Every Hour Matters
          </h2>
          <p className="text-slate-400 text-lg">
            The longer you wait, the harder recovery becomes. Our team is standing by.
          </p>
        </div>

        <div className="bg-slate-800/50 rounded-2xl border border-red-500/30 p-8 lg:p-12">
          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-white text-sm font-medium mb-2">Name *</label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-white text-sm font-medium mb-2">Email *</label>
                <input
                  type="email"
                  required
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-white text-sm font-medium mb-2">Phone * (for callback)</label>
                <input
                  type="tel"
                  required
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
            </div>

            <div>
              <label className="block text-white text-sm font-medium mb-2">Urgency Level</label>
              <select className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-cyan-500 transition-colors">
                <option value="24">Within 24 hours</option>
                <option value="72">Within 72 hours</option>
                <option value="week">Within 1 week</option>
              </select>
            </div>

            <div>
              <label className="block text-white text-sm font-medium mb-2">Brief Situation Description *</label>
              <textarea
                required
                rows={4}
                className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors resize-none"
                placeholder="Describe your situation: What's happening? What's at risk? What's your deadline?"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-red-600 hover:bg-red-500 text-white py-4 rounded-lg text-lg font-bold transition-all shadow-lg shadow-red-500/30"
            >
              Get Emergency Assessment Now
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-slate-700 text-center">
            <p className="text-slate-400 mb-4">Prefer to talk now?</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+18885556382"
                className="inline-flex items-center justify-center gap-2 text-white text-lg font-semibold"
              >
                <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span className="text-red-400">(888) 555-META</span>
              </a>
              <a
                href="mailto:emergency@metacognixion.com"
                className="inline-flex items-center justify-center gap-2 text-slate-400 hover:text-white transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                emergency@metacognixion.com
              </a>
            </div>
            <p className="text-slate-500 text-sm mt-4">
              24/7 for initial contact. Senior technical lead response within 2 hours (EST business hours).
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// =============================================================================
// MAIN PAGE
// =============================================================================

export default function EmergencyPage() {
  return (
    <>
      <EmergencyHero />
      <ScenariosSection />
      <ProcessSection />
      <WhySection />
      <EmergencyFormSection />
    </>
  );
}
