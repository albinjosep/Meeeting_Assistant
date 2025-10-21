'use client';

import { conversationIntelligence, type ContextualGuidance, type ConversationContext } from './conversation-intelligence';

export interface CaseStudy {
  id: string;
  title: string;
  company: string;
  industry: string;
  companySize: string;
  challenge: string;
  solution: string;
  results: {
    metric: string;
    improvement: string;
    timeframe: string;
  }[];
  relevanceScore: number;
  tags: string[];
}

export interface BattleCard {
  id: string;
  competitor: string;
  strengths: string[];
  weaknesses: string[];
  differentiators: string[];
  winningMessages: string[];
  commonObjections: {
    objection: string;
    response: string;
  }[];
  recentWins: string[];
}

export interface ConversationPrompt {
  id: string;
  trigger: string;
  category: 'discovery' | 'qualification' | 'demo' | 'objection' | 'closing';
  prompt: string;
  context: string;
  followUp?: string[];
  timing: 'immediate' | 'after_response' | 'end_of_topic';
}

export interface StakeholderProfile {
  role: 'ceo' | 'cto' | 'cfo' | 'vp_sales' | 'vp_marketing' | 'director' | 'manager' | 'end_user';
  priorities: string[];
  painPoints: string[];
  successMetrics: string[];
  communicationStyle: string;
  decisionFactors: string[];
  messagingFramework: {
    opening: string;
    valueProps: string[];
    proofPoints: string[];
    callToAction: string;
  };
}

export class ContextualGuidanceService {
  private caseStudies: CaseStudy[] = [];
  private battleCards: BattleCard[] = [];
  private conversationPrompts: ConversationPrompt[] = [];
  private stakeholderProfiles: Map<string, StakeholderProfile> = new Map();

  constructor() {
    this.initializeMockData();
  }

  // Initialize with mock data
  private initializeMockData(): void {
    // Mock case studies
    this.caseStudies = [
      {
        id: 'cs-1',
        title: 'Fortune 500 Manufacturing Digital Transformation',
        company: 'Global Manufacturing Corp',
        industry: 'Manufacturing',
        companySize: '10,000+ employees',
        challenge: 'Inefficient sales processes leading to 40% longer sales cycles and missed revenue targets',
        solution: 'Implemented AI-powered sales intelligence platform with real-time conversation guidance',
        results: [
          { metric: 'Sales cycle reduction', improvement: '35%', timeframe: '6 months' },
          { metric: 'Win rate increase', improvement: '28%', timeframe: '4 months' },
          { metric: 'Revenue growth', improvement: '$12M additional', timeframe: '12 months' }
        ],
        relevanceScore: 0.95,
        tags: ['manufacturing', 'enterprise', 'sales_acceleration', 'digital_transformation']
      },
      {
        id: 'cs-2',
        title: 'SaaS Startup Scales Sales Team 300%',
        company: 'TechFlow Solutions',
        industry: 'Technology',
        companySize: '100-500 employees',
        challenge: 'Rapid scaling required consistent sales performance across new hires',
        solution: 'Deployed conversation intelligence with automated coaching and guidance',
        results: [
          { metric: 'New hire ramp time', improvement: '50% faster', timeframe: '3 months' },
          { metric: 'Team quota attainment', improvement: '85% to 112%', timeframe: '6 months' },
          { metric: 'Sales productivity', improvement: '40% increase', timeframe: '4 months' }
        ],
        relevanceScore: 0.88,
        tags: ['saas', 'scaling', 'sales_enablement', 'startup']
      },
      {
        id: 'cs-3',
        title: 'Financial Services Competitive Differentiation',
        company: 'Premier Financial Group',
        industry: 'Financial Services',
        companySize: '1,000-5,000 employees',
        challenge: 'Losing deals to competitors due to inconsistent messaging and positioning',
        solution: 'Implemented real-time battle cards and competitive intelligence system',
        results: [
          { metric: 'Competitive win rate', improvement: '45% increase', timeframe: '5 months' },
          { metric: 'Deal size', improvement: '22% larger', timeframe: '6 months' },
          { metric: 'Sales confidence', improvement: '90% improvement', timeframe: '2 months' }
        ],
        relevanceScore: 0.82,
        tags: ['financial_services', 'competitive', 'messaging', 'positioning']
      }
    ];

    // Mock battle cards
    this.battleCards = [
      {
        id: 'bc-salesforce',
        competitor: 'Salesforce',
        strengths: ['Market leader', 'Extensive ecosystem', 'Brand recognition'],
        weaknesses: ['Complex implementation', 'High cost', 'Over-engineered for many use cases'],
        differentiators: [
          'AI-first approach vs. bolt-on AI features',
          '90% faster implementation time',
          '60% lower total cost of ownership',
          'Real-time conversation guidance (unique capability)'
        ],
        winningMessages: [
          'While Salesforce requires months of customization, we deliver value in weeks',
          'Our AI is built into every interaction, not an expensive add-on',
          'Get the power of enterprise CRM without enterprise complexity'
        ],
        commonObjections: [
          {
            objection: 'Salesforce is the industry standard',
            response: 'Industry standard often means industry average. Our customers achieve 40% better results with 60% less effort.'
          },
          {
            objection: 'We\'re already invested in Salesforce',
            response: 'We integrate seamlessly with Salesforce, enhancing your existing investment while adding capabilities they can\'t match.'
          }
        ],
        recentWins: [
          'Won $2.5M deal against Salesforce at TechCorp by demonstrating 3x faster user adoption',
          'Displaced Salesforce at Manufacturing Inc. with 50% cost savings and better user experience'
        ]
      },
      {
        id: 'bc-hubspot',
        competitor: 'HubSpot',
        strengths: ['User-friendly', 'Good for SMBs', 'Integrated marketing tools'],
        weaknesses: ['Limited enterprise features', 'Weak AI capabilities', 'Reporting limitations'],
        differentiators: [
          'Enterprise-grade AI vs. basic automation',
          'Advanced conversation intelligence',
          'Sophisticated deal coaching and guidance',
          'Better integration with enterprise systems'
        ],
        winningMessages: [
          'HubSpot is great for getting started, but you\'ve outgrown their capabilities',
          'Our AI provides insights HubSpot can\'t - real-time conversation guidance and predictive analytics',
          'Scale beyond HubSpot\'s limitations without losing ease of use'
        ],
        commonObjections: [
          {
            objection: 'HubSpot is easier to use',
            response: 'We maintain that simplicity while adding enterprise power. Our users consistently rate us higher for both ease of use and capability.'
          },
          {
            objection: 'HubSpot has everything integrated',
            response: 'Integration without intelligence is just data collection. We provide integrated insights that actually improve performance.'
          }
        ],
        recentWins: [
          'Upgraded ScaleUp Corp from HubSpot with 200% improvement in sales productivity',
          'Won competitive evaluation at GrowthCo by showing advanced AI capabilities HubSpot lacks'
        ]
      }
    ];

    // Mock conversation prompts
    this.conversationPrompts = [
      {
        id: 'prompt-budget-1',
        trigger: 'budget',
        category: 'qualification',
        prompt: 'What\'s driving the budget allocation for this initiative this year?',
        context: 'Prospect mentioned budget - dig deeper into budget timing and decision process',
        followUp: [
          'Who else is involved in the budget approval process?',
          'What would need to happen for this to become a priority?'
        ],
        timing: 'immediate'
      },
      {
        id: 'prompt-timeline-1',
        trigger: 'timeline',
        category: 'qualification',
        prompt: 'Help me understand what\'s driving that timeline - is there a specific event or deadline?',
        context: 'Prospect mentioned timeline - understand urgency and constraints',
        followUp: [
          'What happens if you don\'t meet that timeline?',
          'What could accelerate or delay this timeline?'
        ],
        timing: 'immediate'
      },
      {
        id: 'prompt-competitor-1',
        trigger: 'competitor',
        category: 'objection',
        prompt: 'That\'s a solid solution. What specific capabilities are most important to you in your evaluation?',
        context: 'Competitor mentioned - position against their strengths',
        followUp: [
          'What\'s working well with your current approach?',
          'Where do you see gaps that need to be addressed?'
        ],
        timing: 'immediate'
      },
      {
        id: 'prompt-pain-1',
        trigger: 'problem',
        category: 'discovery',
        prompt: 'That sounds frustrating. How is this impacting your team\'s ability to hit their goals?',
        context: 'Pain point mentioned - quantify business impact',
        followUp: [
          'What have you tried to solve this so far?',
          'What would solving this be worth to your organization?'
        ],
        timing: 'immediate'
      }
    ];

    // Mock stakeholder profiles
    this.stakeholderProfiles.set('ceo', {
      role: 'ceo',
      priorities: ['Revenue growth', 'Market expansion', 'Competitive advantage', 'Operational efficiency'],
      painPoints: ['Missed revenue targets', 'Slow growth', 'Competitive threats', 'Inefficient operations'],
      successMetrics: ['Revenue growth %', 'Market share', 'Profit margins', 'Customer acquisition'],
      communicationStyle: 'High-level, strategic, results-focused',
      decisionFactors: ['Business impact', 'ROI', 'Strategic alignment', 'Risk mitigation'],
      messagingFramework: {
        opening: 'I\'d like to show you how we\'re helping CEOs like yourself drive significant revenue growth...',
        valueProps: [
          'Accelerate revenue growth by 25-40%',
          'Gain competitive advantage through AI-powered sales intelligence',
          'Improve sales team productivity and performance'
        ],
        proofPoints: [
          'Customers see average 35% increase in win rates',
          'Typical ROI of 300%+ within 6 months',
          'Reduced sales cycles by up to 40%'
        ],
        callToAction: 'Let\'s schedule a strategic discussion with your sales leadership team'
      }
    });

    this.stakeholderProfiles.set('cfo', {
      role: 'cfo',
      priorities: ['Cost control', 'ROI optimization', 'Budget efficiency', 'Risk management'],
      painPoints: ['Budget overruns', 'Poor ROI', 'Unpredictable costs', 'Financial risk'],
      successMetrics: ['Cost per acquisition', 'ROI', 'Budget variance', 'Revenue per employee'],
      communicationStyle: 'Data-driven, analytical, cost-conscious',
      decisionFactors: ['Financial impact', 'Cost-benefit analysis', 'Budget fit', 'Risk assessment'],
      messagingFramework: {
        opening: 'I\'d like to share some compelling ROI data from similar organizations...',
        valueProps: [
          'Deliver 300%+ ROI within 6 months',
          'Reduce sales costs while increasing revenue',
          'Predictable, measurable business impact'
        ],
        proofPoints: [
          'Average customer saves $500K annually in sales costs',
          'Typical payback period of 4-6 months',
          'Customers report 25-40% improvement in sales efficiency'
        ],
        callToAction: 'Let me show you a detailed ROI analysis based on your current metrics'
      }
    });

    this.stakeholderProfiles.set('cto', {
      role: 'cto',
      priorities: ['Technical excellence', 'System integration', 'Security', 'Scalability'],
      painPoints: ['Integration complexity', 'Security vulnerabilities', 'Technical debt', 'Scalability issues'],
      successMetrics: ['System uptime', 'Integration success', 'Security incidents', 'Performance metrics'],
      communicationStyle: 'Technical, detailed, security-focused',
      decisionFactors: ['Technical capabilities', 'Integration ease', 'Security features', 'Scalability'],
      messagingFramework: {
        opening: 'Let me walk you through our technical architecture and security framework...',
        valueProps: [
          'Enterprise-grade security and compliance',
          'Seamless integration with existing systems',
          'Scalable AI infrastructure built for growth'
        ],
        proofPoints: [
          'SOC 2 Type II certified with 99.9% uptime',
          'API-first architecture with 200+ pre-built integrations',
          'Deployed at Fortune 500 companies with millions of users'
        ],
        callToAction: 'I\'d like to arrange a technical deep-dive with our solutions architect'
      }
    });
  }

  // Get contextual guidance based on conversation state
  getContextualGuidance(context: ConversationContext, recentText: string): ContextualGuidance[] {
    const guidance: ContextualGuidance[] = [];

    // Add conversation prompts
    const relevantPrompts = this.findRelevantPrompts(recentText, context);
    relevantPrompts.forEach(prompt => {
      guidance.push({
        id: `prompt-${prompt.id}`,
        type: 'conversation_prompt',
        priority: 'high',
        title: `${prompt.category.toUpperCase()} Question`,
        content: prompt.prompt,
        trigger: prompt.trigger,
        timing: prompt.timing,
        source: 'knowledge_base'
      });
    });

    // Add case study recommendations
    const relevantCaseStudies = this.findRelevantCaseStudies(recentText, context);
    relevantCaseStudies.forEach(caseStudy => {
      guidance.push({
        id: `case-study-${caseStudy.id}`,
        type: 'case_study',
        priority: 'medium',
        title: `Reference: ${caseStudy.title}`,
        content: this.formatCaseStudyGuidance(caseStudy),
        trigger: 'relevant_use_case',
        timing: 'when_appropriate',
        source: 'knowledge_base'
      });
    });

    // Add battle cards for competitor mentions
    const competitorMentions = this.detectCompetitorMentions(recentText);
    competitorMentions.forEach(competitor => {
      const battleCard = this.battleCards.find(bc => bc.competitor.toLowerCase() === competitor.toLowerCase());
      if (battleCard) {
        guidance.push({
          id: `battle-card-${battleCard.id}`,
          type: 'battle_card',
          priority: 'critical',
          title: `${competitor} Competitive Response`,
          content: this.formatBattleCardGuidance(battleCard),
          trigger: competitor,
          timing: 'immediate',
          source: 'competitive_intel'
        });
      }
    });

    // Add stakeholder-specific messaging
    if (context.buyerRole !== 'unknown') {
      const profile = this.getStakeholderProfile(context.buyerRole);
      if (profile) {
        guidance.push({
          id: `stakeholder-${context.buyerRole}`,
          type: 'conversation_prompt',
          priority: 'medium',
          title: `${context.buyerRole.toUpperCase()} Messaging`,
          content: this.formatStakeholderGuidance(profile),
          trigger: 'buyer_role_detected',
          timing: 'when_appropriate',
          source: 'knowledge_base'
        });
      }
    }

    return guidance.sort((a, b) => {
      const priorityOrder = { critical: 4, high: 3, medium: 2, low: 1 };
      return priorityOrder[b.priority] - priorityOrder[a.priority];
    });
  }

  // Find relevant conversation prompts
  private findRelevantPrompts(text: string, context: ConversationContext): ConversationPrompt[] {
    const lowerText = text.toLowerCase();
    return this.conversationPrompts.filter(prompt => {
      return lowerText.includes(prompt.trigger.toLowerCase()) ||
             (prompt.category === context.dealStage);
    }).slice(0, 2); // Limit to top 2 most relevant
  }

  // Find relevant case studies
  private findRelevantCaseStudies(text: string, context: ConversationContext): CaseStudy[] {
    const lowerText = text.toLowerCase();
    
    return this.caseStudies
      .map(caseStudy => ({
        ...caseStudy,
        relevanceScore: this.calculateCaseStudyRelevance(caseStudy, lowerText, context)
      }))
      .filter(caseStudy => caseStudy.relevanceScore > 0.3)
      .sort((a, b) => b.relevanceScore - a.relevanceScore)
      .slice(0, 2); // Top 2 most relevant
  }

  // Calculate case study relevance
  private calculateCaseStudyRelevance(caseStudy: CaseStudy, text: string, context: ConversationContext): number {
    let score = 0;

    // Check for tag matches in conversation
    caseStudy.tags.forEach(tag => {
      if (text.includes(tag.replace('_', ' '))) {
        score += 0.3;
      }
    });

    // Check for industry mentions
    if (text.includes(caseStudy.industry.toLowerCase())) {
      score += 0.4;
    }

    // Check for company size relevance
    if (text.includes('enterprise') && caseStudy.companySize.includes('10,000+')) {
      score += 0.2;
    }
    if (text.includes('startup') && caseStudy.companySize.includes('100-500')) {
      score += 0.2;
    }

    // Check for challenge/solution relevance
    if (text.includes('sales') && caseStudy.challenge.toLowerCase().includes('sales')) {
      score += 0.3;
    }

    return Math.min(score, 1.0); // Cap at 1.0
  }

  // Detect competitor mentions
  private detectCompetitorMentions(text: string): string[] {
    const lowerText = text.toLowerCase();
    const competitors = this.battleCards.map(bc => bc.competitor.toLowerCase());
    
    return competitors.filter(competitor => 
      lowerText.includes(competitor) || 
      lowerText.includes(competitor.replace(' ', ''))
    );
  }

  // Get stakeholder profile
  private getStakeholderProfile(role: string): StakeholderProfile | undefined {
    // Map conversation roles to stakeholder profiles
    const roleMapping = {
      'economic': 'cfo',
      'technical': 'cto',
      'user': 'manager',
      'champion': 'director'
    };

    const mappedRole = roleMapping[role as keyof typeof roleMapping] || role;
    return this.stakeholderProfiles.get(mappedRole);
  }

  // Format case study guidance
  private formatCaseStudyGuidance(caseStudy: CaseStudy): string {
    const topResult = caseStudy.results[0];
    return `"${caseStudy.company} (${caseStudy.industry}) achieved ${topResult.improvement} ${topResult.metric} in ${topResult.timeframe}. Similar challenge: ${caseStudy.challenge}"`;
  }

  // Format battle card guidance
  private formatBattleCardGuidance(battleCard: BattleCard): string {
    const topDifferentiator = battleCard.differentiators[0];
    const winningMessage = battleCard.winningMessages[0];
    return `Key differentiator: ${topDifferentiator}. Message: "${winningMessage}"`;
  }

  // Format stakeholder guidance
  private formatStakeholderGuidance(profile: StakeholderProfile): string {
    const topValueProp = profile.messagingFramework.valueProps[0];
    const topProofPoint = profile.messagingFramework.proofPoints[0];
    return `Focus on: ${topValueProp}. Proof point: ${topProofPoint}`;
  }

  // Get next best actions based on conversation state
  getNextBestActions(context: ConversationContext): ContextualGuidance[] {
    const actions: ContextualGuidance[] = [];

    // Stage-specific actions
    switch (context.dealStage) {
      case 'discovery':
        actions.push({
          id: 'action-discovery-1',
          type: 'next_action',
          priority: 'high',
          title: 'Qualify Budget & Timeline',
          content: 'Ask about budget allocation and decision timeline for this initiative',
          trigger: 'discovery_stage',
          timing: 'when_appropriate',
          source: 'knowledge_base'
        });
        break;

      case 'qualification':
        actions.push({
          id: 'action-qualification-1',
          type: 'next_action',
          priority: 'high',
          title: 'Identify Decision Makers',
          content: 'Map out all stakeholders involved in the decision process',
          trigger: 'qualification_stage',
          timing: 'when_appropriate',
          source: 'knowledge_base'
        });
        break;

      case 'proposal':
        actions.push({
          id: 'action-proposal-1',
          type: 'next_action',
          priority: 'critical',
          title: 'Present Customized ROI',
          content: 'Share ROI calculator with their specific metrics and use case',
          trigger: 'proposal_stage',
          timing: 'immediate',
          source: 'knowledge_base'
        });
        break;
    }

    // Sentiment-based actions
    if (context.sentiment_trend === 'declining') {
      actions.push({
        id: 'action-sentiment-1',
        type: 'next_action',
        priority: 'critical',
        title: 'Address Concerns',
        content: 'Pause and ask: "I sense some hesitation. What concerns can I address?"',
        trigger: 'declining_sentiment',
        timing: 'immediate',
        source: 'conversation_analysis'
      });
    }

    // Objection-based actions
    if (context.objections_raised.length > 0) {
      actions.push({
        id: 'action-objection-1',
        type: 'next_action',
        priority: 'high',
        title: 'Follow Up on Objections',
        content: 'Circle back to address any unresolved concerns before moving forward',
        trigger: 'objections_present',
        timing: 'when_appropriate',
        source: 'knowledge_base'
      });
    }

    return actions;
  }

  // Add new case study
  addCaseStudy(caseStudy: CaseStudy): void {
    this.caseStudies.push(caseStudy);
  }

  // Add new battle card
  addBattleCard(battleCard: BattleCard): void {
    this.battleCards.push(battleCard);
  }

  // Add new conversation prompt
  addConversationPrompt(prompt: ConversationPrompt): void {
    this.conversationPrompts.push(prompt);
  }

  // Get all case studies
  getCaseStudies(): CaseStudy[] {
    return this.caseStudies;
  }

  // Get all battle cards
  getBattleCards(): BattleCard[] {
    return this.battleCards;
  }

  // Get conversation prompts by category
  getConversationPrompts(category?: string): ConversationPrompt[] {
    if (category) {
      return this.conversationPrompts.filter(prompt => prompt.category === category);
    }
    return this.conversationPrompts;
  }
}

export const contextualGuidance = new ContextualGuidanceService();