import React from 'react';
import Image from 'next/image';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { MapPin } from 'lucide-react';

export default function MapView() {
  return (
    <Card className="relative h-64 w-full overflow-hidden rounded-lg shadow-inner">
      <Image
        src="https://picsum.photos/800/600"
        alt="Map view of a city"
        data-ai-hint="map city"
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/30" />
      <div className="absolute top-4 left-4 right-4 z-10">
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input placeholder="Enter pickup location" className="pl-10 bg-background/80 backdrop-blur-sm" />
        </div>
        <div className="relative mt-2">
          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input placeholder="Enter drop-off location" className="pl-10 bg-background/80 backdrop-blur-sm" />
        </div>
      </div>
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 text-primary-foreground text-xs bg-black/50 px-2 py-1 rounded-full">
        Map view is for demonstration purposes.
      </div>
    </Card>
  );
}
