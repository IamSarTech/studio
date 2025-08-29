"use client";

import React from 'react';
import { PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import RideRequestForm from './ride-request-form';

const rideRequests = [
  { id: 'R001', from: '123 Main St, Anytown', to: '456 Oak Ave, Sometown', date: '2024-08-15', time: '09:00 AM', status: 'Accepted' },
  { id: 'R002', from: '789 Pine Ln, Yourtown', to: '101 Maple Dr, Theirtown', date: '2024-08-14', time: '06:30 PM', status: 'Completed' },
  { id: 'R003', from: '212 Birch Rd, Ourtown', to: '333 Elm St, Newville', date: '2024-08-16', time: '11:00 AM', status: 'Pending' },
  { id: 'R004', from: '444 Cedar Ct, Oldtown', to: '555 Willow Way, Nextown', date: '2024-08-13', time: '02:15 PM', status: 'Cancelled' },
];

const statusVariant: { [key: string]: 'default' | 'secondary' | 'outline' | 'destructive' } = {
  'Accepted': 'default',
  'Completed': 'secondary',
  'Pending': 'outline',
  'Cancelled': 'destructive'
}

export default function RiderDashboard() {
  return (
    <Card>
      <CardHeader className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <CardTitle>Your Ride Requests</CardTitle>
          <CardDescription>View and manage your ride history.</CardDescription>
        </div>
        <Sheet>
          <SheetTrigger asChild>
            <Button className="w-full md:w-auto">
              <PlusCircle className="mr-2 h-4 w-4" /> New Ride Request
            </Button>
          </SheetTrigger>
          <SheetContent className="sm:max-w-xl w-full">
            <SheetHeader>
              <SheetTitle>Request a New Ride</SheetTitle>
              <SheetDescription>
                Fill in the details below to find a driver.
              </SheetDescription>
            </SheetHeader>
            <div className="py-4">
              <RideRequestForm />
            </div>
          </SheetContent>
        </Sheet>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
            <Table>
            <TableHeader>
                <TableRow>
                <TableHead>From</TableHead>
                <TableHead>To</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Status</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {rideRequests.map((request) => (
                <TableRow key={request.id}>
                    <TableCell className="font-medium truncate max-w-xs">{request.from}</TableCell>
                    <TableCell className="truncate max-w-xs">{request.to}</TableCell>
                    <TableCell>{request.date} at {request.time}</TableCell>
                    <TableCell className="text-right">
                    <Badge variant={statusVariant[request.status] || 'default'}>{request.status}</Badge>
                    </TableCell>
                </TableRow>
                ))}
            </TableBody>
            </Table>
        </div>
        {rideRequests.length === 0 && (
            <div className="text-center text-muted-foreground py-10">
                You haven't requested any rides yet.
            </div>
        )}
      </CardContent>
    </Card>
  );
}
