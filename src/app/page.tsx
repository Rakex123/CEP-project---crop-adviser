import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type HomePageProps = {
  searchParams?: { [key: string]: string | string[] | undefined };
};

export default function Home({ searchParams }: HomePageProps) {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-background');
  const status = searchParams?.status;

  const WelcomeMessage = () => {
    if (status === 'welcome') {
      return (
        <h1 className="font-headline text-5xl font-bold tracking-tight text-foreground md:text-7xl lg:text-8xl">
          Welcome to SmartCrop Advisor!
        </h1>
      );
    }
    if (status === 'welcome_back') {
      return (
        <h1 className="font-headline text-5xl font-bold tracking-tight text-foreground md:text-7xl lg:text-8xl">
          Welcome Back!
        </h1>
      );
    }
    return (
       <h1 className="font-headline text-5xl font-bold tracking-tight text-foreground md:text-7xl lg:text-8xl">
        SmartCrop Advisor
      </h1>
    )
  }

  return (
    <div className="relative flex flex-1 flex-col">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover z-0 opacity-20"
          data-ai-hint={heroImage.imageHint}
          priority
        />
      )}
      <div className="relative container mx-auto flex flex-1 flex-col items-center justify-center space-y-8 px-4 text-center z-10">
        <WelcomeMessage />
        <p className="max-w-3xl text-lg text-muted-foreground md:text-xl lg:text-2xl">
          AI-powered insights for modern farming. Discover the perfect crops for your land with real-time data and expert analysis.
        </p>
        <div className="flex flex-col space-y-4 sm:flex-row sm:space-y-0 sm:space-x-4">
          <Button asChild size="lg" className="text-lg">
            <Link href="/crop-prediction">Get Recommendation</Link>
          </Button>
          <Button asChild size="lg" variant="secondary" className="text-lg">
            <Link href="/crop-search">Search Crops</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
