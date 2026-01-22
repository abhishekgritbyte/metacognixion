// =============================================================================
// FILE: tests/routing.test.ts
// Routing Logic Unit Tests
// =============================================================================

import { describe, it, expect } from 'vitest';
import { detectLeadType, EMERGENCY_INDICATORS, GOVERNMENT_INDICATORS } from '../types/chat';
import { calculatePriority, getGHLTags, getGHLStage } from '../types/lead';
import type { Message } from '../types/chat';
import type { LeadSubmission } from '../types/lead';

describe('Lead Type Detection', () => {
  const createMessages = (content: string): Message[] => [
    { role: 'user', content }
  ];

  describe('Emergency Detection', () => {
    it('should detect emergency from "urgent" keyword', () => {
      const messages = createMessages('I have an urgent project issue');
      expect(detectLeadType(messages)).toBe('emergency');
    });

    it('should detect emergency from "production down" phrase', () => {
      const messages = createMessages('Our production is down and we need help immediately');
      expect(detectLeadType(messages)).toBe('emergency');
    });

    it('should detect emergency from "deadline" keyword', () => {
      const messages = createMessages('We have a critical deadline tomorrow');
      expect(detectLeadType(messages)).toBe('emergency');
    });

    it('should detect emergency from "asap" keyword', () => {
      const messages = createMessages('Need this fixed asap');
      expect(detectLeadType(messages)).toBe('emergency');
    });

    EMERGENCY_INDICATORS.slice(0, 5).forEach(indicator => {
      it(`should detect emergency from "${indicator}"`, () => {
        const messages = createMessages(`This is ${indicator} situation`);
        expect(detectLeadType(messages)).toBe('emergency');
      });
    });
  });

  describe('Government Detection', () => {
    it('should detect government from "federal" keyword', () => {
      const messages = createMessages('We are a federal agency looking for development services');
      expect(detectLeadType(messages)).toBe('government');
    });

    it('should detect government from "rfp" keyword', () => {
      const messages = createMessages('We have an RFP for a new system');
      expect(detectLeadType(messages)).toBe('government');
    });

    it('should detect government from "procurement" keyword', () => {
      const messages = createMessages('Our procurement office needs to review');
      expect(detectLeadType(messages)).toBe('government');
    });

    GOVERNMENT_INDICATORS.slice(0, 5).forEach(indicator => {
      it(`should detect government from "${indicator}"`, () => {
        const messages = createMessages(`We are a ${indicator} organization`);
        expect(detectLeadType(messages)).toBe('government');
      });
    });
  });

  describe('Standard Detection', () => {
    it('should default to standard for general inquiry', () => {
      const messages = createMessages('I want to build a new application');
      expect(detectLeadType(messages)).toBe('standard');
    });

    it('should default to standard for no keywords', () => {
      const messages = createMessages('Hello, can you help me with my project?');
      expect(detectLeadType(messages)).toBe('standard');
    });
  });

  describe('Priority: Emergency over Government', () => {
    it('should prioritize emergency when both indicators present', () => {
      const messages = createMessages('Federal agency with urgent deadline');
      expect(detectLeadType(messages)).toBe('emergency');
    });
  });

  describe('Multiple Messages', () => {
    it('should analyze all user messages', () => {
      const messages: Message[] = [
        { role: 'user', content: 'Hello' },
        { role: 'assistant', content: 'Hi, how can I help?' },
        { role: 'user', content: 'We have a production emergency' }
      ];
      expect(detectLeadType(messages)).toBe('emergency');
    });
  });
});

describe('Priority Calculation', () => {
  const baseLead: Partial<LeadSubmission> = {
    leadType: 'standard',
    serviceInterest: ['ai_development'],
    timeline: 'standard',
    consentDataUse: true,
  };

  it('should assign priority 1 to emergency leads', () => {
    const lead = { ...baseLead, leadType: 'emergency' as const };
    expect(calculatePriority(lead)).toBe(1);
  });

  it('should assign priority 2 to government leads', () => {
    const lead = { ...baseLead, leadType: 'government' as const };
    expect(calculatePriority(lead)).toBe(2);
  });

  it('should assign priority 3 to urgent timeline', () => {
    const lead = { ...baseLead, timeline: 'urgent' as const };
    expect(calculatePriority(lead)).toBe(3);
  });

  it('should assign priority 3 to immediate timeline', () => {
    const lead = { ...baseLead, timeline: 'immediate' as const };
    expect(calculatePriority(lead)).toBe(3);
  });

  it('should increase priority for high budget', () => {
    const lead = { ...baseLead, budgetMin: 150000 };
    expect(calculatePriority(lead)).toBe(4); // 5 - 1 for high budget
  });

  it('should assign priority 5 to standard leads', () => {
    expect(calculatePriority(baseLead)).toBe(5);
  });
});

describe('GHL Tag Generation', () => {
  const baseLead: LeadSubmission = {
    sessionId: 'test_session',
    leadType: 'standard',
    serviceInterest: ['ai_development'],
    timeline: 'standard',
    consentDataUse: true,
  };

  it('should include source tag', () => {
    const tags = getGHLTags(baseLead);
    expect(tags).toContain('source:webflow');
  });

  it('should include lead type tag', () => {
    const tags = getGHLTags(baseLead);
    expect(tags).toContain('lead_type:standard');
  });

  it('should include emergency lead type tag', () => {
    const lead = { ...baseLead, leadType: 'emergency' as const };
    const tags = getGHLTags(lead);
    expect(tags).toContain('lead_type:emergency');
  });

  it('should include service tags', () => {
    const lead = { ...baseLead, serviceInterest: ['ai_development', 'blockchain'] as const };
    const tags = getGHLTags(lead);
    expect(tags).toContain('service:ai');
    expect(tags).toContain('service:blockchain');
  });

  it('should include timeline tag', () => {
    const lead = { ...baseLead, timeline: 'immediate' as const };
    const tags = getGHLTags(lead);
    expect(tags).toContain('timeline:72h');
  });
});

describe('GHL Stage Assignment', () => {
  it('should assign Emergency Intake stage for emergency leads', () => {
    const stage = getGHLStage('emergency');
    expect(stage).toContain('Emergency');
  });

  it('should assign Gov Briefing stage for government leads', () => {
    const stage = getGHLStage('government');
    expect(stage).toContain('Gov');
  });

  it('should assign Discovery stage for standard leads', () => {
    const stage = getGHLStage('standard');
    expect(stage).toContain('Discovery');
  });
});
