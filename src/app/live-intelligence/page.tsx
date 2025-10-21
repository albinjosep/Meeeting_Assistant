'use client';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import AppSidebar from '@/components/layout/app-sidebar';
import Header from '@/components/layout/header';
import UnifiedMeetingIntelligence from '@/components/live-meeting/unified-meeting-intelligence';

export default function LiveIntelligencePage() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <Header />
        <main className="min-h-screen">
          <UnifiedMeetingIntelligence />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}