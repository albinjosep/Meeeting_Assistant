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
} from 'lucide-react';
import { Logo } from '../icons/logo';
import { useAuth, useUser } from '@/firebase';
import { usePathname } from 'next/navigation';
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
              href="/dashboard"
              isActive={isActive('/dashboard')}
              tooltip="Dashboard"
            >
              <LayoutDashboard />
              <span>Dashboard</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton href="/meetings" isActive={isActive('/meetings')} tooltip="Meetings">
              <Calendar />
              <span>Meetings</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton href="/actions" isActive={isActive('/actions')} tooltip="Action Items">
              <ListTodo />
              <span>Action Items</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton href="/integrations" isActive={isActive('/integrations')} tooltip="Integrations">
              <Cable />
              <span>Integrations</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton href="#" isActive={false} tooltip="Settings">
              <Settings />
              <span>Settings</span>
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
