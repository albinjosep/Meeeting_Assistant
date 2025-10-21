'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import { 
  Mic, 
  MicOff, 
  Lightbulb, 
  Search, 
  Clock, 
  Users,
  Loader,
  AlertCircle,
  CheckCircle,
  TrendingUp,
  MessageSquare,
  Database,
  Zap,
  FileText
} from 'lucide-react';
import { provideLiveMeetingCueCards } from '@/ai/flows/provide-live-meeting-cue-cards';
import { meetingPlatformsService } from '@/lib/integrations/meeting-platforms';
import { crmService } from '@/lib/integrations/crm';

interface CueCard {
  id: string;
  type: 'suggestion' | 'context' | 'warning' | 'opportunity';
  title: string;
  content: string;
  priority: 'high' | 'medium' | 'low';
  timestamp: Date;
  source: 'transcript' | 'crm' | 'email' | 'calendar';
}

interface TranscriptSegment {
  speaker: string;
  text: string;
  timestamp: Date;
  sentiment?: 'positive' | 'neutral' | 'negative';
}

interface ContextualInsight {
  type: 'pricing' | 'feature' | 'timeline' | 'decision' | 'risk';
  content: string;
  relevance: number;
  source: string;
}

export default function EnhancedLiveMeetingGuidance() {
  const [isRecording, setIsRecording] = useState(false);
  const [currentSession, setCurrentSession] = useState<any>(null);
  const [platformConnected, setPlatformConnected] = useState(false);
  const [crmConnected, setCrmConnected] = useState(false);
  const [transcript, setTranscript] = useState<TranscriptSegment[]>([]);
  const [cueCards, setCueCards] = useState<CueCard[]>([]);
  const [contextualInsights, setContextualInsights] = useState<ContextualInsight[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<string[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [meetingDuration, setMeetingDuration] = useState(0);
  const [participantCount, setParticipantCount] = useState(3);
  
  const transcriptEndRef = useRef<HTMLDivElement>(null);
  const meetingStartTime = useRef<Date>(new Date());

  // Check integration status and set up real-time listeners
  useEffect(() => {
    // Check integration status
    setPlatformConnected(
      meetingPlatformsService.isConnected('zoom') || 
      meetingPlatformsService.isConnected('google-meet') || 
      meetingPlatformsService.isConnected('teams')
    );
    setCrmConnected(crmService.isConnected('hubspot') || crmService.isConnected('salesforce'));
    
    // Set up real-time transcript listener
    if (platformConnected) {
      meetingPlatformsService.addEventListener('transcript_segment', handleTranscriptUpdate);
    }

    return () => {
      if (platformConnected) {
        meetingPlatformsService.removeEventListener('transcript_segment');
      }
    };
  }, [platformConnected, crmConnected]);

  // Simulate real-time transcript updates (fallback when no platform connected)
  useEffect(() => {
    if (!isRecording || platformConnected) return;

    const mockTranscriptSegments = [
      { speaker: "Sarah", text: "Let's discuss the pricing structure for the enterprise plan.", sentiment: "neutral" as const },
      { speaker: "Mike", text: "I'm concerned about the implementation timeline.", sentiment: "negative" as const },
      { speaker: "Lisa", text: "The AI features look really promising for our use case.", sentiment: "positive" as const },
      { speaker: "Sarah", text: "What's the total cost of ownership over three years?", sentiment: "neutral" as const },
      { speaker: "Mike", text: "Can we get a demo of the integration capabilities?", sentiment: "positive" as const },
    ];

    let segmentIndex = 0;
    const interval = setInterval(() => {
      if (segmentIndex < mockTranscriptSegments.length) {
        const newSegment: TranscriptSegment = {
          ...mockTranscriptSegments[segmentIndex],
          timestamp: new Date(),
        };
        setTranscript(prev => [...prev, newSegment]);
        segmentIndex++;
        
        // Generate cue cards based on new transcript
        generateContextualCueCards(newSegment);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [isRecording, platformConnected]);

  const handleTranscriptUpdate = (event: any) => {
    const segment = event.data;
    const newSegment: TranscriptSegment = {
      speaker: segment.speaker,
      text: segment.text,
      timestamp: new Date(segment.timestamp),
      sentiment: segment.sentiment
    };
    setTranscript(prev => [...prev, newSegment]);
    
    // Generate cue cards based on new transcript
    generateContextualCueCards(newSegment);
  };

  const startMeetingSession = async () => {
    try {
      setIsRecording(true);
      if (platformConnected) {
        const session = await meetingPlatformsService.startTranscription('zoom', 'meeting-123');
        setCurrentSession(session);
      }
    } catch (error) {
      console.error('Failed to start meeting session:', error);
      setIsRecording(false);
    }
  };

  const stopMeetingSession = async () => {
    if (currentSession) {
      await meetingPlatformsService.stopTranscription(currentSession.id);
      setCurrentSession(null);
    }
    setIsRecording(false);
  };

  // Auto-scroll transcript
  useEffect(() => {
    transcriptEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [transcript]);

  // Meeting duration timer
  useEffect(() => {
    if (!isRecording) return;

    const interval = setInterval(() => {
      setMeetingDuration(Math.floor((Date.now() - meetingStartTime.current.getTime()) / 1000));
    }, 1000);

    return () => clearInterval(interval);
  }, [isRecording]);

  const generateContextualCueCards = async (segment: TranscriptSegment) => {
    // Generate cue cards based on transcript content
    const newCueCards: CueCard[] = [];

    if (segment.text.toLowerCase().includes('pricing')) {
      newCueCards.push({
        id: `cue-${Date.now()}-1`,
        type: 'suggestion',
        title: 'Mention Pricing Tiers',
        content: 'Reference the three-tier pricing structure: Starter ($99), Professional ($299), Enterprise (custom)',
        priority: 'high',
        timestamp: new Date(),
        source: 'crm'
      });
    }

    if (segment.text.toLowerCase().includes('timeline') || segment.text.toLowerCase().includes('implementation')) {
      newCueCards.push({
        id: `cue-${Date.now()}-2`,
        type: 'context',
        title: 'Implementation Timeline',
        content: 'Standard implementation: 4-6 weeks. Enterprise setup: 8-12 weeks with dedicated support.',
        priority: 'high',
        timestamp: new Date(),
        source: 'crm'
      });
    }

    if (segment.text.toLowerCase().includes('demo')) {
      newCueCards.push({
        id: `cue-${Date.now()}-3`,
        type: 'opportunity',
        title: 'Demo Opportunity',
        content: 'Schedule technical demo for next week. Highlight integration capabilities and ROI calculator.',
        priority: 'medium',
        timestamp: new Date(),
        source: 'calendar'
      });
    }

    if (segment.sentiment === 'negative') {
      newCueCards.push({
        id: `cue-${Date.now()}-4`,
        type: 'warning',
        title: 'Address Concerns',
        content: 'Participant expressed concerns. Acknowledge and provide specific solutions or case studies.',
        priority: 'high',
        timestamp: new Date(),
        source: 'transcript'
      });
    }

    setCueCards(prev => [...newCueCards, ...prev].slice(0, 10)); // Keep only latest 10 cue cards
  };

  const handleInstantSearch = async (query: string) => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    setIsSearching(true);
    
    // Simulate CRM and email search
    setTimeout(() => {
      const mockResults = [
        `CRM: Previous discussion about ${query} in Q3 meeting notes`,
        `Email: Thread about ${query} from last month with decision makers`,
        `CRM: Competitor comparison mentioning ${query} advantages`,
        `Email: Customer feedback on ${query} from similar client`,
        `CRM: Pricing discussion for ${query} in deal notes`
      ];
      
      setSearchResults(mockResults.slice(0, 3));
      setIsSearching(false);
    }, 800);
  };

  const toggleRecording = () => {
    if (!isRecording) {
      meetingStartTime.current = new Date();
      setMeetingDuration(0);
      setTranscript([]);
      setCueCards([]);
      startMeetingSession();
    } else {
      stopMeetingSession();
    }
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getCueCardIcon = (type: CueCard['type']) => {
    switch (type) {
      case 'suggestion': return <Lightbulb className="h-4 w-4" />;
      case 'context': return <Database className="h-4 w-4" />;
      case 'warning': return <AlertCircle className="h-4 w-4" />;
      case 'opportunity': return <TrendingUp className="h-4 w-4" />;
      default: return <MessageSquare className="h-4 w-4" />;
    }
  };

  const getCueCardColor = (type: CueCard['type']) => {
    switch (type) {
      case 'suggestion': return 'border-blue-200 bg-blue-50';
      case 'context': return 'border-purple-200 bg-purple-50';
      case 'warning': return 'border-red-200 bg-red-50';
      case 'opportunity': return 'border-green-200 bg-green-50';
      default: return 'border-gray-200 bg-gray-50';
    }
  };

  const getPriorityBadgeColor = (priority: CueCard['priority']) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Live Meeting Controls & Status */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Zap className="h-5 w-5 text-orange-600" />
              <CardTitle className="font-headline">Live Meeting Guidance</CardTitle>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span>{formatDuration(meetingDuration)}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Users className="h-4 w-4" />
                <span>{participantCount}</span>
              </div>
            </div>
          </div>
          <CardDescription>
            Real-time cue cards and context from Zoom, Google Meet, or Teams
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-4">
          {/* Recording Controls */}
          <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
            <div className="flex items-center space-x-3">
              <Button
                onClick={toggleRecording}
                variant={isRecording ? "destructive" : "default"}
                size="sm"
              >
                {isRecording ? (
                  <>
                    <MicOff className="h-4 w-4 mr-2" />
                    Stop Recording
                  </>
                ) : (
                  <>
                    <Mic className="h-4 w-4 mr-2" />
                    Start Recording
                  </>
                )}
              </Button>
              {isRecording && (
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                  <span className="text-sm text-muted-foreground">Live</span>
                </div>
              )}
            </div>
          </div>

          {/* Instant CRM/Email Search */}
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Search className="h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search CRM and email threads instantly..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  handleInstantSearch(e.target.value);
                }}
                className="flex-1"
              />
              {isSearching && <Loader className="h-4 w-4 animate-spin" />}
            </div>
            
            {searchResults.length > 0 && (
              <div className="space-y-1">
                {searchResults.map((result, index) => (
                  <div key={index} className="text-xs p-2 bg-muted/30 rounded text-muted-foreground">
                    {result}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Live Transcript */}
          <div>
            <h3 className="font-semibold mb-2 flex items-center">
              <MessageSquare className="h-4 w-4 mr-2" />
              Live Transcript
            </h3>
            <ScrollArea className="h-48 p-3 border rounded-lg bg-muted/20">
              {transcript.length === 0 && !isRecording && (
                <p className="text-sm text-muted-foreground text-center py-8">
                  Start recording to see live transcript
                </p>
              )}
              {transcript.map((segment, index) => (
                <div key={index} className="mb-2 last:mb-0">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-medium text-sm">{segment.speaker}:</span>
                    <span className="text-xs text-muted-foreground">
                      {segment.timestamp.toLocaleTimeString()}
                    </span>
                    {segment.sentiment && (
                      <Badge 
                        variant="outline" 
                        className={`text-xs ${
                          segment.sentiment === 'positive' ? 'border-green-200 text-green-700' :
                          segment.sentiment === 'negative' ? 'border-red-200 text-red-700' :
                          'border-gray-200 text-gray-700'
                        }`}
                      >
                        {segment.sentiment}
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground ml-2">{segment.text}</p>
                </div>
              ))}
              <div ref={transcriptEndRef} />
            </ScrollArea>
          </div>
        </CardContent>
      </Card>

      {/* Real-time Cue Cards */}
      <Card>
        <CardHeader>
          <CardTitle className="font-headline flex items-center">
            <Lightbulb className="h-5 w-5 mr-2 text-yellow-600" />
            Real-time Cue Cards
          </CardTitle>
          <CardDescription>
            Dynamic suggestions based on conversation context
          </CardDescription>
        </CardHeader>
        
        <CardContent>
          <ScrollArea className="h-96">
            {cueCards.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <Lightbulb className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>Cue cards will appear here during the meeting</p>
              </div>
            )}
            
            <div className="space-y-3">
              {cueCards.map((cue) => (
                <div 
                  key={cue.id} 
                  className={`p-3 rounded-lg border ${getCueCardColor(cue.type)}`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      {getCueCardIcon(cue.type)}
                      <span className="font-medium text-sm">{cue.title}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge className={getPriorityBadgeColor(cue.priority)}>
                        {cue.priority}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {cue.source}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">{cue.content}</p>
                  <div className="text-xs text-muted-foreground mt-2">
                    {cue.timestamp.toLocaleTimeString()}
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
}