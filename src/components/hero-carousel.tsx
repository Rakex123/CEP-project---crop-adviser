"use client";

import { useState, useEffect, useCallback } from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"
import { Button } from './ui/button';
import Link from 'next/link';

type VideoData = {
  url: string;
  title: string;
  description: string;
};

type HeroCarouselProps = {
    videos: VideoData[];
    searchParams?: { [key: string]: string | string[] | undefined };
}

export default function HeroCarousel({ videos, searchParams }: HeroCarouselProps) {
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)
  const status = searchParams?.status;

  useEffect(() => {
    if (!api) {
      return
    }

    setCurrent(api.selectedScrollSnap())

    const onSelect = (api: CarouselApi) => {
      setCurrent(api.selectedScrollSnap())
    }
    
    api.on("select", onSelect)

    return () => {
      api.off("select", onSelect)
    }
  }, [api])

  const scrollTo = useCallback((index: number) => {
    api?.scrollTo(index);
  }, [api]);


  const WelcomeMessage = () => {
    if (status === 'welcome') {
      return (
        <h1 className="font-headline text-5xl font-bold tracking-tight text-white md:text-7xl lg:text-8xl">
          Welcome to SmartCrop Advisor!
        </h1>
      );
    }
    if (status === 'welcome_back') {
      return (
        <h1 className="font-headline text-5xl font-bold tracking-tight text-white md:text-7xl lg:text-8xl">
          Welcome Back!
        </h1>
      );
    }
    return (
       <h1 className="font-headline text-5xl font-bold tracking-tight text-white md:text-7xl lg:text-8xl">
        {videos[current]?.title || 'SmartCrop Advisor'}
      </h1>
    )
  }

  return (
    <div className="relative w-full h-full min-h-[80vh]">
        <Carousel 
            setApi={setApi}
            className="w-full h-full"
            plugins={[ Autoplay({ delay: 5000, stopOnInteraction: true }) ]}
        >
            <CarouselContent>
            {videos.map((video, index) => (
                <CarouselItem key={index}>
                    <div className="relative w-full h-[80vh]">
                        <video
                            src={video.url}
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="absolute inset-0 w-full h-full object-cover z-0"
                        />
                         <div className="absolute inset-0 bg-black/50 z-10" />
                    </div>
                </CarouselItem>
            ))}
            </CarouselContent>
        </Carousel>
        
        <div className="absolute inset-0 container mx-auto flex flex-1 flex-col items-center justify-center space-y-8 px-4 text-center z-20 text-white">
            <WelcomeMessage />
            <p className="max-w-3xl text-lg text-white/80 md:text-xl lg:text-2xl">
                {videos[current]?.description || 'AI-powered insights for modern farming. Discover the perfect crops for your land with real-time data and expert analysis.'}
            </p>
            <div className="flex flex-col space-y-4 sm:flex-row sm:space-y-0 sm:space-x-4">
                <Button asChild size="lg" className="text-lg">
                    <Link href="/crop-prediction">Get Recommendation</Link>
                </Button>
                <Button asChild size="lg" variant="secondary" className="text-lg">
                    <Link href="/crop-search">Explore the Hub</Link>
                </Button>
            </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex space-x-2">
            {videos.map((_, index) => (
            <button
                key={index}
                onClick={() => scrollTo(index)}
                className={`h-2 w-2 rounded-full transition-all ${
                current === index ? 'w-4 bg-white' : 'bg-white/50'
                }`}
            />
            ))}
        </div>
    </div>
  );
}
