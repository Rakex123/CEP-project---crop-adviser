"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { ArrowLeft } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';


export type PredictionFormInputs = {
  latitude: number;
  longitude: number;
};

type PredictionFormProps = {
  onPredict: (inputs: PredictionFormInputs) => void;
  onBack: () => void;
};

export default function PredictionForm({ onPredict, onBack }: PredictionFormProps) {
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lat = parseFloat(latitude);
    const lon = parseFloat(longitude);

    if (isNaN(lat) || isNaN(lon) || lat < -90 || lat > 90 || lon < -180 || lon > 180) {
      toast({
        variant: "destructive",
        title: "Invalid Coordinates",
        description: "Please enter valid latitude (-90 to 90) and longitude (-180 to 180).",
      });
      return;
    }

    onPredict({ latitude: lat, longitude: lon });
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <div className="flex items-center gap-4">
           <Button variant="ghost" size="icon" onClick={onBack}>
              <ArrowLeft />
           </Button>
            <div>
              <CardTitle className="font-headline">Manual Location Prediction</CardTitle>
              <CardDescription>Enter the coordinates of your farm to get a recommendation.</CardDescription>
            </div>
        </div>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div className="grid gap-2">
              <Label htmlFor="latitude">Latitude</Label>
              <Input
                id="latitude"
                type="number"
                placeholder="e.g., 28.6139"
                value={latitude}
                onChange={(e) => setLatitude(e.target.value)}
                step="any"
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="longitude">Longitude</Label>
              <Input
                id="longitude"
                type="number"
                placeholder="e.g., 77.2090"
                value={longitude}
                onChange={(e) => setLongitude(e.target.value)}
                step="any"
                required
              />
            </div>
          </div>
          <p className="text-xs text-muted-foreground">
            You can use an online tool to find the latitude and longitude of your location.
          </p>
        </CardContent>
        <CardFooter>
          <Button type="submit" className="w-full">Get Recommendation</Button>
        </CardFooter>
      </form>
    </Card>
  );
}
