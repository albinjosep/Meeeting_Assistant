'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  TrendingUp, 
  Users, 
  DollarSign,
  Clock,
  Target,
  Zap,
  MessageSquare,
  Lightbulb,
  ArrowRight,
  Star,
  Award,
  BarChart3
} from 'lucide-react';

interface Objection {
  id: string;
  type: 'price' | 'competitor' | 'timing' | 'authority' | 'need' | 'trust';
  trigger: string;
  category: string;
  severity: 'low' | 'medium' | 'high';
  commonVariations: string[];
}

interface ObjectionResponse {
  id: string;
  objectionId: string;
  approach: 'acknowledge' | 'reframe' | 'evidence' | 'question';
  response: string;
  followUpQuestions: string[];
  supportingEvidence: string[];
  competitiveDifferentiators?: string[];
  successRate: number;
  bestPractices: string[];
}

interface ObjectionScenario {
  id: string;
  context: string;
  objectionText: string;
  objectionType: Objection['type'];
  prospectProfile: string;
  dealStage: string;
}

export default function ObjectionHandlingSystem() {
  const [objections] = useState<Objection[]>([
    {
      id: 'price-too-expensive',
      type: 'price',
      trigger: 'too expensive',
      category: 'Budget Concerns',
      severity: 'high',
      commonVariations: [
        'It\'s too expensive',
        'We don\'t have the budget',
        'Your pricing is higher than competitors',
        'We can\'t justify the cost',
        'The ROI isn\'t clear'
      ]
    },
    {
      id: 'competitor-preference',
      type: 'competitor',
      trigger: 'happy with current solution',
      category: 'Competitive Displacement',
      severity: 'high',
      commonVariations: [
        'We\'re happy with our current solution',
        'We already use [Competitor]',
        'Why should we switch?',
        'Our current vendor works fine',
        'We\'ve invested too much to change'
      ]
    },
    {
      id: 'timing-not-right',
      type: 'timing',
      trigger: 'not the right time',
      category: 'Timing & Urgency',
      severity: 'medium',
      commonVariations: [
        'It\'s not the right time',
        'We\'re too busy right now',
        'Maybe next quarter',
        'We have other priorities',
        'Let\'s revisit this later'
      ]
    },
    {
      id: 'authority-not-decision-maker',
      type: 'authority',
      trigger: 'need to check with',
      category: 'Decision Authority',
      severity: 'medium',
      commonVariations: [
        'I need to check with my boss',
        'The team needs to discuss this',
        'I\'m not the decision maker',
        'We need board approval',
        'Let me run this by the committee'
      ]
    },
    {
      id: 'need-questioning',
      type: 'need',
      trigger: 'don\'t really need',
      category: 'Need Recognition',
      severity: 'high',
      commonVariations: [
        'We don\'t really need this',
        'We\'re doing fine without it',
        'It\'s nice to have, not must-have',
        'We can manage with what we have',
        'The problem isn\'t that serious'
      ]
    },
    {
      id: 'trust-concerns',
      type: 'trust',
      trigger: 'never heard of you',
      category: 'Trust & Credibility',
      severity: 'medium',
      commonVariations: [
        'We\'ve never heard of your company',
        'You\'re too small for us',
        'How do we know you\'ll be around?',
        'We prefer established vendors',
        'What if you go out of business?'
      ]
    }
  ]);

  const [objectionResponses] = useState<ObjectionResponse[]>([
    {
      id: 'price-value-reframe',
      objectionId: 'price-too-expensive',
      approach: 'reframe',
      response: 'I understand cost is a concern. Let me ask you this: what\'s the cost of not solving this problem? Based on similar companies your size, the status quo typically costs 3-5x more than our solution through inefficiencies alone.',
      followUpQuestions: [
        'What\'s your current cost of [specific pain point]?',
        'How much time does your team spend on [manual process]?',
        'What would a 20% improvement in [key metric] be worth to you?'
      ],
      supportingEvidence: [
        'ROI calculator showing 300% return in 12 months',
        'Case study: Similar company saved $2M annually',
        'Industry benchmark: Average cost of inefficiency'
      ],
      successRate: 0.78,
      bestPractices: [
        'Focus on cost of inaction, not just solution cost',
        'Use specific numbers and timeframes',
        'Reference similar companies and outcomes'
      ]
    },
    {
      id: 'competitor-differentiation',
      objectionId: 'competitor-preference',
      approach: 'acknowledge',
      response: 'That\'s great that you have a solution in place. Many of our best customers came from [Competitor]. The question isn\'t whether your current solution works, but whether it\'s optimized for where your business is heading.',
      followUpQuestions: [
        'What would need to change for you to consider switching?',
        'What gaps exist in your current solution?',
        'How well does it scale with your growth plans?'
      ],
      supportingEvidence: [
        'Competitive comparison showing key differentiators',
        'Migration success stories from [Competitor]',
        'Feature gaps analysis'
      ],
      competitiveDifferentiators: [
        '40% faster implementation than [Competitor]',
        'Native integrations they don\'t offer',
        'Superior customer support (99.9% uptime vs 97%)'
      ],
      successRate: 0.65,
      bestPractices: [
        'Acknowledge their current solution positively',
        'Focus on future needs, not current satisfaction',
        'Use specific competitive advantages'
      ]
    },
    {
      id: 'timing-urgency-creation',
      objectionId: 'timing-not-right',
      approach: 'question',
      response: 'I hear this often, and timing is important. Help me understand - what would need to happen for the timing to be right? Because the companies seeing the best results are those who act before they absolutely have to.',
      followUpQuestions: [
        'What\'s driving the timeline you\'re thinking about?',
        'What happens if you wait until next quarter?',
        'What would change between now and then?'
      ],
      supportingEvidence: [
        'Implementation timeline showing quick wins',
        'Case study: Company that waited vs. company that acted',
        'Market trend data showing urgency'
      ],
      successRate: 0.72,
      bestPractices: [
        'Understand the real timing drivers',
        'Create urgency through opportunity cost',
        'Offer phased implementation options'
      ]
    },
    {
      id: 'authority-stakeholder-mapping',
      objectionId: 'authority-not-decision-maker',
      approach: 'acknowledge',
      response: 'Absolutely, and I appreciate you being upfront about the process. In my experience, the most successful implementations happen when we involve the right stakeholders from the beginning. Who else would be involved in evaluating this?',
      followUpQuestions: [
        'Who else would be impacted by this decision?',
        'What\'s the typical decision-making process here?',
        'What information would they need to see?'
      ],
      supportingEvidence: [
        'Executive summary template',
        'ROI presentation for leadership',
        'Implementation timeline for stakeholders'
      ],
      successRate: 0.85,
      bestPractices: [
        'Map out all stakeholders early',
        'Provide materials for internal selling',
        'Offer to present to decision makers'
      ]
    },
    {
      id: 'need-pain-amplification',
      objectionId: 'need-questioning',
      approach: 'question',
      response: 'That\'s interesting. Many companies tell me the same thing initially. Let me ask you this: if you could wave a magic wand and improve one thing about [current process], what would it be?',
      followUpQuestions: [
        'What\'s the biggest frustration with your current process?',
        'How much time could you save if this worked perfectly?',
        'What opportunities are you missing because of current limitations?'
      ],
      supportingEvidence: [
        'Industry benchmarks showing hidden costs',
        'Opportunity cost calculator',
        'Competitive advantage analysis'
      ],
      successRate: 0.68,
      bestPractices: [
        'Uncover hidden pain points through questions',
        'Quantify the impact of status quo',
        'Connect to business outcomes they care about'
      ]
    },
    {
      id: 'trust-credibility-building',
      objectionId: 'trust-concerns',
      approach: 'evidence',
      response: 'I understand that concern completely. Let me share some context that might help. We\'ve been growing 200% year-over-year, we\'re backed by [Tier 1 VCs], and we serve companies like [Fortune 500 customers]. More importantly, here\'s what our customers say about working with us.',
      followUpQuestions: [
        'What would give you confidence in a vendor partnership?',
        'Would speaking with a reference customer be helpful?',
        'What specific concerns do you have about vendor stability?'
      ],
      supportingEvidence: [
        'Customer testimonials and case studies',
        'Financial stability and growth metrics',
        'Industry awards and recognition'
      ],
      successRate: 0.75,
      bestPractices: [
        'Provide concrete credibility indicators',
        'Offer reference customers proactively',
        'Address specific stability concerns'
      ]
    }
  ]);

  const [scenarios] = useState<ObjectionScenario[]>([
    {
      id: 'enterprise-price-objection',
      context: 'Enterprise software evaluation, 45 minutes into demo',
      objectionText: 'This looks great, but honestly, it\'s way more expensive than what we\'re paying now. I don\'t think we can justify this cost to leadership.',
      objectionType: 'price',
      prospectProfile: 'IT Director at 5,000+ employee company',
      dealStage: 'Demo/Evaluation'
    },
    {
      id: 'competitor-displacement',
      context: 'Discovery call with existing competitor customer',
      objectionText: 'We\'ve been using Salesforce for three years and it works fine for us. I don\'t see why we\'d want to switch and go through all that hassle.',
      objectionType: 'competitor',
      prospectProfile: 'Sales Operations Manager',
      dealStage: 'Discovery'
    },
    {
      id: 'timing-delay',
      context: 'Follow-up call after positive initial meeting',
      objectionText: 'We love what you\'ve shown us, but we\'re in the middle of a major ERP implementation. Can we revisit this in Q3?',
      objectionType: 'timing',
      prospectProfile: 'VP of Operations',
      dealStage: 'Proposal'
    },
    {
      id: 'authority-escalation',
      context: 'Technical evaluation complete, moving to business case',
      objectionText: 'The technical team loves it, but I need to get buy-in from the CFO and CEO. They\'re going to want to see a really strong business case.',
      objectionType: 'authority',
      prospectProfile: 'CTO',
      dealStage: 'Business Case'
    }
  ]);

  const [activeScenario, setActiveScenario] = useState<ObjectionScenario | null>(null);
  const [detectedObjection, setDetectedObjection] = useState<Objection | null>(null);
  const [recommendedResponses, setRecommendedResponses] = useState<ObjectionResponse[]>([]);
  const [selectedResponse, setSelectedResponse] = useState<ObjectionResponse | null>(null);

  // Simulate objection detection
  const simulateObjection = (scenarioId: string) => {
    const scenario = scenarios.find(s => s.id === scenarioId);
    if (!scenario) return;

    setActiveScenario(scenario);

    // Find matching objection
    const objection = objections.find(o => o.type === scenario.objectionType);
    setDetectedObjection(objection || null);

    // Find recommended responses
    const responses = objectionResponses.filter(r => r.objectionId === objection?.id);
    setRecommendedResponses(responses);

    // Auto-select best response
    if (responses.length > 0) {
      const bestResponse = responses.sort((a, b) => b.successRate - a.successRate)[0];
      setSelectedResponse(bestResponse);
    }
  };

  // Get objection severity color
  const getSeverityColor = (severity: Objection['severity']) => {
    switch (severity) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  // Get approach icon
  const getApproachIcon = (approach: ObjectionResponse['approach']) => {
    switch (approach) {
      case 'acknowledge': return <CheckCircle className="h-4 w-4" />;
      case 'reframe': return <Target className="h-4 w-4" />;
      case 'evidence': return <BarChart3 className="h-4 w-4" />;
      case 'question': return <MessageSquare className="h-4 w-4" />;
      default: return <Lightbulb className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Shield className="h-8 w-8 text-red-600" />
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Real-Time Objection Handling</h1>
            <p className="text-gray-600">Intelligent responses to common sales objections</p>
          </div>
        </div>
      </div>

      {/* Objection Scenarios */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <AlertTriangle className="h-5 w-5" />
            <span>Simulate Objection Scenarios</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {scenarios.map((scenario) => (
              <Button
                key={scenario.id}
                onClick={() => simulateObjection(scenario.id)}
                variant="outline"
                className="h-auto p-4 text-left"
              >
                <div className="w-full">
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary">{scenario.objectionType}</Badge>
                    <Badge variant="outline">{scenario.dealStage}</Badge>
                  </div>
                  <div className="font-medium mb-2">{scenario.context}</div>
                  <div className="text-sm text-gray-600 mb-2">
                    "{scenario.objectionText.substring(0, 100)}..."
                  </div>
                  <div className="text-xs text-gray-500">{scenario.prospectProfile}</div>
                </div>
              </Button>
            ))}
          </div>

          {activeScenario && (
            <div className="mt-4 p-4 bg-red-50 rounded-lg border border-red-200">
              <h4 className="font-medium text-red-900 mb-2">🚨 Objection Detected:</h4>
              <p className="text-red-800 mb-2">"{activeScenario.objectionText}"</p>
              <div className="flex items-center space-x-2 text-sm text-red-700">
                <span>Context: {activeScenario.context}</span>
                <span>•</span>
                <span>Prospect: {activeScenario.prospectProfile}</span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Objection Analysis & Responses */}
        <div className="space-y-6">
          {/* Objection Analysis */}
          {detectedObjection && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Target className="h-5 w-5" />
                  <span>Objection Analysis</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Type:</span>
                    <Badge className={getSeverityColor(detectedObjection.severity)}>
                      {detectedObjection.category}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Severity:</span>
                    <Badge variant="outline">
                      {detectedObjection.severity.toUpperCase()}
                    </Badge>
                  </div>
                  <div>
                    <span className="font-medium block mb-2">Common Variations:</span>
                    <div className="space-y-1">
                      {detectedObjection.commonVariations.slice(0, 3).map((variation, index) => (
                        <div key={index} className="text-sm text-gray-600 bg-gray-50 p-2 rounded">
                          "{variation}"
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Response Options */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Zap className="h-5 w-5" />
                <span>Recommended Responses</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {recommendedResponses.length > 0 ? (
                <div className="space-y-3">
                  {recommendedResponses.map((response) => (
                    <div
                      key={response.id}
                      className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                        selectedResponse?.id === response.id
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => setSelectedResponse(response)}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          {getApproachIcon(response.approach)}
                          <span className="font-medium text-sm capitalize">
                            {response.approach} Approach
                          </span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Star className="h-3 w-3 text-yellow-500" />
                          <span className="text-xs text-gray-600">
                            {Math.round(response.successRate * 100)}%
                          </span>
                        </div>
                      </div>
                      <p className="text-sm text-gray-700">
                        {response.response.substring(0, 100)}...
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 italic">
                  No responses available. Try simulating an objection scenario above.
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Response Details */}
        <div className="lg:col-span-2">
          {selectedResponse ? (
            <div className="space-y-6">
              {/* Response Overview */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      {getApproachIcon(selectedResponse.approach)}
                      <span>{selectedResponse.approach.charAt(0).toUpperCase() + selectedResponse.approach.slice(1)} Approach</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline" className="flex items-center space-x-1">
                        <Star className="h-3 w-3" />
                        <span>{Math.round(selectedResponse.successRate * 100)}% Success Rate</span>
                      </Badge>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                    <h4 className="font-medium text-blue-900 mb-2">Recommended Response:</h4>
                    <p className="text-blue-800">{selectedResponse.response}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Detailed Guidance */}
              <Tabs defaultValue="followup" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="followup">Follow-up</TabsTrigger>
                  <TabsTrigger value="evidence">Evidence</TabsTrigger>
                  <TabsTrigger value="competitive">Competitive</TabsTrigger>
                  <TabsTrigger value="best-practices">Best Practices</TabsTrigger>
                </TabsList>

                <TabsContent value="followup" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <MessageSquare className="h-5 w-5" />
                        <span>Follow-up Questions</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {selectedResponse.followUpQuestions.map((question, index) => (
                          <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                            <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                              {index + 1}
                            </div>
                            <p className="text-gray-700">{question}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="evidence" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <BarChart3 className="h-5 w-5" />
                        <span>Supporting Evidence</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {selectedResponse.supportingEvidence.map((evidence, index) => (
                          <div key={index} className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg border border-green-200">
                            <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                            <span className="text-green-800">{evidence}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="competitive" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Award className="h-5 w-5" />
                        <span>Competitive Differentiators</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {selectedResponse.competitiveDifferentiators ? (
                        <div className="space-y-3">
                          {selectedResponse.competitiveDifferentiators.map((differentiator, index) => (
                            <div key={index} className="flex items-center space-x-3 p-3 bg-purple-50 rounded-lg border border-purple-200">
                              <TrendingUp className="h-5 w-5 text-purple-600 flex-shrink-0" />
                              <span className="text-purple-800">{differentiator}</span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-gray-500 italic">No competitive differentiators available for this response type.</p>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="best-practices" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Lightbulb className="h-5 w-5" />
                        <span>Best Practices</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {selectedResponse.bestPractices.map((practice, index) => (
                          <div key={index} className="flex items-start space-x-3 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                            <Lightbulb className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                            <span className="text-yellow-800">{practice}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <ArrowRight className="h-5 w-5" />
                    <span>Next Steps</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <Button variant="outline" className="justify-start">
                      <Users className="h-4 w-4 mr-2" />
                      Schedule Follow-up
                    </Button>
                    <Button variant="outline" className="justify-start">
                      <BarChart3 className="h-4 w-4 mr-2" />
                      Send ROI Analysis
                    </Button>
                    <Button variant="outline" className="justify-start">
                      <Award className="h-4 w-4 mr-2" />
                      Share Case Study
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          ) : (
            <Card>
              <CardContent className="flex items-center justify-center h-64">
                <div className="text-center">
                  <Shield className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No Response Selected</h3>
                  <p className="text-gray-600">
                    Simulate an objection scenario to get intelligent response recommendations.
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