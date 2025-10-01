"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { formatNumber } from '@/lib/utils';
import { ArrowLeft } from 'lucide-react';

export type PredictionFormInputs = {
  temperature: number;
  humidity: number;
  rainfall: number;
  soilType: 'Loamy' | 'Clayey' | 'Sandy' | 'Black Cotton' | 'Alluvial';
};

type PredictionFormProps = {
  onPredict: (inputs: PredictionFormInputs) => void;
  onBack: () => void;
};

export default function PredictionForm({ onPredict, onBack }: PredictionFormProps) {
  const [temperature, setTemperature] = useState(25);
  const [humidity, setHumidity] = useState(70);
  const [rainfall, setRainfall] = useState(1000);
  const [soilType, setSoilType] = useState<PredictionFormInputs['soilType']>('Loamy');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onPredict({ temperature, humidity, rainfall, soilType });
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <div className="flex items-center gap-4">
           <Button variant="ghost" size="icon" onClick={onBack}>
              <ArrowLeft />
           </Button>
            <div>
              <CardTitle className="font-headline">Manual Prediction</CardTitle>
              <CardDescription>Enter the conditions for your farm to get a recommendation.</CardDescription>
            </div>
        </div>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-8">
          <div className="grid gap-2">
            <Label htmlFor="temperature" className="flex justify-between">
              <span>Temperature (°C)</span>
              <span className="text-primary font-semibold">{temperature}°C</span>
            </Label>
            <Slider
              id="temperature"
              min={0}
              max={50}
              step={1}
              value={[temperature]}
              onValueChange={(value) => setTemperature(value[0])}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="humidity" className="flex justify-between">
              <span>Humidity (%)</span>
              <span className="text-primary font-semibold">{humidity}%</span>
            </Label>
            <Slider
              id="humidity"
              min={0}
              max={100}
              step={1}
              value={[humidity]}
              onValueChange={(value) => setHumidity(value[0])}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="rainfall" className="flex justify-between">
              <span>Annual Rainfall (mm)</span>
               <span className="text-primary font-semibold">{formatNumber(rainfall)} mm</span>
            </Label>
            <Slider
              id="rainfall"
              min={100}
              max={3000}
              step={50}
              value={[rainfall]}
              onValueChange={(value) => setRainfall(value[0])}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="soilType">Soil Type</Label>
            <Select onValueChange={(value: any) => setSoilType(value)} defaultValue={soilType}>
              <SelectTrigger id="soilType">
                <SelectValue placeholder="Select a soil type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Loamy">Loamy</SelectItem>
                <SelectItem value="Clayey">Clayey</SelectItem>
                <SelectItem value="Sandy">Sandy</SelectItem>
                <SelectItem value="Black Cotton">Black Cotton</SelectItem>
                <SelectItem value="Alluvial">Alluvial</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
        <CardFooter>
          <Button type="submit" className="w-full">Get Recommendation</Button>
        </CardFooter>
      </form>
    </Card>
  );
}
