import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { BrainCircuit, BookOpen, UserCheck, Target, Bot } from 'lucide-react';
import HeroCarousel from '@/components/hero-carousel';
import { generateHomePageVideos } from '@/ai/flows/generate-videos';

type HomePageProps = {
  searchParams?: { [key: string]: string | string[] | undefined };
};

const features = [
  {
    icon: <BrainCircuit className="w-10 h-10 text-primary" />,
    title: "AI-Powered Recommendations",
    description: "Get crop suggestions based on your specific environmental conditions using advanced AI.",
  },
  {
    icon: <BookOpen className="w-10 h-10 text-primary" />,
    title: "Intelligent Knowledge Hub",
    description: "Search for crops, varieties, and location-specific advice with our smart search engine.",
  },
  {
    icon: <UserCheck className="w-10 h-10 text-primary" />,
    title: "User-Friendly Interface",
    description: "An intuitive and farmer-friendly design that works seamlessly on desktop and mobile.",
  },
];

const howItWorks = [
    {
        step: 1,
        title: "Enter Your Conditions",
        description: "Input your farm's temperature, humidity, rainfall, and soil type in the prediction tool.",
    },
    {
        step: 2,
        title: "Get AI Recommendations",
        description: "Our AI analyzes your data to recommend the most suitable crop for your land.",
    },
    {
        step: 3,
        title: "Explore & Learn",
        description: "Use the knowledge hub to search for detailed information about any crop or farming practice.",
    }
]


export default async function Home({ searchParams }: HomePageProps) {
  const aboutImage = PlaceHolderImages.find(p => p.id === 'jute-stalks');
  
  // Generate videos - this is a server-side operation
  const videoData = await generateHomePageVideos();

  return (
    <>
      <div className="relative flex flex-1 flex-col">
        <HeroCarousel videos={videoData} searchParams={searchParams} />
      </div>

      {/* Features Section */}
      <section className="bg-background py-16 md:py-24">
        <div className="container mx-auto px-4">
            <div className="text-center mb-12">
                 <h2 className="font-headline text-4xl font-bold">Why Choose SmartCrop Advisor?</h2>
                 <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">Your all-in-one platform for smarter farming decisions.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {features.map((feature, index) => (
                    <Card key={index} className="text-center p-6 border-2 border-transparent hover:border-primary hover:shadow-xl transition-all">
                        <CardHeader className="items-center">
                            <div className="bg-accent p-4 rounded-full mb-4">
                                {feature.icon}
                            </div>
                            <CardTitle className="font-headline text-2xl">{feature.title}</CardTitle>
                        </CardHeader>
                        <CardDescription className="text-base">
                            {feature.description}
                        </CardDescription>
                    </Card>
                ))}
            </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about-us" className="bg-card py-16 md:py-24 scroll-mt-16">
        <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                 <div className="space-y-6">
                    <h2 className="font-headline text-4xl font-bold">About SmartCrop Advisor</h2>
                    <p className="text-lg text-muted-foreground">
                        SmartCrop Advisor is a modern, AI-driven platform designed to empower farmers and agricultural enthusiasts. Our mission is to provide accessible, data-driven tools that simplify complex decisions and promote sustainable farming practices across India.
                    </p>
                    <div className="space-y-4">
                        <div className="flex items-start gap-4">
                            <div className="bg-primary/10 text-primary p-2 rounded-full"><Target className="w-6 h-6"/></div>
                            <div>
                                <h3 className="font-bold">Intelligent Tools for Modern Farming</h3>
                                <p className="text-muted-foreground">From predicting the best crop for your soil with our <span className="font-semibold text-primary">Crop Prediction</span> tool to exploring a vast <span className="font-semibold text-primary">Knowledge Hub</span>, our features are built to give you a competitive edge.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="bg-primary/10 text-primary p-2 rounded-full"><Bot className="w-6 h-6"/></div>
                            <div>
                                <h3 className="font-bold">Your AI-Powered Agri-Assistant</h3>
                                <p className="text-muted-foreground">Have a question? Our friendly <span className="font-semibold text-primary">AgriBot</span> is available 24/7 to provide instant advice on crop cultivation, pest management, and more, acting as your personal farming expert.</p>
                            </div>
                        </div>
                    </div>
                 </div>
                 {aboutImage && (
                    <div className="relative w-full h-80 rounded-lg overflow-hidden shadow-xl">
                        <Image
                            src={aboutImage.imageUrl}
                            alt={aboutImage.description}
                            fill
                            className="object-cover"
                            data-ai-hint={aboutImage.imageHint}
                        />
                    </div>
                 )}
            </div>
        </div>
      </section>

      {/* How it works Section */}
      <section className="bg-background py-16 md:py-24">
        <div className="container mx-auto px-4">
            <div className="text-center mb-12">
                 <h2 className="font-headline text-4xl font-bold">Get Started in 3 Simple Steps</h2>
                 <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">From data input to detailed insights, it's quick and easy.</p>
            </div>
            <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="absolute top-1/2 left-0 w-full h-0.5 bg-border hidden md:block"></div>
                 {howItWorks.map((step, index) => (
                    <div key={index} className="flex flex-col items-center text-center relative z-10">
                        <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mb-4 border-4 border-background">
                            {step.step}
                        </div>
                        <h3 className="font-headline text-2xl mb-2">{step.title}</h3>
                        <p className="text-muted-foreground">{step.description}</p>
                    </div>
                ))}
            </div>
        </div>
      </section>
    </>
  );
}
