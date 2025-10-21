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
import { mockTranscript } from '@/lib/mock-data';
import { format } from 'date-fns';
import {
  BrainCircuit,
  FileText,
  Briefcase,
  CheckCircle,
  AlertTriangle,
  ListTodo,
  Share2,
  Lightbulb,
  Smile,
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { generatePreMeetingBrief } from '@/ai/flows/generate-pre-meeting-brief';
import { generateAutomatedMeetingRecap } from '@/ai/flows/generate-automated-meeting-recap';
import { ScrollArea } from '../ui/scroll-area';
import { Separator } from '../ui/separator';
import { Badge } from '../ui/badge';
import { useCollection, useFirestore, useUser, useMemoFirebase, addDocumentNonBlocking } from '@/firebase';
import { collection, query, where, Timestamp } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';

type Brief = {
  brief: string;
  talkingPoints: string[];
};

type Recap = {
  recap: string;
  decisions: string[];
  risks: string[];
  ownerAssignments: Record<string, string>;
  sentiment: string;
  knowledgeGaps: string[];
};

type Meeting = {
  id: string;
  title: string;
  startTime: Timestamp;
};

export default function MeetingsFeed() {
  const [brief, setBrief] = useState<Brief | null>(null);
  const [recap, setRecap] = useState<Recap | null>(null);
  const [loading, setLoading] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const { user } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();

  const meetingsQuery = useMemoFirebase(() => 
    user && firestore
      ? query(
          collection(firestore, 'meetings'),
          where('attendeeIds', 'array-contains', user.uid)
        )
      : null,
    [user, firestore]
  );

  const { data: meetings, isLoading } = useCollection<Meeting>(meetingsQuery);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const upcomingMeetings =
    meetings?.filter((m) => m.startTime.toDate() > new Date()) || [];
  const pastMeetings =
    meetings?.filter((m) => m.startTime.toDate() <= new Date()) || [];

  const handleGenerateBrief = async () => {
    setLoading(true);
    setBrief(null);
    try {
      const result = await generatePreMeetingBrief({
        emailData: 'Recent emails with Acme Corp discuss pricing and features.',
        crmData: 'Acme Corp is a high-value prospect in the final stages.',
        calendarData: 'Q4 Strategy Review, attendees: Sarah, Tom, Priya.',
        meetingType: 'internal-sync',
      });
      setBrief(result);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateRecap = async () => {
    setLoading(true);
    setRecap(null);
    try {
      const result = await generateAutomatedMeetingRecap({
        meetingTranscript: mockTranscript,
      });
      setRecap(result);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleSyncAndShare = async () => {
    if (!recap || !user || !firestore) return;

    const actionItemsRef = collection(firestore, 'users', user.uid, 'actionItems');
    
    const ownerId = user.uid; // Assign to current user for prototype
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 7); // Due in 7 days

    try {
      for (const [task, ownerName] of Object.entries(recap.ownerAssignments)) {
        // In a real app, you'd resolve ownerName to a userId. For now, assign to current user.
        await addDocumentNonBlocking(actionItemsRef, {
          description: task,
          ownerId: ownerId,
          dueDate: dueDate.toISOString(),
          status: 'To Do',
        });
      }
      toast({
        title: "Action Items Synced",
        description: "New action items have been added to your tracker.",
      });
    } catch (error) {
       toast({
        variant: "destructive",
        title: "Sync Failed",
        description: "Could not create action items.",
      });
      console.error("Error creating action items: ", error);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Meetings</CardTitle>
        <CardDescription>
          Your upcoming and past meeting intelligence.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="upcoming">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
            <TabsTrigger value="past">History</TabsTrigger>
          </TabsList>
          <TabsContent value="upcoming" className="space-y-4 pt-4">
            {isLoading && <p>Loading...</p>}
            {!isLoading && upcomingMeetings.map((meeting) => (
              <div
                key={meeting.id}
                className="flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className="flex flex-col items-center">
                    <p className="text-sm font-medium text-primary">
                      {isClient ? format(meeting.startTime.toDate(), 'MMM') : '...'}
                    </p>
                    <p className="text-xl font-bold text-foreground">
                      {isClient ? format(meeting.startTime.toDate(), 'd') : '..'}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold">{meeting.title}</h4>
                    <p className="text-sm text-muted-foreground">
                      {isClient ? format(meeting.startTime.toDate(), 'p') : '...'}
                    </p>
                  </div>
                </div>
                <Dialog
                  onOpenChange={(open) => {
                    if (!open) setBrief(null);
                  }}
                >
                  <DialogTrigger asChild>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleGenerateBrief}
                    >
                      <BrainCircuit className="mr-2 h-4 w-4" />
                      Brief
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[625px]">
                    <DialogHeader>
                      <DialogTitle className="font-headline">
                        Pre-Meeting Brief: {meeting.title}
                      </DialogTitle>
                    </DialogHeader>
                    {loading && !brief && <p>Generating brief...</p>}
                    {brief && (
                      <ScrollArea className="max-h-[70vh]">
                        <div className="space-y-6 pr-6">
                          <div className="space-y-2">
                            <h3 className="font-semibold flex items-center gap-2">
                              <Briefcase /> AI Summary
                            </h3>
                            <p className="text-sm text-muted-foreground">
                              {brief.brief}
                            </p>
                          </div>
                          <div className="space-y-2">
                            <h3 className="font-semibold flex items-center gap-2">
                              <CheckCircle /> Talking Points
                            </h3>
                            <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                              {brief.talkingPoints.map((point, i) => (
                                <li key={i}>{point}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </ScrollArea>
                    )}
                  </DialogContent>
                </Dialog>
              </div>
            ))}
          </TabsContent>
          <TabsContent value="past" className="space-y-4 pt-4">
            {isLoading && <p>Loading...</p>}
            {!isLoading && pastMeetings.map((meeting) => (
              <div
                key={meeting.id}
                className="flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className="flex flex-col items-center opacity-70">
                    <p className="text-sm font-medium">
                      {isClient ? format(meeting.startTime.toDate(), 'MMM') : '...'}
                    </p>
                    <p className="text-xl font-bold">
                      {isClient ? format(meeting.startTime.toDate(), 'd') : '..'}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold">{meeting.title}</h4>
                    <p className="text-sm text-muted-foreground">
                      {isClient
                        ? format(meeting.startTime.toDate(), 'MM/dd/yyyy')
                        : '...'}
                    </p>
                  </div>
                </div>
                <Dialog
                  onOpenChange={(open) => {
                    if (!open) setRecap(null);
                  }}
                >
                  <DialogTrigger asChild>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleGenerateRecap}
                    >
                      <FileText className="mr-2 h-4 w-4" />
                      Recap
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[625px]">
                    <DialogHeader>
                      <DialogTitle className="font-headline">
                        Meeting Recap: {meeting.title}
                      </DialogTitle>
                    </DialogHeader>
                    {loading && !recap && <p>Generating recap...</p>}
                    {recap && (
                      <ScrollArea className="max-h-[70vh]">
                        <div className="space-y-6 pr-6">
                          <div>
                            <h3 className="font-semibold flex items-center gap-2 mb-2">
                              <Briefcase /> AI Recap
                            </h3>
                            <p className="text-sm text-muted-foreground">
                              {recap.recap}
                            </p>
                          </div>
                          <Separator />
                           <div>
                            <h3 className="font-semibold flex items-center gap-2 mb-2">
                              <Smile /> Sentiment
                            </h3>
                            <Badge variant="secondary">{recap.sentiment}</Badge>
                          </div>
                          <Separator />
                          <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-2">
                              <h3 className="font-semibold flex items-center gap-2">
                                <CheckCircle /> Decisions
                              </h3>
                              <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                                {recap.decisions.map((d, i) => (
                                  <li key={i}>{d}</li>
                                ))}
                              </ul>
                            </div>
                            <div className="space-y-2">
                              <h3 className="font-semibold flex items-center gap-2">
                                <AlertTriangle /> Risks
                              </h3>
                              <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                                {recap.risks.map((r, i) => (
                                  <li key={i}>{r}</li>
                                ))}
                              </ul>
                            </div>
                          </div>
                           <Separator />
                           <div>
                            <h3 className="font-semibold flex items-center gap-2 mb-2">
                              <Lightbulb /> Knowledge Gaps
                            </h3>
                            <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                              {recap.knowledgeGaps.map((g, i) => (
                                <li key={i}>{g}</li>
                              ))}
                            </ul>
                          </div>
                          <Separator />
                          <div>
                            <h3 className="font-semibold flex items-center gap-2 mb-2">
                              <ListTodo /> Action Items
                            </h3>
                             <div className="space-y-2">
                              {Object.entries(recap.ownerAssignments).map(([task, owner]) => (
                                <div key={task} className="flex justify-between items-center text-sm">
                                  <p className="text-muted-foreground">{task}</p>
                                  <p className="font-medium text-foreground">{owner}</p>
                                </div>
                              ))}
                             </div>
                          </div>
                           <Separator />
                           <div className="flex justify-end">
                            <Button onClick={handleSyncAndShare}><Share2 className="mr-2 h-4 w-4" /> Sync &amp; Share</Button>
                           </div>
                        </div>
                      </ScrollArea>
                    )}
                  </DialogContent>
                </Dialog>
              </div>
            ))}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
