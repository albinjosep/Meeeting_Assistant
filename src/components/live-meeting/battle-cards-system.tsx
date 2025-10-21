'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Shield, 
  Target, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle, 
  XCircle,
  Award,
  MessageSquare,
  Lightbulb,
  Users,
  DollarSign,
  Clock
} from 'lucide-react';
import { contextualGuidance, type BattleCard } from '@/lib/contextual-guidance';

interface CompetitiveIntel {
  competitor: string;
  mentionCount: number;
  lastMentioned: Date;
  context: string[];
  sentiment: 'positive' | 'neutral' | 'negative';
}

export default function BattleCardsSystem() {
  const [battleCards] = useState<BattleCard[]>(contextualGuidance.getBattleCards());
  const [selectedCompetitor, setSelectedCompetitor] = useState<string>('');
  const [competitiveIntel, setCompetitiveIntel] = useState<CompetitiveIntel[]>([]);
  const [activeScenario, setActiveScenario] = useState<string>('');

  // Simulated competitive scenarios
  const competitiveScenarios = [
    {
      id: 'salesforce-mention',
      competitor: 'Salesforce',
      context: 'Prospect mentioned they are currently evaluating Salesforce as their primary option',
      trigger: 'We\'re looking at Salesforce as our main option. They seem to be the industry standard.',
      sentiment: 'neutral' as const
    },
    {
      id: 'hubspot-comparison',
      competitor: 'HubSpot', 
      context: 'Prospect is comparing features and asking about differences from HubSpot',
      trigger: 'How does this compare to HubSpot? We\'ve been using their free tier.',
      sentiment: 'positive' as const
    },
    {
      id: 'price-objection',
      competitor: 'Salesforce',
      context: 'Prospect concerned about pricing compared to Salesforce',
      trigger: 'This seems more expensive than Salesforce. Can you justify the cost difference?',
      sentiment: 'negative' as const
    }
  ];

  // Simulate competitive mention
  const simulateCompetitiveMention = (scenarioId: string) => {
    const scenario = competitiveScenarios.find(s => s.id === scenarioId);
    if (!scenario) return;

    setActiveScenario(scenario.trigger);
    setSelectedCompetitor(scenario.competitor);

    // Update competitive intel
    setCompetitiveIntel(prev => {
      const existing = prev.find(intel => intel.competitor === scenario.competitor);
      if (existing) {
        return prev.map(intel => 
          intel.competitor === scenario.competitor
            ? {
                ...intel,
                mentionCount: intel.mentionCount + 1,
                lastMentioned: new Date(),
                context: [...intel.context, scenario.context],
                sentiment: scenario.sentiment
              }
            : intel
        );
      } else {
        return [...prev, {
          competitor: scenario.competitor,
          mentionCount: 1,
          lastMentioned: new Date(),
          context: [scenario.context],
          sentiment: scenario.sentiment
        }];
      }
    });
  };

  // Get selected battle card
  const selectedBattleCard = battleCards.find(bc => bc.competitor === selectedCompetitor);

  // Get competitive intel for selected competitor
  const selectedIntel = competitiveIntel.find(intel => intel.competitor === selectedCompetitor);

  // Get sentiment color
  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return 'text-green-600 bg-green-100';
      case 'negative': return 'text-red-600 bg-red-100';
      case 'neutral': return 'text-gray-600 bg-gray-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Shield className="h-8 w-8 text-blue-600" />
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Dynamic Battle Cards</h1>
            <p className="text-gray-600">Real-time competitive intelligence and positioning</p>
          </div>
        </div>
      </div>

      {/* Simulation Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Target className="h-5 w-5" />
            <span>Simulate Competitive Scenarios</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {competitiveScenarios.map((scenario) => (
              <Button
                key={scenario.id}
                onClick={() => simulateCompetitiveMention(scenario.id)}
                variant="outline"
                className="h-auto p-4 text-left"
              >
                <div>
                  <div className="font-medium">{scenario.competitor} Mention</div>
                  <div className="text-sm text-gray-600 mt-1">{scenario.context}</div>
                  <Badge className={`mt-2 ${getSentimentColor(scenario.sentiment)}`}>
                    {scenario.sentiment}
                  </Badge>
                </div>
              </Button>
            ))}
          </div>
          
          {activeScenario && (
            <div className="mt-4 p-4 bg-blue-50 rounded-lg">
              <h4 className="font-medium text-blue-900 mb-2">Active Scenario:</h4>
              <p className="text-blue-800">"{activeScenario}"</p>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Competitive Intelligence */}
        <div className="space-y-6">
          {/* Competitive Mentions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <AlertTriangle className="h-5 w-5" />
                <span>Competitive Mentions</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {competitiveIntel.length > 0 ? (
                <div className="space-y-3">
                  {competitiveIntel.map((intel, index) => (
                    <div 
                      key={index}
                      className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                        selectedCompetitor === intel.competitor 
                          ? 'border-blue-500 bg-blue-50' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => setSelectedCompetitor(intel.competitor)}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">{intel.competitor}</span>
                        <Badge className={getSentimentColor(intel.sentiment)}>
                          {intel.sentiment}
                        </Badge>
                      </div>
                      <div className="text-sm text-gray-600">
                        <div>Mentions: {intel.mentionCount}</div>
                        <div>Last: {intel.lastMentioned.toLocaleTimeString()}</div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 italic">No competitive mentions detected yet. Try simulating a scenario above.</p>
              )}
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Lightbulb className="h-5 w-5" />
                <span>Quick Actions</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Share Differentiator
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Award className="h-4 w-4 mr-2" />
                  Reference Win Story
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Users className="h-4 w-4 mr-2" />
                  Schedule Demo
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <DollarSign className="h-4 w-4 mr-2" />
                  Present ROI Comparison
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Battle Card Details */}
        <div className="lg:col-span-2">
          {selectedBattleCard ? (
            <div className="space-y-6">
              {/* Battle Card Header */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Shield className="h-6 w-6 text-blue-600" />
                      <span>{selectedBattleCard.competitor} Battle Card</span>
                    </div>
                    {selectedIntel && (
                      <Badge className={getSentimentColor(selectedIntel.sentiment)}>
                        {selectedIntel.sentiment} sentiment
                      </Badge>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {selectedIntel && (
                    <div className="bg-gray-50 p-4 rounded-lg mb-4">
                      <h4 className="font-medium mb-2">Current Context:</h4>
                      <div className="space-y-1">
                        {selectedIntel.context.map((ctx, index) => (
                          <p key={index} className="text-sm text-gray-700">• {ctx}</p>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Battle Card Content */}
              <Tabs defaultValue="differentiators" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="differentiators">Differentiators</TabsTrigger>
                  <TabsTrigger value="objections">Objections</TabsTrigger>
                  <TabsTrigger value="strengths">Strengths/Weaknesses</TabsTrigger>
                  <TabsTrigger value="wins">Recent Wins</TabsTrigger>
                </TabsList>

                <TabsContent value="differentiators" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <TrendingUp className="h-5 w-5" />
                        <span>Key Differentiators</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {selectedBattleCard.differentiators.map((diff, index) => (
                          <div key={index} className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg">
                            <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                            <div>
                              <p className="text-green-800 font-medium">{diff}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <MessageSquare className="h-5 w-5" />
                        <span>Winning Messages</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {selectedBattleCard.winningMessages.map((message, index) => (
                          <div key={index} className="p-3 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                            <p className="text-blue-800">"{message}"</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="objections" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <AlertTriangle className="h-5 w-5" />
                        <span>Common Objections & Responses</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {selectedBattleCard.commonObjections.map((obj, index) => (
                          <div key={index} className="border rounded-lg p-4">
                            <div className="mb-3">
                              <h4 className="font-medium text-red-700 flex items-center">
                                <XCircle className="h-4 w-4 mr-2" />
                                Objection:
                              </h4>
                              <p className="text-red-600 ml-6">"{obj.objection}"</p>
                            </div>
                            <div>
                              <h4 className="font-medium text-green-700 flex items-center">
                                <CheckCircle className="h-4 w-4 mr-2" />
                                Response:
                              </h4>
                              <p className="text-green-600 ml-6">"{obj.response}"</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="strengths" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center space-x-2 text-green-700">
                          <CheckCircle className="h-5 w-5" />
                          <span>Their Strengths</span>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          {selectedBattleCard.strengths.map((strength, index) => (
                            <div key={index} className="flex items-center space-x-2">
                              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                              <span className="text-sm">{strength}</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center space-x-2 text-red-700">
                          <XCircle className="h-5 w-5" />
                          <span>Their Weaknesses</span>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          {selectedBattleCard.weaknesses.map((weakness, index) => (
                            <div key={index} className="flex items-center space-x-2">
                              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                              <span className="text-sm">{weakness}</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="wins" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Award className="h-5 w-5" />
                        <span>Recent Competitive Wins</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {selectedBattleCard.recentWins.map((win, index) => (
                          <div key={index} className="p-3 bg-green-50 rounded-lg border-l-4 border-green-500">
                            <p className="text-green-800">{win}</p>
                          </div>
                        ))}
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
                  <Shield className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No Competitor Selected</h3>
                  <p className="text-gray-600">
                    Simulate a competitive scenario or select a competitor from the mentions to view battle card details.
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