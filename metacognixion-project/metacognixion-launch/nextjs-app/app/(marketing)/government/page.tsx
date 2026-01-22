// =============================================================================
// FILE: app/(marketing)/government/page.tsx
// MetaCognixion Government Services Page
// 🏛️ Public Sector Solutions
// =============================================================================

import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Government Services | Public Sector Technology | MetaCognixion',
  description: 'Technology partner for mission-critical government operations. Compliance-ready, accountable, and proven in regulated environments.',
};

// =============================================================================
// HERO SECTION
// =============================================================================

function GovHero() {
  return (
    <section className="relative min-h-[70vh] flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-950/30 via-slate-950 to-slate-950" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(30,58,138,0.3),transparent_60%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-950/50 rounded-full border border-blue-500/30 mb-8">
            <span className="text-blue-400 font-medium">🏛️ GOVERNMENT & PUBLIC SECTOR</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Technology Partner for Mission-Critical Government Operations
          </h1>

          {/* Subheadline */}
          <p className="text-xl text-slate-300 mb-10 max-w-2xl leading-relaxed">
            MetaCognixion delivers technology solutions built for the unique requirements of public sector operations—compliance-ready, accountable, and proven in regulated environments.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Link
              href="#briefing"
              className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all shadow-lg shadow-blue-500/25"
            >
              Request Government Briefing
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <button className="inline-flex items-center justify-center gap-2 border-2 border-slate-600 hover:border-slate-500 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Download Capabilities Brief
            </button>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap gap-6">
            {[
              { icon: '🇺🇸', text: 'US-Based Headquarters (Florida)' },
              { icon: '✓', text: 'Proven Government Delivery' },
              { icon: '🛡️', text: 'Compliance-Ready Development' },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-2 text-slate-400">
                <span className="text-lg">{item.icon}</span>
                <span className="text-sm">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// =============================================================================
// VALUE PROPOSITION
// =============================================================================

function ValueSection() {
  return (
    <section className="py-20 lg:py-32 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-cyan-400 text-sm font-mono mb-4 block">// WHY GOVERNMENT AGENCIES CHOOSE US</span>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
              We Understand Government Requirements
            </h2>
            <p className="text-slate-400 text-lg mb-6 leading-relaxed">
              MetaCognixion has delivered technology solutions for government and public sector organizations, including projects for international customs and border authorities under strict regulatory timelines.
            </p>
            <p className="text-slate-400 mb-8 leading-relaxed">
              Our Florida headquarters ensures US-based accountability, while our global execution network provides the capacity for large-scale deployments.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { title: 'Procurement', desc: 'Understand processes and constraints' },
              { title: 'Security', desc: 'Compliance requirements mastery' },
              { title: 'Documentation', desc: 'Audit-ready deliverables' },
              { title: 'Stakeholders', desc: 'Complex management experience' },
              { title: 'Budget Cycles', desc: 'Fiscal year awareness' },
              { title: 'Accountability', desc: 'Clear ownership chain' },
            ].map((item) => (
              <div key={item.title} className="p-4 bg-slate-800/50 rounded-xl border border-slate-700/50">
                <h3 className="text-white font-semibold mb-1">{item.title}</h3>
                <p className="text-slate-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// =============================================================================
// CAPABILITIES
// =============================================================================

const capabilities = [
  {
    title: 'Custom Software Development',
    description: 'Mission-specific applications built to government requirements',
    items: ['Legacy system modernization', 'Citizen service platforms', 'Internal operations systems', 'Mobile applications'],
    icon: '💻',
  },
  {
    title: 'AI & Automation',
    description: 'Intelligent systems with appropriate oversight',
    items: ['Document processing automation', 'Predictive analytics', 'Decision support systems', 'Process automation'],
    icon: '🤖',
  },
  {
    title: 'Secure Data Platforms',
    description: 'Data infrastructure built for compliance',
    items: ['Analytics and reporting', 'Inter-agency integration', 'Data migration services', 'Audit trail systems'],
    icon: '🔐',
  },
  {
    title: 'XR Training & Simulation',
    description: 'Immersive training for high-risk environments',
    items: ['Equipment operation simulation', 'Safety and compliance training', 'Emergency response scenarios', 'Distributed training delivery'],
    icon: '🎮',
  },
];

function CapabilitiesSection() {
  return (
    <section className="py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-cyan-400 text-sm font-mono mb-4 block">// GOVERNMENT CAPABILITIES</span>
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Full-Spectrum Technology Services
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {capabilities.map((cap) => (
            <div
              key={cap.title}
              className="p-6 lg:p-8 bg-slate-800/30 rounded-2xl border border-slate-700/50 hover:border-blue-500/30 transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="text-4xl">{cap.icon}</div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">{cap.title}</h3>
                  <p className="text-slate-400 mb-4">{cap.description}</p>
                  <ul className="grid grid-cols-2 gap-2">
                    {cap.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-slate-500 text-sm">
                        <span className="text-blue-400">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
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
// SECURITY SECTION
// =============================================================================

function SecuritySection() {
  return (
    <section className="py-20 lg:py-32 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <span className="text-cyan-400 text-sm font-mono mb-4 block">// SECURITY POSTURE</span>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
              Government-Grade Security Practices
            </h2>
            <p className="text-slate-400 mb-8 leading-relaxed">
              MetaCognixion implements security practices aligned with government requirements. Our development processes and documentation are designed for regulatory review.
            </p>
            <p className="text-slate-500 text-sm italic">
              Note: Specific certifications and compliance documentation available upon request during briefing.
            </p>
          </div>

          <div className="space-y-6">
            {[
              {
                title: 'Development Practices',
                items: ['Secure development lifecycle', 'Code review and security testing', 'Vulnerability assessment', 'Incident response procedures'],
              },
              {
                title: 'Documentation',
                items: ['Architecture review packages', 'Security control documentation', 'Compliance mapping', 'Audit support materials'],
              },
              {
                title: 'Data Handling',
                items: ['Encryption standards', 'Access control implementation', 'Audit trail generation', 'Data classification support'],
              },
            ].map((section) => (
              <div key={section.title} className="p-6 bg-slate-800/50 rounded-xl border border-slate-700/50">
                <h3 className="text-white font-semibold mb-3">{section.title}</h3>
                <ul className="grid grid-cols-2 gap-2">
                  {section.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-slate-400 text-sm">
                      <svg className="w-4 h-4 text-emerald-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// =============================================================================
// PROOF SECTION
// =============================================================================

function GovProofSection() {
  return (
    <section className="py-20 lg:py-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-cyan-400 text-sm font-mono mb-4 block">// GOVERNMENT DELIVERY EXPERIENCE</span>
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Proven in Regulated Environments
          </h2>
        </div>

        <div className="bg-gradient-to-br from-blue-950/30 to-slate-800/50 rounded-2xl border border-blue-500/20 p-8 lg:p-12">
          <div className="flex items-start gap-4 mb-6">
            <div className="text-4xl">🏛️</div>
            <div>
              <h3 className="text-xl font-semibold text-white mb-2">International Customs Authority</h3>
              <p className="text-slate-400">
                A customs and border authority faced regulatory penalties when their technology vendor failed to deliver. MetaCognixion deployed a full development team within 72 hours and delivered the compliant platform two weeks before the regulatory deadline.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-6 pt-6 border-t border-slate-700">
            {[
              { value: '72hr', label: 'Team Deployment' },
              { value: '100%', label: 'Compliance Achieved' },
              { value: '0', label: 'Critical Defects' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl font-bold text-cyan-400">{stat.value}</div>
                <div className="text-slate-500 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 font-medium transition-colors"
            >
              Request Full Case Study
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

// =============================================================================
// ENGAGEMENT MODELS
// =============================================================================

const engagementModels = [
  {
    title: 'Project-Based Delivery',
    description: 'Fixed scope, fixed timeline, fixed price. Ideal for defined requirements with clear deliverables.',
    icon: '📋',
  },
  {
    title: 'Staff Augmentation',
    description: 'Skilled resources under your direction. Maintain control while adding specialized capacity.',
    icon: '👥',
  },
  {
    title: 'Managed Services',
    description: 'Ongoing support and enhancement. Predictable costs with continuous improvement.',
    icon: '⚙️',
  },
  {
    title: 'Emergency Response',
    description: 'Rapid deployment for critical situations. When timelines can\'t slip and failure isn\'t an option.',
    icon: '🚨',
  },
];

function EngagementSection() {
  return (
    <section className="py-20 lg:py-32 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-cyan-400 text-sm font-mono mb-4 block">// HOW WE WORK</span>
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Flexible Engagement for Government Requirements
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {engagementModels.map((model) => (
            <div
              key={model.title}
              className="p-6 bg-slate-800/30 rounded-xl border border-slate-700/50 hover:border-blue-500/30 transition-colors text-center"
            >
              <div className="text-4xl mb-4">{model.icon}</div>
              <h3 className="text-lg font-semibold text-white mb-2">{model.title}</h3>
              <p className="text-slate-400 text-sm">{model.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// =============================================================================
// BRIEFING CTA
// =============================================================================

function BriefingSection() {
  return (
    <section id="briefing" className="py-20 lg:py-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-blue-950/50 to-slate-800/50 rounded-2xl border border-blue-500/30 p-8 lg:p-12 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready for a Government Briefing?
          </h2>
          <p className="text-slate-300 text-lg mb-8 max-w-2xl mx-auto">
            Schedule a confidential briefing to discuss your agency's technology requirements. We'll provide relevant capabilities information and answer questions about our approach to government engagements.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Link
              href="/contact?type=government"
              className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all shadow-lg shadow-blue-500/25"
            >
              Request Government Briefing
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>

          <div className="pt-8 border-t border-slate-700">
            <p className="text-slate-400 mb-4">Government Services Contact</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="mailto:government@metacognixion.com" className="text-blue-400 hover:text-blue-300 transition-colors">
                government@metacognixion.com
              </a>
              <span className="hidden sm:inline text-slate-600">|</span>
              <a href="tel:+18885556382" className="text-blue-400 hover:text-blue-300 transition-colors">
                (888) 555-META ext. 1
              </a>
            </div>
            <p className="text-slate-500 text-sm mt-4">
              We work within your agency's procurement framework and can provide documentation for vendor qualification processes.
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

export default function GovernmentPage() {
  return (
    <>
      <GovHero />
      <ValueSection />
      <CapabilitiesSection />
      <SecuritySection />
      <GovProofSection />
      <EngagementSection />
      <BriefingSection />
    </>
  );
}
