'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Brain, 
  TrendingUp, 
  AlertTriangle, 
  Target, 
  Users, 
  MessageSquare,
  Lightbulb,
  Shield,
  Award,
  Clock,
  DollarSign,
  Zap
} from 'lucide-react';
import { conversationIntelligence, type ConversationSegment, type BuyingSignal, type ContextualGuidance } from '@/lib/conversation-intelligence';
import { contextualGuidance, type CaseStudy, type BattleCard } from '@/lib/contextual-guidance';

interface ConversationInsights {
  context: any;
  recentSignals: BuyingSignal[];
  sentimentTrend: 'improving' | 'declining' | 'stable';
  keyTopics: string[];
  guidance: ContextualGuidance[];
}

export default function EnhancedConversationIntelligence() {
  const [isListening, setIsListening] = useState(false);
  const [currentTranscript, setCurrentTranscript] = useState('');
  const [conversationSegments, setConversationSegments] = useState<ConversationSegment[]>([]);
  const [insights, setInsights] = useState<ConversationInsights | null>(null);
  const [activeGuidance, setActiveGuidance] = useState<ContextualGuidance[]>([]);
  const [simulatedSpeaker, setSimulatedSpeaker] = useState<'prospect' | 'rep'>('prospect');
  
  // Simulated conversation scenarios
  const simulatedConversations = [
    {
      speaker: 'prospect',
      text: "We're currently using Salesforce, but we're not happy with the complexity and cost. Our sales team is struggling with adoption."
    },
    {
      speaker: 'prospect', 
      text: "Budget is definitely a concern. We allocated $200K for sales tools this year, but we need to see clear ROI within 6 months."
    },
    {
      speaker: 'prospect',
      text: "The implementation timeline is critical. We need to be up and running by Q1 next year for our product launch."
    },
    {
      speaker: 'prospect',
      text: "I'm the VP of Sales, but I'll need buy-in from our CFO and CTO before we can move forward with any decision."
    },
    {
      speaker: 'prospect',
      text: "We've been burned by complex implementations before. How do we know this won't be another 6-month project that goes over budget?"
    },
    {
      speaker: 'prospect',
      text: "This looks interesting, but I need to understand how it compares to HubSpot. They're also in our evaluation."
    }
  ];

  const [currentScenarioIndex, setCurrentScenarioIndex] = useState(0);

  // Simulate conversation input
  const simulateConversation = () => {
    if (currentScenarioIndex < simulatedConversations.length) {
      const scenario = simulatedConversations[currentScenarioIndex];
      setCurrentTranscript(scenario.text);
      
      // Analyze the segment
      const segment = conversationIntelligence.analyzeSegment(scenario.text, scenario.speaker);
      setConversationSegments(prev => [...prev, segment]);
      
      // Get updated insights
      const newInsights = conversationIntelligence.getConversationInsights();
      setInsights(newInsights);
      
      // Get contextual guidance
      const guidance = contextualGuidance.getContextualGuidance(newInsights.context, scenario.text);
      setActiveGuidance(guidance);
      
      setCurrentScenarioIndex(prev => prev + 1);
    }
  };

  // Reset conversation
  const resetConversation = () => {
    conversationIntelligence.reset();
    setConversationSegments([]);
    setInsights(null);
    setActiveGuidance([]);
    setCurrentTranscript('');
    setCurrentScenarioIndex(0);
  };

  // Get priority color for guidance
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-red-100 text-red-800 border-red-200';
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'medium': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'low': return 'bg-gray-100 text-gray-800 border-gray-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  // Get signal strength color
  const getSignalColor = (strength: string) => {
    switch (strength) {
      case 'strong': return 'bg-green-100 text-green-800';
      case 'moderate': return 'bg-yellow-100 text-yellow-800';
      case 'weak': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  // Get sentiment color
  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return 'text-green-600';
      case 'negative': return 'text-red-600';
      case 'neutral': return 'text-gray-600';
      default: return 'text-gray-600';
    }
  };

  // Get guidance icon
  const getGuidanceIcon = (type: string) => {
    switch (type) {
      case 'conversation_prompt': return <MessageSquare className="h-4 w-4" />;
      case 'objection_handler': return <Shield className="h-4 w-4" />;
      case 'case_study': return <Award className="h-4 w-4" />;
      case 'battle_card': return <Target className="h-4 w-4" />;
      case 'next_action': return <Zap className="h-4 w-4" />;
      default: return <Lightbulb className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Brain className="h-8 w-8 text-blue-600" />
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Live Conversation Intelligence</h1>
            <p className="text-gray-600">Real-time analysis and contextual guidance</p>
          </div>
        </div>
        <div className="flex space-x-2">
          <Button 
            onClick={simulateConversation}
            disabled={currentScenarioIndex >= simulatedConversations.length}
            className="bg-blue-600 hover:bg-blue-700"
          >
            Simulate Conversation
          </Button>
          <Button onClick={resetConversation} variant="outline">
            Reset
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Conversation Analysis */}
        <div className="lg:col-span-2 space-y-6">
          {/* Current Transcript */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MessageSquare className="h-5 w-5" />
                <span>Live Transcript</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-gray-50 p-4 rounded-lg min-h-[100px]">
                {currentTranscript ? (
                  <p className="text-gray-800">{currentTranscript}</p>
                ) : (
                  <p className="text-gray-500 italic">Click "Simulate Conversation" to start analyzing...</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Conversation Insights */}
          {insights && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="h-5 w-5" />
                  <span>Conversation Insights</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">
                      {insights.context.buyerRole.replace('_', ' ').toUpperCase()}
                    </div>
                    <div className="text-sm text-gray-600">Buyer Role</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">
                      {insights.context.dealStage.toUpperCase()}
                    </div>
                    <div className="text-sm text-gray-600">Deal Stage</div>
                  </div>
                  <div className="text-center">
                    <div className={`text-2xl font-bold ${getSentimentColor(insights.sentimentTrend)}`}>
                      {insights.sentimentTrend.toUpperCase()}
                    </div>
                    <div className="text-sm text-gray-600">Sentiment</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">
                      {insights.recentSignals.length}
                    </div>
                    <div className="text-sm text-gray-600">Buying Signals</div>
                  </div>
                </div>

                {/* Key Topics */}
                {insights.keyTopics.length > 0 && (
                  <div className="mt-4">
                    <h4 className="font-medium text-gray-900 mb-2">Key Topics</h4>
                    <div className="flex flex-wrap gap-2">
                      {insights.keyTopics.map((topic, index) => (
                        <Badge key={index} variant="secondary">
                          {topic}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {/* Objections & Interests */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  {insights.context.objections_raised.length > 0 && (
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2 flex items-center">
                        <AlertTriangle className="h-4 w-4 mr-1 text-red-500" />
                        Objections Raised
                      </h4>
                      <div className="space-y-1">
                        {insights.context.objections_raised.map((objection, index) => (
                          <Badge key={index} className="bg-red-100 text-red-800">
                            {objection}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {insights.context.interests_expressed.length > 0 && (
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2 flex items-center">
                        <Target className="h-4 w-4 mr-1 text-green-500" />
                        Interests Expressed
                      </h4>
                      <div className="space-y-1">
                        {insights.context.interests_expressed.map((interest, index) => (
                          <Badge key={index} className="bg-green-100 text-green-800">
                            {interest}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Buying Signals */}
          {insights && insights.recentSignals.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <DollarSign className="h-5 w-5" />
                  <span>Buying Signals Detected</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {insights.recentSignals.map((signal, index) => (
                    <div key={index} className="border rounded-lg p-3">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <Badge className={getSignalColor(signal.strength)}>
                            {signal.strength.toUpperCase()}
                          </Badge>
                          <span className="font-medium">
                            {signal.type.replace('_', ' ').toUpperCase()}
                          </span>
                        </div>
                        <span className="text-sm text-gray-500">
                          {signal.timestamp.toLocaleTimeString()}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700 mb-2">"{signal.text}"</p>
                      {signal.suggestedResponse && (
                        <div className="bg-blue-50 p-2 rounded text-sm">
                          <strong>Suggested Response:</strong> {signal.suggestedResponse}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Right Column - Contextual Guidance */}
        <div className="space-y-6">
          {/* Active Guidance */}
          {activeGuidance.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Lightbulb className="h-5 w-5" />
                  <span>Contextual Guidance</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[400px]">
                  <div className="space-y-3">
                    {activeGuidance.map((guidance, index) => (
                      <div 
                        key={guidance.id} 
                        className={`border rounded-lg p-3 ${getPriorityColor(guidance.priority)}`}
                      >
                        <div className="flex items-center space-x-2 mb-2">
                          {getGuidanceIcon(guidance.type)}
                          <span className="font-medium text-sm">
                            {guidance.title}
                          </span>
                          <Badge variant="outline" className="text-xs">
                            {guidance.priority}
                          </Badge>
                        </div>
                        <p className="text-sm">{guidance.content}</p>
                        <div className="flex items-center justify-between mt-2 text-xs text-gray-600">
                          <span>Trigger: {guidance.trigger}</span>
                          <span>{guidance.source}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          )}

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Zap className="h-5 w-5" />
                <span>Quick Actions</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <Award className="h-4 w-4 mr-2" />
                  Share Case Study
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Target className="h-4 w-4 mr-2" />
                  View Battle Card
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Users className="h-4 w-4 mr-2" />
                  Add Stakeholder
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Clock className="h-4 w-4 mr-2" />
                  Schedule Follow-up
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Conversation History */}
          {conversationSegments.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MessageSquare className="h-5 w-5" />
                  <span>Conversation History</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[300px]">
                  <div className="space-y-2">
                    {conversationSegments.map((segment, index) => (
                      <div key={segment.id} className="border-l-2 border-gray-200 pl-3 py-2">
                        <div className="flex items-center justify-between mb-1">
                          <Badge variant={segment.speaker === 'prospect' ? 'default' : 'secondary'}>
                            {segment.speaker}
                          </Badge>
                          <div className="flex items-center space-x-2">
                            <Badge className={getSentimentColor(segment.sentiment).replace('text-', 'bg-').replace('-600', '-100')}>
                              {segment.sentiment}
                            </Badge>
                            <span className="text-xs text-gray-500">
                              {segment.timestamp.toLocaleTimeString()}
                            </span>
                          </div>
                        </div>
                        <p className="text-sm text-gray-700">{segment.text}</p>
                        {segment.keywords.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-1">
                            {segment.keywords.slice(0, 3).map((keyword, i) => (
                              <Badge key={i} variant="outline" className="text-xs">
                                {keyword}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}