"use client";

import React from 'react';
import Link from 'next/link';
import {
  Car,
  Home,
  LogOut,
  Menu,
  User,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import RiderDashboard from './rider-dashboard';
import DriverDashboard from './driver-dashboard';
import NotificationsPanel from './notifications-panel';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from './ui/sheet';

const navItems = [
    { href: '/', icon: Home, label: 'Dashboard' },
    { href: '/profile', icon: User, label: 'Profile' },
];

export default function Dashboard() {
  // A simple way to determine the active link, you can use `usePathname` from `next/navigation` for a real app
  const activePath = '/';

  return (
    <div className="flex min-h-screen w-full bg-muted/40 font-body">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 flex-col border-r bg-background p-4 lg:flex">
        <div className="mb-8 flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Car className="w-6 h-6 text-primary-foreground"/>
            </div>
            <h1 className="text-2xl font-bold text-foreground">PeerNav</h1>
        </div>
        <nav className="flex flex-col gap-2">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              data-active={activePath === item.href}
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:bg-accent hover:text-accent-foreground data-[active=true]:bg-accent data-[active=true]:text-accent-foreground"
            >
              <item.icon className="h-5 w-5" />
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto">
           <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground hover:text-accent-foreground">
              <LogOut className="h-5 w-5" />
              Logout
            </Button>
        </div>
      </aside>

      <div className="flex flex-1 flex-col">
        {/* Mobile and main header */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-background px-4 sm:px-6 lg:justify-end">
            <Sheet>
                <SheetTrigger asChild>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="lg:hidden"
                    >
                        <Menu className="h-6 w-6" />
                        <span className="sr-only">Toggle Sidebar</span>
                    </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-64 p-4">
                    <div className="mb-8 flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                        <Car className="w-6 h-6 text-primary-foreground"/>
                        </div>
                        <h1 className="text-2xl font-bold text-foreground">PeerNav</h1>
                    </div>
                    <nav className="flex flex-col gap-2">
                    {navItems.map((item) => (
                        <Link
                        key={item.label}
                        href={item.href}
                        className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:bg-accent hover:text-accent-foreground"
                        >
                        <item.icon className="h-5 w-5" />
                        {item.label}
                        </Link>
                    ))}
                    </nav>
                     <div className="absolute bottom-4 left-4 right-4">
                        <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground hover:text-accent-foreground">
                            <LogOut className="h-5 w-5" />
                            Logout
                        </Button>
                    </div>
                </SheetContent>
            </Sheet>

          <div className="flex items-center gap-4">
            <NotificationsPanel />
            <Avatar className="h-9 w-9">
              <AvatarImage src="https://i.pravatar.cc/150?u=a042581f4e29026704d" data-ai-hint="person face" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-4 sm:p-6">
            <div className="mb-6">
                <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                <p className="text-muted-foreground">Manage your rides and requests.</p>
            </div>
          <Tabs defaultValue="rider">
            <TabsList className="grid w-full grid-cols-2 md:w-[400px] mb-6">
              <TabsTrigger value="rider">Rider View</TabsTrigger>
              <TabsTrigger value="driver">Driver View</TabsTrigger>
            </TabsList>
            <TabsContent value="rider">
              <RiderDashboard />
            </TabsContent>
            <TabsContent value="driver">
              <DriverDashboard />
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
}
