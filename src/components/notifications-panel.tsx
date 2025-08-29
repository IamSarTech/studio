"use client";

import React from 'react';
import { Bell, CircleAlert, CircleCheck, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Separator } from '@/components/ui/separator';

// Mock data, in a real app this would come from an API/Firestore
// and use the smart-notification-filtering AI flow.
const notifications = [
  {
    id: 1,
    type: 'accepted',
    title: 'Ride Accepted!',
    description: 'Your ride request to Downtown has been accepted by Alex.',
    time: '2m ago',
  },
  {
    id: 2,
    type: 'message',
    title: 'New Message',
    description: 'Alex: "I\'m on my way, will be there in 5 minutes."',
    time: '1m ago',
  },
  {
    id: 3,
    type: 'info',
    title: 'New ride available',
    description: 'A new ride request matches your preferred route.',
    time: '5m ago',
  },
  {
    id: 4,
    type: 'completed',
    title: 'Ride Completed',
    description: 'Your ride to Airport has been completed.',
    time: '1h ago',
  },
];

const getIcon = (type: string) => {
    switch (type) {
        case 'accepted': return <CircleCheck className="text-green-500" />;
        case 'message': return <Info className="text-blue-500" />;
        case 'info': return <CircleAlert className="text-yellow-500" />;
        case 'completed': return <CircleCheck className="text-primary" />;
        default: return <Info />;
    }
}

export default function NotificationsPanel() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon">
          <Bell className="h-5 w-5" />
          <span className="sr-only">Toggle notifications</span>
          <span className="absolute -right-1 -top-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
            </span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-0" align="end">
        <div className="p-4">
            <h4 className="font-medium text-sm">Notifications</h4>
        </div>
        <Separator />
        <div className="p-2 max-h-96 overflow-y-auto">
          {notifications.length > 0 ? (
            notifications.map((notification) => (
              <div key={notification.id} className="mb-2 last:mb-0">
                <div className="flex items-start gap-3 rounded-md p-2 hover:bg-accent/50">
                    <div className="mt-1">
                        {getIcon(notification.type)}
                    </div>
                  <div className="flex-1">
                    <p className="font-semibold text-sm">{notification.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {notification.description}
                    </p>
                    <p className="text-xs text-muted-foreground/70 mt-1">{notification.time}</p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="p-4 text-center text-sm text-muted-foreground">
              No new notifications.
            </p>
          )}
        </div>
        <Separator />
        <div className="p-2">
            <Button variant="outline" size="sm" className="w-full">
                View all notifications
            </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
