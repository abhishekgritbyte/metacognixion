// =============================================================================
// FILE: app/(marketing)/about/page.tsx
// MetaCognixion About Page
// =============================================================================

import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About | Global Execution, American Command | MetaCognixion',
  description: 'Learn about MetaCognixion - Florida-based technology powerhouse with global execution capabilities.',
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <span className="text-cyan-400 text-sm font-mono mb-4 block">// WHO WE ARE</span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
              Global Execution.<br />
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">American Command.</span>
            </h1>
            <p className="text-xl text-slate-400 leading-relaxed">
              MetaCognixion is the AI development powerhouse that delivers mission-critical technology when the stakes are highest. Florida headquarters. Global reach. Zero excuses.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 lg:py-32 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
                Built Different
              </h2>
              <div className="space-y-6 text-slate-400 leading-relaxed">
                <p>
                  MetaCognixion was founded on a simple premise: technology projects fail because of execution, not ideas. Too many companies have brilliant concepts that never ship, deadlines that always slip, and budgets that always bloat.
                </p>
                <p>
                  We built something different. A development powerhouse that operates from a US headquarters with the accountability that demands, while leveraging elite execution nodes globally through strategic partnership with a multi-million-dollar international technology company.
                </p>
                <p>
                  This isn't distributed development chaos. It's coordinated global capacity under American command—the ability to deploy senior talent within hours, maintain 24/7 coverage for critical projects, and scale rapidly without sacrificing quality or accountability.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { value: '150+', label: 'Projects Delivered' },
                { value: '24/7', label: 'Global Coverage' },
                { value: '72hr', label: 'Emergency Response' },
                { value: '0', label: 'Excuses' },
              ].map((stat) => (
                <div key={stat.label} className="p-6 bg-slate-800/50 rounded-xl border border-slate-700/50 text-center">
                  <div className="text-3xl lg:text-4xl font-bold text-cyan-400 mb-2">{stat.value}</div>
                  <div className="text-slate-500 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Global Network */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Global Execution Network
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Strategic partner nodes provide capacity without the overhead of traditional vendor relationships.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '🇺🇸', location: 'Florida, USA', role: 'Command Center', desc: 'US-based headquarters. Accountable leadership.' },
              { icon: '🇦🇪', location: 'Dubai, UAE', role: 'Execution Node', desc: 'Middle East coverage. Enterprise expertise.' },
              { icon: '🇰🇷', location: 'South Korea', role: 'Execution Node', desc: 'APAC coverage. Technical excellence.' },
              { icon: '🇮🇳', location: 'India', role: 'Execution Node', desc: 'Capacity scaling. Deep talent pool.' },
            ].map((node) => (
              <div key={node.location} className="p-6 bg-slate-800/30 rounded-xl border border-slate-700/50">
                <div className="text-4xl mb-4">{node.icon}</div>
                <h3 className="text-white font-semibold mb-1">{node.location}</h3>
                <p className="text-cyan-400 text-sm mb-3">{node.role}</p>
                <p className="text-slate-400 text-sm">{node.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-32 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              How We Operate
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Accountability',
                description: 'Every project has clear ownership. When something goes wrong, you know who to call—and they answer.',
                icon: '🎯',
              },
              {
                title: 'Transparency',
                description: 'No status games. No surprise delays. You see what we see, when we see it.',
                icon: '👁️',
              },
              {
                title: 'Execution',
                description: 'Ideas are cheap. Shipping is expensive. We ship.',
                icon: '🚀',
              },
            ].map((value) => (
              <div key={value.title} className="text-center">
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold text-white mb-3">{value.title}</h3>
                <p className="text-slate-400">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proof Section */}
      <section id="proof" className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Proven Under Pressure
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              When organizations face their most critical technology challenges, they call MetaCognixion.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                client: 'International Customs Authority',
                situation: 'Regulatory deadline in 90 days, previous vendor failed',
                outcome: 'Full platform delivered 2 weeks early. Zero critical defects.',
                icon: '🏛️',
              },
              {
                client: 'Enterprise SaaS Company',
                situation: 'Development team departed, customer deployment in 6 weeks',
                outcome: 'Complete codebase takeover in 48 hours. Deployment on schedule.',
                icon: '🚀',
              },
              {
                client: 'Healthcare Network',
                situation: 'VR training needed across 12 hospitals in 4 months',
                outcome: 'Platform deployed on time. 94% trainee satisfaction.',
                icon: '🏥',
              },
              {
                client: 'Manufacturing Corporation',
                situation: 'Blockchain supply chain for ESG compliance deadline',
                outcome: 'System live 3 weeks before compliance deadline.',
                icon: '🏭',
              },
            ].map((proof) => (
              <div key={proof.client} className="p-6 lg:p-8 bg-slate-800/30 rounded-2xl border border-slate-700/50">
                <div className="flex items-start gap-4">
                  <div className="text-4xl">{proof.icon}</div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">{proof.client}</h3>
                    <p className="text-slate-500 text-sm mb-3 italic">"{proof.situation}"</p>
                    <p className="text-cyan-400 text-sm">→ {proof.outcome}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-32 bg-slate-900/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to Work Together?
          </h2>
          <p className="text-slate-400 text-lg mb-10">
            Whether you're facing an emergency or planning your next initiative, we're ready to deliver.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-slate-900 px-8 py-4 rounded-lg text-lg font-semibold"
            >
              Start a Conversation
            </Link>
            <Link
              href="/emergency"
              className="inline-flex items-center gap-2 border-2 border-red-500/50 text-red-400 px-8 py-4 rounded-lg text-lg font-semibold"
            >
              🚨 Emergency Help
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
