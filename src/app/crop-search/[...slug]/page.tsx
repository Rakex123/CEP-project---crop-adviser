import { notFound } from 'next/navigation';
import { crops, type Crop } from '@/lib/crop-data';
import { pesticides, type Pesticide } from '@/lib/pesticide-data';
import { findImages } from '@/lib/placeholder-images';
import { getItemDetails } from '@/app/actions';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Badge } from '@/components/ui/badge';
import { Droplets, Thermometer, Wind, Calendar, Package, AlertTriangle, Shield, Info } from 'lucide-react';
import ReactMarkdown from 'react-markdown';


type DetailItemProps = { 
    icon: React.ElementType, 
    label: string, 
    value: string | string[] 
};

function DetailItem({ icon: Icon, label, value }: DetailItemProps) {
  const displayValue = Array.isArray(value) ? value.join(', ') : value;
  return (
    <div className="flex items-start text-sm">
      <Icon className="h-4 w-4 mr-3 mt-1 shrink-0 text-secondary" />
      <div>
        <span className="font-semibold">{label}: </span>
        <span className="text-muted-foreground">{displayValue}</span>
      </div>
    </div>
  );
}


function InfoSection({ title, content }: { title: string, content: string }) {
    return (
        <div>
            <h2 className="font-headline text-2xl mb-4 border-b pb-2">{title}</h2>
            <div className="prose prose-sm max-w-none text-muted-foreground">
                 <ReactMarkdown>{content}</ReactMarkdown>
            </div>
        </div>
    )
}

export default async function ItemDetailPage({ params }: { params: { slug: string[] } }) {
  const [type, id] = params.slug;

  if ((type !== 'crop' && type !== 'pesticide') || !id) {
    notFound();
  }

  const item: Crop | Pesticide | undefined = type === 'crop'
    ? crops.find(c => c.id === id)
    : pesticides.find(p => p.id === id);

  if (!item) {
    notFound();
  }
  
  // Fetch AI-generated details
  const details = await getItemDetails(type, id);

  const imageIds = [item.image, `${item.image}-2`, `${item.image}-3`];
  const images = findImages(imageIds);
   if (images.length === 0) {
    // Add a fallback image if none are found
    images.push({
        id: 'fallback',
        imageUrl: `https://picsum.photos/seed/${item.id}/600/400`,
        description: `Placeholder image for ${item.name}`,
        imageHint: 'agricultural item'
    })
   }


  return (
    <div className="container mx-auto px-4 py-12">
      <Card className="overflow-hidden">
        <CardContent className="p-0">
          <div className="grid md:grid-cols-2">
            {/* Image Carousel */}
            <div className="relative min-h-[300px] md:min-h-0">
                 <Carousel className="w-full h-full">
                    <CarouselContent>
                        {images.map((img, index) => (
                        <CarouselItem key={index}>
                            <div className="relative w-full h-64 md:h-full">
                            <Image
                                src={img.imageUrl}
                                alt={img.description}
                                fill
                                className="object-cover"
                                data-ai-hint={img.imageHint}
                                priority={index === 0}
                            />
                            </div>
                        </CarouselItem>
                        ))}
                    </CarouselContent>
                    {images.length > 1 && <>
                        <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2" />
                        <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2" />
                    </>}
                </Carousel>
            </div>

            {/* Main Info */}
            <div className="p-6 md:p-8 space-y-6">
              <div>
                <Badge variant={item.type === 'crop' ? 'default' : 'secondary'} className="capitalize mb-2">
                  {item.type}
                </Badge>
                <h1 className="font-headline text-4xl font-bold">{item.name}</h1>
              </div>

              {details && <InfoSection title="Overview" content={details.overview} />}
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t">
                 {item.type === 'crop' && (
                    <>
                        <DetailItem icon={Thermometer} label="Temp" value={`${item.temperature.min}°C - ${item.temperature.max}°C`} />
                        <DetailItem icon={Droplets} label="Rainfall" value={`${item.rainfall.min} - ${item.rainfall.max} mm`} />
                        <DetailItem icon={Wind} label="Soil" value={item.soil} />
                        <DetailItem icon={Calendar} label="Duration" value={item.duration} />
                    </>
                 )}
                 {item.type === 'pesticide' && (
                    <>
                        <DetailItem icon={Shield} label="Target" value={item.target} />
                        <DetailItem icon={Package} label="Dosage" value={item.dosage} />
                        <DetailItem icon={AlertTriangle} label="Safety" value={item.safety} />
                        <DetailItem icon={Info} label="Composition" value={item.composition} />
                    </>
                 )}
              </div>
            </div>
          </div>
          {details && (
            <div className="p-6 md:p-8 space-y-8">
                <InfoSection title={item.type === 'crop' ? "Cultivation Details" : "Application & Best Practices"} content={details.cultivation_details} />
                <InfoSection title="Pest & Disease Management" content={details.pest_and_disease_management} />
                <InfoSection title="Market Information" content={details.market_information} />
            </div>
          )}
        </CardContent>
      </Card>
      <style jsx global>{`
        .prose h3 {
            font-size: 1.1em;
            margin-bottom: 0.5em;
            font-weight: 600;
        }
        .prose ul {
            list-style-type: disc;
            padding-left: 1.5em;
        }
        .prose li {
            margin-bottom: 0.25em;
        }
      `}</style>
    </div>
  );
}

// Generate static paths for all crops and pesticides
export async function generateStaticParams() {
  const cropPaths = crops.map(crop => ({
    slug: ['crop', crop.id],
  }));

  const pesticidePaths = pesticides.map(pesticide => ({
    slug: ['pesticide', pesticide.id],
  }));

  return [...cropPaths, ...pesticidePaths];
}
