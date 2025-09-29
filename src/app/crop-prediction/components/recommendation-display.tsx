"use client";

import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages, type ImagePlaceholder } from '@/lib/placeholder-images';
import type { Crop } from '@/lib/crop-data';
import type { PredictionInputs } from './prediction-client';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Lightbulb, Droplets, Thermometer, Wind } from 'lucide-react';

type RecommendationDisplayProps = {
  recommendation: {
    crop: Crop;
    reason: string;
    inputs: PredictionInputs;
  };
};

export default function RecommendationDisplay({ recommendation }: RecommendationDisplayProps) {
  const { crop, reason, inputs } = recommendation;
  const placeholder: ImagePlaceholder | undefined = PlaceHolderImages.find(p => p.id === crop.image);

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
    <Card className="w-full max-w-4xl mx-auto animate-fadeIn">
      <CardHeader className="text-center">
        <p className="text-lg text-muted-foreground">Our Recommendation</p>
        <CardTitle className="font-headline text-4xl text-primary">{crop.name}</CardTitle>
      </CardHeader>
      <CardContent className="grid md:grid-cols-2 gap-8 items-center">
        <div className="space-y-6">
          {placeholder && (
            <div className="relative w-full h-64 rounded-lg overflow-hidden">
              <Image
                src={placeholder.imageUrl}
                alt={crop.name}
                fill
                className="object-cover"
                data-ai-hint={placeholder.imageHint}
              />
            </div>
          )}
          <div className="flex items-start gap-3 bg-accent/50 p-4 rounded-lg">
            <Lightbulb className="w-6 h-6 text-primary mt-1 shrink-0" />
            <div>
              <h3 className="font-bold">Reasoning</h3>
              <p className="text-muted-foreground">{reason}</p>
            </div>
          </div>
        </div>
        <div className="space-y-6">
           <h3 className="font-bold text-center">Conditions Comparison</h3>
            <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" width={80} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="OptimalMin" stackId="a" fill="hsl(var(--muted))" name="Optimal Min" />
                <Bar dataKey="OptimalMax" stackId="a" fill="hsl(var(--secondary))" name="Optimal Max"/>
                <Bar dataKey="YourInput" fill="hsl(var(--primary))" name="Your Input" barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </CardContent>
       <style jsx global>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fadeIn {
            animation: fadeIn 0.5s ease-out forwards;
        }
      `}</style>
    </Card>
  );
}
