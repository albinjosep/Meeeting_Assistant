'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Users, 
  Crown, 
  Cog, 
  TrendingUp, 
  Shield, 
  DollarSign,
  Clock,
  Target,
  Lightbulb,
  MessageSquare,
  BarChart3,
  CheckCircle,
  AlertCircle,
  User,
  UserCheck,
  Briefcase,
  Settings
} from 'lucide-react';

interface StakeholderPersona {
  id: string;
  role: string;
  title: string;
  department: string;
  buyerType: 'economic' | 'technical' | 'user' | 'coach' | 'champion';
  primaryConcerns: string[];
  keyMetrics: string[];
  communicationStyle: 'data-driven' | 'relationship-focused' | 'results-oriented' | 'detail-oriented';
  decisionCriteria: string[];
  commonObjections: string[];
  preferredContent: string[];
}

interface MessagingGuidance {
  id: string;
  stakeholderId: string;
  scenario: string;
  keyMessages: string[];
  talkingPoints: string[];
  questionsToAsk: string[];
  contentToShare: string[];
  pitfallsToAvoid: string[];
  successMetrics: string[];
}

interface ConversationContext {
  id: string;
  scenario: string;
  detectedStakeholders: StakeholderPersona[];
  primaryStakeholder: StakeholderPersona;
  conversationStage: 'discovery' | 'demo' | 'proposal' | 'negotiation' | 'closing';
  keyTopicsDiscussed: string[];
}

export default function StakeholderMessagingSystem() {
  const [stakeholderPersonas] = useState<StakeholderPersona[]>([
    {
      id: 'ceo-economic-buyer',
      role: 'CEO',
      title: 'Chief Executive Officer',
      department: 'Executive',
      buyerType: 'economic',
      primaryConcerns: ['Revenue growth', 'Market position', 'Competitive advantage', 'ROI', 'Strategic alignment'],
      keyMetrics: ['Revenue growth', 'Market share', 'Customer satisfaction', 'Operational efficiency'],
      communicationStyle: 'results-oriented',
      decisionCriteria: ['Strategic impact', 'ROI', 'Competitive advantage', 'Risk mitigation'],
      commonObjections: ['Too expensive', 'Not strategic priority', 'Uncertain ROI'],
      preferredContent: ['Executive summary', 'ROI analysis', 'Competitive positioning', 'Strategic roadmap']
    },
    {
      id: 'cfo-economic-buyer',
      role: 'CFO',
      title: 'Chief Financial Officer',
      department: 'Finance',
      buyerType: 'economic',
      primaryConcerns: ['Cost control', 'ROI', 'Budget allocation', 'Financial risk', 'Compliance'],
      keyMetrics: ['Cost savings', 'ROI', 'Payback period', 'Total cost of ownership'],
      communicationStyle: 'data-driven',
      decisionCriteria: ['Financial impact', 'Cost justification', 'Risk assessment', 'Budget fit'],
      commonObjections: ['Too expensive', 'Unclear ROI', 'Budget constraints'],
      preferredContent: ['Financial analysis', 'ROI calculator', 'Cost-benefit analysis', 'Budget planning']
    },
    {
      id: 'cto-technical-buyer',
      role: 'CTO',
      title: 'Chief Technology Officer',
      department: 'Technology',
      buyerType: 'technical',
      primaryConcerns: ['Technical feasibility', 'Integration complexity', 'Security', 'Scalability', 'Maintenance'],
      keyMetrics: ['System performance', 'Uptime', 'Security incidents', 'Integration success'],
      communicationStyle: 'detail-oriented',
      decisionCriteria: ['Technical fit', 'Architecture alignment', 'Security standards', 'Vendor capability'],
      commonObjections: ['Integration challenges', 'Security concerns', 'Technical complexity'],
      preferredContent: ['Technical specifications', 'Architecture diagrams', 'Security documentation', 'API docs']
    },
    {
      id: 'vp-sales-user-buyer',
      role: 'VP Sales',
      title: 'Vice President of Sales',
      department: 'Sales',
      buyerType: 'user',
      primaryConcerns: ['Sales productivity', 'Team adoption', 'Revenue impact', 'Ease of use', 'Training needs'],
      keyMetrics: ['Sales velocity', 'Win rate', 'Quota attainment', 'User adoption'],
      communicationStyle: 'results-oriented',
      decisionCriteria: ['User experience', 'Sales impact', 'Adoption ease', 'Training requirements'],
      commonObjections: ['Team resistance', 'Learning curve', 'Disruption to current process'],
      preferredContent: ['User demos', 'Training materials', 'Adoption best practices', 'Success stories']
    },
    {
      id: 'it-director-technical',
      role: 'IT Director',
      title: 'Director of Information Technology',
      department: 'IT',
      buyerType: 'technical',
      primaryConcerns: ['System integration', 'Data security', 'Maintenance overhead', 'Vendor support', 'Compliance'],
      keyMetrics: ['System uptime', 'Security incidents', 'Support tickets', 'Integration success'],
      communicationStyle: 'detail-oriented',
      decisionCriteria: ['Technical requirements', 'Support quality', 'Security standards', 'Integration ease'],
      commonObjections: ['Integration complexity', 'Support concerns', 'Security requirements'],
      preferredContent: ['Technical documentation', 'Support processes', 'Security certifications', 'Integration guides']
    },
    {
      id: 'sales-manager-champion',
      role: 'Sales Manager',
      title: 'Regional Sales Manager',
      department: 'Sales',
      buyerType: 'champion',
      primaryConcerns: ['Team performance', 'Process improvement', 'Individual productivity', 'Goal achievement'],
      keyMetrics: ['Team quota attainment', 'Individual performance', 'Process efficiency', 'Tool adoption'],
      communicationStyle: 'relationship-focused',
      decisionCriteria: ['Team benefit', 'Ease of implementation', 'Performance impact', 'Support quality'],
      commonObjections: ['Change management', 'Team buy-in', 'Implementation time'],
      preferredContent: ['Success stories', 'Implementation timeline', 'Change management', 'Training resources']
    }
  ]);

  const [messagingGuidance] = useState<MessagingGuidance[]>([
    {
      id: 'ceo-discovery',
      stakeholderId: 'ceo-economic-buyer',
      scenario: 'Discovery conversation with CEO',
      keyMessages: [
        'Focus on strategic business impact and competitive advantage',
        'Emphasize revenue growth and market position improvements',
        'Connect solution to broader business objectives',
        'Highlight executive-level outcomes and success stories'
      ],
      talkingPoints: [
        'Companies like yours typically see 25-40% improvement in sales velocity',
        'This positions you ahead of competitors who are still using legacy approaches',
        'The strategic advantage comes from data-driven decision making at scale',
        'Executive teams report better visibility into revenue pipeline and forecasting'
      ],
      questionsToAsk: [
        'What are your top 3 strategic priorities for this year?',
        'How does sales performance impact your overall business goals?',
        'What competitive advantages are you looking to build or maintain?',
        'How do you currently measure success in your sales organization?'
      ],
      contentToShare: [
        'Executive ROI summary showing strategic impact',
        'Competitive positioning analysis',
        'Industry benchmark report',
        'Strategic roadmap and vision alignment'
      ],
      pitfallsToAvoid: [
        'Getting too deep into technical details',
        'Focusing on features instead of business outcomes',
        'Discussing implementation complexity',
        'Overwhelming with tactical information'
      ],
      successMetrics: [
        'Revenue growth acceleration',
        'Market share improvement',
        'Competitive differentiation',
        'Strategic goal achievement'
      ]
    },
    {
      id: 'cfo-proposal',
      stakeholderId: 'cfo-economic-buyer',
      scenario: 'Business case presentation to CFO',
      keyMessages: [
        'Demonstrate clear ROI with specific financial metrics',
        'Show cost savings and efficiency improvements',
        'Address total cost of ownership and budget impact',
        'Provide risk mitigation and financial security'
      ],
      talkingPoints: [
        'Typical ROI is 300-400% within 12 months based on similar companies',
        'Cost savings come from reduced manual processes and improved efficiency',
        'Predictable subscription model helps with budget planning',
        'Financial risk is minimized through proven implementation methodology'
      ],
      questionsToAsk: [
        'What ROI threshold do you need to see for approval?',
        'How do you typically evaluate technology investments?',
        'What budget cycle are we working within?',
        'What financial risks are you most concerned about?'
      ],
      contentToShare: [
        'Detailed ROI calculator with your specific numbers',
        'Total cost of ownership analysis',
        'Budget impact and payment options',
        'Financial risk assessment and mitigation'
      ],
      pitfallsToAvoid: [
        'Vague or unsubstantiated ROI claims',
        'Ignoring total cost of ownership',
        'Not addressing budget constraints',
        'Overlooking financial risk concerns'
      ],
      successMetrics: [
        'Cost reduction percentage',
        'ROI timeline and magnitude',
        'Budget efficiency improvement',
        'Financial risk reduction'
      ]
    },
    {
      id: 'cto-technical-evaluation',
      stakeholderId: 'cto-technical-buyer',
      scenario: 'Technical deep-dive with CTO',
      keyMessages: [
        'Demonstrate technical excellence and architectural fit',
        'Address security, scalability, and integration concerns',
        'Show technical innovation and future-proofing',
        'Provide confidence in technical execution'
      ],
      talkingPoints: [
        'Our API-first architecture ensures seamless integration with your existing stack',
        'Enterprise-grade security with SOC2 Type II and ISO 27001 certifications',
        'Scalable cloud infrastructure handles enterprise-level data volumes',
        'Technical support includes dedicated solutions architects'
      ],
      questionsToAsk: [
        'What are your key technical requirements and constraints?',
        'How does this fit with your current technology architecture?',
        'What security and compliance standards must we meet?',
        'What integration challenges are you most concerned about?'
      ],
      contentToShare: [
        'Technical architecture documentation',
        'Security and compliance certifications',
        'API documentation and integration guides',
        'Scalability and performance benchmarks'
      ],
      pitfallsToAvoid: [
        'Overselling capabilities or making unrealistic promises',
        'Dismissing legitimate technical concerns',
        'Lack of specific technical details',
        'Not addressing integration complexity'
      ],
      successMetrics: [
        'System performance improvements',
        'Integration success rate',
        'Security incident reduction',
        'Technical debt reduction'
      ]
    },
    {
      id: 'vp-sales-demo',
      stakeholderId: 'vp-sales-user-buyer',
      scenario: 'Product demonstration for VP of Sales',
      keyMessages: [
        'Show immediate impact on sales team productivity',
        'Demonstrate ease of use and quick adoption',
        'Highlight sales-specific features and workflows',
        'Address change management and team buy-in'
      ],
      talkingPoints: [
        'Sales teams see immediate productivity gains from day one',
        'Intuitive interface requires minimal training - most users are productive within hours',
        'Built specifically for sales workflows and processes',
        'Change management support ensures smooth team adoption'
      ],
      questionsToAsk: [
        'What are your biggest sales productivity challenges?',
        'How does your team currently handle [specific process]?',
        'What would successful adoption look like for your team?',
        'What concerns do you have about team resistance to change?'
      ],
      contentToShare: [
        'Live product demonstration focused on sales workflows',
        'User adoption success stories from similar teams',
        'Training and onboarding materials',
        'Change management best practices'
      ],
      pitfallsToAvoid: [
        'Showing features that aren\'t relevant to sales',
        'Ignoring user experience concerns',
        'Not addressing adoption challenges',
        'Overwhelming with too many features'
      ],
      successMetrics: [
        'Sales velocity improvement',
        'User adoption rate',
        'Productivity metrics',
        'Team satisfaction scores'
      ]
    }
  ]);

  const [conversationScenarios] = useState<ConversationContext[]>([
    {
      id: 'multi-stakeholder-discovery',
      scenario: 'Multi-stakeholder discovery call with CEO, CFO, and CTO',
      detectedStakeholders: [
        stakeholderPersonas[0], // CEO
        stakeholderPersonas[1], // CFO
        stakeholderPersonas[2]  // CTO
      ],
      primaryStakeholder: stakeholderPersonas[0], // CEO
      conversationStage: 'discovery',
      keyTopicsDiscussed: ['Strategic priorities', 'Budget planning', 'Technical requirements']
    },
    {
      id: 'technical-deep-dive',
      scenario: 'Technical evaluation with CTO and IT Director',
      detectedStakeholders: [
        stakeholderPersonas[2], // CTO
        stakeholderPersonas[4]  // IT Director
      ],
      primaryStakeholder: stakeholderPersonas[2], // CTO
      conversationStage: 'demo',
      keyTopicsDiscussed: ['Integration requirements', 'Security standards', 'Scalability']
    },
    {
      id: 'business-case-presentation',
      scenario: 'Business case presentation to CFO and VP Sales',
      detectedStakeholders: [
        stakeholderPersonas[1], // CFO
        stakeholderPersonas[3]  // VP Sales
      ],
      primaryStakeholder: stakeholderPersonas[1], // CFO
      conversationStage: 'proposal',
      keyTopicsDiscussed: ['ROI analysis', 'Budget impact', 'Implementation timeline']
    },
    {
      id: 'champion-building',
      scenario: 'Champion building session with Sales Manager',
      detectedStakeholders: [
        stakeholderPersonas[5]  // Sales Manager
      ],
      primaryStakeholder: stakeholderPersonas[5], // Sales Manager
      conversationStage: 'discovery',
      keyTopicsDiscussed: ['Team challenges', 'Process improvements', 'Success metrics']
    }
  ]);

  const [activeContext, setActiveContext] = useState<ConversationContext | null>(null);
  const [selectedStakeholder, setSelectedStakeholder] = useState<StakeholderPersona | null>(null);
  const [currentGuidance, setCurrentGuidance] = useState<MessagingGuidance | null>(null);

  // Simulate conversation context
  const simulateContext = (contextId: string) => {
    const context = conversationScenarios.find(c => c.id === contextId);
    if (!context) return;

    setActiveContext(context);
    setSelectedStakeholder(context.primaryStakeholder);

    // Find relevant messaging guidance
    const guidance = messagingGuidance.find(g => 
      g.stakeholderId === context.primaryStakeholder.id
    );
    setCurrentGuidance(guidance || null);
  };

  // Select stakeholder
  const selectStakeholder = (stakeholder: StakeholderPersona) => {
    setSelectedStakeholder(stakeholder);
    
    // Find relevant messaging guidance
    const guidance = messagingGuidance.find(g => g.stakeholderId === stakeholder.id);
    setCurrentGuidance(guidance || null);
  };

  // Get buyer type color
  const getBuyerTypeColor = (buyerType: StakeholderPersona['buyerType']) => {
    switch (buyerType) {
      case 'economic': return 'bg-green-100 text-green-800 border-green-200';
      case 'technical': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'user': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'coach': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'champion': return 'bg-pink-100 text-pink-800 border-pink-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  // Get buyer type icon
  const getBuyerTypeIcon = (buyerType: StakeholderPersona['buyerType']) => {
    switch (buyerType) {
      case 'economic': return <Crown className="h-4 w-4" />;
      case 'technical': return <Cog className="h-4 w-4" />;
      case 'user': return <User className="h-4 w-4" />;
      case 'coach': return <MessageSquare className="h-4 w-4" />;
      case 'champion': return <UserCheck className="h-4 w-4" />;
      default: return <Users className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Users className="h-8 w-8 text-purple-600" />
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Stakeholder-Specific Messaging</h1>
            <p className="text-gray-600">Adaptive conversation guidance for different buyer personas</p>
          </div>
        </div>
      </div>

      {/* Conversation Scenarios */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Briefcase className="h-5 w-5" />
            <span>Simulate Conversation Scenarios</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {conversationScenarios.map((context) => (
              <Button
                key={context.id}
                onClick={() => simulateContext(context.id)}
                variant="outline"
                className="h-auto p-4 text-left"
              >
                <div className="w-full">
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary">{context.conversationStage}</Badge>
                    <Badge variant="outline">{context.detectedStakeholders.length} stakeholders</Badge>
                  </div>
                  <div className="font-medium mb-2">{context.scenario}</div>
                  <div className="text-sm text-gray-600 mb-2">
                    Primary: {context.primaryStakeholder.role}
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {context.keyTopicsDiscussed.slice(0, 3).map((topic, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {topic}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Button>
            ))}
          </div>

          {activeContext && (
            <div className="mt-4 p-4 bg-purple-50 rounded-lg border border-purple-200">
              <h4 className="font-medium text-purple-900 mb-2">🎯 Active Conversation:</h4>
              <p className="text-purple-800 mb-2">{activeContext.scenario}</p>
              <div className="flex items-center space-x-4 text-sm text-purple-700">
                <span>Stage: {activeContext.conversationStage}</span>
                <span>•</span>
                <span>Primary: {activeContext.primaryStakeholder.role}</span>
                <span>•</span>
                <span>{activeContext.detectedStakeholders.length} stakeholders detected</span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Stakeholders */}
        <div className="space-y-6">
          {/* Detected Stakeholders */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="h-5 w-5" />
                <span>Detected Stakeholders</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {activeContext ? (
                <div className="space-y-3">
                  {activeContext.detectedStakeholders.map((stakeholder) => (
                    <div
                      key={stakeholder.id}
                      className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                        selectedStakeholder?.id === stakeholder.id
                          ? 'border-purple-500 bg-purple-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => selectStakeholder(stakeholder)}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-sm">{stakeholder.role}</span>
                        <Badge className={getBuyerTypeColor(stakeholder.buyerType)}>
                          <div className="flex items-center space-x-1">
                            {getBuyerTypeIcon(stakeholder.buyerType)}
                            <span>{stakeholder.buyerType}</span>
                          </div>
                        </Badge>
                      </div>
                      <div className="text-sm text-gray-600 mb-2">
                        {stakeholder.title} • {stakeholder.department}
                      </div>
                      <div className="text-xs text-gray-500">
                        Style: {stakeholder.communicationStyle.replace('-', ' ')}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 italic">
                  No stakeholders detected. Try simulating a conversation scenario above.
                </p>
              )}
            </CardContent>
          </Card>

          {/* Stakeholder Profile */}
          {selectedStakeholder && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <User className="h-5 w-5" />
                  <span>Stakeholder Profile</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-sm mb-2">Primary Concerns:</h4>
                    <div className="space-y-1">
                      {selectedStakeholder.primaryConcerns.slice(0, 3).map((concern, index) => (
                        <div key={index} className="text-sm text-gray-600 bg-gray-50 p-2 rounded">
                          • {concern}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium text-sm mb-2">Key Metrics:</h4>
                    <div className="flex flex-wrap gap-1">
                      {selectedStakeholder.keyMetrics.map((metric, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {metric}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium text-sm mb-2">Communication Style:</h4>
                    <Badge variant="secondary">
                      {selectedStakeholder.communicationStyle.replace('-', ' ')}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Right Column - Messaging Guidance */}
        <div className="lg:col-span-2">
          {currentGuidance ? (
            <div className="space-y-6">
              {/* Guidance Overview */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Target className="h-6 w-6 text-purple-600" />
                      <span>Messaging Guidance</span>
                    </div>
                    <Badge variant="outline">{currentGuidance.scenario}</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium text-purple-900 mb-2">Key Messages:</h4>
                      <div className="space-y-2">
                        {currentGuidance.keyMessages.map((message, index) => (
                          <div key={index} className="p-3 bg-purple-50 rounded-lg border-l-4 border-purple-500">
                            <p className="text-purple-800">{message}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Detailed Guidance */}
              <Tabs defaultValue="talking-points" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="talking-points">Talking Points</TabsTrigger>
                  <TabsTrigger value="questions">Questions</TabsTrigger>
                  <TabsTrigger value="content">Content</TabsTrigger>
                  <TabsTrigger value="pitfalls">Pitfalls</TabsTrigger>
                </TabsList>

                <TabsContent value="talking-points" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <MessageSquare className="h-5 w-5" />
                        <span>Recommended Talking Points</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {currentGuidance.talkingPoints.map((point, index) => (
                          <div key={index} className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg">
                            <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                              {index + 1}
                            </div>
                            <p className="text-blue-800">{point}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="questions" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Lightbulb className="h-5 w-5" />
                        <span>Strategic Questions to Ask</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {currentGuidance.questionsToAsk.map((question, index) => (
                          <div key={index} className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                            <div className="flex items-start space-x-2">
                              <MessageSquare className="h-4 w-4 text-yellow-600 flex-shrink-0 mt-1" />
                              <p className="text-yellow-800">{question}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="content" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <BarChart3 className="h-5 w-5" />
                        <span>Recommended Content to Share</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {currentGuidance.contentToShare.map((content, index) => (
                          <div key={index} className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg border border-green-200">
                            <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                            <span className="text-green-800">{content}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="pitfalls" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <AlertCircle className="h-5 w-5" />
                        <span>Pitfalls to Avoid</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {currentGuidance.pitfallsToAvoid.map((pitfall, index) => (
                          <div key={index} className="flex items-start space-x-3 p-3 bg-red-50 rounded-lg border border-red-200">
                            <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                            <span className="text-red-800">{pitfall}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>

              {/* Success Metrics */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="h-5 w-5" />
                    <span>Success Metrics to Track</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {currentGuidance.successMetrics.map((metric, index) => (
                      <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                        <BarChart3 className="h-5 w-5 text-gray-600" />
                        <span className="text-gray-800">{metric}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          ) : (
            <Card>
              <CardContent className="flex items-center justify-center h-64">
                <div className="text-center">
                  <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No Stakeholder Selected</h3>
                  <p className="text-gray-600">
                    Simulate a conversation scenario and select a stakeholder to get personalized messaging guidance.
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}