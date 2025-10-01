"use client";

import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Lightbulb, Droplets, Thermometer, Wind, CheckCircle2 } from 'lucide-react';
import type { AutoCropRecommenderOutput } from '@/ai/flows/auto-crop-recommender-schemas';
import { Progress } from '@/components/ui/progress';

type RecommendationDisplayProps = {
  recommendation: AutoCropRecommenderOutput;
};

export default function RecommendationDisplay({ recommendation }: RecommendationDisplayProps) {
  const { crop, reason, inputs, confidence } = recommendation;
  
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
        <p className="text-lg text-muted-foreground">Our AI Recommendation</p>
        <CardTitle className="font-headline text-4xl text-primary">{crop.name}</CardTitle>
      </CardHeader>
      <CardContent className="grid md:grid-cols-2 gap-8 items-start">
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
                <Lightbulb className="w-6 h-6 text-primary mt-1 shrink-0" />
                <div>
                <h3 className="font-bold">Reasoning</h3>
                <p className="text-muted-foreground">{reason}</p>
                </div>
            </div>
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
          </div>
        </div>
        <div className="space-y-6">
           <h3 className="font-bold text-center text-lg">Conditions Comparison</h3>
            <div className="h-96 w-full">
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
