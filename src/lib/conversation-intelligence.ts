'use client';

export interface ConversationSegment {
  id: string;
  speaker: string;
  text: string;
  timestamp: Date;
  confidence: number;
  sentiment: 'positive' | 'neutral' | 'negative';
  emotion?: 'excited' | 'concerned' | 'confused' | 'interested' | 'frustrated';
  keywords: string[];
  entities: ConversationEntity[];
}

export interface ConversationEntity {
  type: 'company' | 'person' | 'product' | 'competitor' | 'budget' | 'timeline' | 'pain_point' | 'feature';
  value: string;
  confidence: number;
  context: string;
}

export interface BuyingSignal {
  type: 'budget_mention' | 'timeline_inquiry' | 'decision_maker_involvement' | 'competitor_comparison' | 'implementation_questions' | 'pricing_discussion';
  strength: 'weak' | 'moderate' | 'strong';
  text: string;
  timestamp: Date;
  context: string;
  suggestedResponse?: string;
}

export interface ConversationContext {
  currentTopic: string;
  buyerRole: 'economic' | 'technical' | 'user' | 'champion' | 'unknown';
  dealStage: 'discovery' | 'qualification' | 'proposal' | 'negotiation' | 'closing';
  sentiment_trend: 'improving' | 'declining' | 'stable';
  engagement_level: 'high' | 'medium' | 'low';
  objections_raised: string[];
  interests_expressed: string[];
}

export interface ContextualGuidance {
  id: string;
  type: 'conversation_prompt' | 'objection_handler' | 'case_study' | 'battle_card' | 'next_action';
  priority: 'critical' | 'high' | 'medium' | 'low';
  title: string;
  content: string;
  trigger: string;
  timing: 'immediate' | 'when_appropriate' | 'end_of_topic';
  source: 'crm' | 'knowledge_base' | 'previous_deals' | 'competitive_intel';
}

export class ConversationIntelligenceService {
  private segments: ConversationSegment[] = [];
  private buyingSignals: BuyingSignal[] = [];
  private currentContext: ConversationContext = {
    currentTopic: '',
    buyerRole: 'unknown',
    dealStage: 'discovery',
    sentiment_trend: 'stable',
    engagement_level: 'medium',
    objections_raised: [],
    interests_expressed: []
  };

  // Keywords and patterns for different categories
  private readonly BUYING_SIGNAL_PATTERNS = {
    budget_mention: [
      'budget', 'cost', 'price', 'investment', 'spend', 'allocated', 'approved',
      'financial', 'ROI', 'return on investment', 'cost savings'
    ],
    timeline_inquiry: [
      'when', 'timeline', 'implementation', 'go live', 'launch', 'start date',
      'deadline', 'quarter', 'fiscal year', 'urgency'
    ],
    decision_maker_involvement: [
      'CEO', 'CTO', 'CFO', 'VP', 'director', 'decision maker', 'approval',
      'sign off', 'executive', 'board', 'stakeholder'
    ],
    competitor_comparison: [
      'competitor', 'alternative', 'versus', 'compared to', 'other options',
      'evaluation', 'RFP', 'vendor', 'shortlist'
    ],
    implementation_questions: [
      'integration', 'setup', 'onboarding', 'training', 'support',
      'technical requirements', 'API', 'migration'
    ],
    pricing_discussion: [
      'pricing', 'quote', 'proposal', 'contract', 'terms', 'discount',
      'negotiation', 'package', 'tier'
    ]
  };

  private readonly OBJECTION_PATTERNS = [
    'too expensive', 'not in budget', 'happy with current', 'not the right time',
    'need to think', 'discuss with team', 'complex', 'risky', 'uncertain'
  ];

  private readonly INTEREST_PATTERNS = [
    'interesting', 'impressive', 'exactly what we need', 'perfect fit',
    'love this', 'great feature', 'solves our problem', 'excited about'
  ];

  // Analyze new conversation segment
  analyzeSegment(text: string, speaker: string): ConversationSegment {
    const segment: ConversationSegment = {
      id: `segment-${Date.now()}`,
      speaker,
      text,
      timestamp: new Date(),
      confidence: 0.95,
      sentiment: this.analyzeSentiment(text),
      emotion: this.analyzeEmotion(text),
      keywords: this.extractKeywords(text),
      entities: this.extractEntities(text)
    };

    this.segments.push(segment);
    this.updateContext(segment);
    this.detectBuyingSignals(segment);

    return segment;
  }

  // Analyze sentiment using keyword patterns
  private analyzeSentiment(text: string): 'positive' | 'neutral' | 'negative' {
    const positiveWords = ['great', 'excellent', 'perfect', 'love', 'amazing', 'fantastic', 'impressed', 'excited'];
    const negativeWords = ['concerned', 'worried', 'problem', 'issue', 'difficult', 'expensive', 'complicated'];

    const lowerText = text.toLowerCase();
    const positiveCount = positiveWords.filter(word => lowerText.includes(word)).length;
    const negativeCount = negativeWords.filter(word => lowerText.includes(word)).length;

    if (positiveCount > negativeCount) return 'positive';
    if (negativeCount > positiveCount) return 'negative';
    return 'neutral';
  }

  // Analyze emotional tone
  private analyzeEmotion(text: string): 'excited' | 'concerned' | 'confused' | 'interested' | 'frustrated' | undefined {
    const lowerText = text.toLowerCase();
    
    if (lowerText.includes('excited') || lowerText.includes('amazing') || lowerText.includes('fantastic')) {
      return 'excited';
    }
    if (lowerText.includes('concerned') || lowerText.includes('worried') || lowerText.includes('risk')) {
      return 'concerned';
    }
    if (lowerText.includes('confused') || lowerText.includes('unclear') || lowerText.includes('understand')) {
      return 'confused';
    }
    if (lowerText.includes('interesting') || lowerText.includes('tell me more') || lowerText.includes('how does')) {
      return 'interested';
    }
    if (lowerText.includes('frustrated') || lowerText.includes('difficult') || lowerText.includes('complicated')) {
      return 'frustrated';
    }
    
    return undefined;
  }

  // Extract relevant keywords
  private extractKeywords(text: string): string[] {
    const keywords: string[] = [];
    const lowerText = text.toLowerCase();

    // Check all buying signal patterns
    Object.values(this.BUYING_SIGNAL_PATTERNS).flat().forEach(pattern => {
      if (lowerText.includes(pattern)) {
        keywords.push(pattern);
      }
    });

    return [...new Set(keywords)]; // Remove duplicates
  }

  // Extract entities (companies, products, etc.)
  private extractEntities(text: string): ConversationEntity[] {
    const entities: ConversationEntity[] = [];
    const lowerText = text.toLowerCase();

    // Common competitors
    const competitors = ['salesforce', 'hubspot', 'pipedrive', 'zoho', 'microsoft'];
    competitors.forEach(competitor => {
      if (lowerText.includes(competitor)) {
        entities.push({
          type: 'competitor',
          value: competitor,
          confidence: 0.9,
          context: text
        });
      }
    });

    // Budget mentions (simple regex for numbers with currency)
    const budgetRegex = /\$[\d,]+|\d+k|\d+\s*million/gi;
    const budgetMatches = text.match(budgetRegex);
    if (budgetMatches) {
      budgetMatches.forEach(match => {
        entities.push({
          type: 'budget',
          value: match,
          confidence: 0.8,
          context: text
        });
      });
    }

    return entities;
  }

  // Update conversation context based on new segment
  private updateContext(segment: ConversationSegment): void {
    // Update buyer role based on language patterns
    const text = segment.text.toLowerCase();
    if (text.includes('budget') || text.includes('cost') || text.includes('ROI')) {
      this.currentContext.buyerRole = 'economic';
    } else if (text.includes('technical') || text.includes('integration') || text.includes('API')) {
      this.currentContext.buyerRole = 'technical';
    } else if (text.includes('team') || text.includes('users') || text.includes('workflow')) {
      this.currentContext.buyerRole = 'user';
    }

    // Update deal stage
    if (text.includes('proposal') || text.includes('quote')) {
      this.currentContext.dealStage = 'proposal';
    } else if (text.includes('contract') || text.includes('terms')) {
      this.currentContext.dealStage = 'negotiation';
    }

    // Track objections and interests
    this.OBJECTION_PATTERNS.forEach(pattern => {
      if (text.includes(pattern) && !this.currentContext.objections_raised.includes(pattern)) {
        this.currentContext.objections_raised.push(pattern);
      }
    });

    this.INTEREST_PATTERNS.forEach(pattern => {
      if (text.includes(pattern) && !this.currentContext.interests_expressed.includes(pattern)) {
        this.currentContext.interests_expressed.push(pattern);
      }
    });
  }

  // Detect buying signals in conversation
  private detectBuyingSignals(segment: ConversationSegment): void {
    const text = segment.text.toLowerCase();

    Object.entries(this.BUYING_SIGNAL_PATTERNS).forEach(([type, patterns]) => {
      patterns.forEach(pattern => {
        if (text.includes(pattern)) {
          const signal: BuyingSignal = {
            type: type as any,
            strength: this.calculateSignalStrength(text, pattern),
            text: segment.text,
            timestamp: segment.timestamp,
            context: this.generateSignalContext(type, pattern),
            suggestedResponse: this.generateSuggestedResponse(type, pattern)
          };

          this.buyingSignals.push(signal);
        }
      });
    });
  }

  // Calculate strength of buying signal
  private calculateSignalStrength(text: string, pattern: string): 'weak' | 'moderate' | 'strong' {
    const strongIndicators = ['definitely', 'absolutely', 'need to', 'must have', 'critical'];
    const weakIndicators = ['maybe', 'possibly', 'might', 'could be', 'perhaps'];

    const hasStrong = strongIndicators.some(indicator => text.includes(indicator));
    const hasWeak = weakIndicators.some(indicator => text.includes(indicator));

    if (hasStrong) return 'strong';
    if (hasWeak) return 'weak';
    return 'moderate';
  }

  // Generate context for buying signal
  private generateSignalContext(type: string, pattern: string): string {
    const contexts = {
      budget_mention: `Prospect is discussing financial aspects - opportunity to present ROI and value proposition`,
      timeline_inquiry: `Prospect is asking about implementation - shows serious interest and urgency`,
      decision_maker_involvement: `Decision makers are being mentioned - opportunity to expand stakeholder engagement`,
      competitor_comparison: `Competitive evaluation in progress - time to differentiate and position strengths`,
      implementation_questions: `Technical feasibility being assessed - provide detailed implementation support`,
      pricing_discussion: `Pricing conversation initiated - opportunity to present value-based pricing`
    };

    return contexts[type as keyof typeof contexts] || 'Buying signal detected';
  }

  // Generate suggested response for buying signal
  private generateSuggestedResponse(type: string, pattern: string): string {
    const responses = {
      budget_mention: "Share ROI calculator and cost-savings examples from similar companies",
      timeline_inquiry: "Present implementation timeline with specific milestones and success metrics",
      decision_maker_involvement: "Suggest including key stakeholders in next meeting for alignment",
      competitor_comparison: "Highlight unique differentiators and customer success stories",
      implementation_questions: "Offer technical deep-dive session with solutions engineer",
      pricing_discussion: "Present value-based pricing with customized package options"
    };

    return responses[type as keyof typeof responses] || 'Engage with relevant case study or example';
  }

  // Generate contextual guidance based on current conversation state
  generateContextualGuidance(): ContextualGuidance[] {
    const guidance: ContextualGuidance[] = [];

    // Recent buying signals
    const recentSignals = this.buyingSignals.slice(-3);
    recentSignals.forEach(signal => {
      if (signal.suggestedResponse) {
        guidance.push({
          id: `guidance-${Date.now()}-${Math.random()}`,
          type: 'conversation_prompt',
          priority: signal.strength === 'strong' ? 'critical' : 'high',
          title: `${signal.type.replace('_', ' ').toUpperCase()} Detected`,
          content: signal.suggestedResponse,
          trigger: signal.text,
          timing: 'immediate',
          source: 'conversation_analysis'
        });
      }
    });

    // Objection handling
    this.currentContext.objections_raised.forEach(objection => {
      guidance.push({
        id: `objection-${Date.now()}-${Math.random()}`,
        type: 'objection_handler',
        priority: 'high',
        title: 'Address Objection',
        content: this.getObjectionResponse(objection),
        trigger: objection,
        timing: 'immediate',
        source: 'knowledge_base'
      });
    });

    // Role-specific messaging
    if (this.currentContext.buyerRole !== 'unknown') {
      guidance.push({
        id: `role-${Date.now()}`,
        type: 'conversation_prompt',
        priority: 'medium',
        title: `${this.currentContext.buyerRole.toUpperCase()} Buyer Messaging`,
        content: this.getRoleSpecificMessaging(this.currentContext.buyerRole),
        trigger: 'buyer_role_detected',
        timing: 'when_appropriate',
        source: 'knowledge_base'
      });
    }

    return guidance.sort((a, b) => {
      const priorityOrder = { critical: 4, high: 3, medium: 2, low: 1 };
      return priorityOrder[b.priority] - priorityOrder[a.priority];
    });
  }

  // Get objection response
  private getObjectionResponse(objection: string): string {
    const responses = {
      'too expensive': 'Focus on ROI and cost savings. Share examples of customers who saw 300%+ ROI within 6 months.',
      'not in budget': 'Discuss budget timing and explore phased implementation options.',
      'happy with current': 'Acknowledge their current solution and focus on incremental improvements and future-proofing.',
      'not the right time': 'Understand their timeline constraints and offer flexible implementation options.',
      'need to think': 'Provide specific next steps and timeline for decision-making process.',
      'discuss with team': 'Offer to present to the broader team and provide materials for internal discussions.'
    };

    return responses[objection as keyof typeof responses] || 'Address the concern with empathy and provide specific value propositions.';
  }

  // Get role-specific messaging
  private getRoleSpecificMessaging(role: string): string {
    const messaging = {
      economic: 'Focus on ROI, cost savings, and business impact. Quantify value with specific metrics.',
      technical: 'Emphasize integration capabilities, security features, and technical specifications.',
      user: 'Highlight ease of use, workflow improvements, and user adoption benefits.',
      champion: 'Provide materials and talking points to help them sell internally.'
    };

    return messaging[role as keyof typeof messaging] || 'Adapt messaging to buyer needs and interests.';
  }

  // Get current conversation insights
  getConversationInsights() {
    return {
      context: this.currentContext,
      recentSignals: this.buyingSignals.slice(-5),
      sentimentTrend: this.calculateSentimentTrend(),
      keyTopics: this.extractKeyTopics(),
      guidance: this.generateContextualGuidance()
    };
  }

  // Calculate sentiment trend over recent segments
  private calculateSentimentTrend(): 'improving' | 'declining' | 'stable' {
    const recentSegments = this.segments.slice(-5);
    if (recentSegments.length < 3) return 'stable';

    const sentimentScores = recentSegments.map(segment => {
      switch (segment.sentiment) {
        case 'positive': return 1;
        case 'neutral': return 0;
        case 'negative': return -1;
      }
    });

    const early = sentimentScores.slice(0, Math.floor(sentimentScores.length / 2));
    const recent = sentimentScores.slice(Math.floor(sentimentScores.length / 2));

    const earlyAvg = early.reduce((a, b) => a + b, 0) / early.length;
    const recentAvg = recent.reduce((a, b) => a + b, 0) / recent.length;

    if (recentAvg > earlyAvg + 0.2) return 'improving';
    if (recentAvg < earlyAvg - 0.2) return 'declining';
    return 'stable';
  }

  // Extract key topics from conversation
  private extractKeyTopics(): string[] {
    const topicKeywords = this.segments
      .flatMap(segment => segment.keywords)
      .reduce((acc, keyword) => {
        acc[keyword] = (acc[keyword] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

    return Object.entries(topicKeywords)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5)
      .map(([keyword]) => keyword);
  }

  // Reset conversation state
  reset(): void {
    this.segments = [];
    this.buyingSignals = [];
    this.currentContext = {
      currentTopic: '',
      buyerRole: 'unknown',
      dealStage: 'discovery',
      sentiment_trend: 'stable',
      engagement_level: 'medium',
      objections_raised: [],
      interests_expressed: []
    };
  }
}

export const conversationIntelligence = new ConversationIntelligenceService();