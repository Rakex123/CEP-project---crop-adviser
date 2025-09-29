"use client"

import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Leaf, TestTube2, MapPin } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

// This is now based on the AI-generated search results
export type InfoItem = {
  id: string;
  name: string;
  type: 'crop' | 'variety' | 'location_summary' | 'pesticide';
  short_description: string;
  imageUrl: string;
  imageHint: string;
  details: {
    soil: string;
    climate: string;
    rainfall: string;
  };
};

type InfoCardProps = {
  item: InfoItem;
  style?: React.CSSProperties;
};

function DetailItem({ icon: Icon, label, value }: { icon: React.ElementType, label: string, value: string }) {
  return (
    <div className="flex items-start text-sm">
      <Icon className="h-4 w-4 mr-2 mt-0.5 shrink-0 text-secondary" />
      <div>
        <span className="font-semibold">{label}: </span>
        <span className="text-muted-foreground">{value}</span>
      </div>
    </div>
  );
}

function getIconForType(type: string) {
    switch (type) {
        case 'crop':
            return <Leaf className="mr-2" />;
        case 'variety':
            return <Leaf className="mr-2" />;
        case 'pesticide':
            return <TestTube2 className="mr-2" />;
        case 'location_summary':
            return <MapPin className="mr-2" />;
        default:
            return <Leaf className="mr-2" />;
    }
}


export default function InfoCard({ item, style }: InfoCardProps) {
  return (
    <Card className="overflow-hidden transition-all hover:shadow-xl hover:-translate-y-1 flex flex-col info-card-animate" style={style}>
        <div className="relative w-full h-48">
          <Image
            src={item.imageUrl}
            alt={item.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            data-ai-hint={item.imageHint}
          />
           <Badge variant={item.type === 'pesticide' ? 'secondary' : 'default'} className="absolute top-2 right-2 capitalize flex items-center">
            {getIconForType(item.type)}
            {item.type.replace('_', ' ')}
          </Badge>
        </div>
      <CardHeader>
        <CardTitle className="font-headline">{item.name}</CardTitle>
        <CardDescription className="line-clamp-2 h-10">{item.short_description}</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-3 flex-1 pt-0">
        <DetailItem icon={Leaf} label="Soil" value={item.details.soil} />
        <DetailItem icon={Leaf} label="Climate" value={item.details.climate} />
        <DetailItem icon={Leaf} label="Rainfall" value={item.details.rainfall} />
      </CardContent>
    </Card>
  );
}
