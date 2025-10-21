'use client';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import AppSidebar from '@/components/layout/app-sidebar';
import Header from '@/components/layout/header';
import ActionTracker from '@/components/features/action-tracker';

export default function ActionsPage() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <Header />
        <main className="min-h-screen p-4 sm:p-6 lg:p-8 space-y-8">
          <ActionTracker />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
