'use client';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  SidebarProvider,
  SidebarInset,
} from '@/components/ui/sidebar';
import AppSidebar from '@/components/layout/app-sidebar';
import Header from '@/components/layout/header';
import { Calendar, ListTodo } from 'lucide-react';
import ActionTracker from '@/components/features/action-tracker';
import MeetingsFeed from '@/components/features/meetings-feed';
import LiveMeetingCueCards from '@/components/features/live-meeting-cue-cards';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { collection, query, where } from 'firebase/firestore';

export default function DashboardPage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const firestore = useFirestore();

  const meetingsQuery = useMemoFirebase(() => 
    user
      ? query(
          collection(firestore, 'meetings'),
          where('attendeeIds', 'array-contains', user.uid)
        )
      : null,
    [user, firestore]
  );
  const { data: meetings } = useCollection(meetingsQuery);

  const actionItemsQuery = useMemoFirebase(() => 
    user
      ? query(
          collection(firestore, 'actionItems'),
          where('ownerId', '==', user.uid)
        )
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
    meetings?.filter(
      (m) => new Date(m.startTime) > new Date()
    ).length || 0;
  const openActionItems =
    actionItems?.filter((item) => item.status !== 'Done').length || 0;

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <Header />
        <main className="min-h-screen p-4 sm:p-6 lg:p-8 space-y-8">
          <h1 className="font-headline text-3xl font-bold text-foreground">
            Dashboard
          </h1>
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
          <div className="grid gap-8 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <ActionTracker />
            </div>
            <div className="lg:col-span-2">
              <MeetingsFeed />
            </div>
          </div>

          <LiveMeetingCueCards />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
