'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Award, 
  TrendingUp, 
  Building, 
  Users, 
  DollarSign,
  Clock,
  Target,
  CheckCircle,
  BarChart3,
  Lightbulb,
  Share,
  BookOpen,
  Star
} from 'lucide-react';
import { contextualGuidance, type CaseStudy } from '@/lib/contextual-guidance';

interface ConversationTrigger {
  id: string;
  trigger: string;
  context: string;
  industry?: string;
  companySize?: string;
  useCase: string;
  relevantTags: string[];
}

interface CaseStudyMatch {
  caseStudy: CaseStudy;
  relevanceScore: number;
  matchingFactors: string[];
  suggestedTalkingPoints: string[];
}

export default function CaseStudyRecommendations() {
  const [caseStudies] = useState<CaseStudy[]>(contextualGuidance.getCaseStudies());
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudy | null>(null);
  const [conversationTriggers] = useState<ConversationTrigger[]>([
    {
      id: 'manufacturing-scale',
      trigger: 'We\'re a large manufacturing company looking to scale our sales operations',
      context: 'Enterprise manufacturing company discussing sales scaling challenges',
      industry: 'Manufacturing',
      companySize: '10,000+ employees',
      useCase: 'sales_acceleration',
      relevantTags: ['manufacturing', 'enterprise', 'sales_acceleration', 'digital_transformation']
    },
    {
      id: 'saas-startup-growth',
      trigger: 'We\'re a growing SaaS startup and need to scale our sales team quickly',
      context: 'SaaS startup looking for sales enablement and team scaling solutions',
      industry: 'Technology',
      companySize: '100-500 employees',
      useCase: 'sales_enablement',
      relevantTags: ['saas', 'scaling', 'sales_enablement', 'startup']
    },
    {
      id: 'financial-competitive',
      trigger: 'We\'re losing deals to competitors and need better positioning',
      context: 'Financial services company struggling with competitive differentiation',
      industry: 'Financial Services',
      companySize: '1,000-5,000 employees',
      useCase: 'competitive_positioning',
      relevantTags: ['financial_services', 'competitive', 'messaging', 'positioning']
    },
    {
      id: 'enterprise-complexity',
      trigger: 'Our current solution is too complex and our team struggles with adoption',
      context: 'Enterprise company dealing with complex sales tools and poor adoption',
      industry: 'Enterprise',
      companySize: '5,000+ employees',
      useCase: 'user_adoption',
      relevantTags: ['enterprise', 'user_adoption', 'simplification', 'training']
    }
  ]);

  const [activeMatches, setActiveMatches] = useState<CaseStudyMatch[]>([]);
  const [activeTrigger, setActiveTrigger] = useState<ConversationTrigger | null>(null);

  // Simulate conversation trigger
  const simulateTrigger = (triggerId: string) => {
    const trigger = conversationTriggers.find(t => t.id === triggerId);
    if (!trigger) return;

    setActiveTrigger(trigger);

    // Find matching case studies
    const matches = findMatchingCaseStudies(trigger);
    setActiveMatches(matches);

    // Auto-select the best match
    if (matches.length > 0) {
      setSelectedCaseStudy(matches[0].caseStudy);
    }
  };

  // Find matching case studies based on trigger
  const findMatchingCaseStudies = (trigger: ConversationTrigger): CaseStudyMatch[] => {
    return caseStudies
      .map(caseStudy => {
        const match = calculateRelevance(caseStudy, trigger);
        return {
          caseStudy,
          relevanceScore: match.score,
          matchingFactors: match.factors,
          suggestedTalkingPoints: generateTalkingPoints(caseStudy, trigger)
        };
      })
      .filter(match => match.relevanceScore > 0.3)
      .sort((a, b) => b.relevanceScore - a.relevanceScore);
  };

  // Calculate relevance score
  const calculateRelevance = (caseStudy: CaseStudy, trigger: ConversationTrigger) => {
    let score = 0;
    const factors: string[] = [];

    // Industry match
    if (trigger.industry && caseStudy.industry === trigger.industry) {
      score += 0.4;
      factors.push(`Same industry (${trigger.industry})`);
    }

    // Company size match
    if (trigger.companySize && caseStudy.companySize === trigger.companySize) {
      score += 0.3;
      factors.push(`Similar company size (${trigger.companySize})`);
    }

    // Tag matches
    const tagMatches = trigger.relevantTags.filter(tag => caseStudy.tags.includes(tag));
    if (tagMatches.length > 0) {
      score += tagMatches.length * 0.2;
      factors.push(`Matching use cases: ${tagMatches.join(', ')}`);
    }

    // Challenge similarity (simple keyword matching)
    const challengeKeywords = trigger.context.toLowerCase().split(' ');
    const caseStudyChallenge = caseStudy.challenge.toLowerCase();
    const challengeMatches = challengeKeywords.filter(keyword => 
      keyword.length > 3 && caseStudyChallenge.includes(keyword)
    );
    if (challengeMatches.length > 0) {
      score += challengeMatches.length * 0.1;
      factors.push(`Similar challenges mentioned`);
    }

    return { score: Math.min(score, 1.0), factors };
  };

  // Generate talking points
  const generateTalkingPoints = (caseStudy: CaseStudy, trigger: ConversationTrigger): string[] => {
    const points: string[] = [];

    // Industry-specific point
    if (trigger.industry === caseStudy.industry) {
      points.push(`"We helped another ${caseStudy.industry.toLowerCase()} company with a similar challenge..."`);
    }

    // Size-specific point
    if (trigger.companySize === caseStudy.companySize) {
      points.push(`"At a company your size (${caseStudy.companySize}), we typically see..."`);
    }

    // Results-focused point
    const topResult = caseStudy.results[0];
    points.push(`"They achieved ${topResult.improvement} ${topResult.metric} in just ${topResult.timeframe}"`);

    // Challenge-solution point
    points.push(`"They faced a similar challenge: ${caseStudy.challenge.substring(0, 100)}..."`);

    return points;
  };

  // Get relevance color
  const getRelevanceColor = (score: number) => {
    if (score >= 0.8) return 'bg-green-100 text-green-800 border-green-200';
    if (score >= 0.6) return 'bg-blue-100 text-blue-800 border-blue-200';
    if (score >= 0.4) return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    return 'bg-gray-100 text-gray-800 border-gray-200';
  };

  // Format relevance score
  const formatRelevanceScore = (score: number) => {
    return `${Math.round(score * 100)}% match`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Award className="h-8 w-8 text-blue-600" />
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Intelligent Case Study Recommendations</h1>
            <p className="text-gray-600">Context-aware customer success stories</p>
          </div>
        </div>
      </div>

      {/* Conversation Triggers */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Lightbulb className="h-5 w-5" />
            <span>Simulate Conversation Scenarios</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {conversationTriggers.map((trigger) => (
              <Button
                key={trigger.id}
                onClick={() => simulateTrigger(trigger.id)}
                variant="outline"
                className="h-auto p-4 text-left"
              >
                <div className="w-full">
                  <div className="font-medium mb-2">{trigger.context}</div>
                  <div className="text-sm text-gray-600 mb-2">"{trigger.trigger}"</div>
                  <div className="flex flex-wrap gap-1">
                    {trigger.relevantTags.slice(0, 3).map((tag, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {tag.replace('_', ' ')}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Button>
            ))}
          </div>

          {activeTrigger && (
            <div className="mt-4 p-4 bg-blue-50 rounded-lg">
              <h4 className="font-medium text-blue-900 mb-2">Active Conversation:</h4>
              <p className="text-blue-800">"{activeTrigger.trigger}"</p>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Recommendations */}
        <div className="space-y-6">
          {/* Case Study Matches */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Target className="h-5 w-5" />
                <span>Recommended Case Studies</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {activeMatches.length > 0 ? (
                <div className="space-y-3">
                  {activeMatches.map((match, index) => (
                    <div
                      key={match.caseStudy.id}
                      className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                        selectedCaseStudy?.id === match.caseStudy.id
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => setSelectedCaseStudy(match.caseStudy)}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-sm">{match.caseStudy.title}</span>
                        <Badge className={getRelevanceColor(match.relevanceScore)}>
                          {formatRelevanceScore(match.relevanceScore)}
                        </Badge>
                      </div>
                      <div className="text-sm text-gray-600 mb-2">
                        {match.caseStudy.company} • {match.caseStudy.industry}
                      </div>
                      <div className="text-xs text-gray-500">
                        <div className="font-medium mb-1">Matching factors:</div>
                        {match.matchingFactors.slice(0, 2).map((factor, i) => (
                          <div key={i}>• {factor}</div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 italic">
                  No case studies recommended yet. Try simulating a conversation scenario above.
                </p>
              )}
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Share className="h-5 w-5" />
                <span>Quick Actions</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <BookOpen className="h-4 w-4 mr-2" />
                  Share Case Study
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Users className="h-4 w-4 mr-2" />
                  Introduce Reference
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Show ROI Details
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Clock className="h-4 w-4 mr-2" />
                  Schedule Reference Call
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Case Study Details */}
        <div className="lg:col-span-2">
          {selectedCaseStudy ? (
            <div className="space-y-6">
              {/* Case Study Header */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Award className="h-6 w-6 text-blue-600" />
                      <span>{selectedCaseStudy.title}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline">{selectedCaseStudy.industry}</Badge>
                      <Badge variant="outline">{selectedCaseStudy.companySize}</Badge>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex items-center space-x-2">
                      <Building className="h-5 w-5 text-gray-500" />
                      <div>
                        <div className="font-medium">{selectedCaseStudy.company}</div>
                        <div className="text-sm text-gray-600">{selectedCaseStudy.industry}</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="h-5 w-5 text-gray-500" />
                      <div>
                        <div className="font-medium">{selectedCaseStudy.companySize}</div>
                        <div className="text-sm text-gray-600">Company Size</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Star className="h-5 w-5 text-yellow-500" />
                      <div>
                        <div className="font-medium">{Math.round(selectedCaseStudy.relevanceScore * 100)}%</div>
                        <div className="text-sm text-gray-600">Relevance Score</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Talking Points */}
              {activeTrigger && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Lightbulb className="h-5 w-5" />
                      <span>Suggested Talking Points</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {activeMatches
                        .find(m => m.caseStudy.id === selectedCaseStudy.id)
                        ?.suggestedTalkingPoints.map((point, index) => (
                        <div key={index} className="p-3 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                          <p className="text-blue-800">{point}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Case Study Details */}
              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="results">Results</TabsTrigger>
                  <TabsTrigger value="implementation">Implementation</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Target className="h-5 w-5" />
                        <span>Challenge & Solution</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <h4 className="font-medium text-red-700 mb-2">Challenge:</h4>
                        <p className="text-gray-700">{selectedCaseStudy.challenge}</p>
                      </div>
                      <div>
                        <h4 className="font-medium text-green-700 mb-2">Solution:</h4>
                        <p className="text-gray-700">{selectedCaseStudy.solution}</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Badge className="h-5 w-5" />
                        <span>Tags & Categories</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {selectedCaseStudy.tags.map((tag, index) => (
                          <Badge key={index} variant="secondary">
                            {tag.replace('_', ' ')}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="results" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <TrendingUp className="h-5 w-5" />
                        <span>Key Results</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {selectedCaseStudy.results.map((result, index) => (
                          <div key={index} className="p-4 bg-green-50 rounded-lg border border-green-200">
                            <div className="flex items-center space-x-2 mb-2">
                              <CheckCircle className="h-5 w-5 text-green-600" />
                              <span className="font-medium text-green-800">{result.metric}</span>
                            </div>
                            <div className="text-2xl font-bold text-green-700 mb-1">
                              {result.improvement}
                            </div>
                            <div className="text-sm text-green-600">
                              Achieved in {result.timeframe}
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="implementation" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Clock className="h-5 w-5" />
                        <span>Implementation Timeline</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex items-center space-x-4 p-3 bg-blue-50 rounded-lg">
                          <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                            1
                          </div>
                          <div>
                            <div className="font-medium">Initial Setup & Configuration</div>
                            <div className="text-sm text-gray-600">Week 1-2: Platform setup and basic configuration</div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-4 p-3 bg-blue-50 rounded-lg">
                          <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                            2
                          </div>
                          <div>
                            <div className="font-medium">Team Training & Onboarding</div>
                            <div className="text-sm text-gray-600">Week 3-4: User training and adoption support</div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-4 p-3 bg-green-50 rounded-lg">
                          <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                            3
                          </div>
                          <div>
                            <div className="font-medium">Go-Live & Optimization</div>
                            <div className="text-sm text-gray-600">Week 5-6: Full deployment and performance optimization</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          ) : (
            <Card>
              <CardContent className="flex items-center justify-center h-64">
                <div className="text-center">
                  <Award className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No Case Study Selected</h3>
                  <p className="text-gray-600">
                    Simulate a conversation scenario to get intelligent case study recommendations.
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