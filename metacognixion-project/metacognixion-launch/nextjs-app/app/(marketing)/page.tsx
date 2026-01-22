// =============================================================================
// FILE: app/(marketing)/page.tsx
// MetaCognixion Home Page
// "Global Execution. American Command."
// =============================================================================

import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'MetaCognixion | Global Execution. American Command.',
  description: 'Enterprise AI development, blockchain solutions, XR simulation, and emergency project takeover services. Florida-based command with global execution.',
  openGraph: {
    title: 'MetaCognixion | Global Execution. American Command.',
    description: 'Enterprise AI development and emergency project takeover services.',
    images: ['/logo.png'],
  },
};

// =============================================================================
// HERO SECTION
// =============================================================================

function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,195,255,0.15),transparent_70%)]" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,195,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,195,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="max-w-4xl">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800/50 rounded-full border border-cyan-500/20 mb-8">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            <span className="text-slate-300 text-sm font-medium">FLORIDA HQ • GLOBAL EXECUTION</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6 leading-tight">
            <span className="text-white">GLOBAL EXECUTION.</span>
            <br />
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">AMERICAN COMMAND.</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-slate-400 mb-10 max-w-2xl leading-relaxed">
            MetaCognixion is the AI development powerhouse that delivers mission-critical technology—on time, on budget, without excuses. Emergency takeover to enterprise scale.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-slate-900 px-8 py-4 rounded-lg text-lg font-semibold transition-all shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-105"
            >
              Start Your Project
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link
              href="/emergency"
              className="inline-flex items-center justify-center gap-2 border-2 border-red-500/50 hover:border-red-500 text-red-400 hover:text-red-300 hover:bg-red-500/10 px-8 py-4 rounded-lg text-lg font-semibold transition-all"
            >
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
              </span>
              Emergency? Call Now
            </Link>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-8 lg:gap-12">
            {[
              { value: '150+', label: 'Projects Delivered' },
              { value: '72hr', label: 'Emergency Response' },
              { value: '24/7', label: 'Global Coverage' },
            ].map((stat) => (
              <div key={stat.label} className="text-center sm:text-left">
                <div className="text-3xl lg:text-4xl font-bold text-white">{stat.value}</div>
                <div className="text-slate-500 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}

// =============================================================================
// SERVICES SECTION
// =============================================================================

const services = [
  {
    icon: '🚨',
    title: 'Development On The Go™',
    description: 'Emergency project takeover and rapid rescue',
    href: '/emergency',
    featured: true,
  },
  {
    icon: '🤖',
    title: 'AI Development',
    description: 'Custom AI solutions built for production',
    href: '/services#ai',
  },
  {
    icon: '⛓️',
    title: 'Blockchain Infrastructure',
    description: 'Enterprise-grade distributed systems',
    href: '/services#blockchain',
  },
  {
    icon: '🎮',
    title: 'XR & Simulation',
    description: 'Training and visualization that transforms',
    href: '/services#xr',
  },
  {
    icon: '📚',
    title: 'LMS + XR Learning',
    description: 'Immersive learning at scale',
    href: '/services#lms',
  },
  {
    icon: '☁️',
    title: 'Custom Software & SaaS',
    description: 'Built exactly for your requirements',
    href: '/services#custom',
  },
];

function ServicesSection() {
  return (
    <section className="py-20 lg:py-32 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16">
          <span className="text-cyan-400 text-sm font-mono mb-4 block">// WHAT WE BUILD</span>
          <h2 className="text-3xl lg:text-5xl font-bold text-white mb-4">
            Technology That Moves As Fast As You Need
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl">
            From emergency rescue to enterprise transformation, MetaCognixion delivers the full spectrum of development capabilities.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <Link
              key={service.title}
              href={service.href}
              className={`group relative p-6 lg:p-8 rounded-2xl border transition-all duration-300 hover:scale-[1.02] ${
                service.featured
                  ? 'bg-gradient-to-br from-red-950/50 to-slate-900 border-red-500/30 hover:border-red-500/60'
                  : 'bg-slate-800/50 border-slate-700/50 hover:border-cyan-500/50 hover:bg-slate-800'
              }`}
            >
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                {service.title}
              </h3>
              <p className="text-slate-400 mb-4">{service.description}</p>
              <div className={`inline-flex items-center gap-2 text-sm font-medium ${service.featured ? 'text-red-400' : 'text-cyan-400'}`}>
                {service.featured ? 'Get Emergency Help' : 'Learn More'}
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

// =============================================================================
// PROOF SECTION
// =============================================================================

const proofPoints = [
  {
    client: 'International Customs Authority',
    result: 'Regulatory platform delivered in 90 days',
    icon: '🏛️',
  },
  {
    client: 'Enterprise SaaS Company',
    result: 'Complete team takeover, customer deployment saved',
    icon: '🚀',
  },
  {
    client: 'Healthcare Network',
    result: 'VR training deployed across 12 hospitals',
    icon: '🏥',
  },
  {
    client: 'Manufacturing Corp',
    result: 'Blockchain supply chain for ESG compliance',
    icon: '🏭',
  },
];

function ProofSection() {
  return (
    <section className="py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-cyan-400 text-sm font-mono mb-4 block">// PROVEN DELIVERY</span>
          <h2 className="text-3xl lg:text-5xl font-bold text-white mb-4">
            We Don't Talk. We Ship.
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            From international government authorities to high-growth startups, organizations trust MetaCognixion when the stakes are highest.
          </p>
        </div>

        {/* Proof Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {proofPoints.map((proof) => (
            <div
              key={proof.client}
              className="p-6 lg:p-8 bg-slate-800/30 rounded-2xl border border-slate-700/50 hover:border-cyan-500/30 transition-colors"
            >
              <div className="text-3xl mb-4">{proof.icon}</div>
              <h3 className="text-lg font-semibold text-white mb-2">{proof.client}</h3>
              <p className="text-cyan-400">{proof.result}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/about#proof"
            className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 font-medium transition-colors"
          >
            View All Case Studies
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}

// =============================================================================
// WHY US SECTION
// =============================================================================

const whyPoints = [
  {
    title: 'Florida HQ',
    description: 'US-based command center. Your project has a home address and accountable leadership.',
    icon: '🇺🇸',
  },
  {
    title: 'Elite Execution Network',
    description: 'Strategic partner nodes provide capacity without the overhead of traditional vendor relationships.',
    icon: '🌐',
  },
  {
    title: '24/7 Coverage',
    description: 'Global distribution means someone is always working when your project needs it.',
    icon: '⏰',
  },
  {
    title: 'Government-Grade Delivery',
    description: 'Proven in regulated environments including international customs authorities.',
    icon: '🛡️',
  },
];

function WhyUsSection() {
  return (
    <section className="py-20 lg:py-32 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div>
            <span className="text-cyan-400 text-sm font-mono mb-4 block">// WHY US</span>
            <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6">
              US Accountability.<br />Global Capacity.
            </h2>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              MetaCognixion operates from Florida headquarters with elite execution nodes in Dubai, Korea, and India through strategic partnership with a multi-million-dollar international technology company.
            </p>
            <p className="text-slate-400 mb-8 leading-relaxed">
              This isn't distributed development chaos. It's coordinated global capacity under American command—the ability to deploy senior talent within hours, maintain 24/7 coverage for critical projects, and scale rapidly without sacrificing quality or accountability.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 font-medium transition-colors"
            >
              Learn About Our Approach
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>

          {/* Points Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {whyPoints.map((point) => (
              <div key={point.title} className="p-6 bg-slate-800/50 rounded-xl border border-slate-700/50">
                <div className="text-3xl mb-3">{point.icon}</div>
                <h3 className="text-lg font-semibold text-white mb-2">{point.title}</h3>
                <p className="text-slate-400 text-sm">{point.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// =============================================================================
// EMERGENCY CTA SECTION
// =============================================================================

function EmergencyCtaSection() {
  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-red-950/50 via-slate-900 to-red-950/50" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(220,38,38,0.15),transparent_70%)]" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-950/50 rounded-full border border-red-500/30 mb-8">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
          </span>
          <span className="text-red-400 text-sm font-medium">EMERGENCY RESPONSE AVAILABLE</span>
        </div>

        <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6">
          Project In Crisis?
        </h2>
        <p className="text-lg text-slate-300 mb-10 max-w-2xl mx-auto">
          Development team departed. Deadline looming. Production down. We've seen it all and recovered it all. MetaCognixion's Development On The Go™ team can assess your situation within 2 hours.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/emergency"
            className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all shadow-lg shadow-red-500/25"
          >
            Get Emergency Assessment
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
          <a
            href="tel:+18885556382"
            className="inline-flex items-center justify-center gap-2 border-2 border-white/20 hover:border-white/40 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            (888) 555-META
          </a>
        </div>
      </div>
    </section>
  );
}

// =============================================================================
// INDUSTRIES SECTION
// =============================================================================

const industries = [
  {
    title: 'Government & Public Sector',
    description: 'Compliance-ready delivery for federal, state, and local agencies',
    href: '/government',
    icon: '🏛️',
  },
  {
    title: 'Education & EdTech',
    description: 'Learning platforms and XR training that drive outcomes',
    href: '/industries#education',
    icon: '🎓',
  },
  {
    title: 'Enterprise & Retail',
    description: 'Custom software that scales with your business',
    href: '/industries#enterprise',
    icon: '🏢',
  },
];

function IndustriesSection() {
  return (
    <section className="py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-cyan-400 text-sm font-mono mb-4 block">// WHO WE SERVE</span>
          <h2 className="text-3xl lg:text-5xl font-bold text-white mb-4">
            Built For Industries That Can't Afford Failure
          </h2>
        </div>

        {/* Industry Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {industries.map((industry) => (
            <Link
              key={industry.title}
              href={industry.href}
              className="group p-8 bg-slate-800/30 rounded-2xl border border-slate-700/50 hover:border-cyan-500/50 hover:bg-slate-800/50 transition-all duration-300"
            >
              <div className="text-4xl mb-4">{industry.icon}</div>
              <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                {industry.title}
              </h3>
              <p className="text-slate-400 mb-4">{industry.description}</p>
              <div className="inline-flex items-center gap-2 text-cyan-400 text-sm font-medium">
                Learn More
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

// =============================================================================
// TESTIMONIAL SECTION
// =============================================================================

function TestimonialSection() {
  return (
    <section className="py-20 lg:py-32 bg-slate-900/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="text-cyan-400 text-sm font-mono mb-8 block">// CLIENT WORDS</span>
        
        <blockquote className="mb-8">
          <p className="text-2xl lg:text-3xl text-white font-medium leading-relaxed mb-8">
            "When our previous vendor failed and we faced regulatory penalties, MetaCognixion deployed a full team in 72 hours. They didn't just meet our deadline—they delivered a system that exceeded our requirements."
          </p>
          <footer className="text-slate-400">
            <cite className="not-italic">
              — <span className="text-white">Director of Technology</span>, International Customs Authority
            </cite>
          </footer>
        </blockquote>
      </div>
    </section>
  );
}

// =============================================================================
// FINAL CTA SECTION
// =============================================================================

function FinalCtaSection() {
  return (
    <section className="py-20 lg:py-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6">
          Ready to Build?
        </h2>
        <p className="text-lg text-slate-400 mb-10 max-w-2xl mx-auto">
          Whether you're facing an emergency or planning your next major initiative, MetaCognixion is ready to deliver.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-slate-900 px-8 py-4 rounded-lg text-lg font-semibold transition-all shadow-lg shadow-cyan-500/25"
          >
            Start Your Project
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
          <Link
            href="/contact#call"
            className="inline-flex items-center justify-center gap-2 border-2 border-slate-600 hover:border-cyan-500 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all"
          >
            Schedule Discovery Call
          </Link>
        </div>
      </div>
    </section>
  );
}

// =============================================================================
// MAIN PAGE
// =============================================================================

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <ProofSection />
      <WhyUsSection />
      <EmergencyCtaSection />
      <IndustriesSection />
      <TestimonialSection />
      <FinalCtaSection />
    </>
  );
}
