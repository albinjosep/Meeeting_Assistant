'use client'

import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ScrollArea } from '@/components/ui/scroll-area'
import { 
  Brain, 
  Target, 
  Shield, 
  Users, 
  Lightbulb, 
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  Mic,
  MicOff,
  Play,
  Pause,
  RotateCcw
} from 'lucide-react'

// Import our intelligence services
import { ConversationIntelligenceService } from '@/lib/conversation-intelligence'
import { ContextualGuidanceService } from '@/lib/contextual-guidance'

interface LiveTranscript {
  id: string
  speaker: string
  text: string
  timestamp: Date
  confidence: number
}

interface ActiveGuidance {
  type: 'prompt' | 'objection' | 'case_study' | 'battle_card' | 'stakeholder'
  title: string
  content: string
  priority: 'high' | 'medium' | 'low'
  action?: string
}

interface MeetingMetrics {
  talkTime: { you: number; prospect: number }
  sentiment: 'positive' | 'neutral' | 'negative'
  buyingSignals: number
  objections: number
  engagementScore: number
}

export default function UnifiedMeetingIntelligence() {
  const [isRecording, setIsRecording] = useState(false)
  const [transcript, setTranscript] = useState<LiveTranscript[]>([])
  const [activeGuidance, setActiveGuidance] = useState<ActiveGuidance[]>([])
  const [meetingMetrics, setMeetingMetrics] = useState<MeetingMetrics>({
    talkTime: { you: 45, prospect: 55 },
    sentiment: 'positive',
    buyingSignals: 3,
    objections: 1,
    engagementScore: 78
  })
  const [currentScenario, setCurrentScenario] = useState(0)

  const conversationService = new ConversationIntelligenceService()
  const guidanceService = new ContextualGuidanceService()

  // Simulated conversation scenarios
  const scenarios = [
    {
      name: "Budget Discussion",
      transcript: [
        { speaker: "Prospect", text: "We're really interested, but budget is tight this quarter. What are our options?" },
        { speaker: "You", text: "I understand budget constraints are real. Let me show you some flexible options..." }
      ],
      guidance: [
        {
          type: 'prompt' as const,
          title: 'Budget Flexibility Response',
          content: 'Reference the TechCorp case study - they started with a pilot program and saw 40% cost savings in Q1, which funded the full rollout.',
          priority: 'high' as const,
          action: 'Share TechCorp ROI story'
        },
        {
          type: 'case_study' as const,
          title: 'Similar Budget Success',
          content: 'ManufacturingPlus had similar constraints and achieved 3x ROI within 6 months through phased implementation.',
          priority: 'medium' as const
        }
      ]
    },
    {
      name: "Competitive Mention",
      transcript: [
        { speaker: "Prospect", text: "We've been looking at Salesforce and HubSpot. How do you compare?" },
        { speaker: "You", text: "Great question. Let me walk you through the key differentiators..." }
      ],
      guidance: [
        {
          type: 'battle_card' as const,
          title: 'vs. Salesforce & HubSpot',
          content: 'Key advantages: 50% faster implementation, native AI features, and 30% lower TCO. Recent win: GlobalTech chose us over Salesforce for these exact reasons.',
          priority: 'high' as const,
          action: 'Show competitive comparison'
        },
        {
          type: 'objection' as const,
          title: 'Address Integration Concerns',
          content: 'Proactively mention our 200+ pre-built integrations vs. their custom development requirements.',
          priority: 'medium' as const
        }
      ]
    },
    {
      name: "Technical Deep Dive",
      transcript: [
        { speaker: "Prospect", text: "Our CTO is concerned about security and compliance. Can you address that?" },
        { speaker: "You", text: "Absolutely. Security is foundational to everything we do..." }
      ],
      guidance: [
        {
          type: 'stakeholder' as const,
          title: 'Technical Buyer Messaging',
          content: 'Focus on SOC2 Type II, GDPR compliance, and enterprise-grade security. Mention the FinanceFirst implementation with zero security incidents.',
          priority: 'high' as const,
          action: 'Share security documentation'
        },
        {
          type: 'case_study' as const,
          title: 'Security Success Story',
          content: 'FinanceFirst (similar industry) achieved compliance certification 60% faster with our platform.',
          priority: 'high' as const
        }
      ]
    }
  ]

  const simulateScenario = (scenarioIndex: number) => {
    const scenario = scenarios[scenarioIndex]
    setCurrentScenario(scenarioIndex)
    
    // Clear previous state
    setTranscript([])
    setActiveGuidance([])
    
    // Simulate transcript appearing
    scenario.transcript.forEach((item, index) => {
      setTimeout(() => {
        setTranscript(prev => [...prev, {
          id: `${scenarioIndex}-${index}`,
          speaker: item.speaker,
          text: item.text,
          timestamp: new Date(),
          confidence: 0.95
        }])
        
        // Trigger guidance after prospect speaks
        if (item.speaker === 'Prospect' && index === 0) {
          setTimeout(() => {
            setActiveGuidance(scenario.guidance)
          }, 1000)
        }
      }, index * 2000)
    })
    
    // Update metrics based on scenario
    setTimeout(() => {
      setMeetingMetrics(prev => ({
        ...prev,
        buyingSignals: scenarioIndex === 0 ? 2 : scenarioIndex === 1 ? 1 : 4,
        objections: scenarioIndex === 1 ? 2 : 1,
        sentiment: scenarioIndex === 2 ? 'positive' : 'neutral',
        engagementScore: 70 + scenarioIndex * 10
      }))
    }, 3000)
  }

  const resetDemo = () => {
    setTranscript([])
    setActiveGuidance([])
    setMeetingMetrics({
      talkTime: { you: 45, prospect: 55 },
      sentiment: 'positive',
      buyingSignals: 3,
      objections: 1,
      engagementScore: 78
    })
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200'
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'low': return 'bg-green-100 text-green-800 border-green-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getGuidanceIcon = (type: string) => {
    switch (type) {
      case 'prompt': return <Lightbulb className="h-4 w-4" />
      case 'objection': return <Shield className="h-4 w-4" />
      case 'case_study': return <Target className="h-4 w-4" />
      case 'battle_card': return <TrendingUp className="h-4 w-4" />
      case 'stakeholder': return <Users className="h-4 w-4" />
      default: return <Brain className="h-4 w-4" />
    }
  }

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Live Meeting Intelligence</h1>
          <p className="text-gray-600 mt-1">AI-powered sales guidance that makes you better at selling</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button
            variant={isRecording ? "destructive" : "default"}
            onClick={() => setIsRecording(!isRecording)}
            className="flex items-center space-x-2"
          >
            {isRecording ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
            <span>{isRecording ? 'Stop Recording' : 'Start Recording'}</span>
          </Button>
          <Button variant="outline" onClick={resetDemo}>
            <RotateCcw className="h-4 w-4 mr-2" />
            Reset Demo
          </Button>
        </div>
      </div>

      {/* Demo Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Play className="h-5 w-5" />
            <span>Demo Scenarios</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex space-x-3">
            {scenarios.map((scenario, index) => (
              <Button
                key={index}
                variant={currentScenario === index ? "default" : "outline"}
                onClick={() => simulateScenario(index)}
                className="flex-1"
              >
                {scenario.name}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Main Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column - Live Transcript & Metrics */}
        <div className="lg:col-span-1 space-y-6">
          
          {/* Meeting Metrics */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="h-5 w-5" />
                <span>Live Metrics</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{meetingMetrics.buyingSignals}</div>
                  <div className="text-sm text-gray-600">Buying Signals</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">{meetingMetrics.objections}</div>
                  <div className="text-sm text-gray-600">Objections</div>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Engagement Score</span>
                  <span className="font-medium">{meetingMetrics.engagementScore}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-green-600 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${meetingMetrics.engagementScore}%` }}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-sm font-medium">Talk Time</div>
                <div className="flex space-x-2">
                  <div className="flex-1">
                    <div className="text-xs text-gray-600">You: {meetingMetrics.talkTime.you}%</div>
                    <div className="w-full bg-gray-200 rounded-full h-1">
                      <div 
                        className="bg-blue-600 h-1 rounded-full"
                        style={{ width: `${meetingMetrics.talkTime.you}%` }}
                      />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="text-xs text-gray-600">Prospect: {meetingMetrics.talkTime.prospect}%</div>
                    <div className="w-full bg-gray-200 rounded-full h-1">
                      <div 
                        className="bg-green-600 h-1 rounded-full"
                        style={{ width: `${meetingMetrics.talkTime.prospect}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm">Sentiment</span>
                <Badge variant={meetingMetrics.sentiment === 'positive' ? 'default' : 'secondary'}>
                  {meetingMetrics.sentiment}
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Live Transcript */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Mic className="h-5 w-5" />
                <span>Live Transcript</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-64">
                <div className="space-y-3">
                  {transcript.map((item) => (
                    <div key={item.id} className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <Badge variant={item.speaker === 'You' ? 'default' : 'secondary'}>
                          {item.speaker}
                        </Badge>
                        <span className="text-xs text-gray-500">
                          {item.timestamp.toLocaleTimeString()}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700 pl-2 border-l-2 border-gray-200">
                        {item.text}
                      </p>
                    </div>
                  ))}
                  {transcript.length === 0 && (
                    <div className="text-center text-gray-500 py-8">
                      <Mic className="h-8 w-8 mx-auto mb-2 opacity-50" />
                      <p>Start a demo scenario to see live transcript</p>
                    </div>
                  )}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - AI Guidance */}
        <div className="lg:col-span-2">
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Brain className="h-5 w-5" />
                <span>AI Sales Guidance</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {activeGuidance.length > 0 ? (
                <div className="space-y-4">
                  {activeGuidance.map((guidance, index) => (
                    <Card key={index} className={`border-l-4 ${
                      guidance.priority === 'high' ? 'border-l-red-500' :
                      guidance.priority === 'medium' ? 'border-l-yellow-500' :
                      'border-l-green-500'
                    }`}>
                      <CardContent className="pt-4">
                        <div className="flex items-start justify-between">
                          <div className="flex items-center space-x-2 mb-2">
                            {getGuidanceIcon(guidance.type)}
                            <h3 className="font-semibold text-gray-900">{guidance.title}</h3>
                            <Badge className={getPriorityColor(guidance.priority)}>
                              {guidance.priority}
                            </Badge>
                          </div>
                          {guidance.action && (
                            <Button size="sm" variant="outline">
                              {guidance.action}
                            </Button>
                          )}
                        </div>
                        <p className="text-gray-700 text-sm leading-relaxed">
                          {guidance.content}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center text-gray-500 py-16">
                  <Brain className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <h3 className="text-lg font-medium mb-2">AI Guidance Ready</h3>
                  <p className="text-sm">
                    Start a demo scenario to see contextual sales guidance in action
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Bottom Section - Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <CheckCircle className="h-5 w-5" />
            <span>Quick Actions</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button variant="outline" className="flex items-center space-x-2">
              <Target className="h-4 w-4" />
              <span>Share Case Study</span>
            </Button>
            <Button variant="outline" className="flex items-center space-x-2">
              <Shield className="h-4 w-4" />
              <span>Battle Card</span>
            </Button>
            <Button variant="outline" className="flex items-center space-x-2">
              <Users className="h-4 w-4" />
              <span>Stakeholder Info</span>
            </Button>
            <Button variant="outline" className="flex items-center space-x-2">
              <Clock className="h-4 w-4" />
              <span>Schedule Follow-up</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}