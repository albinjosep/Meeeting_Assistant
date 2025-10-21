'use client';

import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Cable,
  Calendar,
  LayoutDashboard,
  ListTodo,
  LogOut,
  Settings,
  Brain,
} from 'lucide-react';
import { Logo } from '../icons/logo';
import { useAuth, useUser } from '@/firebase';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { signOut } from 'firebase/auth';

export default function AppSidebar() {
  const pathname = usePathname();
  const { user } = useUser();
  const auth = useAuth();
  const isActive = (path: string) => pathname === path;

  const handleSignOut = () => {
    signOut(auth);
  };

  return (
    <Sidebar>
      <SidebarHeader className="h-16 p-3">
        <div className="flex items-center gap-3">
          <Logo />
          <div className="flex flex-col">
            <h2 className="font-headline text-lg font-semibold leading-none text-sidebar-foreground">
              Call Companion
            </h2>
            <p className="text-xs text-sidebar-foreground/70">
              AI Meeting Assistant
            </p>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={isActive('/dashboard')}
              tooltip="Dashboard"
            >
              <Link href="/dashboard">
                <LayoutDashboard />
                <span>Dashboard</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={isActive('/meetings')} tooltip="Meetings">
              <Link href="/meetings">
                <Calendar />
                <span>Meetings</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={isActive('/live-intelligence')} tooltip="Live Intelligence">
              <Link href="/live-intelligence">
                <Brain />
                <span>Live Intelligence</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={isActive('/actions')} tooltip="Action Items">
              <Link href="/actions">
                <ListTodo />
                <span>Action Items</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={isActive('/integrations')} tooltip="Integrations">
              <Link href="/integrations">
                <Cable />
                <span>Integrations</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={false} tooltip="Settings">
              <Link href="#">
                <Settings />
                <span>Settings</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton>
              <Avatar className="h-7 w-7">
                {user?.photoURL && <AvatarImage src={user.photoURL} alt={user.displayName || ''} />}
                <AvatarFallback>
                  {user?.displayName?.charAt(0) || user?.email?.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <span className="truncate">{user?.displayName || user?.email}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
           <SidebarMenuItem>
            <SidebarMenuButton onClick={handleSignOut} tooltip="Sign Out">
              <LogOut />
              <span>Sign Out</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
