'use client';

import React, { useState, useEffect } from 'react';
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
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  FileText, 
  Send, 
  CheckCircle, 
  Clock, 
  Users,
  Loader,
  Download,
  Share,
  Calendar,
  Target,
  Zap,
  Mail,
  ExternalLink,
  Copy,
  Settings,
  CheckSquare,
  AlertCircle,
  ArrowRight
} from 'lucide-react';
import { generateAutomatedMeetingRecap } from '@/ai/flows/generate-automated-meeting-recap';
import { productivityToolsService } from '@/lib/integrations/productivity-tools';
import { crmService } from '@/lib/integrations/crm';

interface ActionItem {
  id: string;
  task: string;
  assignee: string;
  dueDate: Date;
  priority: 'high' | 'medium' | 'low';
  status: 'pending' | 'in-progress' | 'completed';
  category: 'follow-up' | 'decision' | 'research' | 'implementation';
}

interface MeetingRecap {
  id: string;
  title: string;
  date: Date;
  duration: number;
  participants: string[];
  keyDecisions: string[];
  actionItems: ActionItem[];
  nextSteps: string[];
  summary: string;
  sentiment: 'positive' | 'neutral' | 'mixed';
}

interface IntegrationStatus {
  hubspot: boolean;
  salesforce: boolean;
  notion: boolean;
  asana: boolean;
  slack: boolean;
  email: boolean;
}

export default function PostMeetingExecution() {
  const [meetingRecap, setMeetingRecap] = useState<MeetingRecap | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [integrationStatus, setIntegrationStatus] = useState<IntegrationStatus>({
    hubspot: false,
    salesforce: false,
    notion: false,
    asana: false,
    slack: false,
    email: false
  });
  const [selectedIntegrations, setSelectedIntegrations] = useState<string[]>(['email']);
  const [customNotes, setCustomNotes] = useState('');
  const [emailRecipients, setEmailRecipients] = useState('');
  const [productivityConnected, setProductivityConnected] = useState(false);
  const [crmConnected, setCrmConnected] = useState(false);
  const [syncStatus, setSyncStatus] = useState<'idle' | 'syncing' | 'completed' | 'failed'>('idle');

  // Mock meeting data
  const mockMeetingData = {
    title: "Q4 Product Strategy Meeting",
    date: new Date(),
    duration: 45,
    participants: ["Sarah Johnson", "Mike Chen", "Lisa Rodriguez", "David Kim"],
    transcript: "Discussion about Q4 product roadmap, pricing strategy, and competitive analysis...",
  };

  useEffect(() => {
    // Check integration status
    setProductivityConnected(
      productivityToolsService.isConnected('notion') || 
      productivityToolsService.isConnected('asana')
    );
    setCrmConnected(crmService.isConnected('hubspot') || crmService.isConnected('salesforce'));
    
    // Simulate checking integration status
    setTimeout(() => {
      setIntegrationStatus({
        hubspot: true,
        salesforce: false,
        notion: true,
        asana: true,
        slack: true,
        email: true
      });
    }, 1000);
  }, []);

  const syncToProductivityTools = async () => {
    if (!productivityConnected || !meetingRecap) return;
    
    try {
      setSyncStatus('syncing');
      
      const actionItemsForSync = meetingRecap.actionItems.map(item => ({
        task: item.task,
        assignee: item.assignee,
        dueDate: item.dueDate,
        priority: item.priority
      }));

      const sync = await productivityToolsService.syncMeetingOutcomes(
        meetingRecap.id,
        meetingRecap.title,
        meetingRecap.participants,
        actionItemsForSync,
        meetingRecap.summary
      );

      setSyncStatus('completed');
      console.log('Sync completed:', sync);
    } catch (error) {
      setSyncStatus('failed');
      console.error('Sync failed:', error);
    }
  };

  const syncToCRM = async () => {
    if (!crmConnected || !meetingRecap) return;
    
    try {
      // Update deal stage or create activities in CRM
      await crmService.createActivity('hubspot', {
        type: 'meeting',
        subject: meetingRecap.title,
        description: meetingRecap.summary,
        date: new Date(),
        contactIds: meetingRecap.participants,
        dealId: 'deal-123'
      });
      
      console.log('CRM sync completed');
    } catch (error) {
      console.error('CRM sync failed:', error);
    }
  };

  const generateRecap = async () => {
    setIsGenerating(true);
    
    try {
      // Simulate AI-generated recap
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      const generatedRecap: MeetingRecap = {
        id: `recap-${Date.now()}`,
        title: mockMeetingData.title,
        date: mockMeetingData.date,
        duration: mockMeetingData.duration,
        participants: mockMeetingData.participants,
        keyDecisions: [
          "Approved Q4 pricing increase of 15% for enterprise tier",
          "Decided to prioritize mobile app development over web redesign",
          "Agreed to conduct competitive analysis by end of month"
        ],
        actionItems: [
          {
            id: 'action-1',
            task: 'Prepare competitive analysis report',
            assignee: 'Sarah Johnson',
            dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
            priority: 'high',
            status: 'pending',
            category: 'research'
          },
          {
            id: 'action-2',
            task: 'Update pricing documentation',
            assignee: 'Mike Chen',
            dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
            priority: 'high',
            status: 'pending',
            category: 'implementation'
          },
          {
            id: 'action-3',
            task: 'Schedule mobile app kickoff meeting',
            assignee: 'Lisa Rodriguez',
            dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
            priority: 'medium',
            status: 'pending',
            category: 'follow-up'
          }
        ],
        nextSteps: [
          "Review and approve updated pricing strategy by Friday",
          "Begin mobile app development planning next week",
          "Schedule follow-up meeting for competitive analysis review"
        ],
        summary: "Productive discussion on Q4 strategy with clear decisions on pricing and product priorities. Team aligned on mobile-first approach and competitive positioning.",
        sentiment: 'positive'
      };
      
      setMeetingRecap(generatedRecap);
    } catch (error) {
      console.error('Error generating recap:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const syncToIntegrations = async () => {
    setIsSyncing(true);
    
    try {
      // Simulate syncing to selected integrations
      for (const integration of selectedIntegrations) {
        await new Promise(resolve => setTimeout(resolve, 1000));
        console.log(`Synced to ${integration}`);
      }
      
      // Show success message or update UI
      alert('Successfully synced to selected integrations!');
    } catch (error) {
      console.error('Error syncing:', error);
    } finally {
      setIsSyncing(false);
    }
  };

  const sendSummaryEmail = async () => {
    if (!meetingRecap || !emailRecipients.trim()) return;
    
    setIsSyncing(true);
    
    try {
      // Simulate sending email
      await new Promise(resolve => setTimeout(resolve, 2000));
      alert('Summary email sent successfully!');
      setEmailRecipients('');
    } catch (error) {
      console.error('Error sending email:', error);
    } finally {
      setIsSyncing(false);
    }
  };

  const getPriorityColor = (priority: ActionItem['priority']) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getCategoryIcon = (category: ActionItem['category']) => {
    switch (category) {
      case 'follow-up': return <Calendar className="h-3 w-3" />;
      case 'decision': return <CheckCircle className="h-3 w-3" />;
      case 'research': return <FileText className="h-3 w-3" />;
      case 'implementation': return <Settings className="h-3 w-3" />;
      default: return <Target className="h-3 w-3" />;
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Zap className="h-5 w-5 text-purple-600" />
              <CardTitle className="font-headline">Post-Meeting Execution</CardTitle>
            </div>
            <Button 
              onClick={generateRecap}
              disabled={isGenerating}
              className="bg-purple-600 hover:bg-purple-700"
            >
              {isGenerating ? (
                <>
                  <Loader className="h-4 w-4 mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <FileText className="h-4 w-4 mr-2" />
                  Generate Recap
                </>
              )}
            </Button>
          </div>
          <CardDescription>
            Generate recaps, next steps, and task ownership in one click
          </CardDescription>
        </CardHeader>
      </Card>

      {meetingRecap && (
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Meeting Summary & Decisions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Meeting Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Meeting Info */}
              <div className="grid grid-cols-2 gap-4 p-3 bg-muted/50 rounded-lg">
                <div>
                  <p className="text-sm font-medium">Duration</p>
                  <p className="text-sm text-muted-foreground">{meetingRecap.duration} minutes</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Participants</p>
                  <p className="text-sm text-muted-foreground">{meetingRecap.participants.length} people</p>
                </div>
              </div>

              {/* Summary */}
              <div>
                <h3 className="font-semibold mb-2">Executive Summary</h3>
                <p className="text-sm text-muted-foreground">{meetingRecap.summary}</p>
              </div>

              {/* Key Decisions */}
              <div>
                <h3 className="font-semibold mb-2 flex items-center">
                  <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
                  Key Decisions
                </h3>
                <div className="space-y-2">
                  {meetingRecap.keyDecisions.map((decision, index) => (
                    <div key={index} className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-sm">{decision}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Next Steps */}
              <div>
                <h3 className="font-semibold mb-2 flex items-center">
                  <Target className="h-4 w-4 mr-2 text-blue-600" />
                  Next Steps
                </h3>
                <div className="space-y-2">
                  {meetingRecap.nextSteps.map((step, index) => (
                    <div key={index} className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-sm">{step}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Custom Notes */}
              <div>
                <h3 className="font-semibold mb-2">Additional Notes</h3>
                <Textarea
                  placeholder="Add any additional notes or context..."
                  value={customNotes}
                  onChange={(e) => setCustomNotes(e.target.value)}
                  className="min-h-[80px]"
                />
              </div>
            </CardContent>
          </Card>

          {/* Action Items & Task Ownership */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Target className="h-5 w-5 mr-2" />
                Action Items & Task Ownership
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-96">
                <div className="space-y-3">
                  {meetingRecap.actionItems.map((item) => (
                    <div key={item.id} className="p-3 border rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          {getCategoryIcon(item.category)}
                          <span className="font-medium text-sm">{item.task}</span>
                        </div>
                        <Badge className={getPriorityColor(item.priority)}>
                          {item.priority}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          <Users className="h-3 w-3" />
                          <span>{item.assignee}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-3 w-3" />
                          <span>{formatDate(item.dueDate)}</span>
                        </div>
                      </div>
                      
                      <div className="mt-2">
                        <Badge variant="outline" className="text-xs">
                          {item.category}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
      )}

      {meetingRecap && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Share className="h-5 w-5 mr-2" />
              Auto-Sync & Distribution
            </CardTitle>
            <CardDescription>
              Sync actions to productivity tools and send summary emails
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Integration Selection */}
            <div>
              <h3 className="font-semibold mb-3">Select Integrations</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {Object.entries(integrationStatus).map(([integration, available]) => (
                  <div key={integration} className="flex items-center space-x-2">
                    <Checkbox
                      id={integration}
                      checked={selectedIntegrations.includes(integration)}
                      disabled={!available}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          setSelectedIntegrations([...selectedIntegrations, integration]);
                        } else {
                          setSelectedIntegrations(selectedIntegrations.filter(i => i !== integration));
                        }
                      }}
                    />
                    <label 
                      htmlFor={integration} 
                      className={`text-sm capitalize ${!available ? 'text-muted-foreground' : ''}`}
                    >
                      {integration}
                      {!available && ' (unavailable)'}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            <Separator />

            {/* Email Distribution */}
            <div className="space-y-3">
              <h3 className="font-semibold">Send Summary Email</h3>
              <div className="flex space-x-2">
                <Input
                  placeholder="Enter email addresses (comma-separated)"
                  value={emailRecipients}
                  onChange={(e) => setEmailRecipients(e.target.value)}
                  className="flex-1"
                />
                <Button 
                  onClick={sendSummaryEmail}
                  disabled={isSyncing || !emailRecipients.trim()}
                  variant="outline"
                >
                  <Mail className="h-4 w-4 mr-2" />
                  Send
                </Button>
              </div>
            </div>

            <Separator />

            {/* Action Buttons */}
            <div className="flex space-x-3">
              <Button 
                onClick={() => {
                  syncToProductivityTools();
                  syncToCRM();
                }}
                disabled={syncStatus === 'syncing' || (!productivityConnected && !crmConnected)}
                className="flex-1"
              >
                {syncStatus === 'syncing' ? (
                  <>
                    <Loader className="h-4 w-4 mr-2 animate-spin" />
                    Syncing...
                  </>
                ) : (
                  <>
                    <Zap className="h-4 w-4 mr-2" />
                    Auto-Sync to Tools
                  </>
                )}
              </Button>
              
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export PDF
              </Button>
              
              <Button variant="outline">
                <Copy className="h-4 w-4 mr-2" />
                Copy Link
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}