import { notFound } from 'next/navigation';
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
import ReactMarkdown from 'react-markdown';
import DetailPageStyles from './detail-page-styles';
import { Leaf, TestTube2, MapPin, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';


function InfoSection({ title, content }: { title: string, content: string }) {
    if (!content) return null;
    return (
        <div>
            <h2 className="font-headline text-2xl mb-4 border-b pb-2">{title}</h2>
            <div className="prose prose-sm max-w-none text-muted-foreground">
                 <ReactMarkdown>{content}</ReactMarkdown>
            </div>
        </div>
    )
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


export default async function ItemDetailPage({ params, searchParams }: { params: { slug: string[] }, searchParams: { [key: string]: string | string[] | undefined } }) {
  const [type, id] = params.slug;
  const name = typeof searchParams.name === 'string' ? decodeURIComponent(searchParams.name) : 'Item';
  const imageUrl = typeof searchParams.imageUrl === 'string' ? decodeURIComponent(searchParams.imageUrl) : `https://picsum.photos/seed/${id}/1200/800`;
  const imageHint = typeof searchParams.imageHint === 'string' ? decodeURIComponent(searchParams.imageHint) : 'agriculture';


  if (!type || !id || !name) {
    notFound();
  }
  
  // Fetch AI-generated details
  const details = await getItemDetails(type as any, id, name);
  
  // For this prototype, we'll just use the single passed image, but you could expand this.
   const images = [{
    id: id,
    imageUrl: imageUrl,
    description: `Image for ${name}`,
    imageHint: imageHint
   }];


  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-4">
        <Button asChild variant="outline">
          <Link href="/crop-search">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Search
          </Link>
        </Button>
      </div>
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
                <Badge variant={type === 'pesticide' ? 'secondary' : 'default'} className="capitalize mb-2 flex items-center w-fit">
                  {getIconForType(type)}
                  {type.replace('_', ' ')}
                </Badge>
                <h1 className="font-headline text-4xl font-bold">{name}</h1>
              </div>

              {details && <InfoSection title="Overview" content={details.overview} />}
              
            </div>
          </div>
          {details && (
            <div className="p-6 md:p-8 space-y-8">
                <InfoSection title={type === 'pesticide' ? "Application & Best Practices" : "Cultivation Details"} content={details.cultivation_details} />
                <InfoSection title={type === 'pesticide' ? "Target Pests & Efficacy" : "Pest & Disease Management"} content={details.pest_and_disease_management} />
                <InfoSection title="Market & Economic Information" content={details.market_information} />
            </div>
          )}
        </CardContent>
      </Card>
      <DetailPageStyles />
    </div>
  );
}
