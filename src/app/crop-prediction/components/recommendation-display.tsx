"use client";

import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Lightbulb, Droplets, Thermometer, Wind, CheckCircle2, Sprout, ShieldCheck } from 'lucide-react';
import type { AutoCropRecommenderOutput } from '@/ai/flows/auto-crop-recommender-schemas';
import { Progress } from '@/components/ui/progress';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import ReactMarkdown from 'react-markdown';

type RecommendationDisplayProps = {
  result: AutoCropRecommenderOutput;
};

type SingleRecommendation = AutoCropRecommenderOutput['recommendations'][0];

function RecommendationCard({ recommendation, inputs, isTopPick }: { recommendation: SingleRecommendation, inputs: AutoCropRecommenderOutput['inputs'], isTopPick: boolean }) {
  const { crop, reasoning, confidence, cultivation_details, pest_management } = recommendation;
  
  const chartData = [
    {
      name: 'Temperature (°C)',
      OptimalMin: crop.temperature.min,
      OptimalMax: crop.temperature.max,
      YourInput: inputs.temperature,
    },
    {
      name: 'Humidity (%)',
      OptimalMin: crop.humidity.min,
      OptimalMax: crop.humidity.max,
      YourInput: inputs.humidity,
    },
    {
      name: 'Rainfall (mm)',
      OptimalMin: crop.rainfall.min,
      OptimalMax: crop.rainfall.max,
      YourInput: inputs.rainfall,
    },
  ];

  return (
    <Card className="w-full mx-auto animate-fadeIn overflow-hidden">
      <CardHeader className="text-center bg-muted/30">
        {isTopPick && <p className="text-lg text-muted-foreground">Our Top AI Recommendation</p>}
        <CardTitle className="font-headline text-4xl text-primary">{crop.name}</CardTitle>
      </CardHeader>
      <CardContent className="grid md:grid-cols-2 gap-8 items-start p-6">
        <div className="space-y-6">
          <div className="relative w-full h-64 rounded-lg overflow-hidden shadow-lg">
            <Image
                src={`https://picsum.photos/seed/${crop.image}/600/400`}
                alt={crop.name}
                fill
                className="object-cover"
                data-ai-hint={crop.name}
              />
          </div>
          <div className="space-y-4">
            <div className="flex items-start gap-3 bg-accent/50 p-4 rounded-lg">
                <CheckCircle2 className="w-6 h-6 text-primary mt-1 shrink-0" />
                <div>
                    <div className="flex justify-between items-center mb-1">
                        <h3 className="font-bold">Confidence Score</h3>
                        <span className="font-bold text-primary">{Math.round(confidence)}%</span>
                    </div>
                    <Progress value={confidence} className="h-2" />
                </div>
            </div>
             <div className="flex items-start gap-3 bg-accent/50 p-4 rounded-lg">
                <Lightbulb className="w-6 h-6 text-primary mt-1 shrink-0" />
                <div>
                <h3 className="font-bold">AI Reasoning</h3>
                <p className="text-muted-foreground text-sm">{reasoning}</p>
                </div>
            </div>
          </div>
        </div>
        <div className="space-y-6">
           <h3 className="font-bold text-center text-lg">Conditions Comparison</h3>
            <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" />
                    <YAxis dataKey="name" type="category" width={80} tick={{ fontSize: 12 }} />
                    <Tooltip
                        contentStyle={{
                            background: 'hsl(var(--card))',
                            border: '1px solid hsl(var(--border))',
                            borderRadius: 'var(--radius)',
                        }}
                    />
                    <Legend />
                    <Bar dataKey="OptimalMin" stackId="a" fill="hsl(var(--muted))" name="Optimal Min" />
                    <Bar dataKey="OptimalMax" stackId="a" fill="hsl(var(--secondary))" name="Optimal Max"/>
                    <Bar dataKey="YourInput" fill="hsl(var(--primary))" name="Your Input" barSize={20} />
                </BarChart>
                </ResponsiveContainer>
            </div>
            <div className="space-y-4">
                 <div className="flex items-start gap-3">
                    <Sprout className="w-6 h-6 text-secondary mt-1 shrink-0" />
                    <div>
                        <h3 className="font-bold">Cultivation Details</h3>
                        <div className="prose prose-sm max-w-none text-muted-foreground"><ReactMarkdown>{cultivation_details}</ReactMarkdown></div>
                    </div>
                </div>
                 <div className="flex items-start gap-3">
                    <ShieldCheck className="w-6 h-6 text-secondary mt-1 shrink-0" />
                    <div>
                        <h3 className="font-bold">Pest & Disease Management</h3>
                        <div className="prose prose-sm max-w-none text-muted-foreground"><ReactMarkdown>{pest_management}</ReactMarkdown></div>
                    </div>
                </div>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}


export default function RecommendationDisplay({ result }: RecommendationDisplayProps) {
    const { recommendations, inputs } = result;
    const topPick = recommendations[0];
    const otherOptions = recommendations.slice(1);

    return (
        <div className="w-full max-w-6xl mx-auto space-y-8">
            <RecommendationCard recommendation={topPick} inputs={inputs} isTopPick={true} />
            
            {otherOptions.length > 0 && (
                 <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-2xl font-headline text-center justify-center hover:no-underline">
                           View Other AI Recommendations
                        </AccordionTrigger>
                        <AccordionContent className="space-y-8 pt-8">
                            {otherOptions.map(rec => (
                                <RecommendationCard key={rec.crop.id} recommendation={rec} inputs={inputs} isTopPick={false} />
                            ))}
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            )}
             <style jsx global>{`
                @keyframes fadeIn {
                from { opacity: 0; transform: scale(0.95); }
                to { opacity: 1; transform: scale(1); }
                }
                .animate-fadeIn {
                    animation: fadeIn 0.5s ease-out forwards;
                }
                .prose ul {
                    list-style-type: disc;
                    padding-left: 1.5rem;
                    margin-top: 0.5rem;
                }
                .prose li {
                    margin-bottom: 0.25rem;
                }
            `}</style>
        </div>
    )
}
