// =============================================================================
// FILE: app/(marketing)/industries/page.tsx
// MetaCognixion Industries Page
// =============================================================================

import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Industries | Government, Education, Enterprise | MetaCognixion',
  description: 'Technology solutions for government, education, enterprise, healthcare, and finance industries.',
};

const industries = [
  {
    id: 'government',
    icon: '🏛️',
    title: 'Government & Public Sector',
    description: 'Compliance-ready delivery for federal, state, and local agencies. Proven in regulated environments including international customs authorities.',
    capabilities: ['Citizen service platforms', 'Legacy modernization', 'Secure data systems', 'Compliance documentation'],
    href: '/government',
    featured: true,
  },
  {
    id: 'education',
    icon: '🎓',
    title: 'Education & EdTech',
    description: 'Learning platforms and XR training that drive measurable outcomes. From K-12 to enterprise training.',
    capabilities: ['Custom LMS development', 'XR training modules', 'Adaptive learning', 'Analytics dashboards'],
    href: '/contact?industry=education',
  },
  {
    id: 'enterprise',
    icon: '🏢',
    title: 'Enterprise & Retail',
    description: 'Custom software that scales with your business. Internal tools to customer-facing platforms.',
    capabilities: ['SaaS platforms', 'E-commerce systems', 'Inventory management', 'Customer portals'],
    href: '/contact?industry=enterprise',
  },
  {
    id: 'healthcare',
    icon: '🏥',
    title: 'Healthcare',
    description: 'HIPAA-aware development for health systems, clinics, and medtech companies.',
    capabilities: ['Patient portals', 'VR surgical training', 'Health analytics', 'Integration services'],
    href: '/contact?industry=healthcare',
  },
  {
    id: 'finance',
    icon: '🏦',
    title: 'Finance & Fintech',
    description: 'Secure financial platforms with compliance in mind. Trading systems to consumer fintech.',
    capabilities: ['Trading platforms', 'Blockchain solutions', 'Risk analytics', 'Regulatory compliance'],
    href: '/contact?industry=finance',
  },
  {
    id: 'manufacturing',
    icon: '🏭',
    title: 'Manufacturing & Industrial',
    description: 'Digital transformation for industrial operations. IoT, automation, and supply chain.',
    capabilities: ['Digital twins', 'Supply chain tracking', 'IoT integration', 'ESG compliance'],
    href: '/contact?industry=manufacturing',
  },
];

export default function IndustriesPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-cyan-400 text-sm font-mono mb-4 block">// WHO WE SERVE</span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            Built For Industries That Can't Afford Failure
          </h1>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            MetaCognixion brings deep expertise to the industries where technology decisions matter most.
          </p>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-12 lg:py-20 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((industry) => (
              <Link
                key={industry.id}
                id={industry.id}
                href={industry.href}
                className={`group p-6 lg:p-8 rounded-2xl border transition-all duration-300 hover:scale-[1.02] ${
                  industry.featured
                    ? 'bg-gradient-to-br from-blue-950/50 to-slate-800/50 border-blue-500/30 hover:border-blue-500/60 md:col-span-2 lg:col-span-1'
                    : 'bg-slate-800/30 border-slate-700/50 hover:border-cyan-500/50'
                }`}
              >
                <div className="text-5xl mb-4">{industry.icon}</div>
                <h2 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                  {industry.title}
                </h2>
                {industry.featured && (
                  <span className="inline-block px-2 py-1 bg-blue-500/20 text-blue-400 text-xs font-medium rounded mb-3">
                    SPECIALIZED PRACTICE
                  </span>
                )}
                <p className="text-slate-400 mb-6">{industry.description}</p>
                <div className="mb-6">
                  <h3 className="text-white text-sm font-semibold mb-2">Key Capabilities</h3>
                  <ul className="grid grid-cols-2 gap-2">
                    {industry.capabilities.map((cap) => (
                      <li key={cap} className="flex items-center gap-2 text-slate-500 text-sm">
                        <span className="text-cyan-400">•</span> {cap}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="inline-flex items-center gap-2 text-cyan-400 text-sm font-medium">
                  {industry.featured ? 'View Government Services' : 'Learn More'}
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Cross-Industry Capabilities */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Cross-Industry Capabilities
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Regardless of your industry, these core capabilities drive every engagement.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '🔐', title: 'Security First', desc: 'Enterprise-grade security practices from day one' },
              { icon: '📊', title: 'Compliance Ready', desc: 'Documentation and processes for regulated environments' },
              { icon: '⚡', title: 'Rapid Delivery', desc: 'Agile methodology with transparent progress' },
              { icon: '🌐', title: 'Scalable Architecture', desc: 'Built to grow with your organization' },
            ].map((item) => (
              <div key={item.title} className="p-6 bg-slate-800/30 rounded-xl border border-slate-700/50 text-center">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                <p className="text-slate-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-32 bg-slate-900/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Don't See Your Industry?
          </h2>
          <p className="text-slate-400 text-lg mb-10">
            We work across many sectors. If you have a technology challenge, let's talk.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-slate-900 px-8 py-4 rounded-lg text-lg font-semibold"
          >
            Start a Conversation
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>
    </>
  );
}
