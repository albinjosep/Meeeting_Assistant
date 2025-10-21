'use client';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import AppSidebar from '@/components/layout/app-sidebar';
import Header from '@/components/layout/header';
import { Calendar, ListTodo, Brain, Zap, Target } from 'lucide-react';
import LiveMeetingCueCards from '@/components/features/live-meeting-cue-cards';
import PreMeetingIntelligence from '@/components/features/pre-meeting-intelligence';
import EnhancedLiveMeetingGuidance from '@/components/features/enhanced-live-meeting-guidance';
import PostMeetingExecution from '@/components/features/post-meeting-execution';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { collection, query, where } from 'firebase/firestore';

export default function DashboardPage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const firestore = useFirestore();

  const meetingsQuery = useMemoFirebase(
    () =>
      user && firestore
        ? query(
            collection(firestore, 'meetings'),
            where('attendeeIds', 'array-contains', user.uid)
          )
        : null,
    [user, firestore]
  );
  const { data: meetings } = useCollection(meetingsQuery);

  const actionItemsQuery = useMemoFirebase(
    () =>
      user && firestore
        ? collection(firestore, 'users', user.uid, 'actionItems')
        : null,
    [user, firestore]
  );
  const { data: actionItems } = useCollection(actionItemsQuery);

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading || !user) {
    return <div>Loading...</div>;
  }

  const upcomingMeetings =
    meetings?.filter((m) => new Date(m.startTime) > new Date()).length || 0;
  const openActionItems =
    actionItems?.filter((item) => item.status !== 'Done').length || 0;

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <Header />
        <main className="min-h-screen p-4 sm:p-6 lg:p-8 space-y-8">
          <div className="flex items-center justify-between">
            <h1 className="font-headline text-3xl font-bold text-foreground">
              Call Companion MVP
            </h1>
            <p className="text-muted-foreground">
              "Never miss the perfect response."
            </p>
          </div>
          
          {/* Overview Cards */}
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Upcoming Meetings
                </CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{upcomingMeetings}</div>
                <p className="text-xs text-muted-foreground">
                  in the next 7 days
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Open Action Items
                </CardTitle>
                <ListTodo className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{openActionItems}</div>
                <p className="text-xs text-muted-foreground">
                  Across all projects
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Call Companion Tabs */}
          <Tabs defaultValue="pre-meeting" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="pre-meeting" className="flex items-center space-x-2">
                <Brain className="h-4 w-4" />
                <span>Pre-Meeting Intelligence</span>
              </TabsTrigger>
              <TabsTrigger value="live-meeting" className="flex items-center space-x-2">
                <Zap className="h-4 w-4" />
                <span>Live Meeting Guidance</span>
              </TabsTrigger>
              <TabsTrigger value="post-meeting" className="flex items-center space-x-2">
                <Target className="h-4 w-4" />
                <span>Post-Meeting Execution</span>
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="pre-meeting" className="mt-6">
              <PreMeetingIntelligence />
            </TabsContent>
            
            <TabsContent value="live-meeting" className="mt-6">
              <EnhancedLiveMeetingGuidance />
            </TabsContent>
            
            <TabsContent value="post-meeting" className="mt-6">
              <PostMeetingExecution />
            </TabsContent>
          </Tabs>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
