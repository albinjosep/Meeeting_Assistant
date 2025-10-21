'use client';

import { useState, useEffect } from 'react';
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
import { 
  BrainCircuit, 
  Users, 
  Activity, 
  Clock, 
  Mail, 
  Building2,
  Loader,
  Calendar,
  LinkedinIcon,
  Database,
  FileText,
  Lightbulb,
  TrendingUp,
  AlertTriangle
} from 'lucide-react';
import { generatePreMeetingBrief } from '@/ai/flows/generate-pre-meeting-brief';
import { calendarService } from '@/lib/integrations/calendar';
import { crmService } from '@/lib/integrations/crm';

interface DecisionMaker {
  name: string;
  role: string;
  influence: 'high' | 'medium' | 'low';
  recentActivity: string;
  linkedinProfile?: string;
}

interface PreMeetingIntelligence {
  brief: string;
  talkingPoints: string[];
  decisionMakers: DecisionMaker[];
  recentActivity: {
    emails: string[];
    crmUpdates: string[];
    calendarEvents: string[];
  };
  contextualInsights: string[];
  riskFactors: string[];
  opportunities: string[];
}

interface PreMeetingIntelligenceProps {
  meetingId?: string;
  meetingTitle?: string;
  attendees?: string[];
  autoGenerate?: boolean;
}

export default function PreMeetingIntelligence({ 
  meetingId, 
  meetingTitle = "Upcoming Meeting",
  attendees = [],
  autoGenerate = false 
}: PreMeetingIntelligenceProps) {
  const [intelligence, setIntelligence] = useState<PreMeetingIntelligence | null>(null);
  const [loading, setLoading] = useState(false);
  const [lastGenerated, setLastGenerated] = useState<Date | null>(null);
  const [meetingPrep, setMeetingPrep] = useState<any>(null);
  const [calendarConnected, setCalendarConnected] = useState(false);
  const [crmConnected, setCrmConnected] = useState(false);

  useEffect(() => {
    // Check integration status
    setCalendarConnected(calendarService.isConnected('google') || calendarService.isConnected('outlook'));
    setCrmConnected(crmService.isConnected('hubspot') || crmService.isConnected('salesforce'));
    
    // Auto-load upcoming meetings if connected
    if (calendarConnected) {
      loadUpcomingMeetings();
    }
  }, [calendarConnected, crmConnected]);

  const loadUpcomingMeetings = async () => {
    try {
      setLoading(true);
      const upcomingMeetings = await calendarService.getUpcomingMeetings('google', 5);
      if (upcomingMeetings.length > 0) {
        const nextMeeting = upcomingMeetings[0];
        const prep = await calendarService.generateMeetingPrep(nextMeeting.id);
        setMeetingPrep(prep);
      }
    } catch (error) {
      console.error('Failed to load meetings:', error);
    } finally {
      setLoading(false);
    }
  };

  // Auto-generate intelligence when component mounts if autoGenerate is true
  useEffect(() => {
    if (autoGenerate && !intelligence && !loading) {
      handleGenerateIntelligence();
    }
  }, [autoGenerate]);

  const handleGenerateIntelligence = async () => {
    setLoading(true);
    try {
      // Simulate data gathering from multiple sources
      const mockEmailData = `Recent email thread with ${attendees.join(', ')} discussing Q4 strategy, budget allocation, and feature prioritization. Key concerns raised about timeline and resource allocation.`;
      
      const mockCrmData = `Account status: Active prospect. Last interaction: 3 days ago. Deal value: $150K. Stage: Negotiation. Primary contact: ${attendees[0] || 'John Smith'}. Decision timeline: End of Q4.`;
      
      const mockCalendarData = `Meeting: ${meetingTitle}. Duration: 60 minutes. Attendees: ${attendees.length} participants. Previous meetings: 3 in the last month. Follow-up scheduled for next week.`;

      // Generate enhanced brief using existing AI flow
      const briefResult = await generatePreMeetingBrief({
        emailData: mockEmailData,
        crmData: mockCrmData,
        calendarData: mockCalendarData,
        meetingType: 'client-meeting',
      });

      // Enhanced intelligence with decision makers and context
      const enhancedIntelligence: PreMeetingIntelligence = {
        brief: briefResult.brief,
        talkingPoints: briefResult.talkingPoints,
        decisionMakers: [
          {
            name: attendees[0] || 'Sarah Johnson',
            role: 'VP of Product',
            influence: 'high',
            recentActivity: 'Posted about AI integration on LinkedIn 2 days ago',
            linkedinProfile: 'https://linkedin.com/in/sarah-johnson'
          },
          {
            name: attendees[1] || 'Mike Chen',
            role: 'Engineering Director',
            influence: 'high',
            recentActivity: 'Attended tech conference on scalability last week'
          },
          {
            name: attendees[2] || 'Lisa Rodriguez',
            role: 'Product Manager',
            influence: 'medium',
            recentActivity: 'Shared feedback on current feature set via email'
          }
        ],
        recentActivity: {
          emails: [
            'Budget discussion thread (3 days ago)',
            'Feature request prioritization (1 week ago)',
            'Q4 planning alignment (2 weeks ago)'
          ],
          crmUpdates: [
            'Deal stage updated to "Negotiation"',
            'New contact added: Technical Lead',
            'Proposal sent and acknowledged'
          ],
          calendarEvents: [
            'Previous sync meeting (1 week ago)',
            'Demo session scheduled (next week)',
            'Follow-up call planned (2 days post-meeting)'
          ]
        },
        contextualInsights: [
          'Team is under pressure to deliver Q4 results',
          'Previous concerns about integration complexity',
          'Strong interest in AI-powered features',
          'Budget approval process involves 3 stakeholders'
        ],
        riskFactors: [
          'Tight Q4 timeline may impact decision speed',
          'Technical complexity concerns from engineering',
          'Competing priorities with other initiatives'
        ],
        opportunities: [
          'Strong alignment on AI integration vision',
          'Budget availability confirmed for Q4',
          'Decision makers are all present in this meeting'
        ]
      };

      setIntelligence(enhancedIntelligence);
      setLastGenerated(new Date());
    } catch (error) {
      console.error('Failed to generate pre-meeting intelligence:', error);
    } finally {
      setLoading(false);
    }
  };

  const getInfluenceBadgeColor = (influence: string) => {
    switch (influence) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <BrainCircuit className="h-5 w-5 text-blue-600" />
            <CardTitle className="font-headline">Pre-Meeting Intelligence</CardTitle>
          </div>
          <Button 
            onClick={handleGenerateIntelligence} 
            disabled={loading}
            size="sm"
            variant="outline"
          >
            {loading ? (
              <>
                <Loader className="h-4 w-4 mr-2 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Activity className="h-4 w-4 mr-2" />
                Generate Brief
              </>
            )}
          </Button>
        </div>
        <CardDescription>
          Auto-generated insights from emails, CRM, and LinkedIn data
          {lastGenerated && (
            <span className="block text-xs text-muted-foreground mt-1">
              Last updated: {lastGenerated.toLocaleTimeString()}
            </span>
          )}
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {!intelligence && !loading && (
          <div className="text-center py-8 text-muted-foreground">
            <BrainCircuit className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>Click "Generate Brief" to analyze meeting context and prepare intelligence</p>
          </div>
        )}

        {intelligence && (
          <div className="space-y-6">
            {/* Meeting Brief */}
            <div>
              <h3 className="font-semibold mb-2 flex items-center">
                <FileText className="h-4 w-4 mr-2" />
                Meeting Brief
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {intelligence.brief}
              </p>
            </div>

            <Separator />

            {/* Decision Makers */}
            <div>
              <h3 className="font-semibold mb-3 flex items-center">
                <Users className="h-4 w-4 mr-2" />
                Key Decision Makers
              </h3>
              <div className="space-y-3">
                {intelligence.decisionMakers.map((person, index) => (
                  <div key={index} className="flex items-start justify-between p-3 bg-muted/50 rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-medium">{person.name}</span>
                        <Badge className={getInfluenceBadgeColor(person.influence)}>
                          {person.influence} influence
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-1">{person.role}</p>
                      <p className="text-xs text-muted-foreground">{person.recentActivity}</p>
                    </div>
                    {person.linkedinProfile && (
                      <Button variant="ghost" size="sm" className="ml-2">
                        <LinkedinIcon className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <Separator />

            {/* Recent Activity */}
            <div>
              <h3 className="font-semibold mb-3 flex items-center">
                <Activity className="h-4 w-4 mr-2" />
                Recent Activity
              </h3>
              <div className="grid gap-4 md:grid-cols-3">
                <div>
                  <h4 className="text-sm font-medium mb-2 flex items-center">
                    <Mail className="h-3 w-3 mr-1" />
                    Email Threads
                  </h4>
                  <ul className="space-y-1">
                    {intelligence.recentActivity.emails.map((email, index) => (
                      <li key={index} className="text-xs text-muted-foreground">• {email}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-sm font-medium mb-2 flex items-center">
                    <Database className="h-3 w-3 mr-1" />
                    CRM Updates
                  </h4>
                  <ul className="space-y-1">
                    {intelligence.recentActivity.crmUpdates.map((update, index) => (
                      <li key={index} className="text-xs text-muted-foreground">• {update}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-sm font-medium mb-2 flex items-center">
                    <Calendar className="h-3 w-3 mr-1" />
                    Calendar Events
                  </h4>
                  <ul className="space-y-1">
                    {intelligence.recentActivity.calendarEvents.map((event, index) => (
                      <li key={index} className="text-xs text-muted-foreground">• {event}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <Separator />

            {/* Talking Points */}
            <div>
              <h3 className="font-semibold mb-2 flex items-center">
                <Lightbulb className="h-4 w-4 mr-2" />
                Key Talking Points
              </h3>
              <ul className="space-y-1">
                {intelligence.talkingPoints.map((point, index) => (
                  <li key={index} className="text-sm text-muted-foreground">• {point}</li>
                ))}
              </ul>
            </div>

            {/* Opportunities & Risks */}
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <h3 className="font-semibold mb-2 text-green-700 flex items-center">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Opportunities
                </h3>
                <ul className="space-y-1">
                  {intelligence.opportunities.map((opportunity, index) => (
                    <li key={index} className="text-sm text-green-600">• {opportunity}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-2 text-red-700 flex items-center">
                  <AlertTriangle className="h-4 w-4 mr-2" />
                  Risk Factors
                </h3>
                <ul className="space-y-1">
                  {intelligence.riskFactors.map((risk, index) => (
                    <li key={index} className="text-sm text-red-600">• {risk}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}