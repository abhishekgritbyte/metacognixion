// =============================================================================
// FILE: app/(marketing)/services/page.tsx
// MetaCognixion Services Page
// =============================================================================

import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Services | AI, Blockchain, XR Development | MetaCognixion',
  description: 'AI development, blockchain infrastructure, XR simulation, custom software, and emergency project takeover services.',
};

const services = [
  {
    id: 'emergency',
    icon: '🚨',
    title: 'Development On The Go™',
    tagline: 'Emergency Project Takeover & Rapid Rescue',
    description: 'When your project is in crisis, our team deploys within hours—not weeks.',
    features: ['Rapid assessment within 48 hours', 'Team augmentation or complete takeover', 'Technical debt remediation', 'Deadline recovery', 'Production incident response'],
    href: '/emergency',
    color: 'red',
  },
  {
    id: 'ai',
    icon: '🤖',
    title: 'AI Development',
    tagline: 'AI Solutions That Transform Operations',
    description: 'Production-ready AI solutions from conversational agents to predictive analytics.',
    features: ['Custom LLM integrations', 'Intelligent automation', 'Computer vision', 'Predictive analytics', 'AI agent orchestration'],
    href: '/contact?service=ai',
    color: 'cyan',
  },
  {
    id: 'blockchain',
    icon: '⛓️',
    title: 'Blockchain Infrastructure',
    tagline: 'Enterprise Blockchain & Web3',
    description: 'Smart contracts to full DeFi protocols with enterprise security.',
    features: ['Smart contract development', 'DeFi protocols', 'NFT platforms', 'Private blockchains', 'Tokenomics design'],
    href: '/contact?service=blockchain',
    color: 'purple',
  },
  {
    id: 'xr',
    icon: '🎮',
    title: 'XR & Simulation',
    tagline: 'Extended Reality Systems',
    description: 'Training simulations, digital twins, and immersive experiences.',
    features: ['VR training environments', 'AR enterprise apps', 'Digital twins', 'Unity/Unreal development', 'Defense simulations'],
    href: '/contact?service=xr',
    color: 'green',
  },
  {
    id: 'lms',
    icon: '📚',
    title: 'LMS & XR Learning',
    tagline: 'Immersive Learning Platforms',
    description: 'Learning management systems with XR integration.',
    features: ['Custom LMS development', 'XR content integration', 'Adaptive learning', 'SCORM/xAPI compliance', 'Analytics tracking'],
    href: '/contact?service=lms',
    color: 'orange',
  },
  {
    id: 'custom',
    icon: '☁️',
    title: 'Custom Software & SaaS',
    tagline: 'Enterprise Software Development',
    description: 'Custom solutions designed for your specific requirements.',
    features: ['Multi-tenant SaaS', 'Enterprise tools', 'API development', 'Data platforms', 'Mobile applications'],
    href: '/contact?service=custom',
    color: 'blue',
  },
];

const colorClasses: Record<string, string> = {
  red: 'border-red-500/30 hover:border-red-500 text-red-400 bg-red-500/10',
  cyan: 'border-cyan-500/30 hover:border-cyan-500 text-cyan-400 bg-cyan-500/10',
  purple: 'border-purple-500/30 hover:border-purple-500 text-purple-400 bg-purple-500/10',
  green: 'border-emerald-500/30 hover:border-emerald-500 text-emerald-400 bg-emerald-500/10',
  orange: 'border-orange-500/30 hover:border-orange-500 text-orange-400 bg-orange-500/10',
  blue: 'border-blue-500/30 hover:border-blue-500 text-blue-400 bg-blue-500/10',
};

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-cyan-400 text-sm font-mono mb-4 block">// WHAT WE BUILD</span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            Full-Spectrum Technology Services
          </h1>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            From emergency rescue to enterprise transformation, MetaCognixion delivers complete development capabilities.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12 lg:py-20 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <Link
                key={service.id}
                href={service.href}
                id={service.id}
                className={`group p-6 lg:p-8 rounded-2xl border bg-slate-800/30 transition-all duration-300 hover:scale-[1.02] ${colorClasses[service.color]}`}
              >
                <div className="text-5xl mb-4">{service.icon}</div>
                <h2 className="text-2xl font-bold text-white mb-2 group-hover:text-current transition-colors">
                  {service.title}
                </h2>
                <p className={`text-sm font-medium mb-4 ${colorClasses[service.color].split(' ')[2]}`}>
                  {service.tagline}
                </p>
                <p className="text-slate-400 mb-6">{service.description}</p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-slate-400 text-sm">
                      <span className={colorClasses[service.color].split(' ')[2]}>✓</span> {f}
                    </li>
                  ))}
                </ul>
                <div className={`inline-flex items-center gap-2 text-sm font-medium ${colorClasses[service.color].split(' ')[2]}`}>
                  {service.id === 'emergency' ? 'Get Emergency Help' : 'Learn More'}
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Not Sure Which Service You Need?
          </h2>
          <p className="text-slate-400 text-lg mb-10">
            Let's talk. We'll help you identify the right approach for your situation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="bg-gradient-to-r from-cyan-500 to-blue-500 text-slate-900 px-8 py-4 rounded-lg text-lg font-semibold">
              Schedule Discovery Call
            </Link>
            <Link href="/emergency" className="border-2 border-red-500/50 text-red-400 px-8 py-4 rounded-lg text-lg font-semibold">
              🚨 Emergency Help
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
