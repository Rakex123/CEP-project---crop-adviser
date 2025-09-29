import Image from 'next/image';
import type { Crop } from '@/lib/crop-data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages, type ImagePlaceholder } from '@/lib/placeholder-images';
import { Droplets, Thermometer, Wind, Calendar, Info } from 'lucide-react';

type CropCardProps = {
  crop: Crop;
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


export default function CropCard({ crop, style }: CropCardProps) {
  const placeholder: ImagePlaceholder | undefined = PlaceHolderImages.find(p => p.id === crop.image);

  return (
    <Card className="overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1" style={style}>
      {placeholder && (
        <div className="relative w-full h-48">
          <Image
            src={placeholder.imageUrl}
            alt={crop.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            data-ai-hint={placeholder.imageHint}
          />
        </div>
      )}
      <CardHeader>
        <CardTitle className="font-headline">{crop.name}</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-3">
        <DetailItem icon={Info} label="About" value={crop.description} />
        <DetailItem icon={Thermometer} label="Temp" value={`${crop.temperature.min}°C - ${crop.temperature.max}°C`} />
        <DetailItem icon={Droplets} label="Rainfall" value={`${crop.rainfall.min} - ${crop.rainfall.max} mm`} />
        <DetailItem icon={Wind} label="Soil" value={crop.soil} />
        <DetailItem icon={Calendar} label="Duration" value={crop.duration} />
      </CardContent>
    </Card>
  );
}
