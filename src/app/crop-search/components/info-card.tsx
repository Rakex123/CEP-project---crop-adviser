"use client"

import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { PlaceHolderImages, type ImagePlaceholder } from '@/lib/placeholder-images';
import { Droplets, Thermometer, Wind, Calendar, Info, Shield, CheckCircle, Package, AlertTriangle, Leaf } from 'lucide-react';
import type { Crop } from '@/lib/crop-data';
import type { Pesticide } from '@/lib/pesticide-data';
import { Badge } from '@/components/ui/badge';


export type InfoItem = (Crop & { type: 'crop' }) | (Pesticide & { type: 'pesticide' });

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

const CropDetails = ({ item }: { item: Crop }) => (
  <>
    <DetailItem icon={Thermometer} label="Temp" value={`${item.temperature.min}°C - ${item.temperature.max}°C`} />
    <DetailItem icon={Droplets} label="Rainfall" value={`${item.rainfall.min} - ${item.rainfall.max} mm`} />
    <DetailItem icon={Wind} label="Soil" value={item.soil} />
    <DetailItem icon={Calendar} label="Duration" value={item.duration} />
  </>
);

const PesticideDetails = ({ item }: { item: Pesticide }) => (
  <>
    <DetailItem icon={Shield} label="Target" value={item.target} />
    <DetailItem icon={Package} label="Dosage" value={item.dosage} />
    <DetailItem icon={AlertTriangle} label="Safety" value={item.safety} />
  </>
);


export default function InfoCard({ item, style }: InfoCardProps) {
  const placeholder: ImagePlaceholder | undefined = PlaceHolderImages.find(p => p.id === item.image);

  return (
    <Card className="overflow-hidden transition-all hover:shadow-xl hover:-translate-y-1.5 flex flex-col info-card-animate" style={style}>
      {placeholder && (
        <div className="relative w-full h-48">
          <Image
            src={placeholder.imageUrl}
            alt={item.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            data-ai-hint={placeholder.imageHint}
          />
           <Badge variant={item.type === 'crop' ? 'default': 'secondary'} className="absolute top-2 right-2 capitalize">
            {item.type}
          </Badge>
        </div>
      )}
      <CardHeader>
        <CardTitle className="font-headline">{item.name}</CardTitle>
        <CardDescription className="line-clamp-2">{item.description}</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-3 flex-1">
        {item.type === 'crop' && <CropDetails item={item} />}
        {item.type === 'pesticide' && <PesticideDetails item={item} />}
      </CardContent>
    </Card>
  );
}
