'use client';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import AppSidebar from '@/components/layout/app-sidebar';
import Header from '@/components/layout/header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Zap, Briefcase, Calendar } from 'lucide-react';

const integrations = [
  { name: 'Salesforce', icon: Briefcase, description: 'Sync accounts, contacts, and opportunities.' },
  { name: 'Google Calendar', icon: Calendar, description: 'Sync meetings and events.' },
  { name: 'Zapier', icon: Zap, description: 'Connect with thousands of other apps.' },
];

export default function IntegrationsPage() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <Header />
        <main className="min-h-screen p-4 sm:p-6 lg:p-8 space-y-8">
          <h1 className="font-headline text-3xl font-bold text-foreground">
            Integrations
          </h1>
           <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {integrations.map((integration) => (
              <Card key={integration.name}>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div className="flex items-center gap-4">
                    <integration.icon className="w-8 h-8 text-primary" />
                    <CardTitle className='font-headline text-xl'>{integration.name}</CardTitle>
                  </div>
                   <Button variant="outline">Connect</Button>
                </CardHeader>
                <CardContent>
                  <CardDescription>{integration.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
